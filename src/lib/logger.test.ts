import test from "node:test";
import assert from "node:assert/strict";
import { logger } from "./logger.ts";

test("logger utility - info should be a function", () => {
  assert.strictEqual(typeof logger.info, "function");
});

test("logger utility - warn should be a function", () => {
  assert.strictEqual(typeof logger.warn, "function");
});

test("logger utility - error should be a function", () => {
  assert.strictEqual(typeof logger.error, "function");
});

test("logger utility - debug should be a function", () => {
  assert.strictEqual(typeof logger.debug, "function");
});

test("logger utility - calling logger methods should not throw", () => {
  logger.info("test info");
  logger.warn("test warn");
  logger.error("test error");
  logger.debug("test debug");
});
