import { checkValidData } from "./util/validate";

test("accepts a valid email and password", () => {
  expect(checkValidData("user@example.com", "Password1")).toBeNull();
});

test("rejects a bad email", () => {
  expect(checkValidData("not-an-email", "Password1")).toBe(
    "Email ID is not valid"
  );
});

test("rejects a weak password", () => {
  expect(checkValidData("user@example.com", "weak")).toBe(
    "Password is not valid"
  );
});
