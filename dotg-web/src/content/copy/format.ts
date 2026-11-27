type PlaceholderNames<Text extends string> =
  Text extends `${string}{${infer Name}}${infer Rest}`
    ? Name | PlaceholderNames<Rest>
    : never;

/** Replaces named placeholders once; replacement values are never parsed as templates. */
export function formatCopy<Text extends string>(
  template: Text,
  values: Record<PlaceholderNames<Text>, string | number>,
): string {
  return template.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (_, name: string) => {
    if (!Object.hasOwn(values, name)) {
      throw new Error(`Missing copy placeholder: ${name}`);
    }
    return String(values[name as PlaceholderNames<Text>]);
  });
}
