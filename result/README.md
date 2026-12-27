# result

Failures as values. Return a `Result` when failing is normal, such as reading what somebody typed, and the caller decides what to do. Keep exceptions for what should not happen.

## Install

```sh
den add result
```

## Use

```java
import { parseInteger } from "lynx:strings";
import { Result, attempt, failure, ok } from "result";

Result<integer> readPort(string text)
{
    return attempt<integer>(() -> parseInteger(text))
        .context("not a number")
        .then<integer>(n -> n > 0 && n < 65536 ? ok(n) : failure<integer>(n + " is not a port"));
}

void main()
{
    println(readPort("8080").value());
    println(readPort("70000").error());
    println(readPort("web").orElse(80));
}
```

It prints:

```text
8080
70000 is not a port
80
```

## What is in it

| | |
|---|---|
| `ok(value)`, `failure<T>(message)` | Create one |
| `attempt<T>(code)` | Turns an exception into a failure |
| `isOk()`, `value()`, `error()`, `orElse(fallback)` | Look inside |
| `map`, `then`, `context` | Go on with a success, or keep the failure |

## License

MIT or Apache 2.0, as you like.
