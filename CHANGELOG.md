# Change Log

## Unreleased

- Add `complete-statement.insertNewline` to keep the cursor on the current line when set to `false`.
- Register the existing `complete-statement.allman` setting under its documented name.

## 0.4.0

- Fix an issue that complete statement will move down one extra line when the cursor is at the end of the line.
- Supports two new keywords: loop & fn (used in Rust).
- Publish to open-vsx.org

## 0.3.0

- Create a new line after completion and move the cursor down.

## 0.2.0

- Support functions in more languages such as Swift, Kotlin, Go, Scala, C.
- Support class, interface, object.
- Insert a blank line on a line already ending with ';'.
- Press `ctrl+;` again to move cursor to next line for complex structure.
- Support Allman style.
- Migrate vscode engine from 1.4 to 1.31

## 0.1.0

- Migrate to TypeScript 2.
- Target: es5 -> es6.
- Complete JavaScript object notation.

## 0.0.2016

Fix wrong urls in package.json.

## 0.0.0 

Initial release
