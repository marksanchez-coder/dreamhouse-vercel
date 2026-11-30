import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFilter, FiArrowRight } from 'react-icons/fi';
import properties from '../data/properties';

function Properties() {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    propertyType: 'all',
    location: '',
    minROI: '',
    maxROI: '',
    fundingStatus: 'all',
    sortBy: 'newest',
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredProperties = properties.filter((property) => {
    if (filters.propertyType !== 'all' && property.type !== filters.propertyType) return false;
    if (
      filters.location &&
      !property.location.toLowerCase().includes(filters.location.toLowerCase())
    )
      return false;
    if (filters.minROI && parseFloat(property.roi) < parseFloat(filters.minROI)) return false;
    if (filters.maxROI && parseFloat(property.roi) > parseFloat(filters.maxROI)) return false;

    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (max && (property.price.usd < min || property.price.usd > max)) return false;
      if (!max && property.price.usd < min) return false;
    }

    if (filters.fundingStatus !== 'all') {
      const fundedPercentage = parseInt(property.metrics.funded, 10);
      switch (filters.fundingStatus) {
        case 'new':
          if (fundedPercentage > 30) return false;
          break;
        case 'active':
          if (fundedPercentage < 30 || fundedPercentage >= 90) return false;
          break;
        case 'almostFunded':
          if (fundedPercentage < 90) return false;
          break;
        default:
          break;
      }
    }

    return true;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (filters.sortBy) {
      case 'priceAsc':
        return a.price.usd - b.price.usd;
      case 'priceDesc':
        return b.price.usd - a.price.usd;
      case 'roiDesc':
        return parseFloat(b.roi) - parseFloat(a.roi);
      case 'fundingDesc':
        return parseInt(b.metrics.funded, 10) - parseInt(a.metrics.funded, 10);
      default:
        return 0;
    }
  });

  return (
    <div>
      <div className="border-b border-white/5">
        <div className="container flex items-end justify-between gap-4 py-10 sm:py-14">
          <div>
            <p className="section-label">Global marketplace</p>
            <h1 className="section-title mt-3">Tokenized premium properties</h1>
            <p className="mt-3 max-w-xl text-ink-400">
              Fractional NFT shares from $10 — AI-ranked listings with verified ownership, live
              funding, and optional 3D tours before you invest.
            </p>
          </div>
          <button
            type="button"
            className={`shrink-0 rounded-xl border px-3 py-2 transition-colors ${
              showFilters
                ? 'border-cyan bg-cyan-soft text-cyan'
                : 'border-white/10 text-ink-300 hover:border-cyan/40 hover:text-white'
            }`}
            onClick={() => setShowFilters(!showFilters)}
            aria-label="Toggle filters"
          >
            <FiFilter size={18} />
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="border-b border-white/5 bg-ink-900/40">
          <div className="container grid grid-cols-1 gap-4 py-6 md:grid-cols-3 lg:grid-cols-4">
            {[
              {
                key: 'priceRange',
                label: 'Price range',
                type: 'select',
                options: [
                  ['all', 'All prices'],
                  ['0-500000', 'Under $500,000'],
                  ['500000-1000000', '$500,000 – $1,000,000'],
                  ['1000000', 'Over $1,000,000'],
                ],
              },
              {
                key: 'propertyType',
                label: 'Property type',
                type: 'select',
                options: [
                  ['all', 'All types'],
                  ['house', 'House'],
                  ['apartment', 'Apartment'],
                  ['villa', 'Villa'],
                ],
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-ink-500">
                  {field.label}
                </label>
                <select
                  className="input"
                  value={filters[field.key]}
                  onChange={(e) => handleFilterChange(field.key, e.target.value)}
                >
                  {field.options.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-wider text-ink-500">
                Location
              </label>
              <input
                type="text"
                className="input"
                placeholder="City or state"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-wider text-ink-500">
                Min ROI %
              </label>
              <input
                type="number"
                className="input"
                placeholder="e.g. 6"
                value={filters.minROI}
                onChange={(e) => handleFilterChange('minROI', e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-wider text-ink-500">
                Funding status
              </label>
              <select
                className="input"
                value={filters.fundingStatus}
                onChange={(e) => handleFilterChange('fundingStatus', e.target.value)}
              >
                <option value="all">All statuses</option>
                <option value="new">New listings</option>
                <option value="active">Active funding</option>
                <option value="almostFunded">Almost funded</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-wider text-ink-500">
                Sort by
              </label>
              <select
                className="input"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="priceAsc">Price: low to high</option>
                <option value="priceDesc">Price: high to low</option>
                <option value="roiDesc">Highest ROI</option>
                <option value="fundingDesc">Most funded</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="container py-10 sm:py-14">
        <p className="mb-6 text-sm text-ink-500">
          {sortedProperties.length} listing{sortedProperties.length !== 1 ? 's' : ''}
        </p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sortedProperties.map((property, index) => (
            <motion.article
              key={property.id}
              className="glass group overflow-hidden transition-shadow hover:shadow-glow-sm"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.4) }}
            >
              <Link to={`/properties/${property.id}`} className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=85';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-cyan/30 bg-ink-950/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur">
                    {property.status}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full border border-violet/40 bg-violet/20 px-2.5 py-0.5 text-[10px] font-semibold text-violet-glow backdrop-blur">
                    AI {property.aiScore}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-wider text-ink-500">{property.location}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white transition-colors group-hover:text-cyan">
                    {property.title}
                  </h3>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-500">Price</p>
                      <p className="mt-1 text-sm font-semibold text-ink-100">
                        ${property.price.usd.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-500">ROI</p>
                      <p className="mt-1 text-sm font-semibold text-success">{property.roi}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ink-500">Min</p>
                      <p className="mt-1 text-sm font-semibold text-ink-100">
                        {property.metrics.minInvestment}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs text-ink-500">
                      <span>Funding</span>
                      <span className="text-ink-300">{property.metrics.funded}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-cta-gradient"
                        style={{ width: property.metrics.funded }}
                      />
                    </div>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-200 group-hover:text-cyan">
                    View details
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Properties;
