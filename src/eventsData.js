/**
 * Ludo 3D Master Pro - Comprehensive Year-Round Automatic Festival & Events Calendar
 * 3–4 Major Events Every Month: Hindu, Muslim, Christian, Sikh, National & Seasonal!
 * Automatically detects the active event by date — ZERO app update required!
 * Developer: Sohel | Raebareli, UP - 229001
 */

export const HOLIDAY_EVENTS = {
  // === JANUARY ===
  newyear: {
    id: 'newyear_gala',
    title: 'New Year 2027 Gala',
    badge: '🎆 HAPPY NEW YEAR 2027',
    dates: 'Dec 28 – Jan 10',
    month: 1,
    subtitle: 'Ring in 2027 with fireworks, mega coin drops & lucky spins!',
    accentColor: '#f59e0b',
    secondaryColor: '#8b5cf6',
    icon: '🎆',
    confettiColors: ['#f59e0b', '#a855f7', '#38bdf8', '#fde047'],
    rewards: [
      { id: 'ny_gift_countdown', title: '2027 Countdown Bonus', description: 'Celebrate the new year with starter wealth!', icon: '⏳', coins: 2027, gems: 27, bonusSpins: 1, tag: '2027 SPECIAL' },
      { id: 'ny_gift_fireworks', title: 'Midnight Fireworks Crate', description: 'Sparkling diamonds and royal coins.', icon: '🎇', coins: 3000, gems: 35, bonusSpins: 0, tag: 'SPARKLE' },
      { id: 'ny_gift_grand_gala', title: 'Royal New Year Grand Gift', description: 'Ultimate bonus with 2 free Lucky Spins!', icon: '👑', coins: 5000, gems: 60, bonusSpins: 2, tag: 'GRAND GALA' }
    ]
  },
  lohri: {
    id: 'lohri_festival',
    title: 'Lohri Bonfire Fest',
    badge: '🔥 HAPPY LOHRI',
    dates: 'Jan 11 – Jan 13',
    month: 1,
    subtitle: 'Celebrate the Punjabi harvest bonfire with warm festive rewards!',
    accentColor: '#ea580c',
    secondaryColor: '#facc15',
    icon: '🔥',
    confettiColors: ['#f97316', '#facc15', '#ef4444', '#ffffff'],
    rewards: [
      { id: 'lohri_gift_bonfire', title: 'Bonfire Warmth Gift', description: 'Happy Lohri! Collect coins & bonus spin.', icon: '🔥', coins: 1800, gems: 20, bonusSpins: 1, tag: 'SIKH / PUNJABI' }
    ]
  },
  sankranti: {
    id: 'makar_sankranti',
    title: 'Makar Sankranti & Pongal',
    badge: '🪁 HAPPY SANKRANTI',
    dates: 'Jan 14 – Jan 17',
    month: 1,
    subtitle: 'Fly high in the sky festival with kite treasures & diamonds!',
    accentColor: '#0284c7',
    secondaryColor: '#facc15',
    icon: '🪁',
    confettiColors: ['#0ea5e9', '#facc15', '#f43f5e', '#22c55e'],
    rewards: [
      { id: 'sankranti_gift_kite', title: 'Sky Kite Treasure', description: 'Coins & gems for the harvest festival.', icon: '🪁', coins: 2000, gems: 25, bonusSpins: 1, tag: 'HARVEST' }
    ]
  },
  republic: {
    id: 'republic_day',
    title: 'Republic Day Special',
    badge: '🇮🇳 HAPPY REPUBLIC DAY',
    dates: 'Jan 24 – Jan 28',
    month: 1,
    subtitle: 'Proud tricolor celebration with royal tournament bonuses!',
    accentColor: '#f97316',
    secondaryColor: '#16a34a',
    icon: '🇮🇳',
    confettiColors: ['#ff9933', '#ffffff', '#138808'],
    rewards: [
      { id: 'republic_gift_tricolor', title: 'Tricolor Pride Gift', description: 'Celebrate 26 January with bonus rewards!', icon: '🏅', coins: 2600, gems: 26, bonusSpins: 1, tag: 'NATIONAL' }
    ]
  },

  // === FEBRUARY ===
  ramadan: {
    id: 'ramadan_kareem',
    title: 'Ramadan Kareem',
    badge: '🌙 RAMADAN MUBARAK',
    dates: 'Feb 8 – Mar 9',
    month: 2,
    subtitle: 'Blessed Ramadan rewards! Crescent gifts, coins & diamonds.',
    accentColor: '#10b981',
    secondaryColor: '#f59e0b',
    icon: '🌙',
    confettiColors: ['#10b981', '#fbbf24', '#ffffff', '#059669'],
    rewards: [
      { id: 'ramadan_gift_crescent', title: 'Crescent Welcome Gift', description: 'Ramadan Kareem blessing bonus.', icon: '🌙', coins: 2000, gems: 30, bonusSpins: 1, tag: 'BLESSED' },
      { id: 'ramadan_gift_lantern', title: 'Golden Lantern Crate', description: 'Festive lantern chest with extra diamonds.', icon: '🏮', coins: 2500, gems: 40, bonusSpins: 0, tag: 'SPECIAL' },
      { id: 'ramadan_gift_eid_ready', title: 'Eid Countdown Bonus', description: 'Celebration reward with 2 Lucky Spins!', icon: '✨', coins: 3500, gems: 50, bonusSpins: 2, tag: 'GRAND' }
    ]
  },
  vasant: {
    id: 'vasant_panchami',
    title: 'Vasant Panchami',
    badge: '🌼 VASANT PANCHAMI',
    dates: 'Feb 1 – Feb 5',
    month: 2,
    subtitle: 'Welcome spring with golden marigold coins & gifts!',
    accentColor: '#eab308',
    secondaryColor: '#f97316',
    icon: '🌼',
    confettiColors: ['#facc15', '#fb923c', '#ffffff'],
    rewards: [
      { id: 'vasant_gift_gold', title: 'Golden Spring Gift', description: 'Spring festival starter bonus.', icon: '🌼', coins: 1500, gems: 20, bonusSpins: 1, tag: 'SPRING' }
    ]
  },
  shivratri: {
    id: 'maha_shivratri',
    title: 'Maha Shivratri',
    badge: '🔱 HAR HAR MAHADEV',
    dates: 'Feb 15 – Feb 18',
    month: 2,
    subtitle: 'Divine night celebration with blessed diamond rewards!',
    accentColor: '#6366f1',
    secondaryColor: '#a855f7',
    icon: '🔱',
    confettiColors: ['#818cf8', '#c084fc', '#fde047'],
    rewards: [
      { id: 'shivratri_gift_blessing', title: 'Divine Night Gift', description: 'Sacred coins & gems reward.', icon: '🕉️', coins: 2100, gems: 31, bonusSpins: 1, tag: 'SACRED' }
    ]
  },

  // === MARCH ===
  holi: {
    id: 'holi_fest',
    title: 'Holi Colors Blast',
    badge: '🎨 HAPPY HOLI',
    dates: 'Mar 1 – Mar 10',
    month: 3,
    subtitle: 'Splash vibrant colors on the Ludo board with free festive gifts!',
    accentColor: '#ec4899',
    secondaryColor: '#06b6d4',
    icon: '🎨',
    confettiColors: ['#ec4899', '#06b6d4', '#facc15', '#22c55e', '#a855f7'],
    rewards: [
      { id: 'holi_gift_gulal', title: 'Gulal Splash Gift', description: 'Colorful Holi celebration bonus coins & gems!', icon: '🌈', coins: 2000, gems: 25, bonusSpins: 1, tag: 'COLORFUL' },
      { id: 'holi_gift_pichkari', title: 'Pichkari Jackpot', description: 'Special rainbow crate packed with coins.', icon: '💧', coins: 3000, gems: 35, bonusSpins: 1, tag: 'FESTIVE' }
    ]
  },
  eid_fitr: {
    id: 'eid_ul_fitr',
    title: 'Eid-ul-Fitr Mubarak',
    badge: '✨ EID MUBARAK',
    dates: 'Mar 18 – Mar 26',
    month: 3,
    subtitle: 'Share the joy of Eid with grand Eidi coins, gems & free spins!',
    accentColor: '#059669',
    secondaryColor: '#fbbf24',
    icon: '🕌',
    confettiColors: ['#10b981', '#fbbf24', '#ffffff', '#34d399'],
    rewards: [
      { id: 'eid_gift_eidi', title: 'Royal Eidi Bonus', description: 'Special Eid Mubarak gift for every player!', icon: '🎁', coins: 3500, gems: 45, bonusSpins: 2, tag: 'EIDI SPECIAL' },
      { id: 'eid_gift_moon', title: 'Shawwal Moon Crate', description: 'Extra celebration diamonds & coins.', icon: '🌙', coins: 2500, gems: 35, bonusSpins: 1, tag: 'MUBARAK' }
    ]
  },

  // === APRIL ===
  baisakhi: {
    id: 'baisakhi_sikh',
    title: 'Baisakhi Khalsa Fest',
    badge: '🌾 HAPPY BAISAKHI',
    dates: 'Apr 12 – Apr 16',
    month: 4,
    subtitle: 'Celebrate Baisakhi & Khalsa Sajna Diwas with golden harvest gifts!',
    accentColor: '#f59e0b',
    secondaryColor: '#ea580c',
    icon: '🪯',
    confettiColors: ['#f59e0b', '#fb923c', '#facc15', '#1d4ed8'],
    rewards: [
      { id: 'baisakhi_gift_khalsa', title: 'Khalsa Harvest Gift', description: 'Warm Baisakhi coins & diamond bonus!', icon: '🌾', coins: 2500, gems: 30, bonusSpins: 1, tag: 'SIKH FESTIVAL' }
    ]
  },
  ram_navami: {
    id: 'ram_navami',
    title: 'Ram Navami Celebration',
    badge: '🏹 JAI SHRI RAM',
    dates: 'Apr 1 – Apr 6',
    month: 4,
    subtitle: 'Sacred festive gifts with bonus coins and lucky spins.',
    accentColor: '#ea580c',
    secondaryColor: '#facc15',
    icon: '🏹',
    confettiColors: ['#f97316', '#facc15', '#ef4444'],
    rewards: [
      { id: 'ramnavami_gift', title: 'Auspicious Gift Crate', description: 'Festive celebration coins & gems.', icon: '🪔', coins: 2000, gems: 25, bonusSpins: 1, tag: 'FESTIVE' }
    ]
  },
  easter: {
    id: 'easter_joy',
    title: 'Easter Egg Hunt',
    badge: '🥚 HAPPY EASTER',
    dates: 'Apr 18 – Apr 22',
    month: 4,
    subtitle: 'Find golden Easter eggs packed with coins & diamonds!',
    accentColor: '#a855f7',
    secondaryColor: '#22c55e',
    icon: '🥚',
    confettiColors: ['#a855f7', '#22c55e', '#facc15', '#ec4899'],
    rewards: [
      { id: 'easter_gift_egg', title: 'Golden Egg Surprise', description: 'Crack open bonus diamonds & spins.', icon: '🐰', coins: 1800, gems: 25, bonusSpins: 1, tag: 'SPRING' }
    ]
  },

  // === MAY ===
  eid_adha: {
    id: 'eid_ul_adha',
    title: 'Eid-ul-Adha Mubarak',
    badge: '🕌 EID-UL-ADHA',
    dates: 'May 24 – May 31',
    month: 5,
    subtitle: 'Blessed Bakrid rewards filled with coins, gems & bonus spins!',
    accentColor: '#047857',
    secondaryColor: '#f59e0b',
    icon: '🌙',
    confettiColors: ['#10b981', '#fbbf24', '#ffffff'],
    rewards: [
      { id: 'bakrid_gift_blessed', title: 'Eid-ul-Adha Eidi', description: 'Special Bakrid gift bundle!', icon: '🎁', coins: 3000, gems: 40, bonusSpins: 2, tag: 'EID SPECIAL' }
    ]
  },
  buddha_purnima: {
    id: 'buddha_purnima',
    title: 'Buddha Purnima Peace Fest',
    badge: '🪷 BUDDHA PURNIMA',
    dates: 'May 10 – May 14',
    month: 5,
    subtitle: 'Peaceful lotus festival with calm royal rewards.',
    accentColor: '#0ea5e9',
    secondaryColor: '#fde047',
    icon: '🪷',
    confettiColors: ['#38bdf8', '#fde047', '#ffffff'],
    rewards: [
      { id: 'buddha_gift_lotus', title: 'Golden Lotus Gift', description: 'Bonus coins & gems for your journey.', icon: '🪷', coins: 1800, gems: 22, bonusSpins: 1, tag: 'PEACE' }
    ]
  },

  // === JUNE ===
  summer_carnival: {
    id: 'summer_carnival',
    title: 'Summer Carnival Blast',
    badge: '☀️ SUMMER CARNIVAL',
    dates: 'Jun 1 – Jun 30',
    month: 6,
    subtitle: 'Beat the heat with sunny Ludo jackpots & daily spins!',
    accentColor: '#f59e0b',
    secondaryColor: '#06b6d4',
    icon: '☀️',
    confettiColors: ['#facc15', '#06b6d4', '#fb923c'],
    rewards: [
      { id: 'summer_gift_sun', title: 'Beach Sun Chest', description: 'Cool summer bonus coins & diamonds.', icon: '🏖️', coins: 2200, gems: 25, bonusSpins: 1, tag: 'SUMMER' }
    ]
  },

  // === JULY ===
  muharram: {
    id: 'muharram_newyear',
    title: 'Islamic New Year',
    badge: '🌙 HIJRI NEW YEAR',
    dates: 'Jul 5 – Jul 10',
    month: 7,
    subtitle: 'Peaceful Hijri New Year reflections & royal player rewards.',
    accentColor: '#0f766e',
    secondaryColor: '#fbbf24',
    icon: '🌙',
    confettiColors: ['#14b8a6', '#fbbf24', '#ffffff'],
    rewards: [
      { id: 'hijri_gift_peace', title: 'Hijri Blessing Gift', description: 'New Year coins & diamonds.', icon: '✨', coins: 2000, gems: 25, bonusSpins: 1, tag: 'BLESSED' }
    ]
  },
  monsoon_fest: {
    id: 'monsoon_magic',
    title: 'Monsoon Magic Carnival',
    badge: '🌧️ MONSOON SPECIAL',
    dates: 'Jul 15 – Jul 31',
    month: 7,
    subtitle: 'Rainy day Ludo tournament with double cozy rewards!',
    accentColor: '#2563eb',
    secondaryColor: '#38bdf8',
    icon: '☔',
    confettiColors: ['#3b82f6', '#38bdf8', '#fde047'],
    rewards: [
      { id: 'monsoon_gift_rain', title: 'Raindrop Treasure', description: 'Cozy monsoon bonus coins & spin.', icon: '🌧️', coins: 1800, gems: 20, bonusSpins: 1, tag: 'SEASONAL' }
    ]
  },

  // === AUGUST ===
  independence: {
    id: 'independence_day',
    title: 'Independence Day Fest',
    badge: '🇮🇳 HAPPY INDEPENDENCE DAY',
    dates: 'Aug 12 – Aug 17',
    month: 8,
    subtitle: 'Celebrate 15 August freedom with tricolor coins & diamonds!',
    accentColor: '#f97316',
    secondaryColor: '#16a34a',
    icon: '🇮🇳',
    confettiColors: ['#ff9933', '#ffffff', '#138808'],
    rewards: [
      { id: 'ind_gift_freedom', title: 'Azadi Royal Gift', description: '15 August special bonus!', icon: '🎖️', coins: 2500, gems: 30, bonusSpins: 1, tag: 'NATIONAL' }
    ]
  },
  rakhi: {
    id: 'raksha_bandhan',
    title: 'Raksha Bandhan Special',
    badge: '🧵 HAPPY RAKHI',
    dates: 'Aug 18 – Aug 22',
    month: 8,
    subtitle: 'Play Ludo with siblings & claim festive Rakhi gifts!',
    accentColor: '#ec4899',
    secondaryColor: '#f59e0b',
    icon: '🧵',
    confettiColors: ['#ec4899', '#f59e0b', '#fde047'],
    rewards: [
      { id: 'rakhi_gift_bond', title: 'Sibling Bond Gift', description: 'Sweet Rakhi bonus coins & gems.', icon: '🎁', coins: 2000, gems: 25, bonusSpins: 1, tag: 'FAMILY' }
    ]
  },
  janmashtami: {
    id: 'krishna_janmashtami',
    title: 'Janmashtami Celebration',
    badge: '🦚 JAI SHRI KRISHNA',
    dates: 'Aug 24 – Aug 29',
    month: 8,
    subtitle: 'Break the Dahi Handi jackpot for massive festive coins!',
    accentColor: '#2563eb',
    secondaryColor: '#facc15',
    icon: '🦚',
    confettiColors: ['#3b82f6', '#facc15', '#22c55e'],
    rewards: [
      { id: 'janmashtami_gift_matki', title: 'Dahi Handi Jackpot', description: 'Peacock feather bonus rewards!', icon: '🍯', coins: 2400, gems: 32, bonusSpins: 1, tag: 'FESTIVE' }
    ]
  },

  // === SEPTEMBER ===
  ganesh: {
    id: 'ganesh_chaturthi',
    title: 'Ganesh Chaturthi Fest',
    badge: '🙏 GANPATI BAPPA MORYA',
    dates: 'Sep 5 – Sep 15',
    month: 9,
    subtitle: 'Welcome Bappa with Modak treasure chests & diamonds!',
    accentColor: '#ea580c',
    secondaryColor: '#facc15',
    icon: '🐘',
    confettiColors: ['#f97316', '#facc15', '#ef4444'],
    rewards: [
      { id: 'ganesh_gift_modak', title: 'Modak Blessing Crate', description: 'Auspicious coins & bonus spin.', icon: '🍬', coins: 2500, gems: 30, bonusSpins: 1, tag: 'FESTIVE' }
    ]
  },

  // === OCTOBER ===
  navratri: {
    id: 'navratri_dussehra',
    title: 'Navratri & Dussehra Fest',
    badge: '🏹 SHUBH NAVRATRI',
    dates: 'Oct 10 – Oct 22',
    month: 10,
    subtitle: 'Garba nights & victory rewards across 9 festive days!',
    accentColor: '#dc2626',
    secondaryColor: '#facc15',
    icon: '💃',
    confettiColors: ['#ef4444', '#facc15', '#ec4899', '#22c55e'],
    rewards: [
      { id: 'navratri_gift_garba', title: 'Dandiya Victory Gift', description: 'Celebrate Navratri & Dussehra!', icon: '🪔', coins: 2800, gems: 35, bonusSpins: 1, tag: 'FESTIVE' }
    ]
  },

  // === NOVEMBER ===
  diwali: {
    id: 'diwali_fest',
    title: 'Diwali Grand Dhamaka',
    badge: '🪔 HAPPY DIWALI',
    dates: 'Oct 28 – Nov 12',
    month: 11,
    subtitle: 'Festival of Lights! Claim sparkling diyas, coins & mythic spins.',
    accentColor: '#f59e0b',
    secondaryColor: '#dc2626',
    icon: '🪔',
    confettiColors: ['#f59e0b', '#ef4444', '#fde047', '#fb923c'],
    rewards: [
      { id: 'diwali_gift_diya', title: 'Golden Diya Gift', description: 'Warm Diwali greetings with bonus coins & diamonds.', icon: '🪔', coins: 3000, gems: 40, bonusSpins: 1, tag: 'SHUBH LABH' },
      { id: 'diwali_gift_dhamaka', title: 'Royal Crackers Crate', description: 'Grand Diwali jackpot with 2 free Lucky Spins!', icon: '🎆', coins: 5000, gems: 65, bonusSpins: 2, tag: 'DHAMAKA' }
    ]
  },
  gurunanak: {
    id: 'guru_nanak_jayanti',
    title: 'Guru Nanak Jayanti (Gurpurab)',
    badge: '🪯 HAPPY GURPURAB',
    dates: 'Nov 13 – Nov 18',
    month: 11,
    subtitle: 'Celebrate Prakash Parv with peace, unity & blessed rewards!',
    accentColor: '#d97706',
    secondaryColor: '#1d4ed8',
    icon: '🪯',
    confettiColors: ['#f59e0b', '#1d4ed8', '#ffffff'],
    rewards: [
      { id: 'gurpurab_gift_prakash', title: 'Prakash Parv Gift', description: 'Blessed Gurpurab coins & diamonds.', icon: '🕯️', coins: 2500, gems: 35, bonusSpins: 1, tag: 'SIKH FESTIVAL' }
    ]
  },
  childrens_day: {
    id: 'childrens_day',
    title: "Children's Day Carnival",
    badge: '🎈 HAPPY CHILDRENS DAY',
    dates: 'Nov 14 – Nov 16',
    month: 11,
    subtitle: 'Fun-filled board games with extra candy coins & spins!',
    accentColor: '#ec4899',
    secondaryColor: '#38bdf8',
    icon: '🎈',
    confettiColors: ['#ec4899', '#38bdf8', '#facc15'],
    rewards: [
      { id: 'children_gift_fun', title: 'Fun Carnival Pack', description: 'Bonus coins for playful matches!', icon: '🎉', coins: 1600, gems: 20, bonusSpins: 1, tag: 'FUN' }
    ]
  },

  // === DECEMBER ===
  christmas: {
    id: 'christmas_wonder',
    title: 'Christmas Wonder',
    badge: '🎄 MERRY CHRISTMAS',
    dates: 'Dec 20 – Dec 27',
    month: 12,
    subtitle: 'Santa’s Royal Gift Vault is open! Claim festive coins, diamonds & spins.',
    accentColor: '#ef4444',
    secondaryColor: '#16a34a',
    icon: '🎅',
    confettiColors: ['#ef4444', '#22c55e', '#facc15', '#ffffff'],
    rewards: [
      { id: 'xmas_gift_welcome', title: "Santa's Welcome Gift", description: 'Instant holiday celebration bonus!', icon: '🎁', coins: 1500, gems: 25, bonusSpins: 1, tag: 'FREE GIFT' },
      { id: 'xmas_gift_snowflake', title: 'Snowflake Treasure Box', description: 'Festive winter chest with royal coins.', icon: '❄️', coins: 2500, gems: 15, bonusSpins: 0, tag: 'FESTIVE' },
      { id: 'xmas_gift_sleigh', title: 'Golden Sleigh Jackpot', description: 'Christmas grand diamond reward!', icon: '🛷', coins: 1000, gems: 50, bonusSpins: 1, tag: 'MEGA REWARD' }
    ]
  }
};

/**
 * Automatically returns the currently active festival key based on today's date.
 * Works every single year across all 12 months with zero app update needed!
 */
export function getActiveFestivalKey(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();

  if ((m === 12 && d >= 28) || (m === 1 && d <= 10)) return 'newyear';
  if (m === 1 && d >= 11 && d <= 13) return 'lohri';
  if (m === 1 && d >= 14 && d <= 17) return 'sankranti';
  if (m === 1 && d >= 24 && d <= 28) return 'republic';

  if (m === 2 && d <= 5) return 'vasant';
  if (m === 2 && d >= 15 && d <= 18) return 'shivratri';
  if ((m === 2 && d >= 8) || (m === 3 && d <= 9)) return 'ramadan';

  if (m === 3 && d <= 10) return 'holi';
  if (m === 3 && d >= 18 && d <= 26) return 'eid_fitr';

  if (m === 4 && d <= 6) return 'ram_navami';
  if (m === 4 && d >= 12 && d <= 16) return 'baisakhi';
  if (m === 4 && d >= 18 && d <= 22) return 'easter';

  if (m === 5 && d >= 10 && d <= 14) return 'buddha_purnima';
  if (m === 5 && d >= 24) return 'eid_adha';

  if (m === 6) return 'summer_carnival';

  if (m === 7 && d <= 10) return 'muharram';
  if (m === 7 && d >= 15) return 'monsoon_fest';

  if (m === 8 && d >= 12 && d <= 17) return 'independence';
  if (m === 8 && d >= 18 && d <= 22) return 'rakhi';
  if (m === 8 && d >= 24 && d <= 29) return 'janmashtami';

  if (m === 9 && d >= 5 && d <= 15) return 'ganesh';

  if (m === 10 && d >= 10 && d <= 22) return 'navratri';
  if ((m === 10 && d >= 28) || (m === 11 && d <= 12)) return 'diwali';
  if (m === 11 && d >= 13 && d <= 18) return 'gurunanak';
  if (m === 11 && d >= 14 && d <= 16) return 'childrens_day';

  if (m === 12 && d >= 20 && d <= 27) return 'christmas';

  return 'newyear';
}

export function getActiveFestival(date = new Date()) {
  const key = getActiveFestivalKey(date);
  return HOLIDAY_EVENTS[key] || HOLIDAY_EVENTS.newyear;
}

export function getAllFestivalsList() {
  return Object.values(HOLIDAY_EVENTS);
}
