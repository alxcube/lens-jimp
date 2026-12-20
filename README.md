# Lens-Jimp

> **Lens 2.0.x only.** lens-jimp supports `@alxcube/lens` 2.0.x and is not
> maintained for Lens 2.1 and later. Lens 2.1 works with Jimp out of the box:
> its built-in `ImageDataAdapter` takes raw RGBA `{ width, height, data }`
> objects such as `jimp.bitmap`, so you don't need this package (see
> [Lens 2.1 and later](#lens-21-and-later)).

[Jimp](https://www.npmjs.com/package/jimp) (0.22.x) adapter for
[@alxcube/lens](https://www.npmjs.com/package/@alxcube/lens) 2.0.x.

## Installation

```
npm i jimp@0.22 @alxcube/lens@~2.0.2 @alxcube/lens-jimp@3
```

`@alxcube/lens` (`~2.0.0`) and `jimp` (`^0.22.10`) are peer dependencies:
lens-jimp uses the copies your app installs. It registers itself in the Lens
service container, and it recognises Jimp images with `instanceof`, so it has
to share both packages with your code. npm 7+ installs missing peer
dependencies automatically; with other package managers, install them
yourself.

## Usage

### ES module syntax

```js
import { Adapter } from "@alxcube/lens-jimp";
import { distort } from "@alxcube/lens";

const sourceImage = await Adapter.createFromFile("path/to/image.png");
const { image } = await distort(sourceImage, "Arc", [90]);
const jimpInstance = image.getResource();
jimpInstance.write("path/to/result.png");
```

You can only import "@alxcube/lens-jimp" for side-effect. It will register Jimp adapter factory in Lens, so you can
pass Jimp instances to `distort()` function:

```js
import "@alxcube/lens-jimp"; // Registers Jimp adapter factory in Lens.
import Jimp from "jimp";
import { distort } from "@alxcube/lens";

const sourceImage = await Jimp.read("path/to/image.png");
const { image } = await distort(sourceImage, "Arc", [90]);
const jimpInstance = image.getResource();
jimpInstance.write("path/to/result.png");
```

## CommonJs syntax

```javascript
const { distort } = require("@alxcube/lens");
const Jimp = require("jimp");
const { Adapter } = require("@alxcube/lens-jimp");

Adapter.createFromFile("path/to/image.png")
  .then((image) => {
    return distort(image, "Arc", [90]);
  })
  .then((result) => result.image.getResource())
  .then((jimp) => {
    return jimp.write("path/to/result.png"); // save result
  });
```

You can only require "@alxcube/lens-jimp" for side-effect. It will register jimp adapter factory in Lens, so you can
pass Jimp instances to `distort()` function:

```javascript
const { distort } = require("@alxcube/lens");
const Jimp = require("jimp");
require("@alxcube/lens-jimp"); // Registers Jimp adapter factory in Lens.

Jimp.read("path/to/image.png")
  .then((image) => {
    return distort(image, "Arc", [90]);
  })
  .then((result) => result.image.getResource())
  .then((jimp) => {
    return jimp.write("path/to/result.png"); // save result
  });
```

## Lens 2.1 and later

Don't install lens-jimp. Pass the Jimp bitmap to Lens and wrap the result in a
new Jimp image (Jimp 1.x shown):

```js
import { Jimp } from "jimp";
import { distortUnwrap } from "@alxcube/lens";

const image = await Jimp.read("path/to/image.png");

// image.bitmap is { width, height, data } with RGBA bytes,
// so Lens's built-in ImageDataAdapter takes it as is.
const result = await distortUnwrap(image.bitmap, "Arc", [90]);

// result is { width, height, data } too: wrap it in a Jimp image to save it.
const output = Jimp.fromBitmap({
  width: result.width,
  height: result.height,
  data: Buffer.from(result.data),
});
await output.write("path/to/result.png");
```
