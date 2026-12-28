# Sujay K, personal site

**Question it. Break it. Build it better.**

A portfolio drawn by a swarm. A portrait breaks into thousands of grains, the grains become a guide called Asta, and 24 agents carry every section into place. Click Asta, click anything on the page, and ask about it.

No framework and no packages. You only need Node 20 or newer.

## Run it

```bash
git clone https://github.com/sk101-art/port && cd port
npm run dev
```

Open http://localhost:3000. Without keys, Asta answers straight from the notes. With keys, he holds a real conversation.

```bash
cp .env.example .env    # then put your Gemini keys in .env
npm test                # builds the site and runs every check
```

## Put it online with Vercel

1. In Vercel, choose **Add New > Project** and import this repository. The build settings are already in `vercel.json`.
2. Under **Settings > Environment Variables**, add `GEMINI_API_KEY_1`, `GEMINI_API_KEY_2` and `GEMINI_API_KEY_3`.
3. Deploy. If you use your own domain, also set `SITE_URL` so shared links show the right picture.

Keys live only in Vercel or in your local `.env`, which Git ignores. Never put one in the code.

## Where things are

| Folder | What it holds |
| --- | --- |
| `knowledge/*.md` | Facts, one file per tab of the site |
| `knowledge/projects/*.json` | Facts for each project at all three levels. The page is built from these too |
| `knowledge/answers/*.md` | Ready answers to questions people really ask |
| `knowledge/voice.md` | How the guide talks, and the shape of each kind of reply |
| `src/guides/` | The guides: what each one looks like and how he moves |
| `site.config.json` | Which guide is on the site |
| `src/js/` | The page, in the order it runs |
| `src/shared/asta-brain.js` | How the guide thinks. The page and the server share it |
| `api/asta.js` | The only part that talks to Gemini |
| `tests/` | Checks for facts, thinking, keys and guides |

`api/_brain.js` and `dist/` are made by the build. Edit the files above instead.

## Change the guide

Put his folder name in `site.config.json`, or try one without changing anything:

```bash
GUIDE=hawk npm run dev
```

To make your own, see [src/guides/README.md](src/guides/README.md).

## Teach him something new

Add a fact to the right file in `knowledge/`, and if people ask about it often, a ready answer:

```
Q: What is App of the Week? Why did he start it?
A: One short answer, in plain words.
```

Put different ways of asking on the same `Q:` line. Then run `npm test`. It fails if a ready answer uses a number that is not in the facts, or if something private slipped in.

## How an answer is made

1. **Understand.** Work out what kind of question it is (why, how, compare, proof, doubt and so on), and whether it follows from the last one.
2. **Open the right notes.** Only the tabs and projects the question needs, plus the closest ready answers.
3. **Answer.** Gemini replies in the shape and voice set in `voice.md`.
4. **Check.** Plain code removes any sentence with a number or link that is not in the notes.
5. **Remember.** Finished answers are kept, so a repeated question costs nothing.

If a key is busy it rests and the next one takes over. If all of them are busy on the main model, a lighter model is tried, and after that the notes answer by themselves. Google counts free limits per project, so three keys from one project share one limit.
