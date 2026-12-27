# semver

Semantic versions as [semver.org](https://semver.org) defines them, and ranges of them.

## Install

```sh
den add semver
```

## Use

```java
import { List } from "lynx:collections";
import { Range, Version, highest, parse, parseRange } from "semver";

void main()
{
    Version version = parse("1.4.0").value();
    println(version.nextMinor());
    println(version.compareTo(parse("1.10.0").value()));
    println(parse("1.4").error());

    Range range = parseRange("^1.2.0").value();
    List<Version> versions = new List<Version>();
    for (string text : ["1.1.0", "1.9.0", "2.0.0"])
    {
        versions.add(parse(text).value());
    }
    println(highest(versions, range)?.toString() ?? "none");
}
```

It prints:

```text
1.5.0
-1
`1.4` is not a version like 1.2.3
1.9.0
```

## What is in it

| Range | Accepts |
|---|---|
| `1.2.3` | Exactly this version |
| `>=1.2.0 <2.0.0` | What fits every part; also `>` and `<=` |
| `^1.2.3` | Up to the next version that may break users |
| `~1.2.3` | Only newer fixes |
| `*` | Every finished version |

A prerelease is only accepted by a range that names a prerelease of the same version.

## License

MIT or Apache 2.0, as you like.
