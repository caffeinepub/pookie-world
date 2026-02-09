import Runtime "mo:core/Runtime";

actor {
  public func activateBarettaWorld() : async () {
    Runtime.trap("This is a runtime angle public trap");
  };
};
