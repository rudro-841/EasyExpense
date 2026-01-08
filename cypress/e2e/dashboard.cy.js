describe("Expense Dashboard Tests", () => {
  beforeEach(() => {
    cy.visit(
      "http://127.0.0.1:3000/EasyExpense/frontend/dashboard.html?serverWindowId=c4db18ac-ebbf-45d4-b96a-15280883dceb"
    );
  });

  // 1️⃣ Page Load & Header
  it("loads the expense dashboard", () => {
    cy.contains("Expense Dashboard").should("be.visible");
    cy.contains("Log Expense").should("be.visible");
    cy.contains("History").should("be.visible");
  });

  // 2️⃣ Date Display Exists
  it("should display the current date", () => {
    cy.get("#date-display").should("exist");
  });

  // 3️⃣ Add New Expense (Valid Input)
  it("should add a new expense transaction", () => {
    cy.get("#text").type("Lunch");
    cy.get("#amount").type("15.50");
    cy.get("#date-input").type("2026-01-08");
    cy.get("#category").select("Food");

    cy.get("#transaction-form").submit();

    // transaction should appear in history
    cy.get("#list").should("contain.text", "Lunch");
  
  });

  // 4️⃣ Required Field Validation
  it("should not submit form with empty fields", () => {
    cy.get("#transaction-form").submit();

    cy.get("#list").should("contain.text", "No transactions yet");
  });

  // 5️⃣ Update Total Expense After Adding Transaction
  it("should update total expense after adding transaction", () => {
    cy.get("#text").type("Uber");
    cy.get("#amount").type("20");
    cy.get("#date-input").type("2026-01-08");
    cy.get("#category").select("Transport");

    cy.get("#transaction-form").submit();

    cy.get("#total-expense").should("not.contain", "$0.00");
  });

  // 6️⃣ Monthly Analysis Calculation
  it("should update monthly total", () => {
    cy.get("#month-picker").type("2026-01");
    cy.get("#monthly-total").should("exist");
  });

  // 7️⃣ Category Selection
  it("should allow selecting different categories", () => {
    cy.get("#category")
      .select("Entertainment")
      .should("have.value", "Entertainment");
  });

  // 8️⃣ Chart Filter Dropdown
  it("should change chart time filter", () => {
    cy.get("#time-filter").select("weekly").should("have.value", "weekly");
    cy.get("#time-filter").select("monthly").should("have.value", "monthly");
    cy.get("#time-filter").select("all").should("have.value", "all");
  });

  // 9️⃣ Clear All Transactions
  it("should clear all transactions", () => {
    // add transaction first
    cy.get("#text").type("Netflix");
    cy.get("#amount").type("12.99");
    cy.get("#date-input").type("2026-01-08");
    cy.get("#category").select("Entertainment");
    cy.get("#transaction-form").submit();

    // clear history
    cy.get("#clear-btn").click();

    cy.get("#list").should("contain.text", "No transactions yet");
  });

  // 🔟 Logout Button Navigation
  it("should navigate on logout click", () => {
    cy.contains("Logout").click();
    
  });
});
