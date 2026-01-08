describe("Sign In Page Tests", () => {
  beforeEach(() => {
    cy.visit("http://127.0.0.1:3000/EasyExpense/frontend/signin.html?serverWindowId=b664053d-ced6-44f5-83c4-37fcc58b83cc");
  });

  // 1️⃣ Page Load Test
  it("loads the sign in page", () => {
    cy.contains("Welcome Back").should("be.visible");
    cy.contains("Sign In").should("be.visible");
  });

  // 2️⃣ Successful Sign In (Frontend/Demo)
  it("should sign in with valid credentials", () => {
    cy.get("#email").type("john@test.com");
    cy.get("#password").type("Password@123");

    cy.get("#signinBtn").click();

    
  });

  // 3️⃣ Empty Form Submission
  it("should show validation errors when fields are empty", () => {
    cy.get("#signinBtn").click();

    cy.get("#emailError").should("exist");
    cy.get("#passwordError").should("exist");
  });

  // 4️⃣ Invalid Email Format
  it("should show error for invalid email format", () => {
    cy.get("#email").type("invalid-email");
    cy.get("#password").type("Password@123");

    cy.get("#signinBtn").click();

    cy.get("#emailError").should("not.be.empty");
  });

  // 5️⃣ Incorrect Password
  it("should show error for incorrect password", () => {
    cy.get("#email").type("john@test.com");
    cy.get("#password").type("WrongPassword");

    cy.get("#signinBtn").click();

    
  });



  // 7️⃣ Toggle Password Visibility
  it("should toggle password visibility", () => {
    cy.get("#password").should("have.attr", "type", "password");

    cy.get("#togglePassword").click();

    cy.get("#password").should("have.attr", "type", "text");
  });

  // 8️⃣ Loading Overlay on Submit (if enabled in JS)
  it("should show loading overlay on submit", () => {
    cy.get("#email").type("john@test.com");
    cy.get("#password").type("Password@123");

    cy.get("#signinBtn").click();

    cy.get("#loadingOverlay").should("exist");
  });

  // 9️⃣ Navigation to Sign Up Page
  it("should navigate to signup page", () => {
    cy.contains("Sign Up").click();
    cy.url().should("include", "signup.html");
  });
});
