import type { Translation } from './ka'

export const en: Translation = {
  brand: 'Puriko',
  address: '6 Alio Mirtskhulava St, Tbilisi',
  nav: { label: 'Main navigation', menu: 'Menu', about: 'About', visit: 'Visit', order: 'Order', open: 'Open navigation', close: 'Close navigation', skip: 'Skip to content', home: 'Puriko, home page' },
  theme: { dark: 'Switch to dark theme', light: 'Switch to light theme' },
  language: { label: 'Language', changed: 'The page is now in English' },
  actions: { call: 'Call', directions: 'Directions', add: 'Add', addNamed: 'Add {{name}}', more: 'One more {{name}}', less: 'One less {{name}}', goToOrder: 'Go to order', fullMenu: 'Full menu and ingredients', newTab: 'opens in a new tab', top: 'Back to top' },
  price: { now: 'Price', before: 'Regular price' },
  hero: {
    title: 'Khachapuri or lobiani?\nHow many slices?',
    lead: 'Puriko is a bakery in Didube, Tbilisi. We bake fresh every morning: cheese-filled khachapuri, bean-filled lobiani and more.',
    filling: 'Filling', size: 'Size', pieces: 'slices', cm: 'cm',
    fillings: { khachapuri: 'Khachapuri', lobiani: 'Lobiani' },
    round: 'Imeretian, round', square: 'Semi-layered, square',
    scale: '25 and 33 cm are shown at the same scale.',
    pictureRound: '{{name}}, cut into {{count}}, seen from above',
    pictureSquare: '{{name}}, seen from above'
  },
  menu: {
    title: 'One for the hand, one for the table',
    lead: 'Svan kubdari, khabizgina, chicken pie, and small layered pastries to eat on the way.',
    note: 'Prices are from Puriko’s Wolt menu (December 2026). Prices in the shop may differ.',
    pageTitle: 'Full menu', pageLead: 'Every pastry with its ingredients, and the drinks.', back: 'Back to the home page',
    groups: { khachapuri: 'Khachapuri (cheese)', lobiani: 'Lobiani (beans)', handPies: 'For the hand', whole: 'For the table', drinks: 'Drinks' }
  },
  about: {
    title: 'Freshly baked every morning',
    p1: 'Puriko opened in November 2025. Every morning since, we have been baking on Alio Mirtskhulava Street in Didube.',
    p2: 'The khachapuri is filled with cheese made from natural milk. The kubdari has pork, blue fenugreek and Svan salt.',
    p3: 'We list what goes into every pastry. You will find it in the full menu.',
    photo: 'A slice of khabizgina being pulled away with melted cheese stretching'
  },
  reviews: { title: 'What people write on Google', translated: 'Translated from Georgian', ratings: 'Rated 5.0 on Google and 9.8 on Wolt (December 2026)' },
  calendar: {
    short: { 0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat' },
    months: { 1: 'January', 2: 'February', 3: 'March', 4: 'April', 5: 'May', 6: 'June', 7: 'July', 8: 'August', 9: 'September', 10: 'October', 11: 'November', 12: 'December' }
  },
  visit: {
    title: 'In Didube, at 6 Mirtskhulava', hours: 'Opening hours', closed: 'Closed', openNow: 'Open now until {{time}}', closedNow: 'Closed now',
    days: { 0: 'Sunday', 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday' },
    map: 'Puriko on the map', wolt: 'Delivery with Wolt', woltText: 'Monday to Saturday, 10:00–17:00. Minimum order 12 ₾.', woltLink: 'Order on Wolt', openMap: 'Open in Google Maps'
  },
  order: {
    title: 'Order on WhatsApp', lead: 'Choose your pastries and fill in the form. WhatsApp opens with the message ready, and you tap Send.',
    items: 'What would you like?', empty: 'Nothing chosen yet. Add something from the list or the menu.', addItem: 'Add a pastry or drink', choose: 'Choose from the list', chooseTime: 'Choose a time',
    total: 'Total', totalNote: 'The total does not include a delivery fee.', method: 'How will you get it?', pickup: 'I’ll pick it up', delivery: 'Deliver to me',
    address: 'Delivery address', date: 'Day', time: 'Time', name: 'Name', phone: 'Phone', note: 'Note (optional)',
    submit: 'Continue in WhatsApp', fallback: 'WhatsApp did not open?', fallbackLink: 'Open it with this link', orCall: 'or call us:',
    bar: 'In your order: {{count}}', added: 'Added: {{name}}',
    errors: { items: 'Add at least one pastry or drink.', address: 'Enter the delivery address.', date: 'Choose today or a later day.', sunday: 'We are closed on Sunday. Choose another day.', time: 'Choose a time from {{open}} to {{close}}.', past: 'That time has passed. Choose a later one.', name: 'Enter your name.', phone: 'Enter a phone number, for example 5XX XX XX XX.' },
    message: { greeting: 'Hello Puriko! I would like to order:', total: 'Total', method: 'Getting it', address: 'Address', when: 'When', name: 'Name', phone: 'Phone', note: 'Note' }
  },
  demo: { title: 'Demo version', text: 'This is a demo. In the full version, this message goes straight to the business’s WhatsApp.', preview: 'Your message', tryIt: 'Try it in WhatsApp', close: 'Close' },
  footer: { credit: 'Website developed by Gela Lomidze', demo: 'This is a demo version of the website and is not the official website of the business.', social: 'Social media' },
  notFound: { title: 'This page does not exist', text: 'The address has changed or was typed incorrectly. The pastries are still where they were.', home: 'Home page', menu: 'Menu' },
  seo: {
    home: { title: 'Puriko: khachapuri and lobiani bakery in Didube, Tbilisi', description: 'Bakery at 6 Alio Mirtskhulava St, Didube. Imeretian khachapuri and lobiani in 4, 6 or 8 slices, kubdari, khabizgina and pastries. Prices, hours and ordering.' },
    menu: { title: 'Menu and prices | Puriko bakery, Didube, Tbilisi', description: 'The full Puriko menu: khachapuri, lobiani, kubdari, khabizgina, chicken pie and drinks, with ingredients and prices in lari.' },
    notFound: { title: 'Page not found | Puriko', description: 'This page does not exist. Go back to the Puriko home page.' }
  },
  items: {
    khachapuri4: 'Imeretian khachapuri, 4 slices', khachapuri6: 'Imeretian khachapuri, 6 slices', khachapuri8: 'Imeretian khachapuri, 8 slices',
    lobiani4: 'Imeretian lobiani, 4 slices', lobiani6: 'Imeretian lobiani, 6 slices', lobiani8: 'Imeretian lobiani, 8 slices',
    khachapuri25: 'Semi-layered khachapuri, 25×25 cm', khachapuri33: 'Semi-layered khachapuri, 33×33 cm',
    lobiani25: 'Semi-layered lobiani, 25×25 cm', lobiani33: 'Semi-layered lobiani, 33×33 cm',
    chicken33: 'Chicken pie, 33×33 cm', combo: 'Combo: lobiani and khachapuri, 33×33 cm', kubdari: 'Kubdari (Svan meat pie)', khabizgina: 'Khabizgina (cheese and potato), 4 slices',
    layeredKhachapuri: 'Semi-layered khachapuri', layeredLobiani: 'Semi-layered lobiani', hamLobiani: 'Lobiani with ham', jalapenoLobiani: 'Lobiani with jalapeño', hotDog: 'Hot dog',
    cola: 'Coca-Cola, 0.5 l', colaZero: 'Coca-Cola sugar-free, 0.5 l', colaCan: 'Coca-Cola, 0.33 l can', colaZeroCan: 'Coca-Cola sugar-free, 0.33 l can', fanta: 'Fanta Tropic, 0.5 l', sprite: 'Sprite, 0.5 l',
    cappyOrange: 'Cappy Orange Pulpy, 0.5 l', cappyBerry: 'Cappy Forest Berries, 0.5 l', teaPeach: 'Iced tea, peach, 0.5 l', teaMangoPineapple: 'Iced tea, mango and pineapple, 0.5 l', teaMangoChamomile: 'Iced tea, mango and chamomile', teaDragonfruit: 'Iced tea, dragon fruit, 0.5 l', water: 'Mtis water, 0.5 l', burn: 'Burn, 0.25 l can'
  },
  ingredients: {
    imeruliKhachapuri: 'Imeretian dough, cheese made from natural milk, refined sunflower oil, yeast, butter',
    imeruliLobiani: 'Imeretian dough, beans, onion-flavoured refined sunflower oil, yeast, salt, black pepper',
    layeredKhachapuri: 'Semi-layered dough, cheese made from natural milk, refined sunflower oil, yeast, vegetable margarine',
    layeredLobiani: 'Semi-layered dough, beans, onion-flavoured refined sunflower oil, vegetable margarine, yeast, salt, black pepper',
    chicken: 'Semi-layered dough, chicken fillet, rice, green and red bell pepper, spring onion, onion-flavoured refined sunflower oil, vegetable margarine, black pepper, blue fenugreek, salt',
    combo: 'Semi-layered lobiani, 33×33 cm, and semi-layered khachapuri, 33×33 cm',
    kubdari: 'Premium flour, pork, gitsruli (a Svan spice), onion, refined sunflower oil, garlic, black pepper, crushed red pepper, coriander, blue fenugreek, marigold, Svan salt',
    khabizgina: 'Semi-layered dough, cheese made from natural milk, potato, refined sunflower oil, vegetable margarine, yeast, salt',
    ham: 'Semi-layered dough, beans, ham, onion-flavoured refined sunflower oil, vegetable margarine, yeast, salt',
    jalapeno: 'Semi-layered dough, beans, jalapeño, onion-flavoured refined sunflower oil, vegetable margarine, yeast, salt, black pepper',
    hotDog: 'Semi-layered dough, Iveria sausage, mild tomato ketchup'
  }
}
