import {
  askUserFile,
  readUserFile,
  processWord,
  exportUserFile,
  sortWords,
} from "./modules/io.ts";

let filePath: string;
let fileName: string;

console.log("Welcome to Mini Counter-Words");
askUserFile((file) => {
  ((filePath = file.filePath), (fileName = file.fileName));

  const data = readUserFile(filePath, "utf-8");
  const processOut = processWord(data);
  const sortedWords = sortWords(processOut["words"], "desc");

  exportUserFile(`${fileName}`, {
    wordCounter: processOut["wordCounter"],
    topWords: sortedWords,
  });
});
