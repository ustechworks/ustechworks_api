import crypto from "crypto";

const Unique = (): string => {
  return crypto.randomBytes(8).toString("hex");
};

export default Unique;
