export const providerTpl = (n: string) => `
export const ${cap(n)}Provider = {
  provide: '${cap(n)}',
  useValue: {},
};
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
