import Common "../types/common";
import AuthLib "../lib/auth";
import Map "mo:core/Map";

mixin (sessions : Map.Map<Text, Common.Session>) {

  public func login(username : Text, password : Text) : async Common.AuthResult {
    AuthLib.login(sessions, username, password);
  };

  public func logout(token : Text) : async Bool {
    AuthLib.logout(sessions, token);
  };

  public func verifySession(token : Text) : async ?Common.Session {
    AuthLib.verifySession(sessions, token);
  };
};
