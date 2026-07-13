/**
 * Unique, non-duplicate copy for each service-area community. Every field below
 * is written specifically for that town (local context, neighborhoods, and
 * landmarks where natural). Do not copy text between entries: unique copy is the
 * point of these pages, both for residents and for search.
 */
export type LocationContent = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  intro: string[];
  landmarksHeading: string;
  landmarks: string[];
  residential: string;
  commercial: string;
  closing: string;
};

export const locationsContent: Record<string, LocationContent> = {
  champaign: {
    slug: 'champaign',
    name: 'Champaign',
    metaTitle: 'Window Cleaning in Champaign, IL',
    metaDescription:
      'Professional window cleaning in Champaign, IL for homes and businesses, from Midtown bungalows to Campustown storefronts. Free quotes from CU Window Wash.',
    heroSubtitle: 'From Midtown bungalows to West Champaign new builds and busy Campustown storefronts.',
    intro: [
      'Champaign is a city of contrasts, and its windows show it. You have the character homes around Midtown and Old Town with their older wood frames, the newer subdivisions spreading out toward the west side, and the constant energy of Campustown and downtown. Each of those calls for a slightly different touch, and I enjoy all of it.',
      'As a Champaign-based window cleaner, I am usually just a short drive away. That means easy scheduling, quick quotes, and a familiar face who knows the difference between a tidy Cherry Hills two-story and a busy Neil Street storefront.',
    ],
    landmarksHeading: 'Around Champaign',
    landmarks: [
      'Homes near Hessel Park and West Champaign',
      'Older character houses in Midtown and Old Town',
      'Campustown and Green Street storefronts',
      'Downtown Champaign offices and shops',
      'Growing neighborhoods toward Robeson Meadows and Ironwood',
    ],
    residential:
      'For Champaign homeowners, I handle interior and exterior glass, screens, tracks, and sills, and I treat hard water spots where I can. Whether you are sprucing up a home near campus or keeping a newer build looking sharp, you get the same careful work.',
    commercial:
      'For Champaign businesses, clean display windows matter on streets where foot traffic is everything. From Campustown to downtown, I can set up a one-time visit or a recurring plan that keeps your storefront looking its best without interrupting your day.',
    closing:
      'If you are in Champaign and your windows could use some love, I would be glad to help. Send a quick request and I will get back to you with a free quote.',
  },
  urbana: {
    slug: 'urbana',
    name: 'Urbana',
    metaTitle: 'Window Cleaning in Urbana, IL',
    metaDescription:
      'Window cleaning in Urbana, IL for historic homes and downtown businesses near Crystal Lake Park and campus. Friendly, detail-oriented service from CU Window Wash.',
    heroSubtitle: 'Historic homes near Crystal Lake Park and downtown shops that deserve to shine.',
    intro: [
      'Urbana has a lot of soul. The tree-lined streets near campus, the historic homes around the west side, and the easygoing feel of downtown all give the city its own personality. Many Urbana homes have beautiful older windows that reward a careful, patient cleaning, and that is exactly the kind of work I like to do.',
      'Being right next door in the Champaign-Urbana area, I am a quick trip away from neighborhoods near Crystal Lake Park, the Carle area, and the campus edge. You get prompt scheduling and someone who appreciates the details that make Urbana homes special.',
    ],
    landmarksHeading: 'Around Urbana',
    landmarks: [
      'Historic homes near Crystal Lake Park and Busey Woods',
      'West Urbana streets close to campus',
      'Downtown Urbana shops and the Lincoln Square area',
      'Offices and clinics near the Carle district',
      'Family neighborhoods on the east side',
    ],
    residential:
      'Older Urbana homes often have more panes and more character, which is half the charm. I take my time with divided-light windows, clean both sides to a clear finish, and tidy up the screens, tracks, and sills so the whole window looks its best.',
    commercial:
      'Urbana businesses near downtown and the campus thrive on a welcoming look. I help shops, offices, and clinics keep their glass clean and inviting, with flexible scheduling that respects your patients, clients, and customers.',
    closing:
      'Live or work in Urbana? I would love to help your windows shine. Fill out the quick form for a free, no pressure quote.',
  },
  savoy: {
    slug: 'savoy',
    name: 'Savoy',
    metaTitle: 'Window Cleaning in Savoy, IL',
    metaDescription:
      'Window cleaning in Savoy, IL for newer subdivisions and growing business plazas just south of Champaign. Get a free quote from CU Window Wash.',
    heroSubtitle: 'Newer subdivisions and growing business plazas just south of campus.',
    intro: [
      'Savoy has grown into one of the most popular spots for families in the area, and it is easy to see why. The newer subdivisions are bright and well kept, with the kind of large modern windows that look fantastic when they are clean and a little sad when they are not. Keeping that fresh, newer-home look is something I genuinely enjoy helping with.',
      'Just south of Champaign, Savoy is an easy drive for me, so scheduling is simple. Whether you are in one of the established neighborhoods or a brand new build still settling in, I bring the same careful approach to every home.',
    ],
    landmarksHeading: 'Around Savoy',
    landmarks: [
      'Newer subdivisions and family neighborhoods',
      'Larger modern windows and sunrooms',
      'Retail and dining along the Dunlap Avenue corridor',
      'Business plazas and professional offices',
      'Quick access from the south side of Champaign',
    ],
    residential:
      'Savoy homes often feature big, light-filled windows that deserve a streak-free finish. I clean inside and out, take care of screens and tracks, and treat the hard water spots that sprinkler systems can leave behind on newer homes.',
    commercial:
      'Savoy keeps adding shops, offices, and service businesses. For those storefronts and plazas, I offer one-time cleanings and recurring plans that keep your glass looking professional as the area grows.',
    closing:
      'In Savoy and ready for clearer windows? Send a quick request and I will follow up with your free quote.',
  },
  mahomet: {
    slug: 'mahomet',
    name: 'Mahomet',
    metaTitle: 'Window Cleaning in Mahomet, IL',
    metaDescription:
      'Window cleaning in Mahomet, IL for lake-view homes and Main Street businesses near the Sangamon River. Friendly local service from CU Window Wash.',
    heroSubtitle: 'Lake-view homes and Main Street businesses out by the Sangamon River.',
    intro: [
      'Mahomet has a relaxed, get-outside kind of feel, with the Sangamon River winding through and Lake of the Woods drawing folks out on nice days. A lot of homes here are built to take in the view, which is wonderful right up until the glass gets cloudy. Bringing back those clear sightlines to the water and the trees is some of my favorite work.',
      'I am happy to make the trip out to Mahomet to keep its homes and businesses looking sharp. You get the same dependable service whether you are near downtown or tucked into one of the quieter, view-friendly streets.',
    ],
    landmarksHeading: 'Around Mahomet',
    landmarks: [
      'Lake-view and view-friendly homes near Lake of the Woods',
      'Properties along the Sangamon River',
      'Main Street Mahomet shops and businesses',
      'Visitors near the Museum of the Grand Prairie',
      'Newer developments on the edges of town',
    ],
    residential:
      'When your windows frame a view, they deserve to be spotless. For Mahomet homes I clean both sides of the glass, clear the screens and tracks, and treat hard water spots so nothing gets between you and the scenery.',
    commercial:
      'Mahomet has a friendly, local business scene along Main Street and beyond. I help those shops and offices keep clean, welcoming windows with scheduling that works around your hours.',
    closing:
      'Out in Mahomet? I would be glad to help your windows shine. Request a free quote and I will be in touch.',
  },
  'st-joseph': {
    slug: 'st-joseph',
    name: 'St. Joseph',
    metaTitle: 'Window Cleaning in St. Joseph, IL',
    metaDescription:
      'Window cleaning in St. Joseph, IL for friendly small-town homes and storefronts just east of Urbana. Get a free quote from CU Window Wash.',
    heroSubtitle: 'Friendly small-town homes and storefronts just east of Urbana.',
    intro: [
      'St. Joseph has that genuine small-town warmth, the kind of place where people know their neighbors and take pride in their homes. The pace is a little easier out here, and the community feel is strong. I love working in towns like St. Joe, where a clean set of windows and a job done right still mean a lot.',
      'A short drive east of Urbana, St. Joseph is an easy stop on my route. Whether you are keeping a family home looking its best or running a storefront on the main drag, I bring honest, careful work to every visit.',
    ],
    landmarksHeading: 'Around St. Joseph',
    landmarks: [
      'Family homes throughout the village',
      'Storefronts and small businesses near the center of town',
      'Properties along the Route 150 corridor',
      'Homes near the St. Joseph-Ogden school area',
      'Quiet residential streets with established yards',
    ],
    residential:
      'For St. Joseph homeowners, I handle the whole window. Interior and exterior glass, screens, tracks, and sills, plus hard water spot treatment where it is needed. The result is a brighter home with views you will actually notice.',
    commercial:
      'Small-town storefronts make their impression up close, so clean glass goes a long way. I help St. Joseph businesses keep their windows clear and welcoming with one-time or recurring visits.',
    closing:
      'In St. Joseph and want brighter windows? Send a quick request for your free, no pressure quote.',
  },
  monticello: {
    slug: 'monticello',
    name: 'Monticello',
    metaTitle: 'Window Cleaning in Monticello, IL',
    metaDescription:
      'Window cleaning in Monticello, IL for classic homes near Allerton Park and businesses around the historic square. Friendly service from CU Window Wash.',
    heroSubtitle: 'Classic homes near the Allerton Park area and a charming historic square.',
    intro: [
      'Monticello is a short drive west, and it is well worth the trip. The town has a postcard-worthy historic square, classic homes with real character, and the natural beauty of the Allerton Park area nearby. Older and historic homes often have lovely, detailed windows that reward a careful hand, and that is exactly how I like to work.',
      'I am glad to head over to Monticello to help its homeowners and businesses keep their windows looking their best. You get the same patient, detail-focused service that I bring to every community I serve.',
    ],
    landmarksHeading: 'Around Monticello',
    landmarks: [
      'Classic and historic homes throughout town',
      'Businesses around the historic downtown square',
      'Homes near the Allerton Park area',
      'Visitors and venues near the Monticello Railway Museum',
      'Established neighborhoods with mature trees',
    ],
    residential:
      'Monticello has some truly charming older homes, and their windows deserve patience. I take my time with detailed panes, clean both sides for a clear finish, and tidy up screens, tracks, and sills so the whole home feels refreshed.',
    commercial:
      'The shops and offices around Monticello square give the town its character. I help those businesses keep clean, inviting windows with flexible scheduling that fits the rhythm of a busy square.',
    closing:
      'Over in Monticello? I would love to help your windows sparkle. Fill out the form for a free quote and I will follow up.',
  },
};

export function getLocationContent(slug: string) {
  return locationsContent[slug];
}
