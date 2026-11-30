import { Link } from 'react-router-dom';

function Placeholder({ title, description, cta }) {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="section-label">Coming soon</p>
      <h1 className="section-title mt-3 text-2xl sm:text-3xl">{title}</h1>
      <p className="mt-4 text-ink-400">{description}</p>
      {cta && (
        <Link to={cta.to} className="btn mt-8 inline-flex">
          {cta.label}
        </Link>
      )}
    </div>
  );
}

export default Placeholder;
