# mother-website

One page that leads to all of Mark's GitHub websites.

- **New sites appear by themselves.** The page asks GitHub which repositories have Pages switched on. A site that is not in `sites.js` yet gets a plain tile under "New".
- **To dress up a tile**, add the site to `sites.js` with a text, colours and a picture in `shots/`.
- **To hide a site**, add its repository name to `HIDDEN` in `sites.js`.

It is plain HTML, CSS and JavaScript with no build step. Put it online with *Settings → Pages → Deploy from a branch → `main` / root*.
