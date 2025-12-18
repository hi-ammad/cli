export const createDtoTpl = (n: string) => `
export class Create${cap(n)}Dto {
  // Add DTO properties
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
