/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^@shmarden-utils/(.*)$": "<rootDir>/../shmarden-utils/src/$1",
  },
  testMatch: ["**/tests/**/*.test.tsx", "**/tests/**/*.test.ts"],
  transform: {
    "^.+\\.(ts|tsx)$": ["babel-jest", { presets: ["next/babel"] }],
  },
};

module.exports = config;
