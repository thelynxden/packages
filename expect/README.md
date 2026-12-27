# expect

Checks for tests that read like a sentence. They work with `@Test` and `den test`, next to the ones from `lynx:testing`.

## Install

```sh
den add expect
```

## Use

```java
import { AssertionException } from "lynx:testing";
import { expect, expectNear, expectThrows } from "expect";

void main()
{
    expect(2 + 2).toBe(4).toSatisfy("an even number", n -> n % 2 == 0);
    expectNear(0.1 + 0.2, 0.3, 0.000001);
    expectThrows("too long", () -> { throw new InvalidStateException("the name is too long"); });

    try
    {
        expect("one\ntwo").toBe("one\n2");
    }
    catch (AssertionException problem)
    {
        println(problem.message);
    }
}
```

It prints:

```text
line 2 differs
  expected: 2
  actual:   two
```

## What is in it

| | |
|---|---|
| `expect(value)` with `toBe`, `notToBe`, `toSatisfy` | Any value |
| `expectItems(list, items)` | Names the first item that differs |
| `expectContains(text, part)` | Text |
| `expectNear(actual, expected, tolerance)` | Rounded numbers |
| `expectThrows(part, code)` | An exception, and what its message says |

## License

MIT or Apache 2.0, as you like.
