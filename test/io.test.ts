import { expect, test, describe, it } from "vitest";
import * as io from "../modules/io.ts";

describe("Set of Edge test and match done definition", () => {
  it("should return empty string", () => {
    expect(io.processWord('""').words).toEqual({});
    expect(io.processWord('" "').words).toEqual({});
  });

  it("should return the string only without trailing spacing, tab and new line", () => {
    expect(io.processWord("Arsen").words).toEqual({ arsen: 1 });
    expect(io.processWord(" Arsen ").words).toEqual({ arsen: 1 });
    expect(io.processWord("A  B").words).toEqual({ a: 1, b: 1 });
    expect(io.processWord("a\tb").words).toEqual({ a: 1, b: 1 });
    expect(io.processWord("Arsen\n\nTamil").words).toEqual({
      arsen: 1,
      tamil: 1,
    });
  });

  it("should return string itself without any punctuation, expect - ", () => {
    expect(io.processWord("Halo, Halo. Halo-HAlo. halo!").words).toEqual({
      halo: 3,
      "halo-halo": 1,
    });
  });

  it("should works with number also", () => {
    expect(io.processWord("12, 13, 10").words).toEqual({ 12: 1, 13: 1, 10: 1 });
  });

  it("should return string with apostrophe", () => {
    expect(io.processWord("Jum'at").words).toEqual({ "jum'at": 1 });
  });

  it("should count into two different word", () => {
    expect(io.processWord("a - b").words).toEqual({ a: 1, b: 1 });
  });

  it("should not count emoji", () => {
    expect(io.processWord("halo 😀").words).toEqual({ halo: 1 });
  });

  it("should count as 2 words", () => {
    expect(io.processWord("constructor constructor").words).toEqual({
      constructor: 2,
    });
  });
});
