(function () {
  var magazinePages = [];
  for (var page = 1; page <= 46; page++) magazinePages.push(page);

  window.PROJECTS = [
    {
      id: "magazin",
      title: { de: "AMIRACLES MAGAZIN N°1", en: "AMIRACLES MAGAZINE N°1" },
      kind: { de: "Editorial Design", en: "Editorial Design" },
      year: "2025",
      summary: {
        de: "Ein 46-seitiges Musikmagazin – vom Konzept bis zur druckfertigen Gestaltung.",
        en: "A 46-page music magazine, developed from concept through to print-ready design."
      },
      fields: {
        context: {
          de: "Hochschulprojekt im Typografiekurs.",
          en: "University project for a typography course."
        },
        briefing: {
          de: "Für den Typografiekurs sollte ich ein Magazin erstellen und eigene Arbeiten darin einbetten. Weil ich mich beim Arbeiten ohnehin auf Musik konzentrierte, entwickelte ich ein Musikmagazin.",
          en: "For a typography course, I was asked to create a magazine that brought together my work. Since I naturally focused on music while working, I developed a music magazine."
        },
        tools: { de: "InDesign, Photoshop", en: "InDesign, Photoshop" },
        contribution: {
          de: "Idee, Konzept und Gestaltung stammen von mir. Die Fotografien habe ich aus Online-Interviews und anderen Internetquellen recherchiert und ausgewählt.",
          en: "I developed the idea, concept and design. I researched and selected the photographs from online interviews and other internet sources."
        },
        learning: {
          de: "Die erste professionelle Magazinproduktion hat besonders beim Druck viel Aufmerksamkeit für technische Details verlangt. Gerade diese Herausforderung hat mir viel Spaß gemacht.",
          en: "Preparing my first professionally produced magazine for print meant paying close attention to technical details. That challenge was also one of the most rewarding parts."
        }
      },
      preview: "assets/images/magazine/28.10_AMIRACLES MAGAZIN N°1_page-0001.jpg",
      media: {
        flipbook: {
          folder: "assets/images/magazine/",
          name: "28.10_AMIRACLES MAGAZIN N°1_page-{n}.jpg",
          pad: 4,
          pages: magazinePages,
          trimOuterEdgeOnly: true,
          sound: "assets/audio/magazine-page-turn.mp3"
        }
      }
    },
    {
      id: "enter-the-tub",
      title: { de: "Enter the Tub", en: "Enter the Tub" },
      kind: { de: "3D-Animation", en: "3D Animation" },
      year: "2026",
      summary: {
        de: "Ein selbst entwickeltes Musikvideo – von den Skizzen und 3D-Modellen bis zu Schnitt und Sound.",
        en: "A self-directed music video, from sketches and 3D modelling through to editing and sound."
      },
      fields: {
        context: {
          de: "Hochschulprojekt für einen Einführungskurs in 3D.",
          en: "University project for an introductory 3D course."
        },
        briefing: {
          de: "Für den Kurs sollte ein kurzes Video gerendert werden. Ich entschied mich für ein kleines Musikvideo.",
          en: "The brief was to render a short video for the course. I chose to make a small music video."
        },
        tools: {
          de: "Eigene Skizzen, Blender, DaVinci Resolve",
          en: "Original sketches, Blender, DaVinci Resolve"
        },
        contribution: {
          de: "Idee, Konzept, Modellierung, Rendering, Schnitt und Sound – ich habe alle Produktionsschritte selbst umgesetzt.",
          en: "I handled the idea, concept, modelling, rendering, editing and sound, completing the entire production myself."
        },
        learning: {
          de: "Die passenden Rendereinstellungen zu finden, war die größte Herausforderung. Manche Schritte dauerten lange – ein leistungsstarker Laptop hat dabei definitiv die Nerven geschont.",
          en: "Finding the right render settings was the biggest challenge. Some steps took a long time, so having a powerful laptop definitely helped."
        }
      },
      preview: "assets/images/projects/coverbildmm.png",
      media: { video: "assets/videos/minimusicvideo.mp4" }
    },
    {
      id: "change-process",
      selected: false,
      title: { de: "Change Process", en: "Change Process" },
      kind: { de: "3D-Animation", en: "3D Animation" },
      year: "2026",
      summary: {
        de: "Eine interaktive Installationsidee als Zugreise, die Besucher:innen zum Perspektivwechsel einlädt.",
        en: "An interactive installation concept framed as a train journey, inviting visitors to shift perspective."
      },
      fields: {
        context: {
          de: "Hochschulprojekt, gemeinsam mit einer Kommilitonin entwickelt.",
          en: "University project developed with a fellow student."
        },
        briefing: {
          de: "Gesucht war eine Installation, die Besucher:innen einen Perspektivwechsel ermöglicht und sie mit einer neuen Erkenntnis entlässt. Inspiriert von Kokology – spielerischen japanischen Selbsttests, die mit kurzen Geschichten und Fragen Denk- und Verhaltensmuster erkunden – entwickelten wir eine Zugreise. Die Besucher:innen treffen darin Entscheidungen, angelehnt an Freuds erste Meditationstechnik.",
          en: "We were asked to imagine an installation that would shift visitors' perspective and leave them with a new insight. Inspired by Kokology—playful Japanese self-tests that explore thought and behaviour through short stories and questions—we created a train journey where visitors make choices, drawing on Freud's first meditation technique."
        },
        analysis: {
          de: "Die Station wurde bei uns an der Universität aufgebaut. Besucher:innen durchliefen eine Zugreise und trafen dabei Entscheidungen. Die Fragen, Antwortmöglichkeiten und ihre Bedeutungen haben wir selbst entwickelt. Am Ende erhielt jede Person eine Persönlichkeitsanalyse: Die KI setzte ausschließlich unsere vorab festgelegten Deutungen zusammen und formulierte sie. Den Text druckten wir wie eine Quittung aus.",
          en: "We built the station at our university. Visitors took a train journey and made a series of choices. We developed all the questions, answer options and their meanings ourselves. At the end, each person received a personality analysis: the AI only combined our predefined interpretations and put them into words. We printed the text like a receipt."
        },
        tools: { de: "Blender, Adobe Premiere Pro", en: "Blender, Adobe Premiere Pro" },
        contribution: {
          de: "Die Animationen, der Sound sowie Teile der Konzeption und die Fragen stammen von mir.",
          en: "I created the animations and sound, and contributed to parts of the concept and the questions."
        }
      },
      preview: "assets/images/projects/web_changeprocess_bild.png",
      media: {
        video: "assets/videos/web_Bahnhofvideo.mp4",
        gallery: [
          {
            type: "image",
            src: "assets/images/projects/change-process-receipt.jpg",
            alt: { de: "Gedruckte Persönlichkeitsanalyse im Quittungsformat", en: "Personality analysis printed as a receipt" }
          },
          {
            type: "image",
            src: "assets/images/projects/change-process-station.jpg",
            alt: { de: "Die interaktive Station an der Universität", en: "The interactive station at the university" }
          },
          {
            type: "video",
            src: "assets/videos/change-process-installation.mp4",
            poster: "assets/images/projects/change-process-station.jpg",
            alt: { de: "Aufnahmen der Change-Process-Installation", en: "Footage of the Change Process installation" }
          }
        ]
      }
    },
    {
      id: "sans-repere",
      title: { de: "Sans Repère", en: "Sans Repère" },
      kind: { de: "Bewegtbild", en: "Moving Image" },
      year: "2026",
      summary: {
        de: "Ein einminütiger Experimentalfilm über innere Unruhe und Orientierungslosigkeit im urbanen Raum.",
        en: "A one-minute experimental film exploring inner unrest and disorientation in an urban landscape."
      },
      fields: {
        context: { de: "Freies Projekt.", en: "Independent project." },
        briefing: {
          de: "Inspiriert vom berühmten Dolly-Zoom aus Mathieu Kassovitz’ La Haine untersucht der Film das Gefühl, im urbanen Raum die Orientierung zu verlieren. Ein Freund bewegt sich scheinbar ziellos durch die Szenerie.",
          en: "Inspired by the famous dolly zoom in Mathieu Kassovitz's La Haine, the film explores the feeling of losing one's bearings in an urban space as a friend moves seemingly without direction."
        },
        tools: {
          de: "Photoshop, Procreate, DaVinci Resolve",
          en: "Photoshop, Procreate, DaVinci Resolve"
        },
        contribution: {
          de: "Fotografie, Schnitt, Color Grading und Sound habe ich vollständig selbst umgesetzt.",
          en: "I created the photography, edit, colour grade and sound."
        },
        implementation: {
          de: "Ein einminütiger Schwarz-Weiß-Experimentalfilm aus Foto- und Videomaterial. Verschachtelte Ebenen, rhythmische Schnitte und kontraststarkes Grading mit gezielt eingesetzten Tonwerten und Körnung brechen die visuelle Wahrnehmung auf.",
          en: "A one-minute black-and-white experimental film made from stills and video. Layering, rhythmic editing and high-contrast grading—with deliberate tonal range and grain—disrupt the viewer's perception."
        },
        learning: {
          de: "Im Mittelpunkt stand das Experimentieren mit Bildrhythmus, Überlagerungen und der Wirkung reduzierter Tonwerte in DaVinci Resolve.",
          en: "The project was an experiment in visual rhythm, layered images and the effect of reduced tonal values in DaVinci Resolve."
        }
      },
      preview: "assets/images/projects/juniorintrotitelbild.png",
      media: { video: "assets/videos/juniorintro.mp4", volume: 0.5 }
    },
    {
      id: "briefe-an-milena",
      title: { de: "Briefe an Milena", en: "Letters to Milena" },
      kind: { de: "Editorial Design", en: "Editorial Design" },
      year: "2024",
      summary: {
        de: "Eine visuelle Adaption von Kafkas Briefen an Milena Jesenská – gestaltet als Magazin.",
        en: "A visual adaptation of Kafka's letters to Milena Jesenská, designed as a magazine."
      },
      fields: {
        context: {
          de: "Eine moderne Adaption von Franz Kafkas Briefen an Milena Jesenská.",
          en: "A contemporary adaptation of Franz Kafka's letters to Milena Jesenská."
        },
        contribution: {
          de: "Magazinkonzept und Gestaltung.",
          en: "Magazine concept and design."
        }
      },
      preview: "assets/images/briefe-milena/print-copy-02.jpg",
      media: {
        flipbook: {
          folder: "assets/images/briefe-milena/",
          name: "page-{n}.jpg",
          pad: 4,
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
          ratio: 0.7,
          trimOuterEdgeOnly: true,
          sound: "assets/audio/magazine-page-turn.mp3"
        }
      },
      extraRows: [
        {
          columns: 3,
          items: [
            {
              src: "assets/images/briefe-milena/print-copy-01.jpg",
              alt: { de: "Das gedruckte Magazin aufgefächert", en: "The printed magazine opened like a fan" }
            },
            {
              src: "assets/images/briefe-milena/print-copy-02.jpg",
              alt: { de: "Das gedruckte Magazin mit Titelseite", en: "The printed magazine showing its cover" }
            },
            {
              src: "assets/images/briefe-milena/print-copy-03.jpg",
              alt: { de: "Das gedruckte Magazin mit aufgeschlagenen farbigen Seiten", en: "The printed magazine open to colourful pages" }
            }
          ]
        },
        {
          columns: 2,
          items: [
            {
              src: "assets/images/briefe-milena/print-copy-04.jpg",
              alt: { de: "Das gedruckte Magazin von vorn", en: "The printed magazine from the front" },
              cropToPortrait: true
            },
            {
              src: "assets/images/briefe-milena/print-copy-05.jpg",
              alt: { de: "Aufgeschlagene schwarze Textseite im Magazin", en: "An open black text page in the magazine" }
            }
          ]
        },
        {
          columns: 2,
          items: [
            {
              src: "assets/images/briefe-milena/print-copy-06.jpg",
              alt: { de: "Aufgeschlagene Bild- und Textseiten im Magazin", en: "An open spread of images and text in the magazine" }
            },
            {
              src: "assets/images/briefe-milena/print-copy-07.jpg",
              alt: { de: "Rückseite und Innenseite des gedruckten Magazins", en: "The back and inside page of the printed magazine" }
            }
          ]
        }
      ]
    },
    {
      id: "cold-warz",
      selected: false,
      title: { de: "Cold Warz", en: "Cold Warz" },
      kind: { de: "Albumcover", en: "Album Cover" },
      year: "2024",
      summary: {
        de: "Albumcover für das Album Cold Warz.",
        en: "Album artwork for the album Cold Warz."
      },
      fields: {
        context: {
          de: "Freie Arbeit für einen Freund.",
          en: "Independent project for a friend."
        },
        briefing: {
          de: "Ein Coverbild für sein damals neues Album Cold Warz.",
          en: "Create cover artwork for his then-new album Cold Warz."
        },
        tools: {
          de: "Eigene Skizzen, Procreate",
          en: "Original sketches, Procreate"
        },
        contribution: {
          de: "Ich habe die Gestaltung vollständig umgesetzt. Die Idee, Illustrationen aus „Wo die wilden Kerle wohnen“ einzubeziehen, kam von meinem Freund; die Gemälde von Tomás Sánchez waren meine eigene Inspiration.",
          en: "I created the artwork from start to finish. My friend suggested incorporating illustrations from Where the Wild Things Are; Tomás Sánchez's paintings were my own inspiration."
        },
        learning: {
          de: "Das Projekt hat mir viel Spaß gemacht. Ich hatte gerade ein iPad gekauft und Procreate neu kennengelernt. Während der Arbeit habe ich ausprobiert, was das Programm alles kann, und seitdem immer mehr Sicherheit damit gewonnen.",
          en: "I really enjoyed the project. I had just bought an iPad and was new to Procreate. I learned what the app could do by experimenting as I worked, and have become more confident with it since."
        }
      },
      inspirations: {
        heading: { de: "Inspirationen", en: "Inspiration" },
        links: [
          {
            href: "https://www.harpercollins.com/products/where-the-wild-things-are-maurice-sendak",
            label: {
              de: "Maurice Sendak – „Wo die wilden Kerle wohnen“ (Buch und Illustrationen)",
              en: "Maurice Sendak — Where the Wild Things Are (book and illustrations)"
            }
          },
          {
            href: "https://www.tomassanchez.com/catalogue",
            label: { de: "Tomás Sánchez – Werkkatalog", en: "Tomás Sánchez — Catalogue" }
          }
        ]
      },
      preview: "assets/images/projects/cold-warz/cover.jpg",
      media: {
        image: "assets/images/projects/cold-warz/cover.jpg",
        previewSlides: [
          "assets/images/projects/cold-warz/cover.jpg",
          "assets/images/projects/cold-warz/sketch-01.jpg",
          "assets/images/projects/cold-warz/sketch-02.jpg",
          "assets/images/projects/cold-warz/sketch-03.jpg",
          "assets/images/projects/cold-warz/sketch-04.jpg",
          "assets/images/projects/cold-warz/sketch-05.jpg"
        ]
      },
      externalLink: {
        href: "https://open.spotify.com/album/3vCcwlRtWGUj1equv4bFnM?si=iMpRc8IaRjeLCkEsHDBynw",
        label: { de: "Album auf Spotify ansehen", en: "View album on Spotify" }
      },
      extraRows: [
        {
          columns: 3,
          items: [
            {
              src: "assets/images/projects/cold-warz/sketch-01.jpg",
              alt: { de: "Erste Skizze zum Albumcover", en: "First album cover sketch" }
            },
            {
              src: "assets/images/projects/cold-warz/sketch-02.jpg",
              alt: { de: "Zweite Skizze zum Albumcover", en: "Second album cover sketch" }
            },
            {
              src: "assets/images/projects/cold-warz/sketch-03.jpg",
              alt: { de: "Dritte Skizze zum Albumcover", en: "Third album cover sketch" }
            }
          ]
        },
        {
          columns: 2,
          items: [
            {
              src: "assets/images/projects/cold-warz/sketch-04.jpg",
              alt: { de: "Vierte Skizze zum Albumcover", en: "Fourth album cover sketch" }
            },
            {
              src: "assets/images/projects/cold-warz/sketch-05.jpg",
              alt: { de: "Fünfte Skizze zum Albumcover", en: "Fifth album cover sketch" }
            }
          ]
        }
      ]
    },
    {
      id: "meyrou-covers-2026",
      selected: false,
      title: { de: "Meyrou", en: "Meyrou" },
      kind: { de: "Albumcover", en: "Album Cover" },
      year: "2026",
      summary: {
        de: "Coverarbeiten für die EP „Dateien“, die Single „Projekt.5“ und den geplanten Release „Perserteppich“ – im Look von MacBook-Ordnern.",
        en: "Cover artwork for the EP “Dateien”, the single “Projekt.5” and the planned release “Perserteppich”, presented as MacBook folders."
      },
      fields: {
        context: {
          de: "Freie Coverarbeit für den Künstler Meyrou.",
          en: "Independent cover design for the artist Meyrou."
        },
        briefing: {
          de: "Für die EP „Dateien“ und die Singles „Projekt.5“ und „Perserteppich“ war der Rahmen gesetzt: Die Cover sollten wie Inhalte in einem MacBook-Ordner erscheinen. „Perserteppich“ ist als möglicher Release geplant.",
          en: "The brief for the EP “Dateien” and the singles “Projekt.5” and “Perserteppich” was to present each cover as content inside a MacBook folder. “Perserteppich” is a possible upcoming release."
        },
        tools: {
          de: "Zunächst Affinity, später Photoshop",
          en: "Affinity at first, then Photoshop"
        },
        contribution: {
          de: "Die Idee, die Cover im Look von MacBook-Ordnern zu zeigen, kam von Lucien. Ich entwickelte die Gestaltung innerhalb der Ordner und setzte die Cover um.",
          en: "The idea to present the covers as MacBook folders came from Lucien. I developed the artwork inside the folders and created the covers."
        },
        learning: {
          de: "Da ich nur wenige Informationen über die Songs erhielt, blieb mein kreativer Spielraum begrenzt. Beim nächsten Projekt möchte ich mich mit dem Artist zusammensetzen, die Songs anhören und seine Vision besser verstehen, um daraus Ideen zu entwickeln.",
          en: "With limited information about the songs, my creative freedom was constrained. Next time, I would sit down with the artist, listen to the tracks and understand their vision first, so I can draw inspiration from the music."
        }
      },
      preview: "assets/images/projects/meyrou/dateien-selected.jpg",
      media: {
        image: "assets/images/projects/meyrou/dateien-selected.jpg",
        previewSlides: [
          "assets/images/projects/meyrou/dateien-selected.jpg",
          "assets/images/projects/meyrou/projekt-5-selected.jpg",
          "assets/images/projects/meyrou/perserteppich-selected.jpg"
        ]
      },
      externalLinks: [
        {
          href: "https://open.spotify.com/album/4v7CbDSyK25eQF7CP46WED?si=4VJl9-eLTROw3ER37ioeWg",
          label: { de: "EP „Dateien“ auf Spotify ansehen", en: "View the “Dateien” EP on Spotify" }
        },
        {
          href: "https://open.spotify.com/album/0CrSRFH1Q60fD4xt08OHKu?si=weA5seVcT7-WuX1NeXLIWQ",
          label: { de: "Single „Projekt.5“ auf Spotify ansehen", en: "View the “Projekt.5” single on Spotify" }
        }
      ],
      extraRows: [
        {
          title: { de: "EP „Dateien“ – alternative Entwürfe", en: "EP “Dateien” — alternate concepts" },
          columns: 3,
          items: [
            {
              src: "assets/images/projects/meyrou/dateien-option-01.jpg",
              alt: { de: "Alternative Gestaltung für die EP Dateien, Entwurf 1", en: "Alternative artwork for the Dateien EP, concept 1" },
              caption: { de: "Alternative 1", en: "Alternative 1" }
            },
            {
              src: "assets/images/projects/meyrou/dateien-option-02.jpg",
              alt: { de: "Alternative Gestaltung für die EP Dateien, Entwurf 2", en: "Alternative artwork for the Dateien EP, concept 2" },
              caption: { de: "Alternative 2", en: "Alternative 2" }
            },
            {
              src: "assets/images/projects/meyrou/dateien-option-03.jpg",
              alt: { de: "Alternative Gestaltung für die EP Dateien, Entwurf 3", en: "Alternative artwork for the Dateien EP, concept 3" },
              caption: { de: "Alternative 3", en: "Alternative 3" }
            },
            {
              src: "assets/images/projects/meyrou/dateien-option-04.jpg",
              alt: { de: "Alternative Gestaltung für die EP Dateien, Entwurf 4", en: "Alternative artwork for the Dateien EP, concept 4" },
              caption: { de: "Alternative 4", en: "Alternative 4" }
            },
            {
              src: "assets/images/projects/meyrou/dateien-option-05.jpg",
              alt: { de: "Alternative Gestaltung für die EP Dateien, Entwurf 5", en: "Alternative artwork for the Dateien EP, concept 5" },
              caption: { de: "Alternative 5", en: "Alternative 5" }
            }
          ]
        },
        {
          title: { de: "Single „Projekt.5“", en: "Single “Projekt.5”" },
          columns: 3,
          items: [
            {
              src: "assets/images/projects/meyrou/projekt-5-selected.jpg",
              alt: { de: "Ausgewähltes Cover der Single Projekt.5", en: "Selected cover for the Projekt.5 single" },
              caption: { de: "Ausgewähltes Cover", en: "Selected cover" }
            },
            {
              src: "assets/images/projects/meyrou/projekt-5-option-01.jpg",
              alt: { de: "Alternative 1 für das Cover der Single Projekt.5", en: "Alternative 1 for the Projekt.5 single cover" },
              caption: { de: "Alternative 1", en: "Alternative 1" }
            },
            {
              src: "assets/images/projects/meyrou/projekt-5-option-02.jpg",
              alt: { de: "Alternative 2 für das Cover der Single Projekt.5", en: "Alternative 2 for the Projekt.5 single cover" },
              caption: { de: "Alternative 2", en: "Alternative 2" }
            },
            {
              src: "assets/images/projects/meyrou/projekt-5-option-03.jpg",
              alt: { de: "Alternative 3 für das Cover der Single Projekt.5", en: "Alternative 3 for the Projekt.5 single cover" },
              caption: { de: "Alternative 3", en: "Alternative 3" }
            },
            {
              src: "assets/images/projects/meyrou/projekt-5-option-04.jpg",
              alt: { de: "Alternative 4 für das Cover der Single Projekt.5", en: "Alternative 4 for the Projekt.5 single cover" },
              caption: { de: "Alternative 4", en: "Alternative 4" }
            }
          ]
        },
        {
          title: { de: "Single „Perserteppich“ – geplant", en: "Single “Perserteppich” — planned" },
          columns: 3,
          items: [
            {
              src: "assets/images/projects/meyrou/perserteppich-selected.jpg",
              alt: { de: "Ausgewähltes Cover für die geplante Single Perserteppich", en: "Selected cover for the planned Perserteppich single" },
              caption: { de: "Ausgewähltes Cover", en: "Selected cover" }
            },
            {
              src: "assets/images/projects/meyrou/perserteppich-option-01.jpg",
              alt: { de: "Alternative 1 für das Cover der Single Perserteppich", en: "Alternative 1 for the Perserteppich single cover" },
              caption: { de: "Alternative 1", en: "Alternative 1" }
            },
            {
              src: "assets/images/projects/meyrou/perserteppich-option-02.jpg",
              alt: { de: "Alternative 2 für das Cover der Single Perserteppich", en: "Alternative 2 for the Perserteppich single cover" },
              caption: { de: "Alternative 2", en: "Alternative 2" }
            }
          ]
        }
      ]
    },
    {
      id: "headache-album-cover",
      selected: false,
      title: { de: "Headache", en: "Headache" },
      kind: { de: "Albumcover", en: "Album Cover" },
      year: "2026",
      summary: {
        de: "Freie Coverstudie zum Album „The Head Hurts but the Heart Knows the Truth“.",
        en: "An independent cover concept for the album “The Head Hurts but the Heart Knows the Truth”."
      },
      fields: {
        context: {
          de: "Freie, nicht beauftragte Konzeptarbeit.",
          en: "Independent, uncommissioned concept work."
        },
        briefing: {
          de: "Ich habe die Songs des Albums angehört und dazu ein assoziatives Bild gemalt, das ich als Coveridee weiterentwickelt habe.",
          en: "I listened to the album's songs and painted an associative image, then developed it into a cover concept."
        },
        tools: {
          de: "Aquarellfarben, Photoshop",
          en: "Watercolour, Photoshop"
        },
        contribution: {
          de: "Bildidee, Aquarellmalerei und die verschiedenen Coverversionen habe ich selbst gestaltet. Das Konzept wollte ich eventuell dem Künstler vorschlagen; es ist kein offizielles Albumcover.",
          en: "I created the concept, watercolour painting and different cover versions myself. I may share the concept with the artist; it is not the official album cover."
        }
      },
      preview: "assets/images/projects/headache/cover-selected.jpg",
      media: {
        image: "assets/images/projects/headache/cover-selected.jpg",
        previewSlides: [
          "assets/images/projects/headache/cover-selected.jpg",
          "assets/images/projects/headache/cover-option-02.jpg",
          "assets/images/projects/headache/cover-option-03.jpg",
          "assets/images/projects/headache/cover-option-04.jpg",
          "assets/images/projects/headache/cover-option-05.jpg",
          "assets/images/projects/headache/cover-option-06.jpg",
          "assets/images/projects/headache/cover-option-07.jpg"
        ]
      },
      externalLink: {
        href: "https://open.spotify.com/album/3g16U5C8SE3xYybOaqF94x?si=Hsw8-mLGRYqDvos4EMvXWg",
        label: { de: "Album auf Spotify ansehen", en: "View album on Spotify" }
      },
      extraRows: [
        {
          title: { de: "Weitere Coverversionen", en: "Other cover versions" },
          columns: 3,
          items: [
            {
              src: "assets/images/projects/headache/cover-option-02.jpg",
              alt: { de: "Coverversion 2 für Headache", en: "Cover version 2 for Headache" },
              caption: { de: "Version 2", en: "Version 2" }
            },
            {
              src: "assets/images/projects/headache/cover-option-03.jpg",
              alt: { de: "Coverversion 3 für Headache", en: "Cover version 3 for Headache" },
              caption: { de: "Version 3", en: "Version 3" }
            },
            {
              src: "assets/images/projects/headache/cover-option-04.jpg",
              alt: { de: "Coverversion 4 für Headache", en: "Cover version 4 for Headache" },
              caption: { de: "Version 4", en: "Version 4" }
            },
            {
              src: "assets/images/projects/headache/cover-option-05.jpg",
              alt: { de: "Coverversion 5 für Headache", en: "Cover version 5 for Headache" },
              caption: { de: "Version 5", en: "Version 5" }
            },
            {
              src: "assets/images/projects/headache/cover-option-06.jpg",
              alt: { de: "Coverversion 6 für Headache", en: "Cover version 6 for Headache" },
              caption: { de: "Version 6", en: "Version 6" }
            },
            {
              src: "assets/images/projects/headache/cover-option-07.jpg",
              alt: { de: "Coverversion 7 für Headache", en: "Cover version 7 for Headache" },
              caption: { de: "Version 7", en: "Version 7" }
            }
          ]
        }
      ]
    },
    {
      id: "misunderstood-video",
      selected: false,
      title: { de: "Missunderstood Video", en: "Missunderstood Video" },
      kind: { de: "Bewegtbild", en: "Moving Image" },
      year: "2025",
      summary: {
        de: "Ein Fisheye-Musikvideo über das Gefühl, sich beim Kennenlernen über das Handy misszuverstehen.",
        en: "A fisheye music video about the feeling of misunderstanding someone new over the phone."
      },
      fields: {
        briefing: {
          de: "Das Video ist kein Lösungsversuch, sondern ein Ausdruck des Gefühls, wenn die Kommunikation mit einer neuen Bekanntschaft über das Handy schwierig ist. Ich hatte außerdem Lust, ein kleines Musikvideo mit einer Fisheye-Linse zu drehen.",
          en: "The video is not a solution, but an expression of how it feels when communication with someone new is difficult over the phone. I also wanted to shoot a small music video with a fisheye lens."
        },
        tools: { de: "DaVinci Resolve", en: "DaVinci Resolve" },
        contribution: {
          de: "Schnitt und Color Grading.",
          en: "Editing and colour grading."
        },
        music: {
          de: "„Understood“ von Mick Jenkins",
          en: "“Understood” by Mick Jenkins"
        }
      },
      preview: "assets/images/projects/misunderstood-video-preview.png",
      media: { video: "assets/videos/misunderstood-video.mp4" }
    }
  ];

  window.ARCHIVE_ITEMS = [];
  function addArchiveSeries(category, title, sourcePrefix, count, order) {
    var indices = order || Array.from({ length: count }, function (_, index) { return index + 1; });
    indices.forEach(function (index) {
      var number = ("0" + index).slice(-2);
      window.ARCHIVE_ITEMS.push({
        category: category,
        title: { de: title + " " + number, en: title + " " + number },
        src: "assets/images/archive/" + sourcePrefix + number + ".jpg"
      });
    });
  }

  addArchiveSeries("blender", "Star", "blender-star-", 7, [1, 2, 7]);
  window.ARCHIVE_ITEMS.push({
    category: "blender",
    title: { de: "Ornaments 17", en: "Ornaments 17" },
    src: "assets/videos/ornaments-loop.mp4",
    type: "video"
  });
  addArchiveSeries("blender", "Ornaments", "blender-ornaments-", 16, [3, 5, 6, 7, 9]);
  window.ARCHIVE_ITEMS.push(
    { category: "visual", title: { de: "Illusion", en: "Illusion" }, src: "assets/images/archive/visual-illusion-01.jpg" },
    { category: "poster", title: { de: "WeHear You – Poster", en: "WeHear You – Poster" }, src: "assets/images/archive/visual-wehear-01.jpg" },
    { category: "album-covers", title: { de: "Albumcover 1", en: "Album cover 1" }, src: "assets/images/archive/visual-album-01-square.jpg" },
    { category: "album-covers", title: { de: "Albumcover 2", en: "Album cover 2" }, src: "assets/images/archive/visual-album-02.jpg" },
    {
      category: "blender",
      title: { de: "Martini Matcha 01", en: "Martini Matcha 01" },
      src: "assets/videos/martini-matcha.mp4",
      type: "video",
      poster: "assets/images/archive/blender-martini-matcha-02.jpg"
    },
    {
      category: "visual",
      title: { de: "Blühende Pflanze", en: "Blooming Plant" },
      src: "assets/videos/blooming-plant-touchdesigner.mp4",
      type: "video",
      poster: "assets/images/archive/visual-blooming-plant.png",
      tools: "TouchDesigner"
    },
    {
      category: "visual",
      title: { de: "Spidernet", en: "Spidernet" },
      src: "assets/videos/spidernet-touchdesigner.mp4",
      type: "video",
      poster: "assets/images/archive/visual-spidernet.png",
      tools: "TouchDesigner"
    },
    { category: "visual", title: { de: "Gothic Window 01", en: "Gothic Window 01" }, src: "assets/images/archive/blender-gothic-window-01.jpg" },
    { category: "visual", title: { de: "Gothic Window 02", en: "Gothic Window 02" }, src: "assets/images/archive/blender-gothic-window-02.jpg" },
    { category: "visual", title: { de: "Gothic Window 03", en: "Gothic Window 03" }, src: "assets/images/archive/blender-gothic-window-03.jpg" },
    { category: "visual", title: { de: "Gothic Window 04", en: "Gothic Window 04" }, src: "assets/images/archive/blender-gothic-window-04.jpg" },
    { category: "visual", title: { de: "Neomachina 01", en: "Neomachina 01" }, src: "assets/images/archive/visual-neomachina-01.jpg" },
    { category: "visual", title: { de: "Neomachina 02", en: "Neomachina 02" }, src: "assets/images/archive/visual-neomachina-02.jpg" },
    { category: "visual", title: { de: "Neomachina 03", en: "Neomachina 03" }, src: "assets/images/archive/visual-neomachina-03.jpg" },
    { category: "visual", title: { de: "Neomachina 04", en: "Neomachina 04" }, src: "assets/images/archive/visual-neomachina-04.jpg" },
    {
      category: "visual",
      title: { de: "Neomachina 05", en: "Neomachina 05" },
      alt: { de: "Neomachina – Ausgangscollage", en: "Neomachina – original collage" },
      src: "assets/images/archive/visual-neomachina-05.jpg",
      caption: {
        de: "Ausgangsbild: handgefertigte Mixed-Media-Collage; danach digital farblich bearbeitet.",
        en: "Starting point: handmade mixed-media collage, then digitally color-treated."
      }
    }
  );
})();
