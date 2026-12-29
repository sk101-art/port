# Guides

Each folder is one guide. The rest of the site never needs to change.

```
src/guides/my-guide/
  guide.json    his name, size and introduction
  body.js       how he is painted and how he moves
```

The quickest start is to copy the closest folder:

```bash
cp -r src/guides/hawk src/guides/my-guide
GUIDE=my-guide npm run dev
```

When you are happy, put `"guide": "my-guide"` in `site.config.json`.

## guide.json

| Setting | Meaning |
| --- | --- |
| `name` | What visitors call him. Buttons, tour and answers all follow it |
| `about` | A few words for the page description |
| `hello` | One or two sentences about himself, after "I'm ..." |
| `grains` | How many grains his body uses, at most 5000. Fewer is faster |
| `detail` | Grain size when small and in the opening. Smaller is finer |
| `headDetail` | Optional finer grain for the part called `head` |
| `fine` | Optional finer grain for any other part, by name |
| `size` | Scale on a laptop and on a phone |
| `height` | His height in units, so the speech bubble clears his head |

## body.js

It has two functions.

**`paintGuide({ part, lit, c, g })`** runs once. Call `part(name, width, height, originX, originY, paint)` for each piece and draw it on the canvas `c`. `g(0.8)` is a grey from 0 to 1, and `lit(x0, x1, a, b)` is a shaded one. The site cuts each piece into grains.

**`drawPet(T, dt)`** runs every frame. It returns a list of `[x, y, halfSize, shade]`, measured from his feet, with up being negative. It must also set:

- `p.tip`, where the light and the swarm start
- `p.tipK`, the place in the list of the grain that glows

It may also set these, for a guide with hands and jets. Without them everything leaves from `p.tip`:

- `p.src`, three points for his two palms and his chest
- `p.fire`, 0 to 1, how strongly his palms fire
- `p.jets`, a list of `[x, y, directionX, directionY, length, halfWidth, strength]`

What is happening is in `pet`:

| Value | Meaning |
| --- | --- |
| `p.aim` | The point he is working on, or nothing |
| `p.sp`, `p.vx` | How fast he is moving |
| `p.air`, `p.steer`, `p.climb` | In the air 0 to 1, going left -1 to right 1, going up -1 to down 1 |
| `p.charge`, `p.blast` | Drawing power in, then firing it from his chest: the Skills scene, opening the Ask window, the start of an answer, Break it, and the theme |
| `p.back` | 0 facing us, 1 facing the page, for the light theme. A guide that ignores it simply keeps facing us |
| `p.cast === 'up'` | The big moment at the end of the opening |
| `p.wave`, `p.dance`, `p.slam` | Later than `T` while he waves, dances or stamps |
| `p.drag`, `p.sleep`, `p.look` | Being dragged, resting, and where he looks |
| `PW.on` | He is powered up |

Return the same number of grains every frame, and keep to about the same number as `grains`.
