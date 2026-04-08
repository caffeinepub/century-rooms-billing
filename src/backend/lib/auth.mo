import Common "../types/common";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

module {
  // Hardcoded credentials as required
  let ADMIN_USERNAME = "ahsan123";
  let ADMIN_PASSWORD = "ahsan123";
  let EMPLOYEE_USERNAME = "staff1";
  let EMPLOYEE_PASSWORD = "staff12";

  // Simple token generation: username + timestamp
  func makeToken(username : Text, now : Int) : Text {
    username # "_" # now.toText();
  };

  public func login(
    sessions : Map.Map<Text, Common.Session>,
    username : Text,
    password : Text,
  ) : Common.AuthResult {
    let role : ?Common.Role = if (username == ADMIN_USERNAME and password == ADMIN_PASSWORD) {
      ?#admin;
    } else if (username == EMPLOYEE_USERNAME and password == EMPLOYEE_PASSWORD) {
      ?#employee;
    } else {
      null;
    };

    switch (role) {
      case null { #err("Invalid username or password") };
      case (?r) {
        let now = Time.now();
        let token = makeToken(username, now);
        let session : Common.Session = {
          token;
          username;
          role = r;
          createdAt = now;
        };
        sessions.add(token, session);
        #ok({ token; role = r });
      };
    };
  };

  public func logout(sessions : Map.Map<Text, Common.Session>, token : Text) : Bool {
    switch (sessions.get(token)) {
      case null { false };
      case (?_) {
        sessions.remove(token);
        true;
      };
    };
  };

  public func verifySession(sessions : Map.Map<Text, Common.Session>, token : Text) : ?Common.Session {
    sessions.get(token);
  };

  public func requireRole(
    sessions : Map.Map<Text, Common.Session>,
    token : Text,
    requiredRole : Common.Role,
  ) : Common.Session {
    switch (sessions.get(token)) {
      case null { Runtime.trap("Unauthorized: invalid session") };
      case (?session) {
        switch (requiredRole, session.role) {
          case (#admin, #employee) { Runtime.trap("Forbidden: admin access required") };
          case _ { session };
        };
      };
    };
  };
};
