import {
  Plane, CableCar, Sailboat, Flower2, Landmark, Snowflake, MountainSnow, TreePine, Waves, Utensils, BedDouble, Car, Ticket, ShoppingBag,
  Users, ShieldCheck, Coffee, Camera, Tent, Bike, Ship, TrainFront, Bus, Sun, Moon, Heart, Star, Gift, Music, Wine, Fish, Palmtree,
  Building2, Castle, Church, Binoculars, Footprints, Baby, Wifi, Sparkles, MapPin, Mountain, Umbrella, Compass,
} from 'lucide-react'

/** Icons the CRM can pick for package items. Keys are saved in the package (icons: { "<item text>": "<key>" }). */
export const ICONS = {
  plane: [Plane, 'Flight / airport'], car: [Car, 'Car / transfer'], bus: [Bus, 'Bus / coach'], train: [TrainFront, 'Train'], ship: [Ship, 'Cruise / ship'],
  boat: [Sailboat, 'Boat / shikara'], cablecar: [CableCar, 'Gondola / cable car'], bike: [Bike, 'Cycling / bike'], walk: [Footprints, 'Walk / trek'],
  hotel: [BedDouble, 'Hotel / stay'], tent: [Tent, 'Camp / tent'], food: [Utensils, 'Meals'], coffee: [Coffee, 'Leisure / café'], drink: [Wine, 'Drinks / dinner'],
  snow: [Snowflake, 'Snow / glacier'], mountain: [MountainSnow, 'Mountains / valley'], hill: [Mountain, 'Hills'], forest: [TreePine, 'Forest'],
  water: [Waves, 'River / sea'], beach: [Palmtree, 'Beach / island'], umbrella: [Umbrella, 'Pool / resort'], fish: [Fish, 'Snorkel / aquarium'], sun: [Sun, 'Day / sunshine'], night: [Moon, 'Night / evening'],
  garden: [Flower2, 'Garden / flowers'], landmark: [Landmark, 'Temple / monument'], mosque: [Building2, 'Mosque / city'], castle: [Castle, 'Fort / palace'], church: [Church, 'Church'],
  camera: [Camera, 'Sightseeing / photos'], safari: [Binoculars, 'Safari / wildlife'], compass: [Compass, 'Explore'], pin: [MapPin, 'Place'],
  ticket: [Ticket, 'Tickets / entry'], shop: [ShoppingBag, 'Shopping / market'], music: [Music, 'Show / music'], gift: [Gift, 'Gift / surprise'],
  romance: [Heart, 'Honeymoon / romance'], star: [Star, 'Special'], sparkle: [Sparkles, 'Premium'], kids: [Baby, 'Kids'], guide: [Users, 'Guide / group'],
  shield: [ShieldCheck, 'Visa / insurance'], wifi: [Wifi, 'Wi-Fi'],
}

const AUTO = [
  [/airport|flight|arriv|depart|pick-?up|drop/i, 'plane'], [/gondola|cable|ropeway/i, 'cablecar'], [/shikara|houseboat|boat|lake/i, 'boat'], [/cruise|ship|ferry/i, 'ship'],
  [/garden|flower|tulip|nishat|shalimar/i, 'garden'], [/fort|palace|castle/i, 'castle'], [/mosque|masjid|haram/i, 'mosque'], [/temple|monument/i, 'landmark'],
  [/snow|glacier|ski/i, 'snow'], [/valley|meadow|mountain|peak/i, 'mountain'], [/trek|walk|hike/i, 'walk'], [/pine|forest/i, 'forest'], [/safari|wildlife/i, 'safari'],
  [/beach|island/i, 'beach'], [/sea|river|water|snorkel/i, 'water'], [/breakfast|dinner|lunch|meal|food/i, 'food'], [/hotel|stay|night|resort/i, 'hotel'],
  [/train/i, 'train'], [/bus|coach/i, 'bus'], [/cab|car|drive|suv|transfer|sightseeing|day trip/i, 'car'], [/ticket|entry|pass/i, 'ticket'],
  [/shop|market|road|bazaar|mall/i, 'shop'], [/guide/i, 'guide'], [/visa|insurance/i, 'shield'], [/candle|honeymoon|romant/i, 'romance'], [/leisure|evening|café|cafe/i, 'coffee'],
]
export const autoIcon = (text) => (AUTO.find(([r]) => r.test(text)) || [0, 'camera'])[1]

/** The icon for one item: the one picked in the CRM, otherwise one matched from its wording. */
export const iconFor = (text, picked) => (ICONS[picked?.[text]] || ICONS[autoIcon(text)])[0]
