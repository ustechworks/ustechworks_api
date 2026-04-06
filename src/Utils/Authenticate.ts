const Authenticate = <T>(data: T) => {
  if (!data) throw new Error("Unauthorized");
};

export default Authenticate;
