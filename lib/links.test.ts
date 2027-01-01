import test from "node:test";
import assert from "node:assert/strict";
import { signupUrl } from "./links.ts";

test("sign up lands on the closed-registration page", () => {
  assert.equal(signupUrl(), "/login");
});
