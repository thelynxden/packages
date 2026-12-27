# Packages by Team Lynx

Small packages that work together, for building other packages and programs in [Lynx](https://lynxlang.dev). Find them on [den.lynxlang.dev](https://den.lynxlang.dev/teams/lynx).

| Package | What it does | Builds on |
|---|---|---|
| [result](result) | Failures as values, for errors that a caller should handle | - |
| [sequences](sequences) | Sort, group, reduce and combine lists | - |
| [text](text) | Change case, wrap, indent, shorten and compare text | - |
| [ansi](ansi) | Terminal colors and styles that respect NO_COLOR | - |
| [semver](semver) | Read, compare and match semantic versions | result |
| [csv](csv) | Read and write CSV | result |
| [tables](tables) | Line up rows of text for a terminal | ansi |
| [arguments](arguments) | Read command-line options and write the help for them | result, text |
| [logging](logging) | Log messages with levels, fields and your own outputs | ansi |
| [expect](expect) | Readable checks for tests, with useful messages | - |

## How they fit together

- **Failures that a caller should handle** are a `Result` from `result`. Mistakes in the program are exceptions.
- **Colors** come from one `Styler` from `ansi`, which respects `NO_COLOR`.
- **Nothing is changed behind your back**: functions return new lists and text.
- **Everything exported has documentation**, which editors show.

## Working on them

You need Node.js 22, and `den` and `lynxc` on your PATH (or their paths in `DEN` and `LYNXC`).

```sh
node scripts/packages.mjs check
```

This formats nothing, but checks everything: the format, the tests in `src/<name>_test.lynx`, and that the program in each README prints what the README says. Packages are tested against the others in this repository, not the published ones.

## Publishing

Raise `Version` in the package's `lynx.yaml` and push to `main`. The [workflow](.github/workflows/packages.yml) publishes every version that the registry does not have, as Team Lynx. When a package changes without a new version, it fails: published versions never change.

A new package is a folder with a `lynx.yaml`, a `README.md`, `src/main.lynx` and `src/<name>_test.lynx`.

It needs one secret, `LYNX_REGISTRY_TOKEN`, from [den-admin](https://github.com/thelynxden/registry/tree/main/admin):

```sh
den-admin create-token team:lynx packages
gh secret set LYNX_REGISTRY_TOKEN -R thelynxden/packages
```

## License

MIT or Apache 2.0, as you like.
