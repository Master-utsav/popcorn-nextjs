/** ISO-8601 date string, serialized from java.time.LocalDate (e.g. "2024-05-17"). */
export type ISODateString = string;

/** ISO-8601 date-time string, serialized from java.time.LocalDateTime (e.g. "2024-05-17T10:15:30"). */
export type ISODateTimeString = string;

/** java.math.BigDecimal is serialized by Jackson as a JSON number. */
export type Decimal = number;

/** Makes every property nullable — Java records allow `null` for all reference types. */
export type Nullable<T> = { [K in keyof T]: T[K] | null };
