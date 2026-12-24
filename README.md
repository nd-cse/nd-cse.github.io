# nd-cse.github.io

The main page of https://nd-cse.github.io/ — web pages and tools by the faculty of Computer Science and
Engineering at the University of Notre Dame — and two short links. Plain files, no build: GitHub
publishes what is on `main` a minute or two after each change.

| Address | What it is | File |
|---|---|---|
| https://nd-cse.github.io/ | The main page | `index.html` |
| https://nd-cse.github.io/degree-check | Opens the degree requirement simulation tool, https://nd-cse-degree.github.io/ | `degree-check/index.html` |
| https://nd-cse.github.io/courses | Opens the course rules, https://nd-cse-degree.github.io/courses.html | `courses/index.html` |

## Adding your own page

1. Ask an owner of the organization to add you as a member.
2. Create a public repository here, for example `my-topic`, with an `index.html`.
3. Copy [`LICENSE.md`](LICENSE.md) from here into it, unchanged, and the [License](#license) section
   below into its README. Every repository of this organization is under Notre Dame's dual license.
4. In your repository: *Settings → Pages → Source: Deploy from a branch → `main`, `/ (root)` → Save*.
   The page is then at `https://nd-cse.github.io/my-topic/`.
5. To list it on the main page, add an item to `index.html` here, or ask an owner to.

Two rules:

- **Keep nothing private in the browser.** Every page under `nd-cse.github.io` counts as one site, so any
  of them can read what another one saves there (localStorage, cookies). Never save student data.
- **Do not name a repository `degree-check` or `courses`.** It would take the place of the short link.

## For the owners

- **Limit who can change this repository.** It decides where the two short links lead. Members can read
  it and create repositories of their own, but not change this one.
- **The simulation tool is not here, on purpose.** Students' records are saved in the browser under the
  tool's address. Its organization, `nd-cse-degree`, holds nothing else, so that no other page can read
  them. If the tool's address ever changes, change it in `degree-check/index.html` and
  `courses/index.html` (twice in each) and in the table above.

## License

Copyright © 2026 University of Notre Dame du Lac.

The files in this repository are under the same dual license as the degree requirement simulation
tool, whose name the text of [`LICENSE.md`](LICENSE.md) carries: free of charge for non-commercial
use (academic and research use); for commercial use, a non-exclusive commercial license is required,
which carries a non-refundable annual fee. For commercial use queries, please contact Notre Dame's
IDEA Center at softwarelicensing@nd.edu.
