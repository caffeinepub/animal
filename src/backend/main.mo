import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type AnimalRescueStats = {
    totalAnimalsRescued : Nat;
    totalSoldDonated : Float;
    weeklySoldDonated : Float;
    totalTokensBurned : Nat;
  };

  type RescueStory = {
    animalName : Text;
    storyText : Text;
    status : Text;
    timestamp : Time.Time;
  };

  type Admin = {
    principal : Principal;
  };

  module Admin {
    public func compare(admin1 : Admin, admin2 : Admin) : Order.Order {
      Principal.compare(admin1.principal, admin2.principal);
    }
  };

  let admins = Map.singleton<Principal, Admin>(Principal.fromText("2vxsx-fae"), { principal = Principal.fromText("2vxsx-fae") });

  var stats : AnimalRescueStats = {
    totalAnimalsRescued = 0;
    totalSoldDonated = 0.0;
    weeklySoldDonated = 0.0;
    totalTokensBurned = 0;
  };

  let stories = Map.empty<Nat, RescueStory>();
  var storyId = 0;

  func assertAdmin(caller : Principal) {
    if (not admins.containsKey(caller)) {
      Runtime.trap("401: Unauthorized. Only admins can perform this action. ");
    };
  };

  public shared ({ caller }) func adminAdd(sender : Principal) : async Admin {
    assertAdmin(caller);
    let newAdmin = { principal = sender };
    admins.add(sender, newAdmin);
    newAdmin;
  };

  public query ({ caller }) func adminsList() : async [Admin] {
    admins.values().toArray().sort();
  };

  public query ({ caller }) func statsGet() : async AnimalRescueStats {
    stats;
  };

  public shared ({ caller }) func statsUpdateTotalAnimals(newTotal : Nat) : async Nat {
    assertAdmin(caller);
    stats := {
      stats with
      totalAnimalsRescued = newTotal;
    };
    stats.totalAnimalsRescued;
  };

  public shared ({ caller }) func statsUpdateTotalBurned(newTotal : Nat) : async Nat {
    assertAdmin(caller);
    stats := {
      stats with
      totalTokensBurned = newTotal;
    };
    stats.totalTokensBurned;
  };

  public shared ({ caller }) func statsUpdateTotalDonated(newTotal : Float) : async Float {
    assertAdmin(caller);
    stats := {
      stats with
      totalSoldDonated = newTotal;
    };
    stats.totalSoldDonated;
  };

  public shared ({ caller }) func statsUpdateWeeklyDonated(newWeekly : Float) : async Float {
    assertAdmin(caller);
    stats := {
      stats with
      weeklySoldDonated = newWeekly;
    };
    stats.weeklySoldDonated;
  };

  public query ({ caller }) func storiesGetAll() : async [RescueStory] {
    stories.values().toArray();
  };

  public shared ({ caller }) func storiesAdd(animalName : Text, storyText : Text, status : Text) : async RescueStory {
    assertAdmin(caller);
    let newStory : RescueStory = {
      animalName;
      storyText;
      status;
      timestamp = Time.now();
    };
    storyId += 1;
    stories.add(storyId, newStory);
    newStory;
  };
};
