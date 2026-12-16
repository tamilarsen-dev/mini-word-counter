//objective: a program word counter that can read a file and output the result in txt file
//word counter count a word and show top 10 words frequently appear

import {
  askUserFile,
  readUserFile,
  processWord,
  exportUserFile,
  sortWords,
} from "./modules/io.ts";

let filePath: string;
let fileName: string;

console.log("Welcome to Mini Counter-Words Project");
askUserFile((file) => {
  ((filePath = file.filePath), (fileName = file.fileName));

  const data = readUserFile(filePath);
  const processOut = processWord(data);
  const sortedWords = sortWords(processOut["words"], "asc");
  // console.log(sortedWords, "\n", processOut["wordCounter"]);

  exportUserFile("Arsen", {
    wordCounter: processOut["wordCounter"],
    topWords: sortedWords,
  });
});
