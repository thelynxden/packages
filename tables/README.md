# tables

Rows of text in columns that line up. Colors from [ansi](https://den.lynxlang.dev/packages/ansi) do not count for the width.

## Install

```sh
den add tables
```

## Use

```java
import { Align, Table } from "tables";

void main()
{
    Table table = new Table(["File", "Size"]).align(1, Align.RIGHT);
    table.row(["main.lynx", "1204"]);
    table.row(["util.lynx", "88"]);
    println(table);
}
```

It prints:

```text
File       Size
---------  ----
main.lynx  1204
util.lynx    88
```

## What is in it

| | |
|---|---|
| `new Table(columns)`, `row(cells)` | Fill it |
| `align(column, side)` | `Align.RIGHT` for numbers |
| `render(styler)`, `toString()` | With and without styled headings |

## License

MIT or Apache 2.0, as you like.
