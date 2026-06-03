const slugify = require("../index.js");

describe("Test library", () => {
  it("should slugify string entry", () => {
    const input = "Hello World!";
    const expectedOutput = "hello-world";
    expect(slugify(input)).toBe(expectedOutput);
  });

  it("should remove accents", () => {
    const input = "Café au lait";
    const expectedOutput = "cafe-au-lait";
    expect(slugify(input)).toBe(expectedOutput);
  });

  it("should handle multiple non-alphanumeric characters", () => {
    const input = "Hello, World! This is a test.";
    const expectedOutput = "hello-world-this-is-a-test";
    expect(slugify(input)).toBe(expectedOutput);
  });
});
