export const serviceCategories = [
  {
    id: 'body',
    label: 'Body Treatment',
    services: [
      {
        name: 'Meridian Full-Body Energy Balance Therapy',
        prices: [
          { label: '30 min', cash: '45', card: '46.35' },
          { label: '60 min', cash: '65', card: '66.95' },
          { label: '30 min + Essential Oils', cash: '55', card: '56.65' },
          { label: '60 min + Essential Oils', cash: '75', card: '77.25' },
        ],
        blocks: [
          { label: 'Best for', text: 'Fatigue, qi stagnation, emotional imbalance' },
          {
            label: 'Description',
            text: 'A therapeutic massage guided by Traditional Chinese Medicine (TCM) principles. The therapist stimulates meridian lines to unblock energy flow, restore yin-yang balance, and promote whole-body harmony.',
          },
          {
            label: 'Key benefits',
            text: '• Rebalances internal organ energy / • Eases muscle tightness and painImproves sleep, digestion, and mood / • Deep physical and mental reset',
          },
        ],
      },
    ],
  },
  {
    id: 'head',
    label: 'Head Spa',
    services: [
      {
        name: 'Signature Head Spa',
        prices: [{ label: '60 min', cash: '79', card: '81.37' }],
        blocks: [
          { label: 'Best for', text: 'Deep relaxation, hormonal balance, stress relief' },
          {
            label: 'Highlights',
            text: '• face cleaning +face massage +face mask / • shampoo + herbal steamMeridian point massage / • Custom scalp maskNeck & shoulder tension release',
          },
          {
            label: 'Benefits',
            text: '• Clears scalp buildup and tension / • Balances qi and hormonesImproves sleep, focus, and hair strength',
          },
        ],
      },
      {
        name: 'Detox & Oil Control Treatment',
        prices: [{ label: '60 min', cash: '89', card: '91.67' }],
        blocks: [
          { label: 'Best for', text: 'Oily scalp, buildup, dandruff, or odor' },
          {
            label: 'Highlights',
            text: '• face cleaning +face massage +face mask / • Detox shampoo + herbal steamMeridian point massage / • Custom scalp maskNeck & shoulder tension release',
          },
          {
            label: 'Benefits',
            text: '• Reduces oil and impurities / • Prevents acne and scalp odorLeaves scalp fresh and breathable',
          },
        ],
      },
      {
        name: 'Hair Loss & Follicle Activation Therapy',
        prices: [{ label: '60 min', cash: '89', card: '91.67' }],
        blocks: [
          { label: 'Best for', text: 'Early-stage hair loss, thinning, postpartum shedding' },
          {
            label: 'Highlights',
            text: '• Follicle-activating massageGinseng peptide scalp serum / • Deep scalp exfoliation / • Clarifying botanical rinseSteam purification / • face cleaning +face massage +face mask',
          },
          {
            label: 'Benefits',
            text: '• Revives dormant follicles / • Improves hair anchoring and volume / • Supports long-term regrowth',
          },
        ],
      },
    ],
  },
  {
    id: 'facial',
    label: 'Facial',
    services: [
      {
        name: 'Signature Facial',
        prices: [{ label: '60 min', cash: '80', card: '82.4' }],
        blocks: [
          {
            label: 'Description',
            text: 'Deep cleaning which is Blackheads, whitehead, acne and milia are all extracted from the skin. This is great for someone who has congestion and is looking for deep cleaning. custom mask treatment will be soften texture refine pore size. Will see bright and glowing skin',
          },
        ],
      },
      {
        name: 'Hydrolifting',
        subtitle: 'Visibly Firming and Lifting 75mins',
        prices: [{ label: '75 min', cash: '100', card: '103' }],
        blocks: [
          {
            label: 'Description',
            text: 'This anti-aging treatment profoundly improves the visible toning of the face and neck and improves hydration for an age-defying radiance.',
          },
          {
            label: 'Benefits',
            text: '• Visibly firms face and neck / • Provides intensive, immediate hydration, for a more radiant and revitalized skin / • Improves the skin’s elasticity and the appearance of fine line and wrinkles.',
          },
        ],
      },
      {
        name: 'Collagen',
        subtitle: 'Visibly Anti-Wrinkle 75 min',
        prices: [{ label: '75 min', cash: '100', card: '103' }],
        blocks: [
          {
            label: 'Description',
            text: 'This exclusive, highly acclaimed, intensely rejuvenating treatment dramatically reduces visible lines and wrinkles. Including all signatures have and 15min lymphatic massage.',
          },
          {
            label: 'Benefits',
            text: '• Reduces the appearance of signs of aging, providing long-lasting results / • Revitalizing anti-aging treatment that helps enhance skin elasticity.',
          },
        ],
      },
    ],
  },
  {
    id: 'combo',
    label: 'Special Combo',
    services: [
      { name: '30 mins Body + 60 mins Signature Head Spa', prices: [{ cash: '120', card: '123.6' }] },
      { name: '30 mins Body + 60 mins Detox & Oil Control', prices: [{ cash: '130', card: '133.9' }] },
      { name: '30 mins Body + 60 mins Hair Loss & Follicle Activation', prices: [{ cash: '130', card: '133.9' }] },
      { name: '30 mins Body + 60 mins Signature Facial', prices: [{ cash: '120', card: '123.6' }] },
      { name: '30 mins Body + 75 mins Hydrolifting', prices: [{ cash: '140', card: '144.2' }] },
      { name: '30 mins Body + 75 mins Collagen', prices: [{ cash: '140', card: '144.2' }] },
      { name: '60 mins Signature Facial + 60 mins Signature Head Spa', prices: [{ cash: '155', card: '159.65' }] },
      { name: '75 mins Hydrolifting + 60 mins Signature Head Spa', prices: [{ cash: '175', card: '180.25' }] },
      { name: '75 mins Collagen + 60 mins Signature Head Spa', prices: [{ cash: '175', card: '180.25' }] },
      { name: '60 mins Signature Facial + 60 mins Detox Oil Control', prices: [{ cash: '165', card: '169.95' }] },
      { name: '75 mins Hydrolifting + 60 mins Detox Oil Control', prices: [{ cash: '185', card: '190.55' }] },
      { name: '75 mins Collagen + 60 mins Detox Oil Control', prices: [{ cash: '185', card: '190.55' }] },
    ],
  },
]
