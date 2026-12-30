import { ApiError } from './errors.js';

export type Input = Record<string, unknown>;

const invalid = (field: string) => new ApiError('invalid_input', 400, `Ye jankari sahi nahi hai: ${field}`);

export function text(input: Input, field: string, max: number, { required = false } = {}) {
  const value = input[field] ?? '';
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) throw invalid(field);
  return value.trim();
}

/** Passwords are taken exactly as typed: spaces are significant. */
export function secret(input: Input, field: string) {
  const value = input[field];
  if (typeof value !== 'string' || !value || value.length > 200) throw invalid(field);
  return value;
}

export function integer(input: Input, field: string, min: number, max: number) {
  const value = input[field];
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max)
    throw invalid(field);
  return value;
}

export function flag(input: Input, field: string) {
  const value = input[field];
  if (typeof value !== 'boolean') throw invalid(field);
  return value;
}

/** Links end up in href attributes, so only https is accepted. */
export function link(input: Input, field: string) {
  const value = text(input, field, 500);
  if (value && !/^https:\/\/\S+$/i.test(value)) throw invalid(field);
  return value;
}

export function phone(input: Input, field: string) {
  const value = text(input, field, 15, { required: true });
  if (!/^\d{10,12}$/.test(value)) throw invalid(field);
  return value;
}

export function list<T>(input: Input, field: string, max: number, read: (item: unknown) => T): T[] {
  const value = input[field] ?? [];
  if (!Array.isArray(value) || value.length > max) throw invalid(field);
  return value.map(read);
}

export const listText = (field: string, max: number) => (item: unknown) =>
  text({ [field]: item }, field, max, { required: true });
export const listLink = (field: string) => (item: unknown) => link({ [field]: item }, field);
