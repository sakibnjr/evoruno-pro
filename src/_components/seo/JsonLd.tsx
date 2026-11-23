export function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Evoruno',
    description:
      'Digital solutions agency specializing in website development, mobile app development, and SEO services.',
    url: 'https://evoruno.com',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
