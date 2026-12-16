# Maintaining diliberti.github.io

For a paper, edit `_data/papers.yml`. For a lecture, open the relevant file in `courses/`. Save and commit your changes to the branch used for publication. The next Jekyll build creates the pages, menus and numbering.

This is a static site. Jekyll combines Markdown text, YAML records and Liquid templates at build time. Visitors receive ordinary HTML. No database or script is needed to load the articles.

## Where to make an edit

These paths start at the repository root. After installation, you can use the pencil button on a file in GitHub to make ordinary edits.

| Change | Edit |
| --- | --- |
| Name, position, affiliation, email, office, CV link, calendar or shared research interests | `_data/profile.yml` |
| Homepage links and their order | `_data/navigation.yml` |
| Portrait, animation, credit and small homepage icons | `_data/home.yml` |
| Biography, keywords and quotations | `content/about.md` |
| A paper, note, dissertation, submission, coauthor or programme list | `_data/papers.yml` |
| Research introduction and section labels | `content/research/research.md` |
| A programme description | `content/research/logics.md` or `content/research/fragments.md` |
| A student, project, thesis or completion date | `_data/supervision.yml` |
| Supervision introduction, topics or degree headings | `content/supervision.md` |
| Editorial and community roles | `_data/community.yml` |
| Course catalogue and links on About | `_data/courses.yml` |
| Syllabus, lecture table, homework, notes, bibliography or exams | `courses/<subject>/course.md` for the permanent page or `courses/<subject>/<year>.md` for an edition |
| Teaching links, archive extras and card images | The short settings in `Teaching/Teaching.html` and `Teaching/Teachingpast.html` |
| Suggested readings and annotations | `_data/readings.yml` |
| Reading essay, headings and ordering of groups | `content/readings.md` |
| Fonts, colours, spacing and tables | `style.css` |

The Teaching menu retains the original link to Suggested Readings on Notion. The local essay at `/Read/Read.html` is a separate document. Updating one does not update the other.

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

### Change a handout or add a lecture

For Category Theory the permanent file is `courses/category-theory/course.md`. Its `permalink` points to `/Teaching/Teaching Gothenburg/CT/permanent/CTpermanent.html`. A relative path such as `L1/L1.pdf` therefore resolves to `Teaching/Teaching Gothenburg/CT/permanent/L1/L1.pdf` in the repository.

To replace a handout at the same address, replace just the PDF. For an additional lecture, put the new handouts beside the existing materials and append a row under `lectures` in the course file.

```yaml
  - title: "Adjunctions"
    materials:
      - notes: L12/L12.pdf
      - exercises: L12/E12.pdf
      - video: "https://example.org/lecture"
    reference: "Chapter 4"
```

Material keys are `notes`, `exercises`, `homework`, `video`, `book`, `link` and `quote`. Their icons and labels are in `_data/materials.yml`. Use one key per item. `sources` places links in the reference column. `supplements` places them after the title. Most courses number rows automatically. An explicit `number` overrides just that row.

The `columns` field controls column order and headings. For a seminar with dates and speakers see `courses/semantics-dtt/2025.md`. Older pages with individual lesson descriptions use `lessons`. For bibliographies, projects and further reading use `text`, optional `note` and optional `url` for the icon link. Both `text` and `note` accept Markdown.

### Add an edition without changing past courses

1. Copy the permanent course file to a new name, for example `courses/category-theory/2027.md`.
2. Keep `course: category-theory`. Add `year: 2027` as a number and set a **unique** `permalink`. Update `title` and `browser_title` if desired.
3. Put that edition's handouts in its chosen output directory, or update each link to point to a shared resource. Check every relative path after changing the output directory.
4. Save the new file. The archive acquires a year link automatically. Continue to edit `course.md` for the permanent page. Dated editions keep their own text.

A possible first block for the new file follows. Keep the course's other settings, lists and prose.

```yaml
---
layout: course
course: category-theory
year: 2027
title: Category Theory 2027
browser_title: CT27
permalink: /Teaching/Teaching Gothenburg/CT/2027/CT27.html
---
```

### Add a subject

Add an `id` and `title` to `_data/courses.yml`, then copy a similar course into `courses/<id>/course.md`. Use the same `course` id, a fresh permalink under `/Teaching/` and no `year`. There can be one permanent page per subject and one edition per year.

The permanent menu follows catalogue order. Use `teaching_title` for a shorter menu label, `about_url` to list the course on About, and `archive_order` for an explicit position in the archive. A subject with only dated editions appears in the archive.

## Supervision, community and readings

Add a project to `_data/supervision.yml` with `student`, `level`, `title`, `degree` and `institution`. The levels are `phd`, `master`, `bachelor` and `other`. Optional fields include `homepage` for the student's page, `url` for the thesis, `joint_with`, `role` and `project`. Add `completed: Summer 2027` when the project ends. The order within a level follows the file.

In `_data/community.yml`, add `name`, `url`, `description` and `start`. Add `end` when the role ends. Check the wording of the description as well.

For a new reading, locate its group in `_data/readings.yml` and append an entry. For example, within `introductions` use this pattern.

```yaml
  - text: "[Book title](https://example.org/book)."
    note: "by *Author*. A short comment."
```

To add a whole group, give it a key and copy a nearby `resources.html` include in `content/readings.md`, replacing the group name. The table of contents uses the `sections` block in that same file.

## Shared presentation and assets

The base document is `_layouts/default.html`. `_layouts/page.html` and `_layouts/card.html` provide the two main page styles. Shared parts, such as a paper, student or table row, live in `_includes/`. The research sentence with the two programme icons is in `_includes/research-interests.html`. The homepage, Teaching, archive and community entry files contain only settings between `---` lines.

The `.home .signature > a` rule in `style.css` requests Snell Roundhand just for the homepage name, as on the original site. A device without that font will use its own fallback.

Update `cv.pdf` in place to keep its address. To change the portrait use `_data/home.yml`. Set `night_hover` under `portrait` if a separate dark animation becomes available. The homepage script in `assets/js/portrait.js` handles the hover effect. The shared calendar and existing analytics settings are in `_includes/scripts.html`. The switches `calendar: true` and `analytics: true` apply per page.

Preserve the exact capitalisation of existing URLs, including `Permanent` and `permanent`. To reorganise a source file while keeping a public address, retain its `permalink`. Generated files in `_site/` are overwritten at each build.

## Optional local checks

With Jekyll installed, run the following from the repository root. The Ruby check uses standard libraries and reads the built site.

```sh
jekyll build --safe
ruby _checks/check.rb _site
jekyll serve --safe
```

Open the address printed by Jekyll. Stop the local server with Ctrl+C. In the small checkout made by `prepare.sh`, add `--sparse` to the Ruby command to check skipped PDFs against Git. Use `git sparse-checkout disable` to download all the assets when you need them.

The check looks for repeated page paths, invalid status or programme names, broken supervision references, duplicate course editions, unknown material types, missing pages, relative files and in-page anchors. It does not contact external websites or inspect the contents of PDFs.
