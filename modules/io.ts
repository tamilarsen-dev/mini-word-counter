import path from "node:path";
import fs, { type ReadFileSyncOptionsWithStringEncoding } from "node:fs";
import readLine from "node:readline";
import process from "node:process";

type WordProcessingResult = {
  wordCounter: number;
  topWords: [string, number][];
};

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let _fileName = "";

function askUserFile(
  cb: (file: { filePath: string; fileName: string }) => void,
) {
  let filePath: string;
  let fileName: string;

  rl.question("File path: ", (answer) => {
    try {
      filePath = answer;
      rl.close();
      _fileName = path.win32.basename(filePath);
      fileName = path.parse(filePath).name;
      cb({ filePath, fileName });
    } catch (e) {
      process.exitCode = 1;
      if (e instanceof Error && "code" in e) {
        const nodeError = e as NodeJS.ErrnoException;
        if (nodeError.code === "ENOENT")
          console.error(`ERR: File with name "${answer}" was not found`);
        else if (nodeError.code === "EISDIR") {
          console.error(`ERR: File path not directory path`);
        } else {
          console.error(`ERR: Something went wrong`);
        }
      } else {
        console.error(`ERR: Something went wrong`);
      }
    }
  });
}

function readUserFile(
  filePath: string,
  formatFile: ReadFileSyncOptionsWithStringEncoding | BufferEncoding,
): string {
  const result = fs.readFileSync(filePath, formatFile);
  return result;
}

function processWord(data: string) {
  const cleaning = data
    .toLowerCase()
    .replaceAll(
      /[^\p{L}\p{N}'`‘’-]|(?<![\p{L}\p{N}])['`‘’-]|['`‘’-](?![\p{L}\p{N}])/gu,
      " ",
    )
    .split(" ")
    .filter(Boolean);

  const wordCounter = cleaning.length;
  const words: Record<string, number> = Object.create(null);

  cleaning.forEach((val) => {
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
  orderOfSort: "asc" | "desc" = "desc",
): [string, number][] {
  let orderedData = Object.entries(words);
  if (orderOfSort === "asc") {
    orderedData = Object.entries(words).sort(([, a], [, b]) => a - b);
  } else {
    orderedData = Object.entries(words).sort(([, a], [, b]) => b - a);
  }
  return orderedData;
}

function formatOutput(data: WordProcessingResult): string {
  let str = "";
  let i = 1;

  str += "Total Words: " + data["wordCounter"] + "\n\n";
  str += "Top 10 Most Frequent Words:\n\n";

  for (const [key, value] of data["topWords"]) {
    str += `${i}. ${key} -> ${value}\n`;
    if (i === 10) break;
    ++i;
  }

  return str;
}

function exportUserFile(fileName: string, data: WordProcessingResult) {
  let outputPath = path.join(process.cwd(), "output");
  fs.mkdirSync(outputPath, { recursive: true });

  let filePath = path.join(outputPath, `${fileName}.txt`);

  let str = "";
  str += "========== WORD COUNTER REPORT ==========\n\n";
  str += `File: ${_fileName}\n\n`;
  str += formatOutput(data);
  str += "=========================================";

  fs.open(filePath, "wx", (err, fd) => {
    if (err) {
      if (err.code === "EEXIST") {
        console.error(`${fileName} already exist, try change name of the file`);
      } else {
        console.error(`ERR: Cannot save file (${err.code})`);
      }
      process.exitCode = 1;
      return;
    }
    fs.writeFileSync(filePath, str, "utf8");
    fs.close(fd, (err) => {
      if (err) {
        console.error(err.message);
        return;
      }
      console.log(`File save at ${filePath}`);
    });
  });
}

export {
  askUserFile,
  readUserFile,
  processWord,
  exportUserFile,
  sortWords,
  formatOutput,
};
