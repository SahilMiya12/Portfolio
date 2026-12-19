import PropTypes from 'prop-types';
import { Award, ExternalLink, Maximize2, ShieldCheck } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

/**
 * Certificate card with normalized 4:3 object-contain thumbnail on neutral surface.
 */
const CertificateCard = ({ certificate, onPreview }) => {
  const hasImage = Boolean(certificate.image);

  return (
    <Card hover className="h-full flex flex-col justify-between">
      <div>
        <button
          type="button"
          onClick={() => onPreview(certificate)}
          aria-label={`Preview ${certificate.title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)] p-4 text-left cursor-pointer"
        >
          {hasImage ? (
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              width={640}
              height={480}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent)]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                {certificate.score && <Badge tone="amber">{certificate.score}</Badge>}
              </div>
              <div className="pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Verified Credential
                </p>
                <p className="mt-0.5 text-sm font-medium text-[var(--text)]">
                  {certificate.issuer}
                </p>
              </div>
            </div>
          )}

          <span className="absolute inset-0 flex items-center justify-center bg-[var(--bg)]/60 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text)]">
              <Maximize2 className="h-3.5 w-3.5 text-[var(--accent)]" />
              Inspect
            </span>
          </span>
        </button>

        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="accent">{certificate.category}</Badge>
            <span className="font-mono text-[11px] text-[var(--text-subtle)]">
              {certificate.year || certificate.date}
            </span>
          </div>

          <h3 className="mt-3 font-sans text-base font-semibold text-[var(--text)] leading-snug">
            {certificate.title}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Award className="h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" />
            <span>{certificate.issuer}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3 text-xs">
        <button
          type="button"
          onClick={() => onPreview(certificate)}
          className="font-medium text-[var(--accent)] hover:underline cursor-pointer"
        >
          View credential
        </button>
        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            Verify <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </Card>
  );
};

CertificateCard.propTypes = {
  certificate: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    issuer: PropTypes.string.isRequired,
    date: PropTypes.string,
    year: PropTypes.string,
    score: PropTypes.string,
    category: PropTypes.string.isRequired,
    credentialId: PropTypes.string,
    credentialUrl: PropTypes.string,
    image: PropTypes.string,
  }).isRequired,
  onPreview: PropTypes.func.isRequired,
};

export default CertificateCard;
