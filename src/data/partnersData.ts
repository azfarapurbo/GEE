export type PartnerRegionId = 'canada-usa' | 'europe' | 'australia-nz' | 'malaysia';

export interface OfficialPartner {
  id: string;
  name: string;
  city: string;
  country: string;
  region: PartnerRegionId;
  regionLabel: string;
  institutionType: string;
  flagshipPrograms: string;
  intakes: string;
  overview: string;
  image: string;
  destinationTarget: 'canada' | 'usa' | 'australia' | 'europe' | 'malaysia';
}

export const OFFICIAL_PARTNERS: OfficialPartner[] = [
  {
    id: 'university-of-ottawa',
    name: 'University of Ottawa',
    city: 'Ottawa, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Software Engineering, Public Policy, Health Sciences, Business',
    intakes: 'January, May & September',
    overview:
      'World-renowned bilingual public research institution in Canada’s capital offering extensive paid co-op terms and PGWP pathways.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256249/gee/partners/1-university-of-ottawa-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'university-of-waterloo',
    name: 'University of Waterloo',
    city: 'Waterloo, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Computer Science, Engineering, Co-op Mathematics, Data Science',
    intakes: 'January, May & September',
    overview:
      'Canada’s leading innovation and engineering hub operating the largest post-secondary co-op employment network worldwide.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256250/gee/partners/2-university-of-waterloo-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'ryerson-university',
    name: 'Ryerson University',
    city: 'Toronto, Ontario',
    country: 'Canada',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public Urban University (Toronto Metropolitan University)',
    flagshipPrograms: 'Business Management, Media, Engineering, Computer Science',
    intakes: 'January & September',
    overview:
      'Career-focused downtown Toronto campus connecting students directly with Canadian tech, finance, and creative industry internships.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256251/gee/partners/3-ryerson-university-320x202.png',
    destinationTarget: 'canada',
  },
  {
    id: 'suny',
    name: 'State University of New York SUNY',
    city: 'New York State Campuses (incl. Oswego, Buffalo, Stony Brook)',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Public University System',
    flagshipPrograms: 'Biochemistry, Engineering, Computer Science, Business Analytics',
    intakes: 'January (Spring) & August (Fall)',
    overview:
      'New York’s comprehensive public university network offering competitive US tuition rates, merit scholarships, and STEM OPT access.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256252/gee/partners/4-state-university-of-new-york-suny-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'nyit',
    name: 'NYIT',
    city: 'New York City & Long Island, NY',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'New York Institute of Technology',
    flagshipPrograms: 'Data Science, Cybersecurity, Architecture, MBA',
    intakes: 'January & September',
    overview:
      'Career-oriented technological institution in Manhattan and Old Westbury specializing in STEM, architecture, and graduate management.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/5-nyit-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'rochester-institute-of-technology',
    name: 'Rochester Institute of Technology',
    city: 'Rochester, New York',
    country: 'United States',
    region: 'canada-usa',
    regionLabel: 'Canada & USA',
    institutionType: 'Private Research University (RIT)',
    flagshipPrograms: 'Cybersecurity, Game Design, Industrial Engineering, Computing',
    intakes: 'January & August',
    overview:
      'Globally recognized US STEM and design university combining rigorous applied labs with required paid co-op work placements.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256253/gee/partners/6-rochester-institute-of-technology-320x202.png',
    destinationTarget: 'usa',
  },
  {
    id: 'university-of-sydney',
    name: 'University of Sydney',
    city: 'Sydney, New South Wales',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Group of Eight Public University',
    flagshipPrograms: 'Mechanical Engineering, Data Science, Commerce, Public Health',
    intakes: 'February & July',
    overview:
      'Australia’s oldest Group of Eight university ranked globally for graduate employability, engineering, and health research.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256254/gee/partners/7-university-of-sydney-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'unsw-sydney',
    name: 'University of New South Wales',
    city: 'Sydney, New South Wales',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Group of Eight Public University (UNSW Sydney)',
    flagshipPrograms: 'Software Engineering, Renewable Energy, Finance, Architecture',
    intakes: 'February, May & September (Tri-semester)',
    overview:
      'Flagship Australian research powerhouse in Kensington, Sydney offering merit scholarships and strong STEM industry partnerships.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256255/gee/partners/8-university-of-new-south-wales-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'university-of-canberra',
    name: 'UC (University of Canberra)',
    city: 'Canberra, ACT',
    country: 'Australia',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public University · Regional Post-Study Advantage',
    flagshipPrograms: 'IT, Nursing, Business, Government & Policy, Design',
    intakes: 'February & July',
    overview:
      'Modern public university in Australia’s capital eligible for extended regional Subclass 485 post-study work rights and merit bursaries.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/9-uc-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'auckland-university-of-technology',
    name: 'Auckland University of Technology',
    city: 'Auckland',
    country: 'New Zealand',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public University (AUT)',
    flagshipPrograms: 'Engineering, Computer Science, Hospitality, Health Sciences',
    intakes: 'February & July',
    overview:
      'New Zealand’s leading technology-driven modern university situated in downtown Auckland with workplace-integrated degree tracks.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256256/gee/partners/10-auckland-university-of-technology-320x202.png',
    destinationTarget: 'australia',
  },
  {
    id: 'victoria-university-of-wellington',
    name: 'Victoria University of Wellington',
    city: 'Wellington',
    country: 'New Zealand',
    region: 'australia-nz',
    regionLabel: 'Australia & New Zealand',
    institutionType: 'Public Research University',
    flagshipPrograms: 'Law, Public Policy, Architecture, Data Science, Commerce',
    intakes: 'February & July',
    overview:
      'Historic New Zealand capital-city institution recognized for top-tier research output and international undergraduate/postgraduate scholarships.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256257/gee/partners/12-victoria-university-of-wellington-320x202-1.png',
    destinationTarget: 'australia',
  },
  {
    id: 'university-of-nottingham-malaysia',
    name: 'University of Nottingham Malaysia',
    city: 'Semenyih, Selangor',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'UK Russell Group Branch Campus',
    flagshipPrograms: 'Mechanical Engineering, Computer Science, Pharmacy, Business',
    intakes: 'February, July & September',
    overview:
      'Full British Russell Group branch campus awarding identical University of Nottingham UK degrees with lower Malaysian living costs.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/13-university-of-nottingham-malaysia-320x202-1.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'ucsi-university',
    name: 'UCSI University',
    city: 'Cheras, Kuala Lumpur',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'Private Premier University',
    flagshipPrograms: 'Engineering, Pharmacy, Medicine, Hospitality, Business',
    intakes: 'January, May & September',
    overview:
      'QS-ranked private Malaysian university featuring Malaysia’s largest university-industry Co-op internship placement program.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256258/gee/partners/14-ucsi-university-320x202-1.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'segi-university',
    name: 'SEGi University',
    city: 'Kota Damansara, Selangor',
    country: 'Malaysia',
    region: 'malaysia',
    regionLabel: 'Malaysia',
    institutionType: 'Private University & Colleges Network',
    flagshipPrograms: 'Foundation, Computer Science, International Business, Hospitality, Engineering',
    intakes: 'January, May & September',
    overview:
      'Multi-campus Malaysian university offering accessible Foundation, Diploma, Degree, and dual-award UK pathways with merit scholarships.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256259/gee/partners/15-segi-university-320x202.png',
    destinationTarget: 'malaysia',
  },
  {
    id: 'wittenborg-university',
    name: 'Wittenborg University of Applied Sciences',
    city: 'Apeldoorn & Amsterdam',
    country: 'Netherlands',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Boutique Business University of Applied Sciences',
    flagshipPrograms: 'International Business Administration, Entrepreneurship, Hospitality, MBA',
    intakes: '6 Entry Blocks Yearly (Feb, Mar, May, Aug, Oct, Nov)',
    overview:
      '100% English-taught Dutch university of applied sciences offering flexible six-intake admissions and EU post-study orientation visas.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256260/gee/partners/16-wittenborg-university-of-applied-sciences-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'university-west',
    name: 'University West',
    city: 'Trollhättan',
    country: 'Sweden',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Public University',
    flagshipPrograms: 'Robotics & Automation, Manufacturing Engineering, IT, International Business',
    intakes: 'January & August/September',
    overview:
      'Swedish public university pioneering Work-Integrated Learning (WIL) in advanced manufacturing, robotics, and software engineering.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/19-university-west-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'iu-international-university',
    name: 'International University of Applied Sciences',
    city: 'Berlin & Bad Honnef',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'State-Accredited University of Applied Sciences (IU)',
    flagshipPrograms: 'Computer Science, Artificial Intelligence, Data Science, International Management',
    intakes: 'April & October (On-Campus)',
    overview:
      'Germany’s largest private applied sciences university delivering English-taught STEM and management degrees eligible for the 18-month German Job Seeker Visa.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256261/gee/partners/20-international-university-of-applied-sciences-320x202.png',
    destinationTarget: 'europe',
  },
  {
    id: 'munich-business-school',
    name: 'Munich Business School',
    city: 'Munich',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private Accredited Business School',
    flagshipPrograms: 'International Business, Innovation & Entrepreneurship, Sports Management, MBA',
    intakes: 'February & September',
    overview:
      'Top-ranked Bavarian private business school located in Munich with strong German corporate ties and English-taught MBA tracks.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256262/gee/partners/21-munich-business-school-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'berlin-school-of-business-innovation',
    name: 'Berlin School of Business Innovation',
    city: 'Berlin (with partner hubs)',
    country: 'Germany',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'International Business & Technology School (BSBI)',
    flagshipPrograms: 'Global MBA, Data Analytics, Digital Marketing, Tourism & Hospitality',
    intakes: 'February, May & October',
    overview:
      'Berlin-based international business school offering English-taught postgraduate and undergraduate degrees with merit tuition scholarships.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256263/gee/partners/22-berlin-school-of-business-innovation-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'budapest-metropolitan-university',
    name: 'Budapest Metropolitan University',
    city: 'Budapest',
    country: 'Hungary',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private Accredited University',
    flagshipPrograms: 'Business & Marketing, Tourism Management, Media & Communication, Design',
    intakes: 'February & September',
    overview:
      'Hungary’s largest private university in the heart of Budapest offering affordable Schengen-zone English degrees and Stipendium pathways.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256264/gee/partners/25-budapest-metropolitan-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'uitm-rzeszow',
    name: 'University of Information Technology and Management in Rzeszow',
    city: 'Rzeszów',
    country: 'Poland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private University (UITM)',
    flagshipPrograms: 'Information Technology, Aviation Management, International Business, Cybersecurity',
    intakes: 'February & October',
    overview:
      'Leading Polish higher education institution recognized for Cisco/IT industry labs, aviation management, and accessible EU tuition fees.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/26-university-of-information-technology-and-management-in-rzeszow-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'arcada-university',
    name: 'Arcada University of Applied Sciences',
    city: 'Helsinki',
    country: 'Finland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'University of Applied Sciences',
    flagshipPrograms: 'Mechanical & Sustainable Engineering, International Business, Big Data Analytics',
    intakes: 'January & August',
    overview:
      'Modern Helsinki applied sciences campus featuring English-taught Bachelor’s and Master’s degrees with early-bird and merit tuition waivers.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256265/gee/partners/27-arcada-university-of-applied-sciences-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'dublin-city-university',
    name: 'Dublin City University',
    city: 'Dublin',
    country: 'Ireland',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Public Research University (DCU)',
    flagshipPrograms: 'Computing, Business Analytics, Data Science, Electronic Engineering',
    intakes: 'September',
    overview:
      'Innovative Irish public university connecting graduates directly with Dublin’s European tech and financial headquarters and 2-year Stay Back Visas.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256266/gee/partners/28-dublin-city-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'modul-university',
    name: 'Modul University',
    city: 'Vienna',
    country: 'Austria',
    region: 'europe',
    regionLabel: 'Europe',
    institutionType: 'Private International University (Vienna)',
    flagshipPrograms: 'International Management, Data Science, Tourism & Hospitality, Sustainable Development',
    intakes: 'February & September',
    overview:
      'Austria’s premier international private university situated in Vienna offering 100% English-medium BBA, BSc, and MSc degrees.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256267/gee/partners/29-modul-university-320x202-1.png',
    destinationTarget: 'europe',
  },
  {
    id: 'le-cordon-bleu',
    name: 'LCB (Le Cordon Bleu)',
    city: 'Paris · London · Sydney · Global Campuses',
    country: 'France · UK · Australia',
    region: 'europe',
    regionLabel: 'Europe & Global',
    institutionType: 'Global Culinary & Hospitality Institute',
    flagshipPrograms: 'Culinary Arts, Pâtisserie, Hospitality Management, Gastronomy',
    intakes: 'Quarterly Intakes (Jan, Apr, Jul, Oct)',
    overview:
      'World-renowned culinary arts and hospitality institution operating accredited campuses across France, the UK, Australia, and partner hubs.',
    image:
      'https://res.cloudinary.com/dlocn6rzb/image/upload/v1793256268/gee/partners/30-lcb-320x202-1.png',
    destinationTarget: 'europe',
  },
];
