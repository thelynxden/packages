# logging

Messages with a level and fields, sent to the console, a file, or an output of your own. One message is always one line, whatever is in it.

## Install

```sh
den add logging
```

## Use

```java
import { Styler } from "ansi";
import { ConsoleOutput, Level, Logger, field } from "logging";

void main()
{
    // Without the styler, ConsoleOutput uses colors unless NO_COLOR is set
    Logger log = new Logger("server", Level.INFO).to(new ConsoleOutput(new Styler(false)));
    log.info("started", [field("port", 8080)]);
    log.debug("not shown");

    Logger request = log.with([field("request", 7)]);
    request.warn("slow answer", [field("path", "/a b")]);
}
```

It prints:

```text
INFO  server: started port=8080
WARN  server: slow answer request=7 path="/a b"
```

## What is in it

| | |
|---|---|
| `debug`, `info`, `warn`, `error` | Send a message, with or without fields |
| `with(fields)` | A logger that adds fields to everything |
| `isOn(level)` | Skip work that is only for a message |
| `ConsoleOutput`, `FileOutput`, `MemoryOutput` | Where messages go; implement `Output` for more |

## License

MIT or Apache 2.0, as you like.
