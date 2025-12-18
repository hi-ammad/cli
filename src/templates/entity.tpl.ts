
export const entityTpl = (n: string) => `
export class ${cap(n)} {
  // Add entity properties
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
