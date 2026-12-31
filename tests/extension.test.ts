import {after, afterEach, before, beforeEach, describe, it} from 'mocha';
import * as assert from 'assert';
import * as vscode from 'vscode';
import {EOL} from 'node:os';

describe('VSCode complete statement extension test suite', () => {
  let editor: vscode.TextEditor;

  before(async () => {
    const doc: vscode.TextDocument = await vscode.workspace.openTextDocument({
      content: '',
      language: 'plaintext',
    });

    editor = await vscode.window.showTextDocument(doc);

    if (!editor) {
      assert.fail('Editor is not available');
    }
  });

  after(async () => {});

  beforeEach(async () => {});

  afterEach(async () => {
    await vscode.commands.executeCommand('editor.action.selectAll');
    await vscode.commands.executeCommand('deleteLeft');
  });

  it('starts an indented line after a statement by default', async () => {
    assert.strictEqual(vscode.workspace.getConfiguration('complete-statement').get('insertNewline'), true);
    await editor.edit((editBuilder) => {
      editBuilder.insert(new vscode.Position(0, 0), '    run()');
    });

    await vscode.commands.executeCommand('extension.complete-statement');

    assert.strictEqual(editor.document.getText(), `    run();${EOL}    `);
    assert.strictEqual(editor.selection.active.line, 1);
  });

  it('can complete a statement without adding a line or moving down', async () => {
    const config = vscode.workspace.getConfiguration('complete-statement');
    const previous = config.inspect<boolean>('insertNewline')?.globalValue;
    try {
      await config.update('insertNewline', false, vscode.ConfigurationTarget.Global);
      await editor.edit((editBuilder) => {
        editBuilder.insert(new vscode.Position(0, 0), `run()${EOL}next()`);
      });
      editor.selection = new vscode.Selection(0, 2, 0, 2);

      await vscode.commands.executeCommand('extension.complete-statement');
      assert.strictEqual(editor.document.getText(), `run();${EOL}next()`);
      assert.strictEqual(editor.selection.active.line, 0);

      await vscode.commands.executeCommand('extension.complete-statement');
      assert.strictEqual(editor.document.getText(), `run();${EOL}next()`);
      assert.strictEqual(editor.selection.active.line, 0);
    } finally {
      await config.update('insertNewline', previous, vscode.ConfigurationTarget.Global);
    }
  });

  it('it can handle if', async () => {
    await editor.edit((editBuilder) => {
      editBuilder.insert(new vscode.Position(0, 0), 'if ()');
    });

    await vscode.commands.executeCommand('extension.complete-statement');

    let text = editor.document.getText();

    assert.equal(text, `if () {${EOL}    ${EOL}}`, `not expected ${text}`);
  });
});
