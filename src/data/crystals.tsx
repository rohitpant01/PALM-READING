import { 
  Sparkles, Star, Zap, Shield, Moon, Sun, Wind, Droplets, 
  Flame, Heart, Brain, Eye, Activity, Waves, Cloud, Flower2,
  Gem, Palette, CircleDot, Compass
} from 'lucide-react';

export interface CrystalBenefit {
  title: string;
  icon: React.ReactNode;
}

export interface CrystalData {
  tagline: string;
  quickInfo: {
    color: string;
    type: string;
    chakra: string;
    element: string;
    planet: string;
    zodiac: string;
    birthstone: string;
  };
  spiritualMeaning: string;
  astrologicalConnection: string;
  benefits: CrystalBenefit[];
  targetAudience: string;
  howToUse: string[];
  cleansing: CrystalBenefit[];
  charging: string;
  appearance: string;
}

export const CRYSTAL_LORE: Record<string, CrystalData> = {
  'amethyst': {
    tagline: 'The Stone of Intuition & Spiritual Clarity',
    quickInfo: {
      color: 'Deep Purple to Pale Lavender',
      type: 'Quartz',
      chakra: 'Crown & Third Eye',
      element: 'Air / Water',
      planet: 'Jupiter, Neptune',
      zodiac: 'Pisces, Aquarius, Sagittarius',
      birthstone: 'February'
    },
    spiritualMeaning: 'Amethyst is traditionally associated with intuition, inner peace, spiritual awareness, and emotional balance. For centuries, it has been revered as a stone of royalty and spiritual protection, bridging the gap between the conscious mind and the divine realms.',
    astrologicalConnection: 'Resonating deeply with Neptune and Jupiter, Amethyst opens the channels for Piscean intuition and expands Sagittarian wisdom. It acts as an energetic filter for Aquarius, turning chaotic mental energy into sharp, visionary clarity.',
    benefits: [
      { title: 'Meditation & mindfulness', icon: <Brain className="w-5 h-5 text-purple-400" /> },
      { title: 'Intuition & spiritual practices', icon: <Eye className="w-5 h-5 text-purple-400" /> },
      { title: 'Emotional balance', icon: <Heart className="w-5 h-5 text-purple-400" /> },
      { title: 'Relaxation', icon: <Moon className="w-5 h-5 text-purple-400" /> },
      { title: 'Personal rituals', icon: <Sparkles className="w-5 h-5 text-purple-400" /> }
    ],
    targetAudience: 'Amethyst may appeal to people seeking a calming crystal for meditation, reflection, and deepening their daily spiritual practices.',
    howToUse: [
      'Hold during meditation to deepen your state',
      'Wear as jewelry to maintain a calm aura',
      'Keep it in your bedroom or personal space for peaceful energy',
      'Use as the centerpiece in spiritual crystal grids',
      'Incorporate into new moon reflection rituals'
    ],
    cleansing: [
      { title: 'Moonlight', icon: <Moon className="w-5 h-5 text-slate-300" /> },
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> },
      { title: 'Sound therapy', icon: <Activity className="w-5 h-5 text-slate-300" /> },
      { title: 'Selenite resting', icon: <Gem className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Place the crystal under the light of a full moon overnight to recharge its spiritual frequencies without risking sun-fading.',
    appearance: 'Amethyst typically appears in shades ranging from pale lavender to deep violet, often forming as transparent to translucent crystal points in geodes or clusters.'
  },
  'black-lava': {
    tagline: 'The Stone of Rebirth & Grounding',
    quickInfo: {
      color: 'Matte Black to Charcoal',
      type: 'Igneous Volcanic Rock',
      chakra: 'Root',
      element: 'Fire / Earth',
      planet: 'Pluto, Mars',
      zodiac: 'Taurus, Scorpio',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'Formed from the fiery core of the earth, Black Lava stone is inherently connected to the primal energies of creation and destruction. It represents shedding unneeded layers to reveal the raw, unpolished truth of the soul.',
    astrologicalConnection: 'Acting as a stabilizing anchor during chaotic planetary transits, this stone absorbs excess Martian aggression and channels Plutonian transformation into steady, earthly growth for fixed signs like Taurus and Scorpio.',
    benefits: [
      { title: 'Grounding scattered energy', icon: <CircleDot className="w-5 h-5 text-stone-400" /> },
      { title: 'Emotional tranquility', icon: <Waves className="w-5 h-5 text-stone-400" /> },
      { title: 'Strength during change', icon: <Shield className="w-5 h-5 text-stone-400" /> },
      { title: 'Aromatherapy diffusion', icon: <Wind className="w-5 h-5 text-stone-400" /> },
      { title: 'Root chakra alignment', icon: <Activity className="w-5 h-5 text-stone-400" /> }
    ],
    targetAudience: 'Ideal for those going through major life transitions who need a stabilizing, protective force to keep them rooted in the present moment.',
    howToUse: [
      'Add a drop of essential oil to its porous surface',
      'Hold in the palm during grounding visualizations',
      'Wear as a bracelet to maintain steady energy',
      'Place near the front door for energetic protection'
    ],
    cleansing: [
      { title: 'Earth burial', icon: <Flower2 className="w-5 h-5 text-slate-300" /> },
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Leave it in direct sunlight for a few hours, allowing it to absorb the fire element it was born from.',
    appearance: 'Black Lava is instantly recognizable by its highly porous, matte black, sponge-like surface that absorbs light rather than reflecting it.'
  },
  'aqua-jasper': {
    tagline: 'The Nurturer\'s Talisman',
    quickInfo: {
      color: 'Seafoam Green to Aqua Blue',
      type: 'Chalcedony',
      chakra: 'Heart & Throat',
      element: 'Water',
      planet: 'Neptune, Venus',
      zodiac: 'Pisces, Cancer',
      birthstone: 'March (Traditional)'
    },
    spiritualMeaning: 'Aqua Jasper is renowned as the supreme nurturer, providing support through times of stress and bringing a sense of tranquility and wholeness. It acts as a reminder of the healing power of the ocean.',
    astrologicalConnection: 'Highly recommended during water sign seasons, it amplifies intuitive downloads from Neptune while soothing the emotional volatility of Cancerian lunar cycles.',
    benefits: [
      { title: 'Sustaining support', icon: <Heart className="w-5 h-5 text-teal-400" /> },
      { title: 'Aura clearing', icon: <Sparkles className="w-5 h-5 text-teal-400" /> },
      { title: 'Stress relief', icon: <Waves className="w-5 h-5 text-teal-400" /> },
      { title: 'Courage to speak truth', icon: <Zap className="w-5 h-5 text-teal-400" /> }
    ],
    targetAudience: 'Perfect for empaths and highly sensitive people who absorb the emotions of others and need a gentle energetic boundary.',
    howToUse: [
      'Keep in your pocket during stressful meetings',
      'Place in the bath area for calming water energy',
      'Hold over the heart space during breathwork'
    ],
    cleansing: [
      { title: 'Running water', icon: <Droplets className="w-5 h-5 text-slate-300" /> },
      { title: 'Moonlight', icon: <Moon className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Rinse briefly in natural stream water or ocean water, then dry and place under a full moon.',
    appearance: 'Opaque and earthy, featuring swirls, bands, or spots of teal, aqua, and seafoam green mixed with sandy or brown matrix.'
  },
  'tiger-eye': {
    tagline: 'The Golden Observer',
    quickInfo: {
      color: 'Golden Brown to Amber',
      type: 'Quartz (Chatoyant)',
      chakra: 'Solar Plexus, Sacral',
      element: 'Fire / Earth',
      planet: 'Sun, Mars',
      zodiac: 'Gemini, Leo, Capricorn',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'A stone of protection that is also very stabilizing and grounding. Tiger Eye enhances integrity, willpower, self-confidence, and practicality while helping you see situations with unclouded vision.',
    astrologicalConnection: 'Ruled by the Sun, it holds the solar frequency of manifestation. It grants the wearer the courage of a Leo and the strategic patience of Capricorn during challenging Saturn returns.',
    benefits: [
      { title: 'Attracting abundance', icon: <Sun className="w-5 h-5 text-amber-500" /> },
      { title: 'Mental clarity & focus', icon: <Brain className="w-5 h-5 text-amber-500" /> },
      { title: 'Dispelling fear', icon: <Shield className="w-5 h-5 text-amber-500" /> },
      { title: 'Vitality boost', icon: <Flame className="w-5 h-5 text-amber-500" /> }
    ],
    targetAudience: 'Appeals to entrepreneurs, students, and anyone needing a boost in confidence, focus, and the courage to take decisive action.',
    howToUse: [
      'Keep on your work desk for focus and wealth attraction',
      'Wear as a ring on the dominant hand for action',
      'Carry during important negotiations'
    ],
    cleansing: [
      { title: 'Sunlight', icon: <Sun className="w-5 h-5 text-slate-300" /> },
      { title: 'Earth burial', icon: <Flower2 className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Bask the stone in golden hour sunlight (sunrise or sunset) to recharge its vibrant solar energy.',
    appearance: 'Distinctive for its silky luster and chatoyancy (cat\'s-eye effect), showing banded stripes of golden yellow, rich brown, and amber.'
  },
  'sodalite': {
    tagline: 'The Poet\'s Stone',
    quickInfo: {
      color: 'Royal Blue with White Veins',
      type: 'Tectosilicate',
      chakra: 'Throat, Third Eye',
      element: 'Air / Water',
      planet: 'Jupiter, Uranus',
      zodiac: 'Sagittarius, Virgo',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'Sodalite unites logic with intuition, opening spiritual perception and bringing information from the higher mind down to the physical level. It drives the desire for truth and idealizes authenticity.',
    astrologicalConnection: 'A cosmic antenna tuned to Jupiter and Uranus. It clears the fog of Mercury retrograde, allowing for pristine communication and helping Sagittarians articulate their grand visions.',
    benefits: [
      { title: 'Rational thought & logic', icon: <Brain className="w-5 h-5 text-blue-500" /> },
      { title: 'Deepening meditation', icon: <Eye className="w-5 h-5 text-blue-500" /> },
      { title: 'Harmonizing groups', icon: <Heart className="w-5 h-5 text-blue-500" /> },
      { title: 'Calming panic', icon: <Wind className="w-5 h-5 text-blue-500" /> }
    ],
    targetAudience: 'Writers, communicators, and those who struggle with panic or over-emotional reactions seeking logical peace.',
    howToUse: [
      'Keep near your computer while writing',
      'Place under your pillow to prevent nightmares',
      'Hold to the third eye during deep reflection'
    ],
    cleansing: [
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> },
      { title: 'Moonlight', icon: <Moon className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Charge alongside Clear Quartz or place on a window sill during a clear, starry night.',
    appearance: 'Opaque royal to navy blue, often heavily mottled or veined with white calcite, looking like a stormy night sky.'
  },
  'howlite': {
    tagline: 'The Guardian of Calm',
    quickInfo: {
      color: 'White with Grey Veining',
      type: 'Borate',
      chakra: 'Crown',
      element: 'Air',
      planet: 'Moon',
      zodiac: 'Gemini, Virgo',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'Howlite is an incredibly calming stone. It links into the spiritual dimensions, opening attunement and preparing the mind to receive wisdom and insights without the distraction of worldly noise.',
    astrologicalConnection: 'It softens the harsh aspects of Pluto and soothes the overactive Mercury-ruled minds of Gemini and Virgo, creating a protective shield of pure white light.',
    benefits: [
      { title: 'Overcoming insomnia', icon: <Moon className="w-5 h-5 text-slate-400" /> },
      { title: 'Cooling anger', icon: <Waves className="w-5 h-5 text-slate-400" /> },
      { title: 'Patience cultivation', icon: <Heart className="w-5 h-5 text-slate-400" /> },
      { title: 'Past-life recall', icon: <Sparkles className="w-5 h-5 text-slate-400" /> }
    ],
    targetAudience: 'Those who suffer from insomnia, racing thoughts, or easily triggered frustration who are seeking profound mental stillness.',
    howToUse: [
      'Place under the pillow for peaceful sleep',
      'Hold in your pocket to absorb anger',
      'Use in meditation to connect to higher realms'
    ],
    cleansing: [
      { title: 'Sound therapy', icon: <Activity className="w-5 h-5 text-slate-300" /> },
      { title: 'Selenite', icon: <Gem className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Place under the moonlight or in a bowl of dry sea salt overnight (do not use water).',
    appearance: 'Porcelain white or milky white, covered with an intricate web of fine grey, black, or silver veining resembling marble.'
  },
  'rhodite': {
    tagline: 'The Heart\'s Compass',
    quickInfo: {
      color: 'Rose Pink to Reddish Brown',
      type: 'Garnet',
      chakra: 'Heart, Root',
      element: 'Earth',
      planet: 'Venus, Mars',
      zodiac: 'Taurus, Libra, Aries',
      birthstone: 'January'
    },
    spiritualMeaning: 'Rhodite (a rare pinkish garnet) is a stone of emotional healing and passion. It stimulates, clears, and activates the heart chakra while grounding the soul firmly in the physical reality.',
    astrologicalConnection: 'Harmonizing the seemingly opposing forces of Venus (love) and Mars (action), it helps Aries find compassion and aids Taurus in manifesting stable, passionate relationships.',
    benefits: [
      { title: 'Healing emotional wounds', icon: <Heart className="w-5 h-5 text-rose-500" /> },
      { title: 'Reigniting passion', icon: <Flame className="w-5 h-5 text-rose-500" /> },
      { title: 'Grounding spiritual energy', icon: <CircleDot className="w-5 h-5 text-rose-500" /> },
      { title: 'Self-worth enhancement', icon: <Star className="w-5 h-5 text-rose-500" /> }
    ],
    targetAudience: 'Individuals seeking to recover from heartbreak, reignite their passion for life, or attract soul-aligned relationships.',
    howToUse: [
      'Wear over the heart space on a long necklace',
      'Hold during inner-child healing meditations',
      'Place in the relationship corner (Feng Shui) of a room'
    ],
    cleansing: [
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> },
      { title: 'Warm water', icon: <Droplets className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Charge by placing it in the soil of a healthy potted plant or under gentle morning sunlight.',
    appearance: 'Lustrous and deep, ranging from a vibrant rose-pink to a muted, earthy purplish-red with a glassy sheen.'
  },
  'grey-jasper': {
    tagline: 'The Supreme Nurturer',
    quickInfo: {
      color: 'Muted Grey, Silver, Slate',
      type: 'Chalcedony',
      chakra: 'Root',
      element: 'Earth',
      planet: 'Saturn, Earth',
      zodiac: 'Virgo, Capricorn',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'Grey Jasper provides protection and absorbs negative energy. It balances yin and yang, clears electromagnetic pollution, and instills a deep, quiet sense of unwavering stability.',
    astrologicalConnection: 'The ultimate grounding cord to Mother Earth. It helps Capricorn and Virgo release perfectionism by reminding them of the steady, ancient patience of geological time.',
    benefits: [
      { title: 'Absorbing negativity', icon: <Shield className="w-5 h-5 text-slate-500" /> },
      { title: 'Aura stabilization', icon: <CircleDot className="w-5 h-5 text-slate-500" /> },
      { title: 'EMF protection', icon: <Zap className="w-5 h-5 text-slate-500" /> },
      { title: 'Quiet determination', icon: <Brain className="w-5 h-5 text-slate-500" /> }
    ],
    targetAudience: 'Those who feel easily overwhelmed by modern technology, crowded spaces, or the chaotic energies of city living.',
    howToUse: [
      'Keep on your desk next to your computer',
      'Carry as a worry stone to rub during anxiety',
      'Place at the base of your spine during meditation'
    ],
    cleansing: [
      { title: 'Earth burial', icon: <Flower2 className="w-5 h-5 text-slate-300" /> },
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Bury it in the earth overnight to let it reconnect with the planetary grid and release absorbed toxins.',
    appearance: 'Opaque, matte or softly polished, featuring landscape-like bands or mottled patterns of charcoal, slate, and silver-grey.'
  },
  'grey-obsidian': {
    tagline: 'The Shadow Revealer',
    quickInfo: {
      color: 'Translucent Grey to Blackish Grey',
      type: 'Volcanic Glass',
      chakra: 'Root',
      element: 'Earth / Fire',
      planet: 'Pluto, Saturn',
      zodiac: 'Scorpio, Capricorn',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'A deeply truth-enhancing stone that operates like a psychic vacuum cleaner. It draws out mental stress and tension, urging exploration of the unknown and opening new horizons.',
    astrologicalConnection: 'Forged in volcanic fire, it is Pluto\'s looking glass. It forces the wearer to safely confront their shadow self, making it indispensable for Scorpio\'s deep underworld journeying.',
    benefits: [
      { title: 'Shadow work integration', icon: <Eye className="w-5 h-5 text-slate-700" /> },
      { title: 'Severing energetic cords', icon: <Zap className="w-5 h-5 text-slate-700" /> },
      { title: 'Psychic protection', icon: <Shield className="w-5 h-5 text-slate-700" /> },
      { title: 'Releasing old trauma', icon: <Heart className="w-5 h-5 text-slate-700" /> }
    ],
    targetAudience: 'Advanced spiritual practitioners, tarot readers, and those actively engaging in psychological shadow work.',
    howToUse: [
      'Use for scrying or divination practices',
      'Sweep over the aura to cut energetic attachments',
      'Keep near the front door to ward off negativity'
    ],
    cleansing: [
      { title: 'Moonlight', icon: <Moon className="w-5 h-5 text-slate-300" /> },
      { title: 'Sound therapy', icon: <Activity className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Charge safely by leaving it under the light of a dark/new moon to align with its shadow-working properties.',
    appearance: 'A smooth, glassy volcanic rock. Unlike black obsidian, the grey variant has a slightly translucent, smoky quality when held up to light.'
  },
  'pyrite': {
    tagline: 'Fool\'s Gold, True Power',
    quickInfo: {
      color: 'Metallic Brass-Yellow',
      type: 'Iron Sulfide',
      chakra: 'Solar Plexus',
      element: 'Fire',
      planet: 'Sun, Mars',
      zodiac: 'Leo, Aries',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'An excellent energy shield that blocks out negative pollutants at all levels. Pyrite inspires leadership, ambition, and perseverance, tapping directly into your personal power reserves.',
    astrologicalConnection: 'Pyrite is crystallized masculine solar energy. It acts as an energetic battery, amplifying Mars-driven ambition and creating an impenetrable golden shield for fiery signs like Aries and Leo.',
    benefits: [
      { title: 'Wealth manifestation', icon: <Sun className="w-5 h-5 text-yellow-500" /> },
      { title: 'Willpower & motivation', icon: <Flame className="w-5 h-5 text-yellow-500" /> },
      { title: 'Deflecting harm', icon: <Shield className="w-5 h-5 text-yellow-500" /> },
      { title: 'Overcoming fatigue', icon: <Zap className="w-5 h-5 text-yellow-500" /> }
    ],
    targetAudience: 'Manifestors, business owners, and anyone needing a massive infusion of confidence, drive, and energetic protection.',
    howToUse: [
      'Place on top of your business cards or manifestation lists',
      'Keep in your workspace to stimulate ideas',
      'Hold in your hand while affirming your goals'
    ],
    cleansing: [
      { title: 'Smoke cleansing', icon: <Wind className="w-5 h-5 text-slate-300" /> },
      { title: 'Selenite resting', icon: <Gem className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Charge in direct, bright sunlight. *Never* use water to cleanse or charge Pyrite, as its iron content will rust.',
    appearance: 'Striking metallic luster with a pale brass-yellow hue. Often forms in perfect, natural cubic crystals or dazzling, textured clusters.'
  },
  'jasper': {
    tagline: 'The Earth Blood Stone',
    quickInfo: {
      color: 'Brick Red to Terracotta',
      type: 'Chalcedony',
      chakra: 'Root, Sacral',
      element: 'Fire / Earth',
      planet: 'Mars, Earth',
      zodiac: 'Aries, Scorpio',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'Red Jasper is gently stimulating and extremely protective. It brings problems to light before they become unmanageable and provides insights into the most difficult, emotionally heavy situations.',
    astrologicalConnection: 'Surging with Martian vitality, it is the perfect antidote to astrological burnout. It reignites the life force (prana) needed by Aries and Scorpio to push through heavy Saturnian karmic lessons.',
    benefits: [
      { title: 'Stamina & endurance', icon: <Flame className="w-5 h-5 text-red-500" /> },
      { title: 'Kundalini awakening', icon: <Zap className="w-5 h-5 text-red-500" /> },
      { title: 'Dream recall', icon: <Cloud className="w-5 h-5 text-red-500" /> },
      { title: 'Emotional boundary setting', icon: <Shield className="w-5 h-5 text-red-500" /> }
    ],
    targetAudience: 'Those experiencing burnout, fatigue, or creative blocks who need a slow, steady, and sustainable return of their life force.',
    howToUse: [
      'Keep by the bed to help remember dreams',
      'Carry during long periods of intense work',
      'Hold over the lower abdomen for sacral balancing'
    ],
    cleansing: [
      { title: 'Earth burial', icon: <Flower2 className="w-5 h-5 text-slate-300" /> },
      { title: 'Running water', icon: <Droplets className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Bury in warm, sunlit soil or charge over a safe heat source (like the warmth radiating from a fireplace).',
    appearance: 'Opaque, matte to semi-polished, in rich shades of brick red, terracotta, or rust, sometimes featuring subtle black or grey matrix lines.'
  },
  'strawberry-rose-quartz': {
    tagline: 'The Stone of Universal Love',
    quickInfo: {
      color: 'Translucent Pink with Red Flecks',
      type: 'Quartz',
      chakra: 'Heart',
      element: 'Water / Earth',
      planet: 'Venus',
      zodiac: 'Libra, Taurus',
      birthstone: 'N/A'
    },
    spiritualMeaning: 'A rare variation that amplifies the soothing energy of traditional Rose Quartz with a spark of joyous vitality. It teaches the true essence of love while bringing a sense of fun and joy to all situations.',
    astrologicalConnection: 'A high-vibrational manifestation of Venusian love. Highly recommended for Libra and Taurus during Venus retrogrades to heal past life relationship trauma and restore deep self-worth.',
    benefits: [
      { title: 'Unconditional love', icon: <Heart className="w-5 h-5 text-pink-400" /> },
      { title: 'Joy & humor', icon: <Sparkles className="w-5 h-5 text-pink-400" /> },
      { title: 'Relationship harmony', icon: <Compass className="w-5 h-5 text-pink-400" /> },
      { title: 'Soothing inner-critic', icon: <Brain className="w-5 h-5 text-pink-400" /> }
    ],
    targetAudience: 'Anyone seeking to attract romance, heal a broken heart, or simply infuse their daily life with a lighter, more joyful, loving energy.',
    howToUse: [
      'Wear as a pendant directly over the heart',
      'Use in a crystal grid for manifesting love',
      'Hold during self-love mirror affirmations'
    ],
    cleansing: [
      { title: 'Moonlight', icon: <Moon className="w-5 h-5 text-slate-300" /> },
      { title: 'Sound therapy', icon: <Activity className="w-5 h-5 text-slate-300" /> }
    ],
    charging: 'Charge under the soft light of a waxing moon. Avoid prolonged direct sunlight to prevent the pink color from fading.',
    appearance: 'Translucent to transparent pink quartz heavily included with glittering red flakes or needles of hematite, giving it a "strawberry seed" look.'
  }
};
