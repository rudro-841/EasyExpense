describe("Signup Page Tests", () => {
  beforeEach(() => {
    cy.visit("http://127.0.0.1:3000/EasyExpense/frontend/signup.html");
  });

  it("loads the signup page", () => {
    cy.contains("Create Account").should("be.visible");
  });

  it("should create an account with valid details", () => {
    cy.get("#name").type("John Doe");
    cy.get("#email").type(`john${Date.now()}@test.com`);
    cy.get("#password").type("Password@123");
    cy.get("#confirmPassword").type("Password@123");

    cy.get("#signupBtn").click();
  });
});
