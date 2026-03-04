import * as vscode from 'vscode';
import * as path from 'path';
import { exec } from 'child_process';

export function activate(context: vscode.ExtensionContext) {

    function playErrorSound() {
        const soundPath = path.join(context.extensionPath, 'media', 'faaa.wav');

        const command = `powershell -c (New-Object Media.SoundPlayer '${soundPath}').PlaySync();`;

        exec(command, (error) => {
            if (error) {
                console.error("Error playing sound:", error);
            }
        });
    }

    const disposable = vscode.commands.registerCommand('error-sound-extension.testError', async () => {
        try {
            throw new Error("Client command failed!");
        } catch {
            vscode.window.showErrorMessage("Command failed!");
            playErrorSound();
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}