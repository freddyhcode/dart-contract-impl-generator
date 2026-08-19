import * as vscode from "vscode";

function toPascalCase(str: string): string {
  return str
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
}

export async function generateContractFiles(
  folderUri: vscode.Uri,
  name: string,
): Promise<vscode.Uri> {
  const className = toPascalCase(name);

  const contractContent = `abstract class ${className} {
}
`;

  const implContent = `import '${name}.dart';

class ${className}Impl implements ${className} {
}
`;

  const contractUri = vscode.Uri.joinPath(folderUri, `${name}.dart`);
  const implUri = vscode.Uri.joinPath(folderUri, `${name}_impl.dart`);

  const encoder = new TextEncoder();

  await vscode.workspace.fs.createDirectory(folderUri);

  await vscode.workspace.fs.writeFile(
    contractUri,
    encoder.encode(contractContent),
  );
  await vscode.workspace.fs.writeFile(implUri, encoder.encode(implContent));

  return contractUri;
}
