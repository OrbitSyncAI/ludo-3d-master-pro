/**
 * Ludo 3D Master Pro - Seasonal Events Data
 * Christmas Wonder 2026 & New Year 2027 Gala
 * Developer: Sohel | Raebareli, UP - 229001
 */

export const HOLIDAY_EVENTS = {
  christmas: {
    id: 'christmas_2026',
    title: 'Christmas Wonder 2026',
    badge: '🎄 MERRY CHRISTMAS',
    dates: 'Dec 20 – Dec 31',
    subtitle: 'Santa’s Royal Gift Vault is open! Claim festive coins, diamonds & bonus spins.',
    accentColor: '#ef4444',
    secondaryColor: '#16a34a',
    icon: '🎅',
    rewards: [
      {
        id: 'xmas_gift_welcome',
        title: "Santa's Welcome Gift",
        description: 'Instant holiday celebration bonus for every player!',
        icon: '🎁',
        coins: 1500,
        gems: 25,
        bonusSpins: 1,
        tag: 'FREE GIFT'
      },
      {
        id: 'xmas_gift_snowflake',
        title: 'Snowflake Treasure Box',
        description: 'Open your festive winter chest filled with royal coins.',
        icon: '❄️',
        coins: 2500,
        gems: 15,
        bonusSpins: 0,
        tag: 'FESTIVE'
      },
      {
        id: 'xmas_gift_sleigh',
        title: 'Golden Sleigh Jackpot',
        description: 'Special Christmas Eve & Day grand diamond reward!',
        icon: '🛷',
        coins: 1000,
        gems: 50,
        bonusSpins: 1,
        tag: 'MEGA REWARD'
      }
    ]
  },
  newyear: {
    id: 'newyear_2027',
    title: 'New Year 2027 Gala',
    badge: '🎆 HAPPY NEW YEAR 2027',
    dates: 'Dec 28 – Jan 10',
    subtitle: 'Ring in 2027 with fireworks, mega coin drops & lucky spins!',
    accentColor: '#f59e0b',
    secondaryColor: '#8b5cf6',
    icon: '🥂',
    rewards: [
      {
        id: 'ny_gift_countdown',
        title: '2027 Countdown Bonus',
        description: 'Celebrate the countdown to 2027 with starter wealth!',
        icon: '⏳',
        coins: 2027,
        gems: 27,
        bonusSpins: 1,
        tag: '2027 SPECIAL'
      },
      {
        id: 'ny_gift_fireworks',
        title: 'Midnight Fireworks Crate',
        description: 'Launch confetti & claim sparkling diamonds and coins.',
        icon: '🎇',
        coins: 3000,
        gems: 35,
        bonusSpins: 0,
        tag: 'SPARKLE'
      },
      {
        id: 'ny_gift_grand_gala',
        title: 'Royal New Year Grand Gift',
        description: 'Ultimate New Year 2027 bonus with 2 free Lucky Spins!',
        icon: '👑',
        coins: 5000,
        gems: 60,
        bonusSpins: 2,
        tag: 'GRAND GALA'
      }
    ]
  }
};
