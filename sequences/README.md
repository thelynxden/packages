# sequences

What lists need beyond `lynx:collections`. Every function returns something new and leaves its list unchanged.

## Install

```sh
den add sequences
```

## Use

```java
import { List, Map } from "lynx:collections";
import { fold, groupBy, joinText, listOf, range, sortBy, take } from "sequences";

void main()
{
    List<string> words = listOf(["pear", "fig", "apple", "kiwi"]);
    println(joinText(sortBy<string, integer>(words, w -> w.length()), ", "));
    println(joinText(take(sortBy<string, string>(words, w -> w), 2), ", "));

    Map<integer, List<string>> byLength = groupBy<string, integer>(words, w -> w.length());
    println(byLength.get(4)!!.size());
    println(fold<integer, integer>(range(1, 101), 0, (sum, n) -> sum + n));
}
```

It prints:

```text
fig, pear, kiwi, apple
apple, fig
2
5050
```

## What is in it

| | |
|---|---|
| `listOf`, `range`, `zip` | Make lists |
| `any`, `all`, `count`, `find` | Ask about items |
| `fold`, `joinText`, `groupBy` | Combine items |
| `sortBy`, `reversed`, `distinct` | Put them in order |
| `take`, `skip`, `chunks` | Cut them up |

## License

MIT or Apache 2.0, as you like.
