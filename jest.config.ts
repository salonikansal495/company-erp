import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  verbose: true,
  clearMocks: true,
  roots: ["<rootDir>/src/tests"], // ✅ fix path
  testMatch: ["**/*.test.ts"], // all *.test.ts inside that folder
};

export default config;
