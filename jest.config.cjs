/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  testEnvironment: "node",
  transform: {
    // Transpile only: ts-jest's type-checking language service crashes with
    // TypeScript 5.9 ("Cannot read properties of undefined (reading
    // 'sourceFile')"). Types are checked by `npm run typecheck`.
    "^.+\\.ts$": ["ts-jest", { isolatedModules: true }],
  },
};
