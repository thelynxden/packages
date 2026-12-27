# arguments

Describe the options of a program once. It reads them, writes the help, and suggests the option that somebody meant.

## Install

```sh
den add arguments
```

## Use

```java
import { Arguments, Parsed } from "arguments";
import { Result } from "result";

void main()
{
    Arguments accepted = new Arguments("greet <name>", "Greets somebody.")
        .option("times", "t", "count", "How often to greet")
        .flag("loud", "l", "Use capital letters");

    // A real program passes the parameter of main
    Result<Parsed> result = accepted.parse(["Ada", "--times", "2", "-l"]);
    Parsed typed = result.value();
    string name = typed.others().get(0);
    for (integer i = 0; i < typed.number("times", 1).value(); i++)
    {
        println("Hello " + (typed.has("loud") ? name.toUpperCase() : name));
    }
    println(accepted.parse(["--tims", "2"]).error());
    println(accepted.help());
}
```

It prints:

```text
Hello ADA
Hello ADA
there is no option --tims; did you mean --times?
Usage: greet <name> [options]

Greets somebody.

Options:
  -t, --times <count>  How often to greet
  -l, --loud           Use capital letters
```

## What is in it

It understands `--name value`, `--name=value`, `--flag`, `-n value` and `-f`. After `--`, everything is an ordinary argument.

## License

MIT or Apache 2.0, as you like.
