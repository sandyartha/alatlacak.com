module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // Use a dedicated tsconfig for tests so Jest types don't leak into app
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tests/tsconfig.json',
    },
  },
  roots: ['<rootDir>/tests'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};
