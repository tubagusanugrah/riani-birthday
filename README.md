# Interactive Birthday Website

A beautiful, premium, romantic interactive birthday website built with Next.js 15, TailwindCSS, Framer Motion, GSAP, and SwiperJS.

## Customization

### Configuration
Edit the `config/config.ts` file to customize the names, message, and paths to assets.
Edit the `data/message.ts` if you want to extend the data source.

### Replacing Photos
1. Place 4 (or more) photos in the `public/images/` directory. (e.g., `photo1.jpg`, `photo2.jpg`).
2. Update the `photos` array in `config/config.ts` with the correct filenames.
3. The photos will automatically show up in the letter's Swiper Carousel and the final heart animation.

### Replacing Music
1. Place an MP3 file in the `public/music/` directory. (e.g., `bgm.mp3`).
2. Update `musicFile` in `config/config.ts` to point to the correct file path (e.g., `"/music/bgm.mp3"`).

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment to Vercel

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. Leave the default build settings (Framework Preset: Next.js).
5. Click **Deploy**. Your website will be live in minutes!
