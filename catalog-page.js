// Path of Trading • AGPL-3.0 • filter colors and currency fallback data.
// Each isolated script world receives its own non-enumerable copy.
(() => {
  const data = {
    "flags": [
      "crusader",
      "desecrated",
      "elder",
      "forgemarked",
      "fractured",
      "hunter",
      "memoryItem",
      "mutated",
      "redeemer",
      "replica",
      "searing",
      "shaper",
      "synthesised",
      "tangled",
      "veiled",
      "vestigial",
      "warlord"
    ],
    "colors": [
      {
        "searing_item": "#793E30",
        "tangled_item": "#698C89",
        "fractured_item": "#a29162",
        "mutated": "#cd2285",
        "vestigial": "#cba5f2",
        "crucible_item": "rgb(255, 115, 57)",
        "scourge_tier": "rgb(255, 111, 38)",
        "corrupted": "#d20000",
        "twice_corrupted": "#d20000",
        "gem_imbued": "#b8daf1",
        "memory_level": "#bfe2fa",
        "intangibility": "#9bf5bd",
        "fee": "#B0904E",
        "str": "#CF4A2D",
        "dex": "#65E465",
        "int": "#6868EB",
        "ar": "#e75e3f",
        "ev": "#30EB6E",
        "es": "#7EEBEB",
        "ward": "#FFDC90",
        "DoubleCurrency": "#aa9e82",
        "DoubleDivCards": "#0ebaff",
        "ExchangeUnique": "#af6025",
        "normal": "#c8c8c8",
        "magic": "#8888ff",
        "rare": "#ffff77",
        "unique": "#af6025",
        "uniquefoil": "#af6025"
      },
      {
        "fractured_item": "#a29162",
        "mutated": "#ad3340",
        "corrupted": "#d20000",
        "twice_corrupted": "#d20000",
        "fee": "#B0904E",
        "str": "#CF4A2D",
        "dex": "#65E465",
        "int": "#6868EB",
        "ar": "#e75e3f",
        "ev": "#30EB6E",
        "es": "#7EEBEB",
        "ward": "#B5B7D1",
        "spirit": "#EBEB6E",
        "desecrated": "#78b20a",
        "veiled": "#78b20a",
        "sanctified": "#d6ba70",
        "normal": "#c8c8c8",
        "magic": "#8888ff",
        "rare": "#ffff77",
        "unique": "#af6025",
        "uniquefoil": "#af6025"
      }
    ],
    "targets": [
      [
        "chaos",
        "divine",
        "alch",
        "exalted",
        "alt",
        "mirror",
        "chrome",
        "blessed",
        "fusing",
        "jewellers",
        "regal",
        "vaal",
        "chance",
        "annul",
        "aug",
        "regret",
        "scour",
        "transmute",
        "wisdom",
        "fracturing-orb",
        "portal",
        "scrap",
        "whetstone",
        "gcp",
        "bauble",
        "offer"
      ],
      [
        "exalted",
        "greater-exalted-orb",
        "perfect-exalted-orb",
        "divine",
        "chaos",
        "greater-chaos-orb",
        "perfect-chaos-orb",
        "alch",
        "annul",
        "regal",
        "greater-regal-orb",
        "perfect-regal-orb",
        "transmute",
        "greater-orb-of-transmutation",
        "perfect-orb-of-transmutation",
        "aug",
        "greater-orb-of-augmentation",
        "perfect-orb-of-augmentation",
        "chance",
        "vaal",
        "artificers",
        "fracturing-orb",
        "mirror",
        "wisdom"
      ]
    ]
  };
  data.game = Number(
    location.hostname.endsWith('pathofexile2.com') || location.pathname.startsWith('/trade2')
  );
  data.choices = data.targets[data.game];
  data.groups = [];
  Object.defineProperty(globalThis, Symbol.for('pot.catalog.v2'), { value: data, configurable: true });
})();
(() => {
  const cat = globalThis[Symbol.for('pot.catalog.v2')];
  cat.names = {
    chaos: 'Chaos Orb',
    divine: 'Divine Orb',
    alch: 'Orb of Alchemy',
    exalted: 'Exalted Orb',
    alt: 'Orb of Alteration',
    mirror: 'Mirror of Kalandra',
    chrome: 'Chromatic Orb',
    blessed: 'Blessed Orb',
    fusing: 'Orb of Fusing',
    jewellers: "Jeweller's Orb",
    regal: 'Regal Orb',
    vaal: 'Vaal Orb',
    chance: 'Orb of Chance',
    annul: 'Orb of Annulment',
    aug: 'Orb of Augmentation',
    regret: 'Orb of Regret',
    scour: 'Orb of Scouring',
    transmute: 'Orb of Transmutation',
    wisdom: 'Scroll of Wisdom',
    'fracturing-orb': 'Fracturing Orb',
    portal: 'Portal Scroll',
    scrap: "Armourer's Scrap",
    whetstone: "Blacksmith's Whetstone",
    gcp: "Gemcutter's Prism",
    bauble: "Glassblower's Bauble",
    offer: 'Offering to the Goddess',
    artificers: "Artificer's Orb",
  };
  for (const id of new Set(cat.targets.flat()))
    cat.names[id] ||= id
      .split('-')
      .map((x) => (x === 'of' ? x : x[0].toUpperCase() + x.slice(1)))
      .join(' ');
  // Fixed CDN paths. Use the already loaded catalog for realm-specific variants.
  const art = {
    chaos: 'CurrencyRerollRare',
    divine: 'CurrencyModValues',
    exalted: 'CurrencyAddModToRare',
    alch: 'CurrencyUpgradeToRare',
    alt: 'CurrencyRerollMagic',
    mirror: 'CurrencyDuplicate',
    chrome: 'CurrencyRerollSocketColours',
    blessed: 'CurrencyImplicitMod',
    fusing: 'CurrencyRerollSocketLinks',
    jewellers: 'CurrencyRerollSocketNumbers',
    regal: 'CurrencyUpgradeMagicToRare',
    vaal: 'CurrencyVaal',
    chance: 'CurrencyUpgradeRandomly',
    annul: 'AnnullOrb',
    aug: 'CurrencyAddModToMagic',
    regret: 'CurrencyPassiveSkillRefund',
    scour: 'CurrencyConvertToNormal',
    transmute: 'CurrencyUpgradeToMagic',
    wisdom: 'CurrencyIdentification',
    portal: 'CurrencyPortal',
    scrap: 'CurrencyArmourQuality',
    whetstone: 'CurrencyWeaponQuality',
    gcp: 'CurrencyGemQuality',
    bauble: 'CurrencyFlaskQuality',
  };
  cat.cdn = {};
  for (const [id, file] of Object.entries(art))
    cat.cdn[id] = 'https://web.poecdn.com/image/Art/2DItems/Currency/' + file + '.png';
  cat.cdn.offer = 'https://web.poecdn.com/image/Art/2DItems/Maps/Labyrinth.png';
  cat.cdn['fracturing-orb'] =
    'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvRnJhY3R1cmluZ09yYkNvbWJpbmVkIiwic2NhbGUiOjF9XQ/3fb18e8a5b/FracturingOrbCombined.png';
  if (cat.game)
    Object.assign(cat.cdn, {
      chaos:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c0ca392a78/CurrencyRerollRare.png',
      artificers:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRFcXVpcG1lbnRTb2NrZXQiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/5131fd4774/CurrencyAddEquipmentSocket.png',
      exalted:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/ad7c366789/CurrencyAddModToRare.png',
      divine:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lNb2RWYWx1ZXMiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/2986e220b3/CurrencyModValues.png',
      regal:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlTWFnaWNUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/e8fb148e80/CurrencyUpgradeMagicToRare.png',
      'greater-chaos-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c0ca392a78/CurrencyRerollRare.png',
      aug: 'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb01hZ2ljIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c8ad0ddc84/CurrencyAddModToMagic.png',
      vaal: 'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lWYWFsIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/72bc84396c/CurrencyVaal.png',
      alch: 'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlVG9SYXJlIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/9b80b44821/CurrencyUpgradeToRare.png',
      annul:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQW5udWxsT3JiIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/2daba8ccca/AnnullOrb.png',
      transmute:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlVG9NYWdpYyIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2f8e1ff9f8/CurrencyUpgradeToMagic.png',
      chance:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlVG9VbmlxdWUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/93c6cc8d5b/CurrencyUpgradeToUnique.png',
      'greater-exalted-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/ad7c366789/CurrencyAddModToRare.png',
      'greater-regal-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlTWFnaWNUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/e8fb148e80/CurrencyUpgradeMagicToRare.png',
      'perfect-exalted-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/ad7c366789/CurrencyAddModToRare.png',
      'greater-orb-of-transmutation':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlVG9NYWdpYyIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2f8e1ff9f8/CurrencyUpgradeToMagic.png',
      'perfect-orb-of-transmutation':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlVG9NYWdpYyIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2f8e1ff9f8/CurrencyUpgradeToMagic.png',
      'greater-orb-of-augmentation':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb01hZ2ljIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c8ad0ddc84/CurrencyAddModToMagic.png',
      wisdom:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lJZGVudGlmaWNhdGlvbiIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/884f7bc58b/CurrencyIdentification.png',
      'perfect-orb-of-augmentation':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lBZGRNb2RUb01hZ2ljIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c8ad0ddc84/CurrencyAddModToMagic.png',
      'perfect-regal-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lVcGdyYWRlTWFnaWNUb1JhcmUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/e8fb148e80/CurrencyUpgradeMagicToRare.png',
      'perfect-chaos-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c0ca392a78/CurrencyRerollRare.png',
      'fracturing-orb':
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvRnJhY3R1cmluZ09yYiIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/8b85ed1dc2/FracturingOrb.png',
      mirror:
        'https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lEdXBsaWNhdGUiLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/26bc31680e/CurrencyDuplicate.png',
    });

  for (const id of cat.choices)
    if (!cat.cdn[id]) {
      const basic = id
        .replace(/^(greater|perfect)-/, '')
        .replace(/-orb$/, '')
        .replace('orb-of-transmutation', 'transmute')
        .replace('orb-of-augmentation', 'aug');
      cat.cdn[id] = cat.cdn[basic];
    }
})();
