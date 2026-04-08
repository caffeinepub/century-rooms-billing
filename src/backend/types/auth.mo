module {
  // Re-exports auth-specific types (core types are in common.mo)
  public type LoginRequest = {
    username : Text;
    password : Text;
  };
};
