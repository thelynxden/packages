# csv

Reads and writes CSV as RFC 4180 describes it: quotes, separators and line breaks inside fields, and problems that name their line.

## Install

```sh
den add csv
```

## Use

```java
import { List, Map } from "lynx:collections";
import { parse, parseRecords } from "csv";

void main()
{
    for (Map<string, string> person : parseRecords("name,born\nAda,1815\n\"Hopper, Grace\",1906\n").value())
    {
        println((person.get("name") ?? "") + " was born in " + (person.get("born") ?? ""));
    }
    println(parse("a,b\n\"c").error());
}
```

It prints:

```text
Ada was born in 1815
Hopper, Grace was born in 1906
line 2: the quote is never closed
```

## What is in it

| | |
|---|---|
| `parse(text)`, `parse(text, separator)` | Rows of fields |
| `parseRecords(text)` | One map for each row, by column name |
| `write(rows)` | CSV text that `parse` reads back |

## License

MIT or Apache 2.0, as you like.
