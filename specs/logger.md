# Logger

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **MAY**, and **OPTIONAL** in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/info/rfc2119/).

`Logger` accepts informational, warning, and error messages.

## Interface

```ts
enum LogLevel {
    ERROR = 0,
    WARNING = 1,
    INFO = 2,
}

interface Logger {
    error: (message: string, details?: unknown) => void
    warn: (message: string, details?: unknown) => void
    info: (message: string, details?: unknown) => void
    log: (level: LogLevel, message: string, details?: unknown) => void
}
```

## Requirements

1. `error`, `warn`, `info`, and `log` **MUST** be synchronous and **MUST** return `undefined`.
2. Each method **MUST** accept a string message and an optional details value of any JavaScript type. Omitted details and explicit `undefined` **MUST** have the same effect. Values such as `null`, `false`, `0`, and `''` **MUST** be treated as supplied details.
3. `log` **MUST** accept `LogLevel.ERROR`, `LogLevel.WARNING`, and `LogLevel.INFO`. For the same message and details, each level **SHOULD** have the same effect as the corresponding call to `error`, `warn`, or `info`.
4. An implementation **MAY** discard log records. When it emits a record, it **MUST** preserve the message text and **SHOULD** include a representation of any supplied details. The representation is implementation-defined.

## Conformance

An implementation conforms to this specification when it satisfies the requirements above. `testLoggerContract` checks requirements 1 through 3.
