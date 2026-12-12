# Aditya Sure — Portfolio

Personal portfolio site: **https://adityasure.netlify.app/**

Built with React (Create React App) and deployed on Netlify. Every push to `master` triggers a new deploy.

## Editing content

Almost everything on the page comes from [`src/portfolio.js`](src/portfolio.js):

| What | Where in `portfolio.js` |
|---|---|
| Intro text and resume link | `greeting` (`resumeLink` drives both the hero button and the Resume nav link) |
| Social links | `socialMediaLinks` |
| Skills and tech icons | `skillsSection` |
| Work experience | `workExperiences.experience` (an entry can carry an optional `link: {name, url}`) |
| Projects | `bigProjects.projects` |
| Education | `educationInfo.schools` |
| Contact section | `contactInfo` |

Set `display: false` on a section to hide it. Logos and project images live in [`public/`](public) and are referenced as `` `${process.env.PUBLIC_URL}/file.png` ``.

Page title, description and social-sharing tags are in [`public/index.html`](public/index.html).

## Hosted project demos

[`public/shop/`](public/shop) is the live demo of the [Ecommerce](https://github.com/adityasure9/Ecommerce) project, served at https://adityasure.netlify.app/shop/. It is a built copy: to update it, run `npm run build:demo` in that repo's `client/` folder and replace `public/shop/` with the contents of `client/dist-demo/`.

## Running locally

Requires Node.js 18 or newer.

```bash
npm ci
npm start        # dev server at http://localhost:3000
npm run build    # production build in build/
```

## License

GPL-3.0, see [LICENSE](LICENSE).
