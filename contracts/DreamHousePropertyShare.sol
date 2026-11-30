// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DreamHousePropertyShare
 * @notice Simple fractional property-share sale for the DreamHouse MVP.
 *         Investors buy shares with ETH; the owner can deposit royalties
 *         that holders claim pro-rata.
 *
 *         Demo only — does not convey legal title to real estate.
 */
contract DreamHousePropertyShare {
    struct Property {
        string name;
        uint256 totalShares;
        uint256 soldShares;
        uint256 pricePerShareWei;
        bool active;
    }

    uint256 private constant ACC_PRECISION = 1e18;

    address public owner;
    uint256 public propertyCount;
    uint256 public constant MIN_SHARES_PER_PURCHASE = 1;

    mapping(uint256 => Property) public properties;
    /// @dev propertyId => investor => share balance
    mapping(uint256 => mapping(address => uint256)) public sharesOf;
    /// @dev Unclaimed royalty Wei still held for a property
    mapping(uint256 => uint256) public royaltyPool;
    /// @dev Accumulated royalty per sold share (scaled by 1e18)
    mapping(uint256 => uint256) public accRoyaltyPerShare;
    /// @dev propertyId => investor => reward debt (shares * acc / 1e18 snapshot)
    mapping(uint256 => mapping(address => uint256)) public rewardDebt;

    event PropertyListed(
        uint256 indexed propertyId,
        string name,
        uint256 totalShares,
        uint256 pricePerShareWei
    );
    event SharesPurchased(
        uint256 indexed propertyId,
        address indexed buyer,
        uint256 shareCount,
        uint256 paidWei
    );
    event RoyaltyDeposited(uint256 indexed propertyId, uint256 amountWei);
    event RoyaltyClaimed(uint256 indexed propertyId, address indexed investor, uint256 amountWei);
    event Withdrawal(address indexed to, uint256 amountWei);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Zero address");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    function listProperty(
        string calldata name,
        uint256 totalShares,
        uint256 pricePerShareWei
    ) external onlyOwner returns (uint256 propertyId) {
        require(bytes(name).length > 0, "Name required");
        require(totalShares > 0, "No shares");
        require(pricePerShareWei > 0, "Price required");

        propertyId = propertyCount;
        properties[propertyId] = Property({
            name: name,
            totalShares: totalShares,
            soldShares: 0,
            pricePerShareWei: pricePerShareWei,
            active: true
        });
        propertyCount += 1;

        emit PropertyListed(propertyId, name, totalShares, pricePerShareWei);
    }

    function setPropertyActive(uint256 propertyId, bool active) external onlyOwner {
        require(propertyId < propertyCount, "Unknown property");
        properties[propertyId].active = active;
    }

    function buyShares(uint256 propertyId, uint256 shareCount) external payable {
        require(propertyId < propertyCount, "Unknown property");
        Property storage prop = properties[propertyId];
        require(prop.active, "Not active");
        require(shareCount >= MIN_SHARES_PER_PURCHASE, "Min 1 share");
        require(prop.soldShares + shareCount <= prop.totalShares, "Sold out");

        uint256 cost = shareCount * prop.pricePerShareWei;
        require(msg.value == cost, "Incorrect ETH");

        // Pay any pending royalties before the share balance changes
        uint256 payout = _pendingRoyalty(propertyId, msg.sender);

        prop.soldShares += shareCount;
        sharesOf[propertyId][msg.sender] += shareCount;
        rewardDebt[propertyId][msg.sender] =
            (sharesOf[propertyId][msg.sender] * accRoyaltyPerShare[propertyId]) / ACC_PRECISION;

        if (payout > 0) {
            royaltyPool[propertyId] -= payout;
            (bool ok, ) = payable(msg.sender).call{value: payout}("");
            require(ok, "Royalty transfer failed");
            emit RoyaltyClaimed(propertyId, msg.sender, payout);
        }

        emit SharesPurchased(propertyId, msg.sender, shareCount, msg.value);
    }

    function depositRoyalty(uint256 propertyId) external payable onlyOwner {
        require(propertyId < propertyCount, "Unknown property");
        require(msg.value > 0, "No ETH");
        Property storage prop = properties[propertyId];
        require(prop.soldShares > 0, "No holders yet");

        accRoyaltyPerShare[propertyId] += (msg.value * ACC_PRECISION) / prop.soldShares;
        royaltyPool[propertyId] += msg.value;

        emit RoyaltyDeposited(propertyId, msg.value);
    }

    function claimRoyalty(uint256 propertyId) external {
        uint256 payout = _pendingRoyalty(propertyId, msg.sender);
        require(payout > 0, "Nothing to claim");

        rewardDebt[propertyId][msg.sender] =
            (sharesOf[propertyId][msg.sender] * accRoyaltyPerShare[propertyId]) / ACC_PRECISION;
        royaltyPool[propertyId] -= payout;

        (bool ok, ) = payable(msg.sender).call{value: payout}("");
        require(ok, "Transfer failed");

        emit RoyaltyClaimed(propertyId, msg.sender, payout);
    }

    function withdrawProceeds(address payable to) external onlyOwner {
        require(to != address(0), "Zero address");

        uint256 reserved;
        for (uint256 i = 0; i < propertyCount; i++) {
            reserved += royaltyPool[i];
        }

        uint256 bal = address(this).balance;
        require(bal > reserved, "Nothing to withdraw");
        uint256 amount = bal - reserved;

        (bool ok, ) = to.call{value: amount}("");
        require(ok, "Transfer failed");
        emit Withdrawal(to, amount);
    }

    function availableShares(uint256 propertyId) external view returns (uint256) {
        Property storage prop = properties[propertyId];
        return prop.totalShares - prop.soldShares;
    }

    function pendingRoyalty(uint256 propertyId, address investor) external view returns (uint256) {
        return _pendingRoyalty(propertyId, investor);
    }

    function _pendingRoyalty(uint256 propertyId, address investor) internal view returns (uint256) {
        uint256 held = sharesOf[propertyId][investor];
        if (held == 0) return 0;
        uint256 accumulated = (held * accRoyaltyPerShare[propertyId]) / ACC_PRECISION;
        uint256 debt = rewardDebt[propertyId][investor];
        if (accumulated <= debt) return 0;
        return accumulated - debt;
    }

    receive() external payable {}
}
