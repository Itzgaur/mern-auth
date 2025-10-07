import bcrypt from "bcrypt";

export const hashValue = async (
  input: string,
  salt?: number
) => await bcrypt.hash(input, salt || 8);

export const compareValue = async (
  val: string,
  hashedValue: string
) => bcrypt.compare(val, hashedValue).catch(() => false);
