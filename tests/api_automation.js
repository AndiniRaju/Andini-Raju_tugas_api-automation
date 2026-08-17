import { describe, it } from 'mocha';
import { expect } from 'chai';

let token;
const BASE_URL = "https://belajar-bareng.onrender.com/api";

describe("API Automation - Belajar Bareng", function () {
  this.timeout(10000);

  it("GET /users - Get all users", async function () {
    const loginRes = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "admin" })
    });
    const loginData = await loginRes.json();
    token = loginData.token;

    const response = await fetch(`${BASE_URL}/users`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();

    expect(response.status).to.equal(200);
    expect(data).to.have.property('users');
    expect(data.users).to.be.an('array');
  });

  it("POST /login - Valid Login Positive Case", async function () {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "admin" })
    });
    const data = await response.json();
    expect(response.status).to.equal(200);
    expect(data.message).to.eql("Login successful");
  });

  it("POST /login - Invalid Login Negative Case", async function () {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "salah123" })
    });
    const data = await response.json();

    expect(response.status).to.equal(401);
    expect(data.message).to.eql("Invalid username or password!");
  });
});