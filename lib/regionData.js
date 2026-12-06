// lib/regionData.js

export const armeniaCards = [
  {
    slug: "kond-gallery",
    tag: "Community art",
    title: "Kond Gallery",
    description:
      "Explore street art in the historic Kond neighborhood.",
    image: "/arm-world/kondgallery.jpg",
    sources: [
      { title: 'Kond — Yerevan Historical District', url: 'https://www.visityerevan.am/places/details/414/en/', description: 'Official city tourism overview of Kond’s history and architecture.' },
      { title: 'Getting to Know Kond', url: 'https://armenia.travel/articles/getting-to-know-kond/', description: 'Armenia Travel background on the historic neighborhood.' },
      { title: 'Kond in Yerevan — Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Kond_in_Yerevan.jpg', description: 'Photograph source and Creative Commons attribution details.' }
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kond_in_Yerevan.jpg',
      intro:
        "Kond is one of Yerevan's oldest neighborhoods. Street art has brought new color and creative expression to its historic streets, turning parts of the neighborhood into an open-air gallery.",
      images: [
        "/arm-world/kondgallery.jpg",
        "/arm-world/kondgallery2.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kond_in_Yerevan.jpg', alt: 'Kond historic district, Yerevan', caption: 'Kond historic district, Yerevan', credit: 'Photo: Tiia Monto / Wikimedia Commons · CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Kond_in_Yerevan.jpg' },
      ],
      sections: [
        {
          heading: "Art in the neighborhood",
          text:
            "Artists have created murals and artworks on walls throughout Kond, combining contemporary artistic expression with the atmosphere of the historic district.",
        },
        {
          heading: "Community and change",
          text:
            "Street art in Kond raises questions about community identity, urban development, preservation and the role of art in public spaces.",
        },
      ],
    },
  },
  {
    slug: "municipality-backed-murals",
    tag: "Sanctioned",
    title: "Municipality-backed murals",
    description:
      "Murals created through organized projects and permitted spaces.",
    image: "/arm-world/Municipality-backed murals.jpg",
    sources: [
      { title: 'Evocabank and Kentron District street-art initiative', url: 'https://www.evoca.am/en/news/life-style/memorandum-of-cooperation-street-arts-by-evoca', description: 'A reported cooperation to introduce new street-art projects in Yerevan.' },
      { title: 'Yerevan Municipality — official website', url: 'https://www.yerevan.am/en/', description: 'Official municipal information and announcements.' },
      { title: 'Photograph — Street mural at night, Yerevan', url: 'https://commons.wikimedia.org/wiki/File:Street_mural_at_night_Yerevan_2026.jpg', description: 'Photograph by Furkan Akkurt; check the Commons file page for license and reuse details.' },
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Street_mural_at_night_Yerevan_2026.jpg',
      intro:
        "Organized mural projects show how street art can be supported by institutions and become part of a city's visual identity.",
      images: [
        "/arm-world/Municipality-backed murals.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Street_mural_at_night_Yerevan_2026.jpg', alt: 'Street mural at night, Yerevan', caption: 'Street mural at night, Yerevan', credit: 'Photo: Furkan Akkurt / Wikimedia Commons · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Street_mural_at_night_Yerevan_2026.jpg' },
      ],
      sections: [
        {
          heading: "Art with permission",
          text:
            "When artists receive permission to paint public walls, street art can be created as a planned cultural project rather than unauthorized graffiti.",
        },
        {
          heading: "Public spaces",
          text:
            "Murals can change the appearance of streets, buildings and public spaces, creating opportunities for artists to share their work with a wider audience.",
        },
      ],
    },
  },
  {
    slug: "art-as-protest",
    tag: "Activism",
    title: "Art as protest",
    description:
      "Street art can become a voice for social and political ideas.",
    image: "/arm-world/Art as protest.webp",
    sources: [
      { title: 'Shushanik Kurghinyan’s Mural and the Revolutionary Art of Molly Crabapple', url: 'https://mediamax.am/en/news/special-report/55161', description: 'Mediamax report about a Yerevan mural and art connected with protest.' },
      { title: 'Visions of protest: Graffiti', url: 'https://www.open.edu/openlearn/history-the-arts/visions-protest-graffiti/content-section-8/', description: 'Open University learning resource on graffiti as communication and protest.' },
      { title: 'Photograph — Armenia and Artsakh graffiti in Yerevan', url: 'https://commons.wikimedia.org/wiki/File:Armenia_and_Artsakh_graffiti_in_Yerevan.jpg', description: 'Photograph by Lévon Hadidian; check the Commons file page for license and reuse details.' },
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Armenia_and_Artsakh_graffiti_in_Yerevan.jpg',
      intro:
        "Street art can communicate messages that go beyond decoration. Artists use walls to express opinions, raise awareness and challenge social norms.",
      images: [
        "/arm-world/Art as protest.webp",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Armenia_and_Artsakh_graffiti_in_Yerevan.jpg', alt: 'Armenia and Artsakh graffiti in Yerevan', caption: 'Armenia and Artsakh graffiti in Yerevan', credit: 'Photo: Lévon Hadidian / Wikimedia Commons · CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Armenia_and_Artsakh_graffiti_in_Yerevan.jpg' },
      ],
      sections: [
        {
          heading: "A voice in public",
          text:
            "Public artwork can make political and social messages visible to people who might never visit a gallery or museum.",
        },
        {
          heading: "Expression and controversy",
          text:
            "Some people see protest art as an important form of freedom of expression. Others may disagree with its location, message or method of creation.",
        },
      ],
    },
  },
  {
    slug: "unapproved-graffiti",
    tag: "Contested",
    title: "Unapproved graffiti",
    description:
      "Graffiti created without permission can raise questions about ownership and vandalism.",
    image: "/arm-world/Unapproved graffiti.jpg",
    sources: [
      { title: 'Graffiti art — Tate', url: 'https://www.tate.org.uk/art/art-terms/g/graffiti-art', description: 'Tate’s overview of graffiti art and its forms.' },
      { title: 'Vandalism Act 1966 — Singapore Statutes Online', url: 'https://sso.agc.gov.sg/Act/VA1966', description: 'Primary legal text for Singapore’s rules on unauthorized marking of property.' },
      { title: 'Photograph — Graffiti in Yerevan', url: 'https://commons.wikimedia.org/wiki/File:Yerevan_graffiti.jpg', description: 'Photograph by Lévon Hadidian; check the Commons file page for license and reuse details.' },
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yerevan_graffiti.jpg',
      intro:
        "Not every graffiti artwork is created with permission. Painting on someone else's property without authorization can be considered vandalism.",
      images: [
        "/arm-world/Unapproved graffiti.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yerevan_graffiti.jpg', alt: 'Graffiti in Yerevan', caption: 'Graffiti in Yerevan', credit: 'Photo: Lévon Hadidian / Wikimedia Commons · CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Yerevan_graffiti.jpg' },
      ],
      sections: [
        {
          heading: "Permission matters",
          text:
            "The location of graffiti and whether the artist has permission are important factors in how the work is viewed and treated under the law.",
        },
        {
          heading: "The debate",
          text:
            "Even when graffiti is visually creative, people may object to it because of property damage, cleanup costs or the absence of permission.",
        },
      ],
    },
  },
  {
    slug: "city-center-graffiti",
    tag: "Urban art",
    title: "City-center graffiti",
    description:
      "Graffiti and street art become part of the everyday urban environment.",
    image: "/arm-world/City-center graffitis.jpg",
    sources: [
      { title: 'Street art — Tate', url: 'https://www.tate.org.uk/art/art-terms/s/street-art', description: 'Overview of street art practices and public-space context.' },
      { title: 'When art takes over the street — UNESCO Courier', url: 'https://www.unesco.org/en/articles/when-art-takes-over-street-0', description: 'Discussion of street art, public spaces and community projects.' },
      { title: 'Photograph — Street art, Pushkin Street, Yerevan', url: 'https://commons.wikimedia.org/wiki/File:Street_art,_Pushkin_street,_Yerevan_(2).jpg', description: 'Photograph by Armineaghayan; check the Commons file page for license and reuse details.' },
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Street_art,_Pushkin_street,_Yerevan_(2).jpg',
      intro:
        "Street art in city centers can transform ordinary streets and surfaces. Its presence can create visual interest while also raising questions about how public space should be used.",
      images: [
        "/arm-world/City-center graffitis.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Street_art,_Pushkin_street,_Yerevan_(2).jpg', alt: 'Street art, Pushkin Street, Yerevan', caption: 'Street art, Pushkin Street, Yerevan', credit: 'Photo: Armineaghayan / Wikimedia Commons · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Street_art,_Pushkin_street,_Yerevan_(2).jpg' },
      ],
      sections: [
        {
          heading: "Street as canvas",
          text:
            "Walls, buildings and other urban surfaces can become spaces for artistic expression, bringing color and creativity into everyday life.",
        },
        {
          heading: "Different perspectives",
          text:
            "Some residents appreciate graffiti as part of urban culture, while others prefer clean walls and regulated public spaces.",
        },
      ],
    },
  },
];

export const worldCards = [
  {
    slug: "east-side-gallery",
    tag: "Art + heritage",
    title: "East Side Gallery, Berlin",
    description:
      "Art on a surviving section of the Berlin Wall.",
    image: "/arm-world/East Side Gallery, Berlin.jpg",
    sources: [
      { title: 'East Side Gallery — Berlin.de', url: 'https://www.berlin.de/en/attractions-and-sights/3559756-3104052-east-side-gallery.en.html', description: 'Berlin’s official city guide to the open-air gallery and the Berlin Wall.' },
      { title: 'East Side Gallery — Wikimedia Commons photograph', url: 'https://commons.wikimedia.org/wiki/File:Berlin_(4163620522).jpg', description: 'Photograph by Ana Raquel S. Hernandes, licensed CC BY-SA 2.0.' }
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_%284163620522%29.jpg',
      intro:
        "The East Side Gallery in Berlin is an open-air gallery on a surviving section of the Berlin Wall. Artists painted the wall following the political changes of 1989–1990.",
      images: [
        "/arm-world/East Side Gallery, Berlin.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Berlin_%284163620522%29.jpg', alt: 'East Side Gallery, Berlin Wall', caption: 'East Side Gallery, Berlin Wall', credit: 'Photo: Ana Raquel S. Hernandes / Wikimedia Commons · CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Berlin_(4163620522).jpg' },
      ],
      sections: [
        {
          heading: "A historical wall",
          text:
            "The wall became a canvas for artists, transforming a symbol of division into a space for art, hope, political messages and freedom.",
        },
        {
          heading: "Preserving art",
          text:
            "The gallery also raises questions about the preservation of public art and how later graffiti or damage can affect historical artworks.",
        },
      ],
    },
  },
  {
    slug: "5pointz",
    tag: "Permission & law",
    title: "5Pointz, New York",
    description:
      "A famous graffiti destination and a landmark legal dispute.",
    image: "/arm-world/5Pointz, New York.jpg",
    sources: [
      { title: 'Castillo v. G&M Realty — U.S. Court of Appeals', url: 'https://law.justia.com/cases/federal/appellate-courts/ca2/18-498/18-498-2020-02-21.html', description: 'Appellate decision concerning destruction of artworks at 5Pointz under VARA.' },
      { title: '5Pointz — Wikimedia Commons photograph', url: 'https://commons.wikimedia.org/wiki/File:5pointz_wall.jpg', description: 'Photograph by P. Lindgren, licensed CC BY-SA 4.0.' }
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/5pointz_wall.jpg',
      intro:
        "5Pointz in Queens, New York, became a famous gathering place for graffiti artists. Its walls displayed large-scale artworks created by many artists before the site was whitewashed in 2013.",
      images: [
        "/arm-world/5Pointz, New York.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/5pointz_wall.jpg', alt: 'Graffiti-covered wall at 5Pointz', caption: 'Graffiti-covered wall at 5Pointz', credit: 'Photo: P. Lindgren / Wikimedia Commons · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:5pointz_wall.jpg' },
      ],
      sections: [
        {
          heading: "A graffiti landmark",
          text:
            "The site had become internationally known as a space for graffiti and aerosol art, where artists created work on walls with the owner's permission.",
        },
        {
          heading: "The legal case",
          text:
            "Artists challenged the destruction of their artworks. The legal dispute became an important case concerning the protection of visual art under United States law.",
        },
      ],
    },
  },
  {
    slug: "philadelphia-mural-arts",
    tag: "Community program",
    title: "Philadelphia Mural Arts",
    description:
      "A public mural program that brings art into communities.",
    image: "/arm-world/Philadelphia Mural Arts.jpg",
    sources: [
      { title: 'Mural Arts Philadelphia — History', url: 'https://muralarts.org/about/history/', description: 'Official history of Philadelphia’s mural program and its community roots.' },
      { title: 'Common Threads — Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:CommonThreads.jpg', description: 'Photograph by Rmarfuggi, licensed CC BY-SA 4.0.' }
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/CommonThreads.jpg',
      intro:
        "Philadelphia's mural program is known for transforming walls into large-scale artworks and connecting artists with communities.",
      images: [
        "/arm-world/Philadelphia Mural Arts.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/CommonThreads.jpg', alt: 'Common Threads mural, Philadelphia', caption: 'Common Threads mural, Philadelphia', credit: 'Photo: Rmarfuggi / Wikimedia Commons · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:CommonThreads.jpg' },
      ],
      sections: [
        {
          heading: "From graffiti to murals",
          text:
            "The program developed as part of efforts to address graffiti and support public art through organized mural projects.",
        },
        {
          heading: "Community participation",
          text:
            "Murals can involve local residents, artists and organizations, creating art that reflects the identity and stories of communities.",
        },
      ],
    },
  },
  {
    slug: "singapore",
    tag: "Zero tolerance",
    title: "Singapore",
    description:
      "Strict laws concerning unauthorized graffiti and vandalism.",
    image: "/arm-world/Singapore.jpg",
    sources: [
      { title: 'Vandalism Act 1966 — Singapore Statutes Online', url: 'https://sso.agc.gov.sg/Act/VA1966', description: 'Official current text of Singapore’s Vandalism Act.' },
      { title: 'Singapore mural — Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:2016_Singapur,_Little_India,_Mural_(04).jpg', description: 'Photograph by Marcin Konsek, licensed CC BY-SA 4.0.' }
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/2016_Singapur,_Little_India,_Mural_%2804%29.jpg',
      intro:
        "Singapore is known for strict laws against vandalism, including unauthorized graffiti. The country's approach emphasizes protecting property and maintaining public spaces.",
      images: [
        "/arm-world/Singapore.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/2016_Singapur,_Little_India,_Mural_%2804%29.jpg', alt: 'Mural in Little India, Singapore', caption: 'Mural in Little India, Singapore', credit: 'Photo: Marcin Konsek / Wikimedia Commons · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:2016_Singapur,_Little_India,_Mural_(04).jpg' },
      ],
      sections: [
        {
          heading: "Strict regulation",
          text:
            "Unauthorized marking or painting of property can result in serious legal consequences under Singapore's vandalism laws.",
        },
        {
          heading: "A different approach",
          text:
            "The strict approach contrasts with cities that support organized graffiti and mural programs, highlighting different views about public art and public order.",
        },
      ],
    },
  },
  {
    slug: "banksy",
    tag: "Market vs. law",
    title: "Banksy",
    description:
      "An anonymous artist whose works challenge the boundaries of art.",
    image: "/arm-world/Banksy.jpg",
    sources: [
      { title: 'Banksy — Google Arts & Culture', url: 'https://artsandculture.google.com/entity/banksy/m023b7b?hl=en-GB', description: 'Background on Banksy’s pseudonymous identity, stencil technique and public artworks.' },
      { title: 'Street art — Tate', url: 'https://www.tate.org.uk/art/art-terms/s/street-art', description: 'Context on street art techniques and artists working in public spaces.' },
      { title: 'Photograph — Banksy Basquiat mural', url: 'https://commons.wikimedia.org/wiki/File:Banksy_basquiat_mural.jpg', description: 'Photograph by Matt Brown; check the Commons file page for license and reuse details.' },
    ],
    detail: {
      coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banksy_basquiat_mural.jpg',
      intro:
        "Banksy is an anonymous street artist known for stencil-based artworks that often contain political, social or satirical messages.",
      images: [
        "/arm-world/Banksy.jpg",
        { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banksy_basquiat_mural.jpg', alt: 'Banksy Basquiat mural', caption: 'Banksy Basquiat mural', credit: 'Photo: Matt Brown / Wikimedia Commons · CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Banksy_basquiat_mural.jpg' },
      ],
      sections: [
        {
          heading: "Art outside galleries",
          text:
            "Banksy's artworks appear in public places, often without conventional gallery settings, and challenge audiences to think about politics, society and the meaning of art.",
        },
        {
          heading: "Value and controversy",
          text:
            "Some works are removed, protected or sold for large sums of money, creating a debate about ownership, permission, the art market and the value of street art.",
        },
      ],
    },
  },
];