interface JsonLdProps {
  data: Record<string, unknown>;
}

/** A schema.org block in the page's HTML, readable without JavaScript. */
const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type='application/ld+json'
    // JSON.stringify output is safe here once '<' is escaped, so no text can close the tag.
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);

export default JsonLd;
