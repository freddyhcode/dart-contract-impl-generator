import * as vscode from "vscode";
import { createContract } from "./commands/create_contract";

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    "dart-contract-impl-generator.createContract",
    createContract,
  );

  context.subscriptions.push(disposable);
}

export function deactivate() {}
