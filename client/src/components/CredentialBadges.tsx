export const SHOW_CREDENTIAL_BADGES = false;

type CredentialBadge = {
  name: string;
  credlyUrl: string;
};

const badges: CredentialBadge[] = [];

export default function CredentialBadges() {
  if (!SHOW_CREDENTIAL_BADGES || badges.length === 0) return null;

  return (
    <section aria-label="Credential badges" className="py-10 bg-warm-white">
      <div className="container">
        <ul className="flex flex-wrap gap-4">
          {badges.map((badge) => (
            <li key={badge.credlyUrl}>
              <a href={badge.credlyUrl} target="_blank" rel="noopener noreferrer" className="font-body text-sm font-semibold text-navy underline">
                {badge.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
