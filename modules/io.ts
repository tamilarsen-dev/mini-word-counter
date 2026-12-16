import path from "node:path";
import fs from "node:fs";
import readLine from "node:readline";
import process from "node:process";

type WordProcessingResult = {
  wordCounter: number;
  topWords: Record<string, number>;
};

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askUserFile(
  cb: (file: { filePath: string; fileName: string }) => void,
) {
  let filePath: string;
  let fileName: string;

  rl.question("File path: ", (answer) => {
    try {
      filePath = answer;
      rl.close();
      fileName = path.win32.basename(filePath);
      cb({ filePath, fileName });
    } catch (e) {
      if (e instanceof Error && "code" in e) {
        const nodeError = e as NodeJS.ErrnoException;
        if (nodeError.code === "ENOENT")
          console.log(`ERR: ${answer} was not found`);
      }
    }
  });
}

function readUserFile(filePath: string): string {
  const result = fs.readFileSync(filePath, "utf-8");
  return result;
}

function processWord(data: string) {
  const cleaning = data
    .replaceAll("\r", "")
    .replaceAll("\n", " ")
    .toLowerCase();
  const result = cleaning.trim().split(" ");

  const wordCounter = result.length;
  const words: Record<string, number> = {};

  result.forEach((val) => {
    if (!words[val]) words[val] = 0;
    ++words[val];
  });

  return {
    wordCounter: wordCounter,
    words: words,
  };
}

function sortWords(
  words: Record<string, number>,
  orderOfSort: "asc" | "dsc" = "asc",
) {
  let orderedData: Record<string, number>;
  if (orderOfSort === "asc") {
    orderedData = Object.fromEntries(
      Object.entries(words).sort(([, a], [, b]) => b - a),
    );
  } else {
    orderedData = Object.fromEntries(
      Object.entries(words).sort(([, a], [, b]) => a - b),
    );
  }
  return orderedData;
}

function formatOutput(data: WordProcessingResult): string {
  let str = "";
  let i = 1;
  str += "Total word: " + data["wordCounter"] + "\n";
  str += "Top 10 frequently appear words:\n";

  for (const [key, value] of Object.entries(data.topWords)) {
    str += `${i}. ${key} -> ${value}\n`;
    ++i;
    if (i > 10) break;
  }

  return str;
}

function exportUserFile(fileName: string, data: WordProcessingResult) {
  let filePath = `D:\\Computer Science\\Mini-Project\\word-counter\\out\\${fileName}.txt`;

  fs.open(filePath, "wx", (err, fd) => {
    if (err) {
      if (err.code === "EEXIST") {
        console.error(`${fileName} already exist, try change name of the file`);
        return;
      }
    }
    fs.writeFileSync(filePath, formatOutput(data), "utf-8");
    fs.close(fd, (err) => {
      if (err) {
        console.log(err.message);
        return;
      }
      console.log(`File save at ${filePath}`);
    });
  });
}

export { askUserFile, readUserFile, processWord, exportUserFile, sortWords };
