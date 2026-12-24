# Word Counter

A small command-line program that reads a plain text file (UTF-8), counts its words, and saves a report as a `.txt` file. The report shows the total number of words and the 10 most frequent words.

I built this project to practice problem solving with TypeScript and Node.js.

## Example

Input file: [`data/sample.txt`](data/sample.txt)

Report, saved as `output/sample.txt`:

```txt
========== WORD COUNTER REPORT ==========

File: sample.txt

Total Words: 130

Top 10 Most Frequent Words:

1. programming -> 9
2. and -> 7
3. code -> 6
4. is -> 5
5. a -> 4
6. bugs -> 4
7. the -> 3
8. programmer -> 3
9. problem -> 3
10. solving -> 3
=========================================
```

## Run

Requires Node.js 22.18 or newer, because the program runs TypeScript files directly.

```bash
npm install
node index.ts
```

Then enter the path of a text file, for example `data/sample.txt`.

Run the tests:

```bash
npm test
```

## How it works

1. Ask for a file path in the terminal and read the whole file.
2. Change the text to lowercase and replace every character that is not part of a word with a space.
3. Split the text into words and count each one.
4. Sort the words from most to least frequent.
5. Save the report in the `output` folder.

## What counts as a word

- A word is a sequence of letters and/or numbers. `Halo` and `halo` are the same word.
- Punctuation at the start or end of a word is removed: `halo!` becomes `halo`.
- Apostrophes and hyphens inside a word are kept: `jum'at` and `buku-buku` are one word each.
- Emoji are ignored.

## Decisions

- **One regex instead of many `replaceAll` calls.** The regex describes which characters are allowed, so I do not have to list every character to remove.
- **`Object.create(null)` instead of `{}`.** A normal object inherits properties such as `constructor`, which gave a wrong count for the word "constructor".
- **An array of `[word, count]` pairs for the sorted result.** JavaScript objects always put integer-like keys such as `"10"` first, so an object cannot keep my sort order.
- **Callbacks instead of async/await.** I had not learned async JavaScript yet when I wrote this.

## Limitations

- Symbols are not part of a word, so `C++` is counted as `c` and `3.14` as `3` and `14`.
- An existing report is never overwritten. Delete or rename the old one first.
- The whole file is loaded into memory, so very large files are not supported.

## What I learned

- Reading terminal input in Node.js is non-blocking, so the rest of the program has to wait for the answer in a callback.
- How `Object.entries`, `Object.keys`, `Object.values`, and `sort` behave.
- How to work with files and paths using `fs`, `path`, and `readline`.

## Next steps

- Replace the callbacks with async/await.
- Rename the report automatically when the file name already exists.
- Support more output formats.
