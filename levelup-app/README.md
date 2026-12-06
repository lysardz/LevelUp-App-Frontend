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



///Process
Fri- 4 Dec
-Wanted to put the logo as an image on main page, that is inside a flexbox, but the background is then not behind the image. I tried making the img position relative, but it is still in a block above the main page.
-going to switch to putting the logo image in the css background image, alongside the illustrations

Sat- 5 Dec 

-I just realised that the retro stripes need to be BEHIND the cover illustration on the main page. Which means I should not be putting the  illustration in the background image in css oops. IN FACT, it was a dumb idea to put it all in there in the first place. Why did I do that. If you ever wanted to dynamically change the logo in react or something, you'd need to mess with the styles instead of elements. 
So I am going to have to scrap what I was doing yesterday, and redo this.
-I will go now and remove this from the background image, and also replace tailwind with plain css for the whole layout. I don't want to be messing with tailwind too much at the start, while I get my bearings. 

-I set up the browser view in VS so I can set up device emulation, with the height/width of the provided desktop mockup in the design folders. What I was really fixated on from the start was getting the sizing and positioning correct, especially for responsive design, but I don't have a figma file to check the precise sizes of everything. 
-The logo png file's width and height are way too big, so I'll need to do it by eye, based on its sizing on the mockup. For mobile, it does look like the size is about 25-30% of the screen width. For desktop, it looks about 15%.
-I also did the margin block by eye. Originally, I tried flex, but I realised it would be harder to guess a width for the container, especially on mobile.

Sun- 6 Dec

-I started today by really trying to think on how I wanted to handle the content on the landing page
We have the Level up section with the button on the left, the cover illustration to the right, which also overlaps with the content to the right. Then there is the retro-stripes, which needs to stretch the width of the window, behind the cover illustration.
-On mobile, the layout needs to be stacked, with the stripe in relatively the same place behind everything.

-I was doing research on flex or grid children overlapping each other. I decided to focus on grid, because I wanted to utilise the ajust-self/align-self properties of grid cells, to position things. And I found an article where a person was also overlapping a bunch of stuff using grid. They set up a single grid cell, and used adjust-self/align-self in combination with a transform: translate() property, which I was experimenting with A LOT. 
My initial idea was, I could use these positioning tactics with separate setups for desktop and mobile, then I could see if I could get a similar look of the content stacked on top of each other in the mobile mockup. 

-I wasted a lot of time thinking my idea wasn't working, when I just did not put the media query after my selectors. 
But after fixing that, it works! So on mobile I have positioned things on top of each other, inside one cell.

-I was testing everything with the browser view extension - and I tested the exact pixel widths of mobile and desktop mockup png sizes. And it gets pretty close to the mockup. In a browser that does appear narrower, it starts messing with the layout. 
The left cover illustration extends too far to the top, going into the logo's area. 
I would spend more time on this, but I feel I spent way too much time here already. If I had more time, I would fix this. I would go back and see if there is a better way to handle the heights of the grid cell, so that it is more accurate in a browser view.
Maybe I would also test to see if flexbox would have been a better option.
Also the retro stripes, I decided to leave it to it's initial height. It doesn't exactly match the mockup, but I didn't want to mess with it too much, since it is an element set up somewhere else. 
And I would address all the tiny discrepancies compared to the mockup. 


