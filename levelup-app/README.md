# Level Up App

React 19 (JavaScript) + Vite, with Tailwind CSS v4 and React Router 7.

## Running

Install once:

```powershell
npm install
```

Then run the mock API and the app, each in its own terminal:

```powershell
npm run api
```

```powershell
npm run dev
```

The app runs on <http://localhost:5173>. Requests to `/api/*` are proxied to the mock API on
<http://localhost:5045> (change it with `VITE_API_PROXY_TARGET`, see `.env.example`).

## Mock API

`mock-api/server.js` is a small Node server that stands in for the real graduates API. You don't need
to change it. It stores graduates in `mock-api/data/graduates.json`, which is created from
`mock-api/graduates.seed.json` the first time it starts.

| Method   | Route                   | Success                  | Errors |
|----------|-------------------------|--------------------------|--------|
| `GET`    | `/api/graduates`        | `200` with a list        | - |
| `GET`    | `/api/graduates/{id}`   | `200` with one graduate  | `404` |
| `POST`   | `/api/graduates`        | `201` with the graduate  | `400` with validation errors |
| `PUT`    | `/api/graduates/{id}`   | `200` with the graduate  | `400`, `404` |
| `DELETE` | `/api/graduates/{id}`   | `204` (soft delete)      | `404` |

- Send `firstName`, `lastName`, `emailAddress`, `phoneNumber` and `dateOfBirth` (`YYYY-MM-DD`).
  `graduateId`, `age`, `dateCreated`, `dateEdited` and `isDeleted` are set by the API.
- A `400` response has an `errors` object keyed by property name, for example
  `{ "errors": { "emailAddress": ["Email address is not valid."] } }`.
- Deleted graduates are hidden from every endpoint.
- Every response is delayed by 400 ms to behave like a real network. Change it with
  `MOCK_API_DELAY_MS`, for example `$env:MOCK_API_DELAY_MS = 1500; npm run api`.
- To start again with the original data, stop the API and run `npm run api:reset`.

## Project structure

```
mock-api/
├── server.js                   The mock graduates API (npm run api)
└── graduates.seed.json         Starting data
public/assets/                  Brand assets, served from /assets/... (see below)
src/
├── components/
│   ├── layout/MainLayout.jsx   Navbar + page content (every page except Home)
│   ├── logo/Logo.jsx           Level Up logo (mini logo on small screens)
│   └── navbar/Navbar.jsx       Top navigation
├── hooks/                      Your custom hooks
├── pages/                      One file per screen in levelup-designs
├── routes/
│   ├── paths.js                All URLs in one place
│   └── router.jsx              Route definitions
├── services/
│   ├── apiClient.js            fetch wrapper (get/post/put/delete, throws ApiError)
│   └── graduateService.js      Calls to /api/graduates
├── styles/
│   ├── fonts.css               @font-face rules for the self-hosted fonts
│   ├── theme.css               Brand tokens (colours, fonts)
│   ├── base.css                Element defaults in plain CSS
│   └── components.css          Reusable plain CSS classes (.retro-stripes, .text-pixel, .bg-space)
├── utils/date.js               getCurrentYear() for the "Level Up {year}" headings
└── index.css                   Imports Tailwind and the files above
```

## Pages

| Route                     | Page                   | API endpoint               |
|---------------------------|------------------------|----------------------------|
| `/`                       | `HomePage`             | -                          |
| `/graduates`              | `ViewAllGraduatesPage` | `GET /api/graduates` (and `DELETE` from the popup) |
| `/graduates/create`       | `CreateGraduatePage`   | `POST /api/graduates`      |
| `/graduates/:id`          | `ViewGraduatePage`     | `GET /api/graduates/{id}`  |
| `/graduates/:id/edit`     | `UpdateGraduatePage`   | `PUT /api/graduates/{id}`  |

## Theme

The brand guide's colours and fonts are defined once in `src/styles/theme.css` and work in both
Tailwind and plain CSS:

| Token          | Value     | Tailwind                              | CSS                         |
|----------------|-----------|---------------------------------------|-----------------------------|
| Black Hole     | `#000000` | `bg-black-hole`, `text-black-hole`    | `var(--color-black-hole)`   |
| Orbit Green    | `#E3F0D3` | `text-orbit-green`, `bg-orbit-green`  | `var(--color-orbit-green)`  |
| Solar Gold     | `#F1A51F` | `text-solar-gold`, `border-solar-gold`| `var(--color-solar-gold)`   |
| Rocket Red     | `#ED2224` | `bg-rocket-red`                       | `var(--color-rocket-red)`   |
| Lunar Blue     | `#31ADE3` | `bg-lunar-blue`                       | `var(--color-lunar-blue)`   |
| Alien Green    | `#71C389` | `border-alien-green`                  | `var(--color-alien-green)`  |
| Deep Space     | `#080808` | `bg-deep-space` (page background)     | `var(--color-deep-space)`   |
| Stardust       | `#8A8A82` | `border-stardust` (dividers)          | `var(--color-stardust)`     |
| Orbitron       | font      | `font-orbitron` (default `font-sans`) | `var(--font-orbitron)`      |
| Micro 5        | font      | `font-micro`, or the `.text-pixel` class | `var(--font-micro)`      |

The fonts are self-hosted from `public/assets/fonts` (see `src/styles/fonts.css`). Orbitron comes in
Regular (400) and ExtraBold (800); bold weights such as `font-bold` render as ExtraBold.

## Assets

Everything in `public/assets` is served from the site root, so reference it by absolute path,
for example `<img src="/assets/icons/rocket_white.webp" />` or `url("/assets/...")` in CSS.

| Folder          | Contents |
|-----------------|----------|
| `backgrounds/`  | `space-background.webp`: starfield (also available as the `.bg-space` class) |
| `fonts/`        | Orbitron Regular and ExtraBold, Micro 5 |
| `icons/`        | `rocket_black.webp`, `rocket_white.webp`: the rocket used on buttons and table headings |
| `illustrations/`| `cover.webp` (landing page), `dude.webp`, `max.webp`, `robot.webp`, `space-lady.webp`, `ufo.webp` |
| `logos/`        | `level-up-logo.webp`, `level-up-logo_mini.webp`, `softserve-logo.webp`, `time-to-level-up.webp` (landing page headline) |


# Process

- I first spent some time going through the project, and figuring out where things are. This took some time.
- So, I decided to focus on the Main Landing Page, because it is the first page, and has the least elements to worry about. I also managed to work a little on the create graduate page.
- I don’t know tailwind yet, so it threw me off a bit, and I decided to strip it out mostly. At least the layout parts. I still kept some of the styling classes. Then I mostly focused on the layout for this page in my own home page css file.
- I wanted to make the page responsive, alongside trying to get the details like in the mockup as much as I could. This proved to take a lot of time, as I did a lot of trial and error.

## My Main Landing Page alterations

#### The first Idea:

- The first attempt at getting the content on the page, had me deciding to just try to put the illustration and logo in the css background image (startfield background). 
- This was a bad idea for reasons that follow, but at the time, I just wanted to experiment with the option of positioning the illustration and the logo inside the background image. 
- The logic was, if I use top/bottom/etc positioning in the background, I don’t have to worry about the level up content on the page. I can just position it wherever I want on the page, and I don’t have to worry about visual overlap, because the illustration is a part of the background. And, with top/bottom/etc., it should be anchored, and so I can adjust that anchoring for mobile too. 
- I didn’t want to remove the tailwind yet, so I experimented with the idea directly in the startfield background.
- I scrapped this idea once I had some time to think, because, 1) it is very messy. Especially if you want to change things later. And also, at the time I even added the logo(again, what if you want to change the logo later? Messy).
- 2)The retro stripes appear behind the cover illustration. But those stripes are a separate class, not an image. It would be messy to try to copy and paste the effect and layer it.

And so, my first idea needed to be scrapped, and I removed the things I set up, and came up with a different idea.

#### The second idea:
- I was really thinking hard about the design doc, alongside making it responsive. In the design, the stripes stretch across the screen, and is behind everything. And, looking closely, the cover image overlaps a bit with the level up content at the left.
Then, on mobile, the cover image is at the bottom and the level up content is above it. The stripe is still in the general same place.
- I will just mention I went through a series of trial and error before I decided on the final method.
- I was looking at overlapping children for flexbox/grid and doing some research. And I found an article where someone was also experimenting with overlapping elements with grid, although for a different setup. I decided to go with this method to get the look of the mockups.
- This would allow me to put everything in a single grid cell, overlap content, and position them where I want inside the cell. 
Here is the article:https://medium.com/@JonWongCodes/overlapping-and-positioning-using-css-grid-5de7b1f09335 

## The final method:
- In my home layout, there is a main container that just stretches the width and height of view, and applies the starry background, so that everything is on top of it
- My logo takes up a percentage of the height, and everything else takes up the rest of the height in 2 separate containers.
- The content container is the single cell grid that I will base my layout on. 
- Three other cell classes exist for: the stripe, cover image, and level up content+button. Each cell is set to cover the whole grid, and I base their widths on the percentage of the full grid cell.

This way, I can have content overlapping. The stripes take up the full width, the other cell items take up certain percentages.

- Then I use grid cell’s align-self/justify-self to position the different cell contents as they should appear similar to the mockup. 
(This took quite a while to mess with, because I was trying it for the first time, and I am not as familiar with grid.)
- I specifically chose grid in the first place, instead of flex, for this ability.
- The other reason is, If I want content to “stack”, all I need to do is align it differently for mobile, and stretch the levelup cell and cover image cell to the full width of the grid. 
(While this worked out, part of my lost time was because I unfortunately was testing my media query while not putting my media query BELOW all of my css code, so then it ended up not registering, leaving me trying to debug my solution for a long time. Unnecessarily.)
- It did end up working! 

## Testing:
- I was constantly testing the layout with the browser view and emulation with pixel sizes in VS code. 
- I used the mockup png files for reference for the sizes:

Desktop size on mockup: 1512 x 982

Mobile size on mockup: 390 x 844

## Current problems, and what I would focus on with more time:
- While it started to resemble the mockup a lot in my testing, when I open my chrome browser, one problem is that the browser has a toolbar, so it has a different ratio to the mockups.
- My cover image to the right, goes into the area of the logo, overflowing to the top in the browser. When I undock my browser, the resolution is not so stretched, and it starts looking more like the mockup again. The responsiveness is there, but it does need further tweaking to compensate for the browser.
- I ended up spending some time tweaking padding/margin/etc a lot to get as close to the mockup as I could, but there are some small discrepancies still. If I had more time, I would fix these too. But, I really think it is “good enough” at this point. 
- While I was using grid, and a one grid cell solution. It was because I was really obsessed with that overlap of the sections to the right and left. It might honestly be a more logical choice to just separate them with rows/columns or flex children in the normal way.
- If I had more time I would investigate that, and see if there still is a simpler way to get an overlap effect. 

## Create graduate page alterations

- I spent a little time setting up the input fields and css for the create graduate page, before I ran out of time
- I made the retro stripes part of the headings background, and shifted it's position so it is next to the heading. But, it is currently still affected by padding
- The input fields are responsive and stack on a smaller screen. But I still need to fix the heading being too big on small screens. I think it might be the current tailwind settings?
- Other than that I also set the colours and sizing by eye from the mockup.
- With more time I would fix the small issues, and also actually implement the input submissions

There is also the obvious fact that I was not able to get to the majority of the tasks in this project at all. So, if I had more time, I would actually finish all the pages and functionality. 
I got stuck in a css rabbit hole for the main landing page layout. 
The requirements said to replicate the design files as closely as you can, and I took that very seriously… 
