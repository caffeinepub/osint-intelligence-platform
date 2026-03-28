import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Int "mo:core/Int";

actor {
  type InvestigationId = Nat;
  type ReportId = Nat;

  type Investigation = {
    title : Text;
    notes : Text;
    target : Text;
    createdAt : Time.Time;
  };

  type Report = {
    moduleName : Text;
    queryString : Text;
    resultSummary : Text;
    createdAt : Time.Time;
  };

  type QueryHistory = {
    moduleName : Text;
    queryText : Text;
    timestamp : Time.Time;
  };

  module Investigation {
    public func compare(inv1 : Investigation, inv2 : Investigation) : Order.Order {
      Int.compare(inv2.createdAt, inv1.createdAt);
    };
  };

  module Report {
    public func compare(rep1 : Report, rep2 : Report) : Order.Order {
      Int.compare(rep2.createdAt, rep1.createdAt);
    };
  };

  let investigations = Map.empty<InvestigationId, Investigation>();
  let reports = Map.empty<ReportId, Report>();
  let queryHistory = Map.empty<Nat, QueryHistory>();

  var investigationIdCounter = 0;
  var reportIdCounter = 0;
  var queryHistoryCounter = 0;

  public shared ({ caller }) func createInvestigation(title : Text, notes : Text, target : Text) : async InvestigationId {
    investigationIdCounter += 1;
    let investigation : Investigation = {
      title;
      notes;
      target;
      createdAt = Time.now();
    };
    investigations.add(investigationIdCounter, investigation);
    investigationIdCounter;
  };

  public query ({ caller }) func getInvestigation(id : InvestigationId) : async Investigation {
    switch (investigations.get(id)) {
      case (null) { Runtime.trap("Investigation not found") };
      case (?inv) { inv };
    };
  };

  public shared ({ caller }) func updateInvestigation(id : InvestigationId, title : Text, notes : Text, target : Text) : async () {
    switch (investigations.get(id)) {
      case (null) { Runtime.trap("Investigation not found") };
      case (?existing) {
        let updated : Investigation = {
          title;
          notes;
          target;
          createdAt = existing.createdAt;
        };
        investigations.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteInvestigation(id : InvestigationId) : async () {
    if (not investigations.containsKey(id)) {
      Runtime.trap("Investigation not found");
    };
    investigations.remove(id);
  };

  public query ({ caller }) func getAllInvestigations() : async [Investigation] {
    investigations.values().toArray().sort();
  };

  public shared ({ caller }) func createReport(moduleName : Text, queryString : Text, resultSummary : Text) : async ReportId {
    reportIdCounter += 1;
    let report : Report = {
      moduleName;
      queryString;
      resultSummary;
      createdAt = Time.now();
    };
    reports.add(reportIdCounter, report);
    reportIdCounter;
  };

  public query ({ caller }) func getReport(id : ReportId) : async Report {
    switch (reports.get(id)) {
      case (null) { Runtime.trap("Report not found") };
      case (?rep) { rep };
    };
  };

  public shared ({ caller }) func updateReport(id : ReportId, moduleName : Text, queryString : Text, resultSummary : Text) : async () {
    switch (reports.get(id)) {
      case (null) { Runtime.trap("Report not found") };
      case (?existing) {
        let updated : Report = {
          moduleName;
          queryString;
          resultSummary;
          createdAt = existing.createdAt;
        };
        reports.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteReport(id : ReportId) : async () {
    if (not reports.containsKey(id)) {
      Runtime.trap("Report not found");
    };
    reports.remove(id);
  };

  public query ({ caller }) func getAllReports() : async [Report] {
    reports.values().toArray().sort();
  };

  public shared ({ caller }) func addQueryHistory(moduleName : Text, queryText : Text) : async () {
    queryHistoryCounter += 1;
    let history : QueryHistory = {
      moduleName;
      queryText;
      timestamp = Time.now();
    };
    queryHistory.add(queryHistoryCounter, history);
  };

  public query ({ caller }) func getAllQueryHistory() : async [QueryHistory] {
    queryHistory.values().toArray();
  };
};
