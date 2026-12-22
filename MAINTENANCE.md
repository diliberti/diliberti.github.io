# Maintaining diliberti.github.io

For a paper, edit [_data/papers.yml](_data/papers.yml). For teaching, open [courses](courses/). You can use GitHub's pencil button or edit locally with your usual editor. Saving a commit on `master` starts [Website](https://github.com/diliberti/diliberti.github.io/actions/workflows/pages.yml). GitHub publishes only after the checks pass.

**Where things live.** Keep personal details and lists in `_data/`, prose in `content/` and teaching in `courses/`. The appearance comes from `style.css` and the templates in `_layouts/` and `_includes/`. You can leave `_build/` and `.github/` alone during routine editing.

This is a static site. Jekyll combines Markdown text, YAML records and Liquid templates at build time. Visitors receive ordinary HTML. No database or script is needed to load the articles.

## Where to make an edit

These paths start at the repository root. After installation, you can use the pencil button on a file in GitHub to make ordinary edits.

| Change | Edit |
| --- | --- |
| Name, position, affiliation, email, office, CV link, calendar or shared research interests | `_data/profile.yml` |
| Homepage and bookmark links, drawings and order | `_data/navigation.yml` |
| Portrait, animation, credit and small homepage icons | `_data/home.yml` |
| Biography, keywords and quotations | `content/about.md` |
| A paper, note, dissertation, submission, coauthor or programme list | `_data/papers.yml` |
| Research introduction and section labels | `content/research/research.md` |
| A programme description | `content/research/logics.md` or `content/research/fragments.md` |
| A supervised student, thesis or completion date | `_data/supervision.yml` |
| Supervision introduction, topics or degree headings | `content/supervision.md` |
| Editorial and community roles | `_data/community.yml` |
| Course catalogue and links on About | `_data/courses.yml` |
| Permanent course description or a dated edition | `courses/<subject>/course.md` or `courses/<subject>/<year>.md` |
| Lecture list or reading list | The corresponding course file. A value of `shared` points to `shared.yml` in the same folder |
| Lecture notes, exercises, homework and exams | `courses/<subject>/materials/` |
| Teaching links, archive extras and card images | [courses/teaching.md](courses/teaching.md) and [courses/archive.md](courses/archive.md) |
| Books at the Library, copy counts and forthcoming titles | [content/library.md](content/library.md) |
| Proposed Master projects | One Markdown file per idea in [_projects](_projects/) |
| Master Projects introduction, subject order and prerequisites | [content/projects.md](content/projects.md) |
| Suggested readings and annotations | `_data/readings.yml` |
| Reading essay, headings and ordering of groups | `content/readings.md` |
| Fonts, colours, spacing and tables | `style.css` |

The Teaching menu links to Suggested Readings and Books at the Library. Supervision links to Master Projects. Edit these pages here directly. The archived Tsinghua course still links to Notion.

## Editing conventions

Markdown files start with settings between two lines of `---`. This block is called YAML front matter. Below it, ordinary paragraphs, `*italics*`, `**bold**` and `[link text](destination)` work as usual. Lines such as `{% include lectures.html %}` place a generated table or list in the text. Leave them in place unless you want to move that block.

In YAML, each list item begins with a dash. Indent its fields with spaces. Copy a neighbouring record for the exact indentation. Quote identifiers, months and text containing a colon followed by a space or a comment sign. Omit unused fields.

## Research

### Add a paper once

The following example uses illustrative data. Replace the title, month, coauthors and identifier with the actual values.

```yaml
- title: "Title of the preprint"
  arxiv: "2601.01234"
  coauthors: ["First Coauthor", "Second Coauthor"]
  month: "2026-01"
  status: preprint
  label: New
  programmes: {fragments: main, logics: related}
```

Use `url` instead of `arxiv` for a work hosted elsewhere. Omit `coauthors` for a single-author paper. Omit `programmes` if the work belongs only on Research. Within each list the site sorts by descending month, keeps file order for ties and numbers the entries automatically. `label: New` remains visible until removed.

| Status | Where the work appears |
| --- | --- |
| `preprint`, `submitted`, `revision` | Preprints |
| `conditional`, `accepted`, `published` | Publications |
| `note` | Notes with no intention of publication |
| `thesis` | Ph.D thesis |
| `reference` | Only on the selected programme pages |

Each programme can show a work as `main` or `related`. For a reference by others, use `authors` and select a programme. A reference can also use `supervision: osser-msc` to take the student, title and link from that supervision entry. Keep the corresponding `id` stable.

### Record a change of status

For a submission set `status: submitted`, add `venue`, and optionally add `submitted_in: July 2026`. The display month can remain the preprint month. When the paper is accepted, keep the same record, remove `label` and `submitted_in`, and update the following fields.

```yaml
  month: "2026-11"
  status: accepted
  venue: "Journal name"
  venue_url: "https://example.org/article"
```

For the final publication, set `status: published`, the desired month and the journal or article URL. Research and the relevant programmes will use the same record. The template supplies punctuation. A free-form `note` can include its own full stop.

## Teaching

### Open one subject

For example, [courses/category-theory](courses/category-theory/) contains the current page, the archived years, a list of shared lectures and references, and the actual files.

| File | What an edit affects |
| --- | --- |
| [course.md](courses/category-theory/course.md) | The permanent page |
| [2025.md](courses/category-theory/2025.md) | The 2025 edition only |
| [shared.yml](courses/category-theory/shared.yml) | Every page in that subject that opts in to a particular list |
| [materials](courses/category-theory/materials/) | Notes and handouts, including different versions of the same assignment |

Start with the page you want to change. Its `permalink` is the public address. Keep that value unchanged on existing pages. The teaching menu and archive have their own small files in `courses/`. The catalogue and display order remain in [_data/courses.yml](_data/courses.yml).

### Change a lecture

If the page says `lectures: shared`, the list is in the subject's `shared.yml`. Correct a typo there once for every edition that uses it. `bibliography: shared` and `further_reading: shared` work the same way. Each list can be shared independently.

For a new lecture in just one edition, append a row to its own `lectures` list. On a page with `lectures: shared`, append to `additional_lectures` instead. Add the field if it is absent. For example, after uploading the new PDF, this extends the shared list for one page only.

```yaml
lectures: shared
additional_lectures:
  - title: "Adjunctions revisited"
    materials:
      - notes: /courses/category-theory/materials/adjunctions-2027.pdf
    reference: "Chapter 4"
```

To revise the sequence for a single edition, replace the line `lectures: shared` in that page with a copy of the complete `lectures` block from `shared.yml`. Fold in any additional lectures and remove the separate `additional_lectures` block. You now have an independent list. This is also how to freeze an edition before changing a shared list.

### Use a handout

- **Reuse an existing PDF.** Copy its link address from the published course. A root-relative link beginning with `/Teaching/` works from any edition. Keep the capitalisation and spaces or their `%20` encoding.
- **Add a new PDF.** Upload it once under `courses/<subject>/materials/`. Link to it using a leading slash as in the example above. Choose a new filename for a revised version, so that students using older editions retain their original file. A new file needs no change to the archive map.
- **Correct an existing PDF everywhere.** Replace its source file at the same path. This updates every address that uses it. For a revision applying to one year, add a new file and edit only that year's list.

Existing short links such as `L1/L1.pdf` resolve relative to the published course address. The publication step restores every original file path. As a result, replacing `courses/category-theory/materials/L1/L1.pdf` updates four addresses. Homework sheets that differ by year are kept in `materials/2024/` and `materials/2025/`.

Shared handouts live with one subject. For example, the common `HL` lectures and `Ref` readings for Categorical Logic, Functorial Semantics and Topos Theory live under [categorical-logic/materials](courses/categorical-logic/materials/). To locate a particular historical file, search [_build/teaching-paths.yml](_build/teaching-paths.yml) for its published path. The source is the line above its group. The map is only for existing addresses.

Material keys are `notes`, `exercises`, `homework`, `video`, `book`, `link` and `quote`. Use one key per item. `sources` places links in the reference column. `supplements` places them after the title. Most courses number rows automatically. Set `number` to override a single row. See [_data/materials.yml](_data/materials.yml) for the icons.

### Add a year

1. Copy a page in the same subject to `2027.md`, for example.
2. Keep the subject id, set `year: 2027` as a number and update the title and dates. Give it a new `permalink` under `/Teaching/`. To keep existing relative handout links working, change just the last filename in the permalink. If you choose a new directory, update relative links to point to their original locations.
3. Review any shared lists and year-specific handouts, then commit. The archive acquires a link automatically.

For a new subject add an id and title to `_data/courses.yml`. Create `courses/<id>/course.md` with the matching `course` id, a fresh permalink and no year. Each subject can have one permanent page and one page per year. Use `teaching_title` for a shorter menu label, `about_url` to list the course on About, and `archive_order` for an explicit archive position.

## Supervision, community and readings

Add a supervised student to `_data/supervision.yml` with `student`, `level`, `title`, `degree` and `institution`. The levels are `phd`, `master`, `bachelor` and `other`. Optional fields include `homepage` for the student's page, `url` for the thesis, `joint_with`, `role` and `project`. Add `completed: Summer 2027` when the project ends. The order within a level follows the file.

In `_data/community.yml`, add `name`, `url`, `description` and `start`. Add `end` when the role ends. Check the wording of the description as well.

For a **proposed Master project**, copy a file in `_projects/` and give it a short, unique lowercase filename with hyphens. The filename supplies its permanent link, so keep it when changing the title. Choose an `area` from `content/projects.md` and an `order` within the subject, then write the description and references in Markdown. Shared prerequisites belong to the subject in `content/projects.md`.

For **Books at the Library**, edit just `content/library.md`. Copy a line under the relevant subject, change the title, author and number of copies, and add `forthcoming: true` only for a title that is coming soon. Remove that field when it arrives.

For a new reading, locate its group in `_data/readings.yml` and append an entry. For example, within `introductions` use this pattern.

```yaml
  - text: "[Book title](https://example.org/book)."
    note: "by *Author*. A short comment."
```

To add a whole group, give it a key and copy a nearby `resources.html` include in `content/readings.md`, replacing the group name. The `sections` block sets titles and icons. Each nested topic starts with a `reading-topic.html` include and ends with `</details>`. To add a topic, copy a whole topic block and give it a unique `id`. When renaming one, change its title and keep its existing `id` so bookmarks still work.

## Shared presentation and assets

The base document is `_layouts/default.html`. `_layouts/page.html` and `_layouts/card.html` provide the two main page styles. Shared parts, such as a paper, student or table row, live in `_includes/`. The research sentence with the two programme icons is in `_includes/research-interests.html`. The homepage, Teaching, archive and community entry files contain only settings between `---` lines.

The bookmark on internal pages uses the same list as the homepage, in `_data/navigation.yml`. Set `bookmark_only: true` for a link that belongs only on the bookmark. The `label` is the accessible name and `icon` selects a drawing from `_includes/bookmark-icon.html`. The markup lives in `_includes/bookmark.html` and the interaction in `assets/js/bookmark.js`.

The `.home .signature > a` rule in `style.css` requests Snell Roundhand just for the homepage name, as on the original site. A device without that font will use its own fallback.

Update `cv.pdf` in place to keep its address. To change the portrait use `_data/home.yml`. Set `night_hover` under `portrait` if a separate dark animation becomes available. The homepage script in `assets/js/portrait.js` handles the hover effect. The switches `calendar: true` and `analytics: true` apply per page in `_includes/scripts.html`.

The booking link reads `calendar` from `_data/profile.yml`. Home, Supervision, Suggested Readings and Books at the Library enable it in their front matter. The default in `_config.yml` covers every page in `courses/`, including the archive and new course editions. The drawing is in `_includes/calendar.html`. In `style.css`, the bookmark and calendar share `--control-ink` and `--control-paper` in each colour scheme. The `.snark-calendar` rules also control the Snark that peeks out on hover or keyboard focus.

On the homepage, `assets/js/mans.js` gives Måns a 30% chance per tab visit. In light mode, Gothenburg Wind (`mans-art.js`) and The Lost Hat (`mans-lost-hat.js`) each have a 15% chance. In dark mode, The Night Shift (`mans-night-shift.js`) joins them and each scene has a 10% chance. Switching to light mode ends The Night Shift. Changing themes, reloading or returning to Home within 30 minutes does not repeat the draw.

Only the selected scene and its shared drawing code (`mans-drawing.js`) load on a successful draw. After five seconds in view, the scene plays along the card or, on narrow screens, the portrait. Visitors who prefer reduced motion see a still pose.

The occasional Snarks on Research, Teaching and About share the settings at the top of `assets/js/snarks.js`. Set `scale` for their size, `chance` for the probability per page and `wait` for the number of seconds in view before any entrance. Each page gets one draw per tab visit, with at most one sighting across the three pages. A visit expires after 30 minutes of inactivity. The drawings in `assets/js/snark-art.js` load only after a successful draw. Teaching uses the existing GIF, so check the landing among the leaves if you replace that picture.

Preserve the exact capitalisation of existing URLs, including `Permanent` and `permanent`. To reorganise a source file while keeping a public address, retain its `permalink`. Generated files in `_site/` are overwritten at each build.

## How publication works

GitHub Pages uses **GitHub Actions** as its source. The [Website workflow](.github/workflows/pages.yml) runs a short preparation step, builds the site with Jekyll, checks the finished output and publishes it. A pull request runs the build and checks only. The published files are ordinary static HTML and real PDFs.

The preparation step works in `_stage/`. It expands shared lists and restores old teaching addresses from the archive map. Jekyll writes `_site/`. The checks verify the teaching files against their sources, check original addresses and internal links, and validate the paper and course records. A failed check blocks publication. To see the message, open the failed step in [Actions](https://github.com/diliberti/diliberti.github.io/actions/workflows/pages.yml).

### Optional local preview

With Ruby and Jekyll installed, run the following in a full checkout. Repeat after changing a source file. Both generated folders are ignored by Git.

```sh
ruby _build/prepare.rb
jekyll build --safe --source _stage --destination _site
ruby _build/check.rb
jekyll serve --safe --source _stage --destination _site
```

Open the address printed by Jekyll. Stop with Ctrl+C. For ordinary changes, editing through GitHub is sufficient.
