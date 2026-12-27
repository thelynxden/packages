# ansi

Terminal colors. Ask for a `Styler` once and pass it to whatever prints, so that one decision covers the whole program.

## Install

```sh
den add ansi
```

## Use

```java
import { Styler, plain, styler, width } from "ansi";

void main()
{
    // Off with NO_COLOR or TERM=dumb, on with CLICOLOR_FORCE, and otherwise as you say
    Styler style = styler(false);
    println(style.bold(style.green("done")) + " in 2 s");

    string red = new Styler(true).red("error");
    println(width(red));
    println(plain(red));
}
```

It prints:

```text
done in 2 s
5
error
```

## What is in it

| | |
|---|---|
| `styler(fallback)`, `new Styler(on)` | Create one |
| `bold`, `dim`, `underline` | Styles |
| `red`, `green`, `yellow`, `blue`, `cyan`, `gray`, `color` | Colors |
| `plain`, `width` | Text as people see it |

Lynx cannot tell yet whether the output is a terminal, so `styler` takes your answer as a fallback.

## License

MIT or Apache 2.0, as you like.
