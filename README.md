# Photo Portfolio

Astro + PhotoSwipe photography portfolio.

## Setup

```bash
npm install
npm run dev
```

## Adding Photos

1. Export JPEGs from Lightroom → drop into `public/photos/`
2. Open `src/data/photos.ts`
3. Add an entry:

```ts
{
  src: '/photos/your-file.jpg',
  thumb: '/photos/your-file.jpg',  // same, or a smaller thumb
  width: 4000,   // actual pixel width of the full-res image
  height: 6000,  // actual pixel height
  alt: 'Description for accessibility',
  camera: 'X100VI',    // optional: 'X100VI' | 'A7C'
  location: 'Cape Cod, MA',  // optional
}
```

**Tip:** Find image dimensions quickly in Windows by right-clicking → Properties → Details tab. Or batch-read them with ExifTool: `exiftool -ImageWidth -ImageHeight *.jpg`

## Deploy to AWS Amplify

Same as your other projects:

1. Push to GitHub
2. Connect repo in AWS Amplify Console
3. Amplify auto-detects Astro — build command: `npm run build`, output: `dist`
4. Point Route 53 to the Amplify domain

## Image Optimization

Astro's built-in `<Image />` component can auto-generate WebP and resize on build.
For a simpler setup, export at ~2400px wide from Lightroom (good balance of quality vs. load time).
You can also use the Astro `<Image>` component in Gallery.astro for automatic optimization:

```astro
import { Image } from 'astro:assets';
// then: <Image src={photo.thumb} width={800} height={600} alt={photo.alt} />
```

## Structure

```
src/
  data/photos.ts      ← add your photos here
  components/
    Nav.astro
    Gallery.astro     ← PhotoSwipe gallery
  layouts/
    Base.astro        ← global styles, fonts
  pages/
    index.astro       ← gallery page
    about.astro       ← about page
public/
  photos/             ← your exported JPEGs go here
```
