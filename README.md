# michaelgalindez.com

My portfolio. One Three.js particle system runs behind the page and rebuilds itself into a diagram for each project as you scroll.

- `src/app/data.ts`: all the text
- `src/app/chapters.ts`: order, accent colours and labels for each section
- `src/app/shapes.ts`: the 3D shapes, as point clouds
- `src/app/stage.tsx`: the WebGL scene, shaders and scroll logic

```bash
npm install
npm run dev
```

Built with Next.js as a static export. Pushing to `main` deploys to GitHub Pages.
