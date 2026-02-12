interface SchemaMarkupProps {
  schema: Record<string, unknown> | Record<string, unknown>[];
}

export function SchemaMarkup({ schema }: SchemaMarkupProps) {
  const schemas = Array.isArray(schema) ? schema : [schema];

  // Schema data is generated server-side from trusted internal data only (tool
  // JSON files and constants) - never from user input. JSON.stringify is used to
  // serialise the structured data, which inherently escapes any special chars.
  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
