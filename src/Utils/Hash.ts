import bcrypt from "bcrypt";

const HashString = (val: string): Promise<string> => {
  try {
    try {
      const hashPassword = bcrypt.hash(val, 10);

      return hashPassword;
    } catch (error) {
      throw error;
    }
  } catch (error) {
    throw error;
  }
};

const VerifyString = (val: string, compare: string): Promise<boolean> => {
  try {
    const isValid = bcrypt.compare(val, compare);

    return isValid;
  } catch (error) {
    throw error;
  }
};

export { HashString, VerifyString };
