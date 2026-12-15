# Rumah Bolon — Kelompok 2

A static Unity WebGL player: game only, with a fullscreen button and watermark. No dependencies or framework.

## Preview

Run `npm run dev` and open http://localhost:3000. Use an HTTP server; opening the HTML directly will not load Unity.

## Deploy to Vercel

The ready-to-host files are already in `public/`. Commit this project including `public/` to a GitHub repository and import it in Vercel. Use the **Other** framework preset. `vercel.json` sets the output to `public` and disables install/build commands. Keep this configuration: it supplies the gzip and WebAssembly response headers Unity needs.

The compressed game is approximately 175 MB. Its data is split into files below 100 MB so it can be committed to GitHub normally. The page assembles the downloaded parts before starting Unity. Vercel Hobby's CLI source upload limit is 100 MB total, so use Git import for Hobby. On Pro you can also run `npx vercel --prod` from this folder.

## Replace the game build

Put updated Unity files in the original `Build/` directory with the same filenames, then run `npm run build`. If supplied, a root `StreamingAssets/` directory is also copied. Commit the updated `public/` files to redeploy.

The original uncompressed build is excluded from Git and Vercel uploads. The compressed deployable assets are included, so deployment needs no build step. Keep `Build/` locally if you plan to regenerate the assets.

On Windows PowerShell, use `npm.cmd` / `npx.cmd` if the script execution policy blocks `npm` / `npx`.
