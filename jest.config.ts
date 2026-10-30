import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  rootDir: ".",
  testMatch: ["**/__tests__/**/*.test.ts", "**/__tests__/**/*.test.tsx"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          // Use a relaxed config for tests
          strict: true,
          esModuleInterop: true,
          jsx: "react-jsx",
          moduleResolution: "bundler",
          paths: {
            "@/*": ["./src/*"],
          },
        },
      },
    ],
  },
  clearMocks: true,
  restoreMocks: true,
};

export default config;
