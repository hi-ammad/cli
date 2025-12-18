import ts from 'typescript';
import { readFile, writeFile } from 'fs/promises';

export async function wireAppModule(
  symbol: string,
  path: string,
  section: 'imports' | 'controllers' | 'providers',
  targetFile = `${process.cwd()}/src/app.module.ts`
) {
  const sourceText = await readFile(targetFile, 'utf8');
  const source = ts.createSourceFile(targetFile, sourceText, ts.ScriptTarget.Latest, true);
  const printer = ts.createPrinter();

  const importDecl = ts.factory.createImportDeclaration(
    undefined,
    ts.factory.createImportClause(false,
      ts.factory.createNamedImports([
        ts.factory.createImportSpecifier(false, undefined, ts.factory.createIdentifier(symbol)),
      ])
    ),
    ts.factory.createStringLiteral(path)
  );

  const updated = ts.factory.updateSourceFile(source, [
    importDecl,
    ...source.statements,
  ]);

  await writeFile(targetFile, printer.printFile(updated));
}
