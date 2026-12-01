module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/src"],
  testMatch: ["**/?(*.)+(spec|test).[jt]s?(x)"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  modulePaths: ["<rootDir>/src"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/test/styleMock.cjs",
    "\\.(jpg|jpeg|png|gif|webp|avif|svg|ico|bmp|woff2?|ttf|eot|mp[34])$":
      "<rootDir>/test/fileMock.cjs",
  },
  clearMocks: true,
  resetMocks: true,
};
