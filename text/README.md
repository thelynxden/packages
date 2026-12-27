# text

Words, lines and names. Widths count characters, not bytes. As in `lynx:strings`, letters outside ASCII keep their case.

## Install

```sh
den add text
```

## Use

```java
import { List } from "lynx:collections";
import { closest, kebabCase, pascalCase, plural, truncate, wrap } from "text";

void main()
{
    println(kebabCase("parseHTTPHeader"));
    println(pascalCase("user_name"));
    println(wrap("The quick brown fox jumps over the lazy dog", 20));
    println(truncate("A very long title", 10));
    println(plural(3, "file", "files"));

    List<string> commands = new List<string>();
    commands.add("build");
    commands.add("publish");
    println(closest("biuld", commands) ?? "no idea");
}
```

It prints:

```text
parse-http-header
UserName
The quick brown fox
jumps over the lazy
dog
A very ...
3 files
build
```

## What is in it

| | |
|---|---|
| `camelCase`, `pascalCase`, `snakeCase`, `kebabCase`, `words` | Names in any style |
| `lines`, `indent`, `wrap` | Lines |
| `truncate`, `capitalize`, `slug`, `plural`, `isBlank`, `characters` | Small changes and questions |
| `distance`, `closest` | "Did you mean" |

## License

MIT or Apache 2.0, as you like.
