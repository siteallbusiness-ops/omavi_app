export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type ValueOf<T> = T[keyof T];

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}
