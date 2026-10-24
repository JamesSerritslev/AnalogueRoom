/**
 * Print-order drinks menu for Sanity `pageMenus.sections`.
 * Source: AR Menu Template.pdf
 *
 * Price fields:
 * - glassPrice + bottlePrice for Glass / Bottle columns
 * - price alone for bottle list, beer, spritz, bottle/can
 */

function withKeys(sections) {
  return sections.map((section, si) => ({
    _key: `ms${si}`,
    _type: "menuSection",
    title: section.title,
    ...(section.note ? { note: section.note } : {}),
    ...(section.slug
      ? { slug: { _type: "slug", current: section.slug } }
      : {}),
    categories: (section.categories || []).map((cat, ci) => ({
      _key: `ms${si}c${ci}`,
      _type: "menuCategory",
      title: cat.title,
      columns: cat.columns || "single",
      items: (cat.items || []).map((it, ii) => ({
        _key: `ms${si}c${ci}i${ii}`,
        _type: "menuItem",
        title: it.title,
        ...(it.description ? { description: it.description } : {}),
        ...(it.glassPrice ? { glassPrice: it.glassPrice } : {}),
        ...(it.bottlePrice ? { bottlePrice: it.bottlePrice } : {}),
        ...(it.price ? { price: it.price } : {}),
      })),
    })),
  }))
}

export const SEED_MENU_SECTIONS = withKeys([
  {
    title: "Wines By the Glass",
    slug: "wines",
    categories: [
      {
        title: "Sparkling",
        columns: "glass-bottle",
        items: [
          {
            title: "Luna Hart, Sparkling Gruner Veltliner, 2024",
            glassPrice: "17",
            bottlePrice: "50",
          },
          {
            title: "Piazza, Sparkling Rosé of Nebbiolo",
            glassPrice: "20",
            bottlePrice: "65",
          },
        ],
      },
      {
        title: "Spritz",
        columns: "single",
        items: [
          {
            title: "Prickly Pear Spritz",
            description:
              "Dreamcote Prickly Pear Cider, Lime Juice, Simple Syrup, Tonic",
            price: "15",
          },
          {
            title: "Pumpkin Spice Spritz",
            description:
              "Sorgente Prosecco, House Made Pumpkin Spice Syrup, Soda Water",
            price: "15",
          },
        ],
      },
      {
        title: "Rosé",
        columns: "glass-bottle",
        items: [
          {
            title: "Dragonette, Rosé, 2025",
            glassPrice: "13",
            bottlePrice: "38",
          },
        ],
      },
      {
        title: "Whites: Local Selections",
        columns: "glass-bottle",
        items: [
          {
            title: "Luna Hart, Sauvignon Blanc, 2025",
            glassPrice: "17",
            bottlePrice: "50",
          },
          {
            title: "LaBarge, Albariño, Sta. Rita Hills, 2023",
            glassPrice: "17",
            bottlePrice: "50",
          },
          {
            title: "Lumen, Chardonnay, SMV, 2024",
            glassPrice: "17",
            bottlePrice: "51",
          },
        ],
      },
      {
        title: "Whites: Imports",
        columns: "glass-bottle",
        items: [
          {
            title: "Alexandre Déramé, Muscadet, 2024",
            glassPrice: "13",
            bottlePrice: "38",
          },
          {
            title: "Ramos, ‘Juca’, Vinho Verde, 2025",
            glassPrice: "15",
            bottlePrice: "46",
          },
          {
            title: "Domaine De Fa, Chardonnay, Beaujolais, 2022",
            glassPrice: "17",
            bottlePrice: "67",
          },
        ],
      },
      {
        title: "Reds: Local Selections",
        columns: "glass-bottle",
        items: [
          {
            title: "Perluca Wines, Sangiovese, 2020",
            glassPrice: "17",
            bottlePrice: "50",
          },
          {
            title: "RZN, Syrah, Starfire Vineyard, 2025",
            glassPrice: "18",
            bottlePrice: "55",
          },
          {
            title: "DC Generational Wines, Rhone Blend, 2023",
            glassPrice: "20",
            bottlePrice: "60",
          },
        ],
      },
      {
        title: "Reds: Imports",
        columns: "glass-bottle",
        items: [
          {
            title: "Arnaud Lambert, Cabernet Franc, Loire Valley, 2024",
            glassPrice: "18",
            bottlePrice: "54",
          },
          {
            title: "Brookdale Estate, Syrah, South Africa, 2024",
            glassPrice: "18",
            bottlePrice: "48",
          },
          {
            title: "Luddite ‘Saboteur’ Cab/Shiraz South Africa, 2025",
            glassPrice: "21",
            bottlePrice: "63",
          },
        ],
      },
      {
        title: "Orange & Carbonic",
        columns: "glass-bottle",
        items: [
          {
            title: "Perluca Orange, Malvasia Bianca, 2022",
            glassPrice: "14",
            bottlePrice: "45",
          },
          {
            title: "Press Gang, Trash Fire, 2025",
            glassPrice: "16",
            bottlePrice: "48",
          },
        ],
      },
      {
        title: "Zero Proof",
        columns: "glass-bottle",
        items: [
          {
            title: "GlasRose Elderflower & Yuzu Verjus",
            glassPrice: "15",
            bottlePrice: "45",
          },
          {
            title: "GlasRose Hibiscus & Blood Orange Verjus",
            glassPrice: "15",
            bottlePrice: "45",
          },
        ],
      },
    ],
  },
  {
    title: "Beers",
    slug: "beer",
    categories: [
      {
        title: "Beer",
        columns: "bottle-can",
        items: [
          { title: "Coors Light", price: "5" },
          { title: "Hamm’s", price: "5" },
          { title: "Modelo Especial", price: "5" },
          { title: "MadeWest Hazy IPA", price: "8" },
          { title: "MadeWest Pale Ale", price: "7" },
          { title: "MadeWest Blonde Ale", price: "7" },
          { title: "Pizza Port Brewing, Amber Ale", price: "7" },
          { title: "TDNE ‘Moonset’ Dark Lager", price: "8" },
          { title: "TDNE ‘Crushing Hazard’ American Lager", price: "7" },
          { title: "TDNE ‘Festbier’ Oktoberfest Lager", price: "7" },
          { title: "TDNE ‘Sowing the Sun’ Kolsch", price: "8" },
          { title: "TDNE AE3021’ WC IPA", price: "8" },
          { title: "M. Special ‘Sabado Tarde’ Tangerine Ale", price: "7" },
          { title: "Topa Topa ‘Mountain Cats’ WC Pilsner", price: "8" },
          { title: "Topa Topa ‘Weekender’ WC IPA", price: "8" },
          { title: "Topa Topa ‘Chief Peak’ IPA", price: "8" },
          { title: "Topa Topa ‘Level Line’ Pale Ale", price: "7" },
          { title: "Tarantula Hill ‘Liquid Candy’ Hazy IPA", price: "8" },
          { title: "Athletic Brewing ‘Run Wild’ N/A IPA", price: "5" },
          { title: "Athletic Brewing ‘Free Wave’ N/A Hazy IPA", price: "5" },
        ],
      },
      {
        title: "Ciders / Seltzers / Meads",
        columns: "bottle-can",
        items: [
          { title: "Honest Abe Cactus Cooler Mead", price: "10" },
          { title: "Ashland Blackberry Lemonade Seltzer", price: "6" },
          { title: "Shindig Cider, ‘delightfully Dry’ Cider", price: "8" },
        ],
      },
      {
        title: "Waters/Sodas",
        columns: "bottle-can",
        items: [
          { title: "San Pelegrino 12oz / 25oz", price: "4 / 6" },
          { title: "Spindrift (Lemon, Blood Orange, Lime)", price: "5" },
          {
            title: "Yerba Mate (Revel Berry, Bluephoria, Enlightenmint)",
            price: "5",
          },
          { title: "Coca Cola de Mexico", price: "5" },
          { title: "Fanta de Mexico (Fresa, Uva, Naranja, Piña)", price: "5" },
          { title: "Olipop Sodas (Root Beer, Cream Soda, Grape)", price: "5" },
        ],
      },
    ],
  },
  {
    title: "Additional Wines by the Bottle",
    slug: "wines-by-the-bottle",
    categories: [
      {
        title: "Sparkling Wines",
        columns: "single",
        items: [
          { title: "Sorgente ‘Brut’ Prosecco, Veneto, NV", price: "38" },
          {
            title: "Flying Goat Cellars ‘Goat Bubbles’ Pinot Munier, SRH, 2021",
            price: "85",
          },
        ],
      },
      {
        title: "White Wines: Local Selections",
        columns: "single",
        items: [
          { title: "Tatomer, ‘Meeresboden’ Gruner Veltliner, 2024", price: "42" },
          {
            title: "RZN, Chennin Blanc, Tres Hermanas Vineyard, 2023",
            price: "45",
          },
          { title: "Lepiane, Malvasia Bianca, Happy Cyn, 2024", price: "50" },
          {
            title: "Brander ‘Au Natural’ Estate Sauvignon Blanc, 2023",
            price: "64",
          },
          {
            title: "Tatomer Gruner Veltliner, John Sebastiano Vineyard, SRH, 2023",
            price: "68",
          },
          {
            title: "A Tribute to Grace Grenache Blanc, Thompson Vineyard, 2023",
            price: "68",
          },
        ],
      },
      {
        title: "White Wines: Imported Selections",
        columns: "single",
        items: [
          { title: "Grabriëlskloof Chenin Blanc, South Africa, 2024", price: "40" },
          { title: "Sorgente, ‘Tuo’ Pinot Grigio, Fruili, 2025", price: "40" },
          { title: "Borgo Paglianetto, Verdiccio, 2024", price: "46" },
          { title: "Selbach ‘Classic’ Riesling, Mosel, 2023", price: "48" },
        ],
      },
      {
        title: "Red Wines: Local Selections",
        columns: "single",
        items: [
          { title: "Ashkahn Wines, Bistro Red, NV", price: "60" },
          { title: "Ashkahn Wines, ‘Kismet’ Grenache, 2025", price: "66" },
          {
            title: "Rooted Vine Cellars, Cabernet Franc, 3R Ranch, 2023",
            price: "60",
          },
          {
            title: "Our Lady of Guadalupe, Estate Pinot Noir, 2023",
            price: "90",
          },
        ],
      },
      {
        title: "Red Wines: Imported Selections",
        columns: "single",
        items: [
          {
            title: "Castellengo, Vino Rosso Nebbiolo ‘II Motta’, 2022",
            price: "45",
          },
          { title: "Zerbina, Sangiovese, Romagna, 2023", price: "45" },
          { title: "Mauro Marengo, Dolcetto d’Alba, 2024", price: "50" },
          { title: "Atlantakis, Pinotage, South Africa, 2025", price: "54" },
        ],
      },
    ],
  },
])
