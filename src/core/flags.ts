export function parseFlags(flags: string[]) {
  const get = (k: string) => {
    const i = flags.indexOf(k);
    return i !== -1 ? flags[i + 1] : undefined;
  };

  return {
    flat: flags.includes('--flat'),
    dryRun: flags.includes('--dry-run'),
    spec: flags.includes('--spec'),
    module: get('--module'),
  };
}
