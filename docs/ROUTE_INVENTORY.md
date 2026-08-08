# Route Inventory

Status: Historical planning document - see `docs/CURRENT_STATE.md` for the current public surface. Many source routes listed here remain intentionally hidden during minimal launch.

| Route                       | Purpose                         | Feature           | Source                   | Launch-ready             |
| --------------------------- | ------------------------------- | ----------------- | ------------------------ | ------------------------ |
| `/`                         | Minimal public homepage         | core              | static/config            | Public                   |
| `/work/`                    | Work overview                   | `work`            | `content/work.md`        | Public                   |
| `/work/[slug]/`             | Case studies                    | `work`            | work collection          | Placeholder shells       |
| `/work/research/`           | Research shelf                  | `research`        | static                   | Placeholder              |
| `/work/publications/`       | Publications shelf              | `publications`    | static                   | Empty                    |
| `/work/talks/`              | Talks shelf                     | `talks`           | static                   | Empty                    |
| `/work/open-source/`        | Open source shelf               | `openSource`      | static                   | Structural               |
| `/projects/`                | Categorized projects            | `projects`        | projects collection      | Structural               |
| `/projects/[slug]/`         | Project detail                  | `projects`        | projects collection      | Mixed                    |
| `/projects/archive/`        | Archived projects               | `projects`        | projects collection      | Yes                      |
| `/writing/`                 | Writing overview                | `writing`         | writing collection       | Yes                      |
| `/writing/[slug]/`          | Writing detail                  | `writing`         | writing collection       | Yes for musings          |
| `/writing/essays/`          | Essays                          | `essays`          | writing collection       | Draft-only               |
| `/writing/technical-notes/` | Technical notes                 | `technicalNotes`  | writing collection       | Draft-only               |
| `/writing/musings/`         | Musings                         | `musings`         | writing collection       | Yes                      |
| `/writing/field-notes/`     | Field notes                     | `fieldNotes`      | writing collection       | Draft-only               |
| `/writing/lab-notes/`       | Lab notes                       | `labNotes`        | writing collection       | Draft-only               |
| `/writing/reading-notes/`   | Reading notes                   | `readingNotes`    | writing collection       | Empty                    |
| `/writing/tags/[tag]/`      | Tag archive                     | `writing`         | writing collection       | Yes                      |
| `/studio/`                  | Canonical Studio                | `studio`          | static/data              | Structural               |
| `/studio/music/`            | Music overview                  | `music`           | data/content             | Structural               |
| `/studio/music/artists/`    | Artists                         | `artists`         | artists collection       | Draft-only               |
| `/studio/music/albums/`     | Albums                          | `albums`          | albums collection        | Draft-only               |
| `/studio/music/listening/`  | Current listening               | `listening`       | listening collection     | Draft-only               |
| `/studio/music/concerts/`   | Concert archive                 | `concerts`        | concerts collection      | Empty                    |
| `/studio/music/guitar/`     | Guitar                          | `guitar`          | static                   | Placeholder              |
| `/studio/music/playlists/`  | Playlists                       | `playlists`       | static                   | Empty                    |
| `/studio/music/equipment/`  | Equipment                       | `musicEquipment`  | static                   | Empty                    |
| `/studio/photography/`      | Photography                     | `photography`     | photography collection   | Placeholder              |
| `/studio/places/`           | Places                          | `places`          | static                   | Empty                    |
| `/studio/fitness/`          | Fitness                         | `fitness`         | static                   | Conceptual               |
| `/studio/spaces/`           | Spaces                          | `spaces`          | static                   | Placeholder              |
| `/studio/objects/`          | Objects                         | `objects`         | static                   | Empty                    |
| `/studio/systems/`          | Personal systems                | `personalSystems` | project links            | Structural               |
| `/life/*`                   | Compatibility pages             | `life`            | static redirects         | Yes                      |
| `/library/`                 | Library overview                | `library`         | library collections      | Structural               |
| `/library/books/`           | Books                           | `books`           | books collection         | Structural               |
| `/library/papers/`          | Papers                          | `papers`          | papers collection        | Draft-only               |
| `/library/articles/`        | Articles                        | `articles`        | articles collection      | Draft-only               |
| `/library/talks/`           | Talks                           | `libraryTalks`    | libraryTalks collection  | Draft-only               |
| `/library/learning-paths/`  | Learning paths                  | `learningPaths`   | learningPaths collection | Draft-only               |
| `/library/bookmarks/`       | Bookmarks                       | `bookmarks`       | bookmarks collection     | Draft-only               |
| `/collections/`             | Collections overview            | `collections`     | collections collection   | Draft-only               |
| `/collections/[slug]/`      | Collection detail               | `collections`     | collections collection   | Draft-only               |
| `/ideas/`                   | Ideas overview                  | `ideas`           | ideas collection         | Draft-only               |
| `/ideas/[slug]/`            | Idea detail                     | `ideas`           | ideas collection         | Draft-only               |
| `/timeline/`                | Layered timeline                | `timeline`        | timeline collection      | Structural               |
| `/now/`                     | Now page                        | `now`             | now collection           | Needs updates            |
| `/uses/`                    | Uses                            | `uses`            | static                   | Placeholder              |
| `/principles/`              | Principles                      | `principles`      | data                     | Placeholder              |
| `/about/`                   | About                           | core              | `content/about.md`       | Public                   |
| `/contact/`                 | Contact                         | `contact`         | config                   | Yes                      |
| `/archive/`                 | Unified archive                 | `archive`         | collections              | Yes                      |
| `/search/`                  | Static search                   | `search`          | collections              | Yes                      |
| `/colophon/`                | Build/privacy notes             | core              | static                   | Yes                      |
| `/rss.xml`                  | RSS feed                        | `rss`             | writing collection       | Yes                      |
| `/sitemap-index.xml`        | Sitemap index                   | core              | sitemap integration      | Yes                      |
| `/dev/design-review/`       | Development-only review surface | n/a               | components               | Excluded from production |
