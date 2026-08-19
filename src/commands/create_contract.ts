import * as vscode from "vscode";
import { generateContractFiles } from "../generators/contract_generator";

export async function createContract(uri: vscode.Uri) {
  if (!uri) {
    vscode.window.showErrorMessage("Please select a folder from the Explorer.");
    return;
  }

  const style = await vscode.window.showQuickPick(
    [
      {
        label: "Current folder",
        description:
          "Creates contract and implementation directly in the selected folder.",
        value: "current",
      },
      {
        label: "Subfolder",
        description:
          "Creates a dedicated subfolder containing the contract and implementation.",
        value: "subfolder",
      },
    ],
    {
      placeHolder: "Choose generation location",
      title: "Dart Contract & Implementation",
    },
  );

  if (!style) {
    return;
  }

  const name = await vscode.window.showInputBox({
    prompt: "Contract / Interface name (e.g. roxy_migurdia)",
    placeHolder: "roxy_migurdia",
    validateInput: (value) => {
      if (!value.trim()) {
        return "Please enter a name.";
      }

      if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value)) {
        return "Please enter a valid name (snake_case).";
      }

      return null;
    },
  });

  if (!name) {
    return;
  }

  const targetFolder =
    style.value === "subfolder" ? vscode.Uri.joinPath(uri, name) : uri;

  const files = [
    vscode.Uri.joinPath(targetFolder, `${name}.dart`),
    vscode.Uri.joinPath(targetFolder, `${name}_impl.dart`),
  ];

  let exists = false;

  for (const file of files) {
    try {
      await vscode.workspace.fs.stat(file);
      exists = true;
      break;
    } catch {
      // File does not exist.
    }
  }

  if (exists) {
    const result = await vscode.window.showWarningMessage(
      `Files for "${name}" already exist. Overwrite them?`,
      "Yes",
      "Cancel",
    );

    if (result !== "Yes") {
      return;
    }
  }

  try {
    const mainFile = await generateContractFiles(targetFolder, name);

    vscode.window.showInformationMessage(
      `Contract "${name}" created successfully.`,
    );

    const document = await vscode.workspace.openTextDocument(mainFile);
    await vscode.window.showTextDocument(document);
  } catch (error) {
    vscode.window.showErrorMessage(`Failed to create contract files: ${error}`);
  }
}
