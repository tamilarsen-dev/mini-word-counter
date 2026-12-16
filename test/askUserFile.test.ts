import { expect, test } from "vitest";
import { askUserFile } from "../modules/io.ts";

test("File path and File name should there", () => {
  expect(askUserFile((file) => {})).toBe({ filePath: "", fileName: "" });
});
