/* Global Education Expert — Production Static Vanilla JavaScript */
'use strict';

(function () {
  const GEX_DATA = {"PHOTO_FALLBACK_SRC":"./assets/images/campus-fallback.jpg","HERO_COLLAGE_IMAGES":{"campusStudents":{"src":"./assets/images/hero-campusStudents.jpg","alt":"Diverse international university students smiling and collaborating with a laptop on a sunny modern campus"},"campusGroup":{"src":"./assets/images/hero-campusGroup.jpg","alt":"International college students studying outdoors with books and laptops"},"airportTravel":{"src":"./assets/images/hero-airportTravel.jpg","alt":"Students walking through an international airport departure terminal with luggage ready for study abroad"}},"ABOUT_OFFICE_IMAGES":{"officeTeam":{"src":"./assets/images/about-officeTeam.jpg","alt":"Global Education Expert consultancy team collaborating in a modern glass-walled office"},"studentSeminar":{"src":"./assets/images/about-studentSeminar.jpg","alt":"International education workshop and university admissions seminar hosted for students"}},"COMPANY_CONTACT":{"email":"info.globaleduexp@gmail.com","whatsappDigits":"8801717149453","hours":"Office Counseling Hours: Saturday – Thursday: 10:00 AM – 6:30 PM","onlineHours":"Our online Counseling Hours Sunday - Saturday: 10:00 AM – 6:30 PM","dhakaPhoneDisplay":"+880 1717149453","socials":{"facebook":"https://www.facebook.com/GlobalEduExp","youtube":"https://www.youtube.com/@GlobalEduExp","instagram":"https://www.instagram.com/globaleduexp/"},"offices":[{"name":"Chittagong Office","addressLines":["House 11, Road 1","Nasirabad Housing Society","Chattogram"],"phoneDisplay":"+880 1717149453","phoneHref":"tel:+8801717149453"},{"name":"Khulna Office","addressLines":["6th Floor, United Tower","KDA Avenue (Shib Bari Mor)","Khulna 9100, Bangladesh"],"phoneDisplay":"+880 1686395927","phoneHref":"tel:+8801686395927"}]},"TRUST_METRICS":[{"value":"500+","label":"Students Placed","context":"Across Asia, Europe, UK & North America"},{"value":"850+","label":"University Programs","context":"Indexed across 6 primary study corridors"},{"value":"98%","label":"Visa Success Rate","context":"Verified financial & interview audits"},{"value":"48h","label":"Initial Profile Review","context":"Dedicated counselor response"}],"CORE_SERVICES":[{"number":"01.","title":"Career & Course Counseling","summary":"One-on-one academic profiling from our Chittagong, Khulna, and online desks that aligns your prior grades, yearly budget plan, and career goals with accredited degree pathways.","stage":"Discovery & Shortlisting","timeline":"Week 1","image":"./assets/images/service-counseling.jpg","imageAlt":"Friendly education counselor advising students with a laptop and documents in a modern office","deliverables":["SSC/HSC, O/A Level, or Bachelor’s transcript & IELTS readiness audit","Curated shortlist of partner universities across your target countries","Tuition, living cost, and post-study work comparison brief"]},{"number":"02.","title":"University Application & Admission Processing","summary":"End-to-end management of institutional applications, statement of purpose editing, academic reference coordination, and conditional offer conversion.","stage":"Admissions Execution","timeline":"Weeks 2–6","image":"./assets/images/campus-fallback.jpg","imageAlt":"Students studying together in a bright sunlit university library for IELTS preparation","deliverables":["Statement of Purpose (SOP) and academic CV structural review","Direct portal submission with partner admissions offices","Interview preparation for selective STEM, business, and MBBS faculties"]},{"number":"03.","title":"Scholarship & Financial Aid Guidance","summary":"Targeted identification of merit tuition waivers and government fellowships including Commonwealth, Chevening, GREAT, DAAD, Study in Canada, Australia Awards, MEXT, and GKS.","stage":"Funding Strategy","timeline":"Weeks 3–8","image":"./assets/images/service-scholarshipAdvisory.jpg","imageAlt":"University library study hall where students prepare scholarship and merit fellowship applications","deliverables":["Eligibility screening for institutional merit bursaries and full-ride awards","Motivation essay and research proposal review for national fellowships","Tuition deposit scheduling and financial sponsorship guidance"]},{"number":"04.","title":"Student Visa Assistance","summary":"Rigorous compliance audits for EMGS Malaysia, German APS & blocked accounts, UK Student Route CAS checks, Canadian/US study permits, and East Asian COEs.","stage":"Immigration & Compliance","timeline":"Weeks 6–12","image":"./assets/images/service-visaPassport.jpg","imageAlt":"Close-up of an international passport, boarding pass, and university admission documents","deliverables":["Country-specific bank solvency and sponsor document verification","Visa portal filing, biometric booking, and embassy mock interviews","Health insurance, medical screening, and apostille/attestation checklist"]},{"number":"05.","title":"Pre-Departure Briefing","summary":"Practical transition support covering student accommodation contracts, airport pickup coordination, local banking, and first-week campus registration.","stage":"Arrival & Settlement","timeline":"2–4 Weeks Before Flight","image":"./assets/images/service-preDeparture.jpg","imageAlt":"International student traveler prepared for airport departure and overseas housing arrival","deliverables":["Verified on-campus and private student housing options","Arrival checklist: currency cards, SIM cards, and residence permits","Alumni peer introductions in your destination city"]}],"STUDY_DESTINATIONS":[{"id":"canada","regionLabel":"Canada","title":"Canada — Co-Op Degrees, Scholarships & PGWP Pathways","tagline":"47 Undergraduate and Masters university options across Ontario, British Columbia, Alberta, and Atlantic Canada.","image":"./assets/images/dest-canada.jpg","imageAlt":"Toronto skyline and autumn university district trees in Canada","universityLocation":"Ontario, British Columbia, Alberta & Atlantic Canada","postStudyWork":"Up to 3-year Post-Graduation Work Permit (PGWP) & PR pathways","intakeWindows":"January, May & September","entryRequirements":"HSC / A-Level or Bachelor’s (70%+), IELTS 6.0–6.5+, Study Permit financial proof","highlights":["Compare 47 Canadian university locations, ALL Levels programs, and scholarship profiles","Entrance and merit scholarships available based on student academic profile","Co-op work terms and 24 hours/week off-campus work eligibility for study permit holders"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"University of Waterloo","city":"Waterloo, Ontario","flagshipPrograms":"Computer Science, Engineering, Co-op Mathematics"},{"name":"University of Ottawa","city":"Ottawa, Ontario","flagshipPrograms":"Software Engineering, Public Policy, Health Sciences"},{"name":"University of Manitoba","city":"Winnipeg, Manitoba","flagshipPrograms":"Engineering, Agribusiness, Computer Science"},{"name":"Memorial University of Newfoundland","city":"St. John's, NL","flagshipPrograms":"Marine Engineering, Business, Computer Science"}]},{"id":"usa","regionLabel":"USA","title":"United States — Research Universities, STEM OPT & Scholarships","tagline":"257 Undergraduate and Masters university options across US public and private institutions with F-1 visa guidance.","image":"./assets/images/dest-usa.jpg","imageAlt":"Classic red-brick American university campus and green quad","universityLocation":"New York, Massachusetts, California, Texas, Florida & Nationwide","postStudyWork":"12-month OPT + 24-month STEM OPT extension (up to 36 months)","intakeWindows":"January (Spring) & August/September (Fall)","entryRequirements":"GPA 3.0+, IELTS 6.0–6.5 / TOEFL iBT 79+, SAT/GRE optional by campus","highlights":["Browse 257 US university locations, ALL Levels programs, and scholarship records","Merit entrance scholarships, graduate assistantships, and on-campus employment access","Dedicated I-20 financial review and US Embassy F-1 visa mock interview coaching"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"State University of New York (SUNY)","city":"New York State","flagshipPrograms":"Computer Science, Business Analytics, Engineering"},{"name":"Rochester Institute of Technology (RIT)","city":"Rochester, NY","flagshipPrograms":"Cybersecurity, Game Design, Industrial Engineering"},{"name":"New York Institute of Technology (NYIT)","city":"New York City","flagshipPrograms":"Data Science, Architecture, MBA"},{"name":"Iowa State University","city":"Ames, Iowa","flagshipPrograms":"Aerospace Engineering, Computer Engineering, Agronomy"}]},{"id":"australia","regionLabel":"Australia","title":"Australia — Group of Eight & Regional Merit Scholarships","tagline":"36 Undergraduate and Masters university pathways offering merit scholarships and post-study work rights.","image":"./assets/images/dest-australia.jpg","imageAlt":"Sydney Opera House and harbor cityscape in Australia","universityLocation":"Sydney, Melbourne, Brisbane, Perth, Adelaide & Regional Campuses","postStudyWork":"2–4 year Temporary Graduate Visa (Subclass 485) with regional bonus","intakeWindows":"February, July & November","entryRequirements":"HSC / A-Level or Bachelor’s (65%+), IELTS 6.0–6.5, Genuine Student (GS) assessment","highlights":["Access 36 Australian university locations, ALL Levels programs, and scholarship profiles","Institutional merit scholarships and Australia Awards guidance","Thorough Genuine Student (GS) statement and Subclass 500 visa preparation"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"University of Sydney","city":"Sydney, NSW","flagshipPrograms":"Data Science, Architecture, Commerce, Public Health"},{"name":"University of New South Wales (UNSW)","city":"Sydney, NSW","flagshipPrograms":"Software Engineering, Renewable Energy, Finance"},{"name":"University of Queensland (Go8)","city":"Brisbane, QLD","flagshipPrograms":"Biotechnology, Engineering, Business"},{"name":"Deakin & Western Sydney University","city":"Melbourne & Sydney","flagshipPrograms":"IT, Nursing, Business, Engineering"}]},{"id":"malaysia","regionLabel":"Malaysia","title":"Malaysia — Transnational Degrees & Affordable Living","tagline":"Foundation, Diploma, Undergraduate, and Masters pathways with leading Malaysian and UK branch campuses.","image":"./assets/images/dest-malaysia.jpg","imageAlt":"Petronas Twin Towers and modern Kuala Lumpur skyline in Malaysia","universityLocation":"Kuala Lumpur, Subang Jaya, Semenyih, Cyberjaya & Johor","postStudyWork":"Up to 12 months Graduate Pass (eligible tracks) & regional MNC hubs","intakeWindows":"February, July & October","entryRequirements":"SSC/O-Level for Foundation & Diploma; HSC/A-Level or Bachelor’s for Undergraduate & Masters","highlights":["Full 4-level pathway support: Foundation, Diploma, Undergraduate, and Masters programs","English-medium instruction across engineering, medicine, IT, and business faculties","High visa approval predictability via Education Malaysia Global Services (EMGS)"],"levelsSupported":["Foundation","Diploma","Undergraduate","Masters"],"partnerUniversities":[{"name":"University of Nottingham Malaysia","city":"Semenyih","flagshipPrograms":"Mechanical Engineering, Business, Computer Science"},{"name":"UCSI University","city":"Kuala Lumpur","flagshipPrograms":"Engineering, Pharmacy, Hospitality, Business"},{"name":"SEGi University","city":"Kota Damansara","flagshipPrograms":"Information Technology, Accounting, Health Sciences"},{"name":"Monash University Malaysia","city":"Subang Jaya","flagshipPrograms":"Data Science, Engineering, Global Business"}]},{"id":"europe","regionLabel":"Europe (Germany / EU)","title":"Europe — Public & Applied Sciences Universities Across the EU","tagline":"Partner institutions across Germany, Ireland, Netherlands, Sweden, Finland, Austria, Hungary, and Poland.","image":"./assets/images/dest-germany.jpg","imageAlt":"Brandenburg Gate and classic Berlin architectural skyline in Germany","universityLocation":"Germany, Ireland, Sweden, Finland, France, Spain, Hungary & EU","postStudyWork":"18-month German Job Seeker Permit & EU post-study work tracks","intakeWindows":"April (Summer) & October (Winter)","entryRequirements":"Strong academic record (65%+), IELTS 6.0–6.5+, APS verification where required","highlights":["Direct partnerships with German, Dutch, Irish, Nordic, and Central European institutions","Structured support for Blocked Account setup and EU student visa documentation","20 hours/week legal student work allowance across the EU academic calendar"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"IU International University of Applied Sciences","city":"Berlin / Bad Honnef, Germany","flagshipPrograms":"Computer Science, AI, International Management"},{"name":"Munich Business School & BSBI","city":"Munich & Berlin, Germany","flagshipPrograms":"Global MBA, Finance, Digital Marketing"},{"name":"Wittenborg University of Applied Sciences","city":"Apeldoorn, Netherlands","flagshipPrograms":"International Business, Entrepreneurship, Logistics"},{"name":"Dublin City University & University West","city":"Dublin, Ireland / Trollhättan, Sweden","flagshipPrograms":"Robotics, Computing, Business Analytics"}]},{"id":"uk","regionLabel":"United Kingdom","title":"United Kingdom — Intensive 1-Year Master’s & Graduate Route","tagline":"Globally recognized British degrees paired with GREAT, Commonwealth, and Chevening scholarship guidance.","image":"./assets/images/dest-uk.jpg","imageAlt":"Historic Oxford collegiate limestone architecture in the United Kingdom","universityLocation":"London, Edinburgh, Manchester, Leeds, Birmingham & UK-Wide","postStudyWork":"2-year Graduate Route visa (3 years for PhD graduates)","intakeWindows":"January, May & September","entryRequirements":"HSC/A-Level for UG or 2:1/60%+ Bachelor’s for PG, IELTS 6.0–6.5","highlights":["Complete a full UK Masters degree in 12 months to enter the workforce faster","GREAT, Commonwealth, and institutional merit scholarship guidance","Dedicated CAS credibility interview coaching prior to UKVI submission"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"University of Leeds","city":"Leeds","flagshipPrograms":"Data Analytics, Finance, Civil Engineering"},{"name":"University of Glasgow","city":"Glasgow, Scotland","flagshipPrograms":"Public Health, AI, Management"},{"name":"Coventry University","city":"Coventry / London","flagshipPrograms":"Cybersecurity, Automotive Design, MBA"},{"name":"University of Hertfordshire","city":"Hatfield","flagshipPrograms":"Software Engineering, Biotechnology, Business"}]},{"id":"east-asia","regionLabel":"East Asia (South Korea / China / Japan)","title":"East Asia & Global Medical — Fellowships & Research Campuses","tagline":"English-taught STEM degrees in South Korea, China, and Japan alongside accredited international MBBS tracks.","image":"./assets/images/dest-southKorea.jpg","imageAlt":"Seoul modern city skyline and N Seoul Tower in South Korea","universityLocation":"Tokyo, Beppu, Seoul, Budapest & Global Medical Hubs","postStudyWork":"1–2 year job-seeking visa (D-10 in Korea, Designated Activities in Japan)","intakeWindows":"March/April & September/October","entryRequirements":"Strong GPA (3.0+/4.0), IELTS 6.0+ or TOEFL iBT 80+; science background for MBBS","highlights":["Structured application support for MEXT (Japan) and GKS (Korea) scholarships","Direct guidance for accredited international medical programs (e.g., Russia & Central Europe)","Guided Certificate of Eligibility (COE) and student visa documentation"],"levelsSupported":["Undergraduate","Masters"],"partnerUniversities":[{"name":"Ritsumeikan Asia Pacific University (APU)","city":"Beppu, Japan","flagshipPrograms":"International Management, Sustainability & Tourism"},{"name":"Yonsei University (Underwood)","city":"Seoul, South Korea","flagshipPrograms":"Quantitative Risk, Bio-Convergence, Global Affairs"},{"name":"Rostov State Medical University","city":"Rostov-on-Don, Russia","flagshipPrograms":"MBBS (English-Medium General Medicine)"},{"name":"Budapest Metropolitan University","city":"Budapest, Hungary","flagshipPrograms":"Business, Tourism, Communication & Media"}]}],"REST_OF_WORLD_PATHS":["Asia","Middle East","Europe","Africa","North America","Global pathway programs"],"REST_OF_WORLD_SERVICES":["University and course shortlisting","Scholarship and tuition guidance","Application and document support","Visa preparation guidance"],"EUROPE_COUNTRIES_UNIVERSITIES":[{"country":"Denmark","universities":["IBA International Business Academy"]},{"country":"Estonia","universities":[]},{"country":"Finland","universities":["Lappeenranta-Lahti University of Technology (LUT University)","Tampere University","Metropolia University of Applied Sciences","Arcada University of Applied Sciences","Satakunta University of Applied Sciences","Kajaani University of Applied Sciences"]},{"country":"Iceland","universities":[]},{"country":"Ireland","universities":["Trinity College Dublin","University College Dublin","University of Galway","University of Limerick","Dublin City University","Maynooth University","Technological University Dublin","Atlantic Technological University (Sligo)","South East Technological University Carlow","Technological University of the Shannon"]},{"country":"Latvia","universities":[]},{"country":"Lithuania","universities":[]},{"country":"Norway","universities":[]},{"country":"Sweden","universities":["Uppsala University","Linnaeus University","Halmstad University","Jönköping University","University of Skövde","Dalarna University","Kristianstad University","University West"]},{"country":"United Kingdom","universities":["University College London (Russell Group)","The University of Edinburgh (Russell Group)","The University of Manchester (Russell Group)","King's College London (Russell Group)","University of Bristol (Russell Group)","University of Warwick (Russell Group)","University of Birmingham (Russell Group)","University of Leeds (Russell Group)","University of Southampton (Russell Group)","Durham University (Russell Group)","The University of Sheffield (Russell Group)","The University of Nottingham (Russell Group)","Queen Mary, University of London (Russell Group)","Newcastle University (Russell Group)","Lancaster University","University of Liverpool (Russell Group)","University of Exeter (Russell Group)","University of Reading","University of York (Russell Group)","Cardiff University (Russell Group)","Queens University Belfast (Russell Group)","Loughborough University (Main Campus)","Loughborough University","University of Aberdeen","University of Sussex","Heriot Watt University","University of Strathclyde","University of Surrey","University of Leicester","Swansea University","University of East Anglia","Brunel (University of London)","City (University of London)","University of Kent","Birbeck University of London","University of Dundee","Oxford Brookes University","Aston University","University of Essex","Royal Holloway, University of London","University of Stirling","University of Huddersfield","SOAS (University of London)","Ulster University","Coventry University","Northumbria University","Northumbria University - London","Northumbria University - London Campus","University of Plymouth","University of Portsmouth","Goldsmiths, University of London","Nottingham Trent University","University of Bradford","Manchester Metropolitan University","Middlesex University","Anglia Ruskin University","Bournemouth University","University of Greenwich","University of Hull","Liverpool John Moores University","University of Brighton","University of the West of England","University of Hertfordshire","De Monfort University","University of Salford","Keele University","Sheffield Hallam University","University of East London","University of Central Lancashire","London South Bank University","Kingston University","University of Westminster","University of Derby","Edinburgh Napier University","Glasgow Caledonian University","Robert Gordon University","Birmingham City University","London Metropolitan University","University of West London","Teesside University","Leeds Beckett University","Aberystwyth University","Bangor University","University of Lincoln","University of Roehampton","University of Chester","University of Sunderland","Canterbury Christ-Church University","University of Bedfordshire","University of Northampton","Cardiff Metropolitan University","University of South Wales","University of Wolverhampton","Staffordshire University","University of Worcester","University of Gloucestershire","University of Winchester","York St John University","Edge Hill University","University of Chichester","University of Bolton","University of Cumbria","Bath Spa University","Falmouth University","University for the Creative Arts","Norwich Univesity of the Arts","Ravensbourne University London","Solent University","University of Suffolk","University of Buckingham","Royal Agricultural University","Liverpool Hope University","St. Mary's University, Twickenham","Queen Margaret University","University of the Highlands and Islands","University of Wales Trinity St. David","Wrexham Glyndwr University","Leeds Trinity University","Bishop Grosseteste University","University College Birmingham"]},{"country":"Austria","universities":["Modul University Vienna"]},{"country":"Belgium","universities":["United Business Institutes (UBI)"]},{"country":"France","universities":["SKEMA Business School","Audencia Business School","NEOMA Business School","ICN Business School","Le Cordon Bleu","Collège de Paris - Elfe","Sports Management School","Institut Culinaire de France","IEFT - Tourism & Hospitality Management"]},{"country":"Germany","universities":["IU International University of Applied Sciences","EBS University","SRH Berlin University of Applied Sciences","University of Europe for Applied Sciences","FOM University of Applied Sciences for Economics & Management","PFH Private University of Applied Sciences","CBS International Business School","EU Business School","Munich Business School","GISMA Business School","Berlin School of Business & Innovation (BSBI)","International University SDI München","Steinbeis School of Management & Innovation","Eurasia Institute for International Education"]},{"country":"Luxembourg","universities":[]},{"country":"Netherlands","universities":["Wittenborg University of Applied Sciences"]},{"country":"Switzerland","universities":[]},{"country":"Croatia","universities":["University of Zagreb","VERN' University"]},{"country":"Greece","universities":[]},{"country":"Italy","universities":[]},{"country":"Malta","universities":["European Institute of Education","International European University"]},{"country":"Portugal","universities":["Universidade Europeia"]},{"country":"Spain","universities":["Universidad Católica San Antonio de Murcia (UCAM)","Universidad Europea","European University - Barcelona","EAE Business School","ESEI International Business School","Ostelea Tourism Management School","Instituto Europeo di Design (IED)","ISAM - International School of Agri Management"]},{"country":"Hungary","universities":["University of Debrecen","University of Pécs","Corvinus University of Budapest","Óbuda University","University of Sopron","John von Neumann University","Budapest Metropolitan University","Kodolányi János University","University of Dunaújváros"]},{"country":"Poland","universities":["University of Szczecin","Vistula University","University of Information Technology and Management in Rzeszow (UITM)"]},{"country":"Romania","universities":[]},{"country":"Cyprus","universities":["Neapolis University Pafos"]},{"country":"Georgia","universities":[]}],"GLOBAL_PARTNER_GROUPS":[{"region":"Canada & United States","universities":["University of Ottawa","University of Waterloo","Ryerson University","State University of New York SUNY","NYIT","Rochester Institute of Technology"]},{"region":"Australia & New Zealand","universities":["University of Sydney","University of New South Wales","UC (University of Canberra)","Auckland University of Technology","Victoria University of Wellington","LCB (Le Cordon Bleu)"]},{"region":"Europe Partner Network","universities":["Wittenborg University of Applied Sciences (Netherlands)","University West (Sweden)","International University of Applied Sciences (Germany)","Munich Business School (Germany)","Berlin School of Business Innovation (Germany)","Budapest Metropolitan University (Hungary)","University of Information Technology and Management in Rzeszow (Poland)","Arcada University of Applied Sciences (Finland)","Dublin City University (Ireland)","Modul University (Austria)"]},{"region":"Malaysia Partner Campuses","universities":["University of Nottingham Malaysia","UCSI University","SEGi University"]}],"STUDENT_STORIES":[{"id":"story-samad","studentName":"Md. Abdus Samad","originCountry":"Bangladesh","destinationId":"europe","destinationLabel":"Europe (Erasmus Mundus)","university":"Three Partner European Universities","program":"Software Engineers For Green Deal (SE4GD)","degreeLevel":"Postgraduate (Master's)","intakeYear":"Erasmus Mundus Scholar","outcomeMetric":"Erasmus Mundus Joint Master Scholarship Secured","quote":"Global Education Expert made my dream of studying at three prestigious European universities a reality. Their support in securing the Erasmus Mundus scholarship for Software Engineers For Green Deal was invaluable. I am incredibly grateful for their expertise.","portraitImage":"./assets/testimonials/story-samad.png","portraitAlt":"Portrait of Md. Abdus Samad, Erasmus Mundus SE4GD Scholar","isCircularPortrait":false},{"id":"story-kawsar","studentName":"Mohammed Kawsar","originCountry":"Bangladesh","destinationId":"usa","destinationLabel":"United States","university":"Duquesne University (Palumbo-Donahue School of Business)","program":"MS in Analytics & Information Management","degreeLevel":"Postgraduate (Master's)","intakeYear":"Verified Alumni","outcomeMetric":"Admitted to Duquesne University Business School (USA)","quote":"The team at Global Education Expert was instrumental in my successful admission to Duquesne University. Their personalized approach and in-depth knowledge made the process stress-free.","portraitImage":"./assets/testimonials/story-kawsar.png","portraitAlt":"Portrait of Mohammed Kawsar, MS in Analytics & Information Management at Duquesne University","isCircularPortrait":true},{"id":"story-sadat","studentName":"Syed Nazmus Sadat","originCountry":"Bangladesh","destinationId":"uk","destinationLabel":"United Kingdom","university":"Edinburgh Napier University","program":"MSc in Computing","degreeLevel":"Postgraduate (Master's)","intakeYear":"Verified Alumni","outcomeMetric":"Enrolled in MSc Computing at Edinburgh Napier (UK)","quote":"Global Education Expert played a crucial role in helping me gain admission to one of the UK’s leading universities. Their tailored guidance ensured my successful enrollment in MSc Computing at Edinburgh Napier University.","portraitImage":"./assets/testimonials/story-sadat.png","portraitAlt":"Portrait of Syed Nazmus Sadat, MSc Computing at Edinburgh Napier University","isCircularPortrait":false},{"id":"story-syful","studentName":"Syful Islam","originCountry":"Bangladesh","destinationId":"europe","destinationLabel":"Europe (Germany)","university":"Berlin School of Business and Innovation (BSBI)","program":"Masters in Business Administration (MBA)","degreeLevel":"Postgraduate (Master's)","intakeYear":"Verified Alumni","outcomeMetric":"MBA Admission & Relocation to Berlin, Germany","quote":"The team at Global Education Expert was exceptional in helping me navigate the complex application process. I am now pursuing my MBA at BSBI in Berlin, all thanks to their expert advice and dedication.","portraitImage":"./assets/testimonials/story-syful.png","portraitAlt":"Portrait of Syful Islam, MBA at BSBI Berlin","isCircularPortrait":false},{"id":"story-fabiha","studentName":"Fabiha Bushra","originCountry":"Bangladesh","destinationId":"east-asia","destinationLabel":"Rest of the World (Russia)","university":"Rostov State Medical University","program":"MBBS (General Medicine)","degreeLevel":"Undergraduate (Bachelor's)","intakeYear":"Verified Alumni","outcomeMetric":"Full Admission & Visa Support for Medical Study Abroad","quote":"Global Education Expert is a company which helps foreign students to get admission in universities abroad. They are extremely helpful and informative. They guided & supported me for my education in Russia, and most importantly they are so genuine with their work.","portraitImage":"./assets/testimonials/story-fabiha.jpg","portraitAlt":"Portrait of Fabiha Bushra, MBBS at Rostov State Medical University","isCircularPortrait":false}],"ALL_WEBSITE_UNIVERSITIES_GROUPS":[{"id":"canada","regionLabel":"Canada","universities":[{"name":"University of Waterloo","location":"Waterloo, Ontario, Canada"},{"name":"Western University","location":"London, Ontario, Canada"},{"name":"University of Ottawa","location":"Ottawa, Ontario, Canada"},{"name":"Queen's University","location":"Kingston, Ontario, Canada"},{"name":"Simon Fraser University","location":"Burnaby, British Columbia, Canada"},{"name":"University of Saskatchewan","location":"Saskatoon, Saskatchewan, Canada"},{"name":"University of Victoria","location":"Victoria, British Columbia, Canada"},{"name":"University of Guelph","location":"Guelph, Ontario, Canada"},{"name":"University of Guelph - Humber","location":"Toronto, Ontario, Canada"},{"name":"University of Windsor","location":"Windsor, Ontario, Canada"},{"name":"Memorial University of Newfoundland","location":"St. John's, Newfoundland and Labrador, Canada"},{"name":"University of Manitoba","location":"Winnipeg, Manitoba, Canada"},{"name":"University of New Brunswick","location":"Fredericton, New Brunswick, Canada"},{"name":"Carleton University","location":"Ottawa, Ontario, Canada"},{"name":"Ontario Tech University","location":"Oshawa, Ontario, Canada"},{"name":"Wilfrid Laurier University","location":"Waterloo, Ontario, Canada"},{"name":"Lakehead University","location":"Thunder Bay, Ontario, Canada"},{"name":"University of North British Columbia","location":"Prince George, British Columbia, Canada"},{"name":"University of Regina","location":"Regina, Saskatchewan, Canada"},{"name":"Brock University","location":"St. Catharines, Ontario, Canada"},{"name":"Trent University","location":"Peterborough, Ontario, Canada"},{"name":"University of Lethbridge","location":"Lethbridge, Alberta, Canada"},{"name":"University of Winnipeg","location":"Winnipeg, Manitoba, Canada"},{"name":"Thompson Rivers University","location":"Kamloops, British Columbia, Canada"},{"name":"University of Prince Edward Island","location":"Charlottetown, Prince Edward Island, Canada"},{"name":"Laurentian University","location":"Sudbury, Ontario, Canada"},{"name":"Acadia University","location":"Wolfville, Nova Scotia, Canada"},{"name":"St. Francis Xavier University","location":"Antigonish, Nova Scotia, Canada"},{"name":"Mount Allison University","location":"Sackville, New Brunswick, Canada"},{"name":"Mount Royal University","location":"Calgary, Alberta, Canada"},{"name":"MacEwan University","location":"Edmonton, Alberta, Canada"},{"name":"OCAD University","location":"Toronto, Ontario, Canada"},{"name":"Royal Roads University","location":"Victoria, British Columbia, Canada"},{"name":"University of the Fraser Valley","location":"Abbotsford, British Columbia, Canada"},{"name":"Kwantlen Polytechnic University","location":"Surrey, British Columbia, Canada"},{"name":"Capilano University","location":"North Vancouver, British Columbia, Canada"},{"name":"Mount Saint Vincent University","location":"Halifax, Nova Scotia, Canada"},{"name":"Nipissing University","location":"North Bay, Ontario, Canada"},{"name":"Cape Breton University","location":"Sydney, Nova Scotia, Canada"},{"name":"Trinity Western University","location":"Langley, British Columbia, Canada"},{"name":"St. Thomas University","location":"Fredericton, New Brunswick, Canada"},{"name":"King's University College","location":"London, Ontario, Canada"},{"name":"Algoma University - Sault Ste. Marie","location":"Sault Ste. Marie, Ontario, Canada"},{"name":"Algoma University - Brampton","location":"Brampton, Ontario, Canada"},{"name":"Concordia University of Edmonton","location":"Edmonton, Alberta, Canada"},{"name":"St. Mary's University - Calgary","location":"Calgary, Alberta, Canada"},{"name":"Crandall University","location":"Moncton, New Brunswick, Canada"},{"name":"Ryerson University","location":"Canada"},{"name":"NYIT","location":"Canada"}]},{"id":"usa","regionLabel":"United States (USA)","universities":[{"name":"John Hopkins University","location":"Baltimore, Maryland, USA"},{"name":"University of Illinois","location":"Urbana-Champaign, Illinois, USA"},{"name":"Arizona State University","location":"Tempe, Arizona, USA"},{"name":"Arizona State University - Tempe","location":"Tempe, Arizona, USA"},{"name":"Arizona State University - West","location":"Glendale, Arizona, USA"},{"name":"Arizona State University - Downtown Phoenix","location":"Phoenix, Arizona, USA"},{"name":"Arizona State University - Polytechnic","location":"Mesa, Arizona, USA"},{"name":"Case Western University","location":"Cleveland, Ohio, USA"},{"name":"University of Massachusetts - Amherst","location":"Amherst, Massachusetts, USA"},{"name":"University of Arizona (Public Ivy)","location":"Tucson, Arizona, USA"},{"name":"University of Illinois at Chicago","location":"Chicago, Illinois, USA"},{"name":"Stoony Brook University","location":"Stony Brook, New York, USA"},{"name":"Northeastern University","location":"Boston, Massachusetts, USA"},{"name":"Colorado State University","location":"Fort Collins, Colorado, USA"},{"name":"Colorado State University - Pueblo","location":"Pueblo, Colorado, USA"},{"name":"Illinois Institute of Technology","location":"Chicago, Illinois, USA"},{"name":"University of Utah","location":"Salt Lake City, Utah, USA"},{"name":"University of Connecticut (Public Ivy)","location":"Storrs, Connecticut, USA"},{"name":"Washington State University","location":"Pullman, Washington, USA"},{"name":"Iowa State University","location":"Ames, Iowa, USA"},{"name":"The University of Tennessee","location":"Knoxville, Tennessee, USA"},{"name":"The University of Tennessee - Knoxville","location":"Knoxville, Tennessee, USA"},{"name":"The University of Tennessee - Chattanooga","location":"Chattanooga, Tennessee, USA"},{"name":"University of Iowa (Public Ivy)","location":"Iowa City, Iowa, USA"},{"name":"Oregon State University - Corvallis","location":"Corvallis, Oregon, USA"},{"name":"Oregon State University - Cascades","location":"Bend, Oregon, USA"},{"name":"University of South Florida","location":"Tampa, Florida, USA"},{"name":"University of Delaware (Public Ivy)","location":"Newark, Delaware, USA"},{"name":"University of Alabama - Birmingham","location":"Birmingham, Alabama, USA"},{"name":"University of Cincinnati","location":"Cincinnati, Ohio, USA"},{"name":"Louisiana State University","location":"Baton Rouge, Louisiana, USA"},{"name":"University of Oklahoma","location":"Norman, Oklahoma, USA"},{"name":"University of Oregon","location":"Eugene, Oregon, USA"},{"name":"University of Nebraska - Lincoln","location":"Lincoln, Nebraska, USA"},{"name":"New Jersey Institute of Technology","location":"Newark, New Jersey, USA"},{"name":"Yeshiva University","location":"New York, New York, USA"},{"name":"Worcester Polytechnic Institute","location":"Worcester, Massachusetts, USA"},{"name":"Stevens Institute of Technology","location":"Hoboken, New Jersey, USA"},{"name":"Auburn University","location":"Auburn, Alabama, USA"},{"name":"Auburn University at Montgomery","location":"Montgomery, Alabama, USA"},{"name":"Texas Tech University","location":"Lubbock, Texas, USA"},{"name":"George Mason University","location":"Fairfax, Virginia, USA"},{"name":"Florida International University","location":"Miami, Florida, USA"},{"name":"University of South Carolina","location":"Columbia, South Carolina, USA"},{"name":"University of Central Florida","location":"Orlando, Florida, USA"},{"name":"University of New Mexico - Albuquerque","location":"Albuquerque, New Mexico, USA"},{"name":"Oklahoma State University","location":"Stillwater, Oklahoma, USA"},{"name":"Rochester Institute of Technology","location":"Rochester, New York, USA"},{"name":"University of Alabama","location":"Tuscaloosa, Alabama, USA"},{"name":"Missouri University of Science & Technology","location":"Rolla, Missouri, USA"},{"name":"San Diego State University","location":"San Diego, California, USA"},{"name":"Saint Louis University","location":"St. Louis, Missouri, USA"},{"name":"Kent State University","location":"Kent, Ohio, USA"},{"name":"Kent State University - Kent","location":"Kent, Ohio, USA"},{"name":"University of Louisville","location":"Louisville, Kentucky, USA"},{"name":"University of Massachusetts - Lowell","location":"Lowell, Massachusetts, USA"},{"name":"University of Massachusetts - Boston","location":"Boston, Massachusetts, USA"},{"name":"University of Massachusetts - Dartmouth","location":"North Dartmouth, Massachusetts, USA"},{"name":"Miami University (Public Ivy)","location":"Oxford, Ohio, USA"},{"name":"University of Idaho","location":"Moscow, Idaho, USA"},{"name":"University of New Hampshire","location":"Durham, New Hampshire, USA"},{"name":"University of Nebraska Omaha","location":"Omaha, Nebraska, USA"},{"name":"University of Nevada - Reno","location":"Reno, Nevada, USA"},{"name":"University of Nevada - Las Vegas","location":"Las Vegas, Nevada, USA"},{"name":"Clark University","location":"Worcester, Massachusetts, USA"},{"name":"Rutgers University - Camden","location":"Camden, New Jersey, USA"},{"name":"University of Wyoming","location":"Laramie, Wyoming, USA"},{"name":"University of Mississippi","location":"Oxford, Mississippi, USA"},{"name":"The University of Maine","location":"Orono, Maine, USA"},{"name":"Marquette University","location":"Milwaukee, Wisconsin, USA"},{"name":"Duquesne University","location":"Pittsburgh, Pennsylvania, USA"},{"name":"University of Dayton","location":"Dayton, Ohio, USA"},{"name":"University of Tulsa","location":"Tulsa, Oklahoma, USA"},{"name":"The University of Tulsa","location":"Tulsa, Oklahoma, USA"},{"name":"University of Wisconsin - Milwaukee","location":"Milwaukee, Wisconsin, USA"},{"name":"Illinois State University","location":"Normal, Illinois, USA"},{"name":"Texas State University","location":"San Marcos, Texas, USA"},{"name":"Florida Atlantic University","location":"Boca Raton, Florida, USA"},{"name":"Portland State University","location":"Portland, Oregon, USA"},{"name":"San Jose State University","location":"San Jose, California, USA"},{"name":"San Francisco State University","location":"San Francisco, California, USA"},{"name":"San Francisco State University - Graduate","location":"San Francisco, California, USA"},{"name":"California State University - Long Beach","location":"Long Beach, California, USA"},{"name":"California State University - Northridge","location":"Northridge, California, USA"},{"name":"California State University - Sacramento","location":"Sacramento, California, USA"},{"name":"Calfifornia State University - Sacramento","location":"Sacramento, California, USA"},{"name":"California State University - Fresno","location":"Fresno, California, USA"},{"name":"California State University - Chico","location":"Chico, California, USA"},{"name":"California State University - East Bay","location":"Hayward, California, USA"},{"name":"California State University - San Marcos","location":"San Marcos, California, USA"},{"name":"California State University San Marcos","location":"San Marcos, California, USA"},{"name":"California State University - San Bernadino","location":"San Bernardino, California, USA"},{"name":"California State University - Bakersfield","location":"Bakersfield, California, USA"},{"name":"California State University - Dominguez Hills","location":"Carson, California, USA"},{"name":"California State University - Stanislaus","location":"Turlock, California, USA"},{"name":"California State University Monterey Bay","location":"Seaside, California, USA"},{"name":"California State University - Channel Islands","location":"Camarillo, California, USA"},{"name":"California State University Channel Islands","location":"Camarillo, California, USA"},{"name":"Western Michigan University - Kalamazoo","location":"Kalamazoo, Michigan, USA"},{"name":"Central Michigan University","location":"Mount Pleasant, Michigan, USA"},{"name":"Eastern Michigan University","location":"Ypsilanti, Michigan, USA"},{"name":"University of Memphis","location":"Memphis, Tennessee, USA"},{"name":"University of North Texas","location":"Denton, Texas, USA"},{"name":"James Madison University","location":"Harrisonburg, Virginia, USA"},{"name":"Ohio University","location":"Athens, Ohio, USA"},{"name":"Boise State University","location":"Boise, Idaho, USA"},{"name":"Montana State University","location":"Bozeman, Montana, USA"},{"name":"University of Montana","location":"Missoula, Montana, USA"},{"name":"University of Colorado - Denver","location":"Denver, Colorado, USA"},{"name":"University of Colorado - Colorado Springs","location":"Colorado Springs, Colorado, USA"},{"name":"University of Missouri - St. Louis","location":"St. Louis, Missouri, USA"},{"name":"University of South Dakota","location":"Vermillion, South Dakota, USA"},{"name":"Wichita State University","location":"Wichita, Kansas, USA"},{"name":"University of Toledo","location":"Toledo, Ohio, USA"},{"name":"Cleveland State University","location":"Cleveland, Ohio, USA"},{"name":"Wright State University","location":"Dayton, Ohio, USA"},{"name":"Middle Tennessee State University","location":"Murfreesboro, Tennessee, USA"},{"name":"East Tennessee State University","location":"Johnson City, Tennessee, USA"},{"name":"Tennessee Technological University","location":"Cookeville, Tennessee, USA"},{"name":"University of Southern Mississippi","location":"Hattiesburg, Mississippi, USA"},{"name":"University of Illinois - Springfield","location":"Springfield, Illinois, USA"},{"name":"Southern Illinois University - Edwardsville","location":"Edwardsville, Illinois, USA"},{"name":"Rowan University","location":"Glassboro, New Jersey, USA"},{"name":"Northern Arizona University","location":"Flagstaff, Arizona, USA"},{"name":"Seattle University","location":"Seattle, Washington, USA"},{"name":"Western Washington University","location":"Bellingham, Washington, USA"},{"name":"Central Washington University","location":"Ellensburg, Washington, USA"},{"name":"Eastern Washington University","location":"Cheney, Washington, USA"},{"name":"Arkansas State University","location":"Jonesboro, Arkansas, USA"},{"name":"Arkansas State University - Jonesboro","location":"Jonesboro, Arkansas, USA"},{"name":"Towson University","location":"Towson, Maryland, USA"},{"name":"University of Maryland - Baltimore County","location":"Baltimore, Maryland, USA"},{"name":"Embry-Riddle Aeronautical University","location":"Daytona Beach, Florida, USA"},{"name":"Embry-Riddle Aeronautical University - Florida","location":"Daytona Beach, Florida, USA"},{"name":"Thomas Jefferson University","location":"Philadelphia, Pennsylvania, USA"},{"name":"MCPHS University - Boston","location":"Boston, Massachusetts, USA"},{"name":"Suffolk University","location":"Boston, Massachusetts, USA"},{"name":"Pace University","location":"New York, New York, USA"},{"name":"Drew University","location":"Madison, New Jersey, USA"},{"name":"South Dakota School of Mines & Technology","location":"Rapid City, South Dakota, USA"},{"name":"Rose-Hulman Institute of Technology","location":"Terre Haute, Indiana, USA"},{"name":"Lawrence Technological University","location":"Southfield, Michigan, USA"},{"name":"Purdue University Northwest","location":"Hammond, Indiana, USA"},{"name":"Texas A&M University - Corpus Christi","location":"Corpus Christi, Texas, USA"},{"name":"University of Houston Clear Lake","location":"Houston, Texas, USA"},{"name":"Long Island University","location":"Brookville, New York, USA"},{"name":"Long Island University - Brooklyn","location":"Brooklyn, New York, USA"},{"name":"Long Island University -Post","location":"Brookville, New York, USA"},{"name":"State University of New York (SUNY) at Geneseo","location":"Geneseo, New York, USA"},{"name":"SUNY New Paltz+B8:K8","location":"New Paltz, New York, USA"},{"name":"SUNY Polytechnic Institute - Albany","location":"Albany, New York, USA"},{"name":"SUNY Polytechnic Institute Albany","location":"Albany, New York, USA"},{"name":"SUNY Polytechnic Institute - Utica","location":"Utica, New York, USA"},{"name":"State University of New York (SUNY) - Buffalo State","location":"Buffalo, New York, USA"},{"name":"State University of New York (SUNY) at Oswego","location":"Oswego, New York, USA"},{"name":"State University of New York (SUNY) at Oswego - Graduate","location":"Oswego, New York, USA"},{"name":"State University of New York (SUNY) at Oswego - MBA","location":"Oswego, New York, USA"},{"name":"State University of New York (SUNY) - Plattsburgh","location":"Plattsburgh, New York, USA"},{"name":"SUNY Fredonia","location":"Fredonia, New York, USA"},{"name":"SUNY Old Westbury","location":"Old Westbury, New York, USA"},{"name":"SUNY Cobleskill","location":"Cobleskill, New York, USA"},{"name":"Ohio Wesleyan University","location":"Delaware, Ohio, USA"},{"name":"Hope College","location":"Holland, Michigan, USA"},{"name":"Belmont University","location":"Nashville, Tennessee, USA"},{"name":"Bellarmine University","location":"Louisville, Kentucky, USA"},{"name":"University of Tampa","location":"Tampa, Florida, USA"},{"name":"Jacksonville University","location":"Jacksonville, Florida, USA"},{"name":"Bryant University","location":"Smithfield, Rhode Island, USA"},{"name":"Rider University","location":"Lawrenceville, New Jersey, USA"},{"name":"La Salle University","location":"Philadelphia, Pennsylvania, USA"},{"name":"Wilkes University","location":"Wilkes-Barre, Pennsylvania, USA"},{"name":"University of Hartford","location":"West Hartford, Connecticut, USA"},{"name":"Southern New Hampshire University","location":"Manchester, New Hampshire, USA"},{"name":"Western New England University","location":"Springfield, Massachusetts, USA"},{"name":"Westfield State University","location":"Westfield, Massachusetts, USA"},{"name":"Lasell University","location":"Newton, Massachusetts, USA"},{"name":"Fisher College","location":"Boston, Massachusetts, USA"},{"name":"Hartwick College","location":"Oneonta, New York, USA"},{"name":"Illinois College","location":"Jacksonville, Illinois, USA"},{"name":"Elmhurst University","location":"Elmhurst, Illinois, USA"},{"name":"Rockford University","location":"Rockford, Illinois, USA"},{"name":"Southwestern University","location":"Georgetown, Texas, USA"},{"name":"Texas Wesleyan University","location":"Fort Worth, Texas, USA"},{"name":"Lynn University","location":"Boca Raton, Florida, USA"},{"name":"Saint Leo University","location":"St. Leo, Florida, USA"},{"name":"University of West Florida","location":"Pensacola, Florida, USA"},{"name":"University of West Florida - Pensacola","location":"Pensacola, Florida, USA"},{"name":"University of West Florida Emerald Coast","location":"Fort Walton Beach, Florida, USA"},{"name":"Florida Polytechnic University","location":"Lakeland, Florida, USA"},{"name":"Florida Agricultural & Mechanical University","location":"Tallahassee, Florida, USA"},{"name":"Humboldt State University","location":"Arcata, California, USA"},{"name":"Minnesota State University - Mankato","location":"Mankato, Minnesota, USA"},{"name":"Southeast Minnesota State University","location":"Winona, Minnesota, USA"},{"name":"University of Northern Iowa","location":"Cedar Falls, Iowa, USA"},{"name":"University of North Iowa","location":"Cedar Falls, Iowa, USA"},{"name":"University of Minnesota Duluth","location":"Duluth, Minnesota, USA"},{"name":"University of Wisconsin - Eau Claire","location":"Eau Claire, Wisconsin, USA"},{"name":"University of Wisconsin - La Crosse","location":"La Crosse, Wisconsin, USA"},{"name":"University of Wisconsin - Stout","location":"Menomonie, Wisconsin, USA"},{"name":"University of Wisconsin - Whitewater","location":"Whitewater, Wisconsin, USA"},{"name":"University of Wisconsin - Park Side","location":"Kenosha, Wisconsin, USA"},{"name":"University of Wisconsin - Superior","location":"Superior, Wisconsin, USA"},{"name":"City University of Seattle","location":"Seattle, Washington, USA"},{"name":"The University of West Alabama","location":"Livingston, Alabama, USA"},{"name":"University of Central Arkansas","location":"Conway, Arkansas, USA"},{"name":"University of Central Missouri","location":"Warrensburg, Missouri, USA"},{"name":"University of Central Missouri - Lee's Summit","location":"Lee's Summit, Missouri, USA"},{"name":"University of Central Missouri - Warrensburg","location":"Warrensburg, Missouri, USA"},{"name":"University of Central Oklahoma","location":"Edmond, Oklahoma, USA"},{"name":"University of Indianapolis","location":"Indianapolis, Indiana, USA"},{"name":"University of Lynchburg","location":"Lynchburg, Virginia, USA"},{"name":"University of Mount Union","location":"Alliance, Ohio, USA"},{"name":"University of Nebraska - Kearney","location":"Kearney, Nebraska, USA"},{"name":"University of North Alabama","location":"Florence, Alabama, USA"},{"name":"University of South Alabama","location":"Mobile, Alabama, USA"},{"name":"Dakota State University","location":"Madison, South Dakota, USA"},{"name":"Kansas State University - Polytechnic","location":"Salina, Kansas, USA"},{"name":"Midwestern State University","location":"Wichita Falls, Texas, USA"},{"name":"Missouri State University","location":"Springfield, Missouri, USA"},{"name":"Murray State University","location":"Murray, Kentucky, USA"},{"name":"Saginaw Valley State University","location":"University Center, Michigan, USA"},{"name":"Weber State University","location":"Ogden, Utah, USA"},{"name":"Youngstown State University","location":"Youngstown, Ohio, USA"},{"name":"Ashland University","location":"Ashland, Ohio, USA"},{"name":"Campbellsville University","location":"Campbellsville, Kentucky, USA"},{"name":"Capital University","location":"Columbus, Ohio, USA"},{"name":"Caroll University","location":"Waukesha, Wisconsin, USA"},{"name":"Chatham University","location":"Pittsburgh, Pennsylvania, USA"},{"name":"Cleary University","location":"Howell, Michigan, USA"},{"name":"Colorado Mesa University","location":"Grand Junction, Colorado, USA"},{"name":"Hawaii Pacific University","location":"Honolulu, Hawaii, USA"},{"name":"Husson University","location":"Bangor, Maine, USA"},{"name":"Johnson & Wales University - Providence","location":"Providence, Rhode Island, USA"},{"name":"Lakeland University","location":"Plymouth, Wisconsin, USA"},{"name":"Lincoln University","location":"Jefferson City, Missouri, USA"},{"name":"Lipscomb University","location":"Nashville, Tennessee, USA"},{"name":"Longwood University","location":"Farmville, Virginia, USA"},{"name":"Luoisiana Tech University","location":"Ruston, Louisiana, USA"},{"name":"Marshall University","location":"Huntington, West Virginia, USA"},{"name":"Millesville University","location":"Millersville, Pennsylvania, USA"},{"name":"Mount St. Mary's University","location":"Emmitsburg, Maryland, USA"},{"name":"Nebraska Wesleyan University","location":"Lincoln, Nebraska, USA"},{"name":"Northern Kentucky University","location":"Highland Heights, Kentucky, USA"},{"name":"Oklahoma City University","location":"Oklahoma City, Oklahoma, USA"},{"name":"Radford University","location":"Radford, Virginia, USA"},{"name":"Saint Francis University","location":"Loretto, Pennsylvania, USA"},{"name":"Seton Hill University","location":"Greensburg, Pennsylvania, USA"},{"name":"Southern Utah University","location":"Cedar City, Utah, USA"},{"name":"Utah Tech University","location":"St. George, Utah, USA"},{"name":"Virginia Wesleyan University","location":"Virginia Beach, Virginia, USA"},{"name":"Walsh University","location":"North Canton, Ohio, USA"},{"name":"Westcliff University - California","location":"Irvine, California, USA"},{"name":"Western Kentucky University","location":"Bowling Green, Kentucky, USA"},{"name":"Western Oregon University","location":"Monmouth, Oregon, USA"},{"name":"Wilmington University","location":"New Castle, Delaware, USA"},{"name":"Broward College","location":"Fort Lauderdale, Florida, USA"},{"name":"New England Institute of Technology","location":"East Greenwich, Rhode Island, USA"},{"name":"State University of New York (SUNY)","location":"New York State"},{"name":"Rochester Institute of Technology (RIT)","location":"Rochester, NY"},{"name":"New York Institute of Technology (NYIT)","location":"New York City"},{"name":"State University of New York SUNY","location":"United States"},{"name":"Duquesne University (Palumbo-Donahue School of Business)","location":"United States"}]},{"id":"uk","regionLabel":"United Kingdom (UK)","universities":[{"name":"University College London (Russell Group)","location":"London, England, UK"},{"name":"The University of Edinburgh (Russell Group)","location":"Edinburgh, Scotland, UK"},{"name":"The University of Manchester (Russell Group)","location":"Manchester, England, UK"},{"name":"King's College London (Russell Group)","location":"London, England, UK"},{"name":"University of Bristol (Russell Group)","location":"Bristol, England, UK"},{"name":"University of Warwick (Russell Group)","location":"Coventry, England, UK"},{"name":"University of Birmingham (Russell Group)","location":"Birmingham, England, UK"},{"name":"University of Leeds (Russell Group)","location":"Leeds, England, UK"},{"name":"University of Southampton (Russell Group)","location":"Southampton, England, UK"},{"name":"Durham University (Russell Group)","location":"Durham, England, UK"},{"name":"The University of Sheffield (Russell Group)","location":"Sheffield, England, UK"},{"name":"The University of Nottingham (Russell Group)","location":"Nottingham, England, UK"},{"name":"Queen Mary, University of London (Russell Group)","location":"London, England, UK"},{"name":"Newcastle University (Russell Group)","location":"Newcastle upon Tyne, England, UK"},{"name":"Lancaster University","location":"Lancaster, England, UK"},{"name":"University of Liverpool (Russell Group)","location":"Liverpool, England, UK"},{"name":"University of Exeter (Russell Group)","location":"Exeter, England, UK"},{"name":"University of Reading","location":"Reading, England, UK"},{"name":"University of York (Russell Group)","location":"York, England, UK"},{"name":"Cardiff University (Russell Group)","location":"Cardiff, Wales, UK"},{"name":"Queens University Belfast (Russell Group)","location":"Belfast, Northern Ireland, UK"},{"name":"Loughborough University (Main Campus)","location":"Loughborough, England, UK"},{"name":"Loughborough University","location":"Loughborough, England, UK"},{"name":"University of Aberdeen","location":"Aberdeen, Scotland, UK"},{"name":"University of Sussex","location":"Brighton, England, UK"},{"name":"Heriot Watt University","location":"Edinburgh, Scotland, UK"},{"name":"University of Strathclyde","location":"Glasgow, Scotland, UK"},{"name":"University of Surrey","location":"Guildford, England, UK"},{"name":"University of Leicester","location":"Leicester, England, UK"},{"name":"Swansea University","location":"Swansea, Wales, UK"},{"name":"University of East Anglia","location":"Norwich, England, UK"},{"name":"Brunel (University of London)","location":"Uxbridge, London, UK"},{"name":"City (University of London)","location":"London, England, UK"},{"name":"University of Kent","location":"Canterbury, England, UK"},{"name":"Birbeck University of London","location":"London, England, UK"},{"name":"University of Dundee","location":"Dundee, Scotland, UK"},{"name":"Oxford Brookes University","location":"Oxford, England, UK"},{"name":"Aston University","location":"Birmingham, England, UK"},{"name":"University of Essex","location":"Colchester, England, UK"},{"name":"Royal Holloway, University of London","location":"Egham, Surrey, UK"},{"name":"University of Stirling","location":"Stirling, Scotland, UK"},{"name":"University of Huddersfield","location":"Huddersfield, England, UK"},{"name":"SOAS (University of London)","location":"London, England, UK"},{"name":"Ulster University","location":"Belfast / Coleraine, Northern Ireland, UK"},{"name":"Coventry University","location":"Coventry, England, UK"},{"name":"Northumbria University","location":"Newcastle upon Tyne, England, UK"},{"name":"Northumbria University - London","location":"London, England, UK"},{"name":"Northumbria University - London Campus","location":"London, England, UK"},{"name":"University of Plymouth","location":"Plymouth, England, UK"},{"name":"University of Portsmouth","location":"Portsmouth, England, UK"},{"name":"Goldsmiths, University of London","location":"London, England, UK"},{"name":"Nottingham Trent University","location":"Nottingham, England, UK"},{"name":"University of Bradford","location":"Bradford, England, UK"},{"name":"Manchester Metropolitan University","location":"Manchester, England, UK"},{"name":"Middlesex University","location":"London, England, UK"},{"name":"Anglia Ruskin University","location":"Cambridge / Chelmsford, England, UK"},{"name":"Bournemouth University","location":"Bournemouth, England, UK"},{"name":"University of Greenwich","location":"London, England, UK"},{"name":"University of Hull","location":"Hull, England, UK"},{"name":"Liverpool John Moores University","location":"Liverpool, England, UK"},{"name":"University of Brighton","location":"Brighton, England, UK"},{"name":"University of the West of England","location":"Bristol, England, UK"},{"name":"University of Hertfordshire","location":"Hatfield, England, UK"},{"name":"De Monfort University","location":"Leicester, England, UK"},{"name":"University of Salford","location":"Salford, Greater Manchester, UK"},{"name":"Keele University","location":"Keele, Staffordshire, UK"},{"name":"Sheffield Hallam University","location":"Sheffield, England, UK"},{"name":"University of East London","location":"London, England, UK"},{"name":"University of Central Lancashire","location":"Preston, England, UK"},{"name":"London South Bank University","location":"London, England, UK"},{"name":"Kingston University","location":"Kingston upon Thames, London, UK"},{"name":"University of Westminster","location":"London, England, UK"},{"name":"University of Derby","location":"Derby, England, UK"},{"name":"Edinburgh Napier University","location":"Edinburgh, Scotland, UK"},{"name":"Glasgow Caledonian University","location":"Glasgow, Scotland, UK"},{"name":"Robert Gordon University","location":"Aberdeen, Scotland, UK"},{"name":"Birmingham City University","location":"Birmingham, England, UK"},{"name":"London Metropolitan University","location":"London, England, UK"},{"name":"University of West London","location":"London, England, UK"},{"name":"Teesside University","location":"Middlesbrough, England, UK"},{"name":"Leeds Beckett University","location":"Leeds, England, UK"},{"name":"Aberystwyth University","location":"Aberystwyth, Wales, UK"},{"name":"Bangor University","location":"Bangor, Wales, UK"},{"name":"University of Lincoln","location":"Lincoln, England, UK"},{"name":"University of Roehampton","location":"London, England, UK"},{"name":"University of Chester","location":"Chester, England, UK"},{"name":"University of Sunderland","location":"Sunderland, England, UK"},{"name":"Canterbury Christ-Church University","location":"Canterbury, England, UK"},{"name":"University of Bedfordshire","location":"Luton / Bedford, England, UK"},{"name":"University of Northampton","location":"Northampton, England, UK"},{"name":"Cardiff Metropolitan University","location":"Cardiff, Wales, UK"},{"name":"University of South Wales","location":"Pontypridd / Cardiff, Wales, UK"},{"name":"University of Wolverhampton","location":"Wolverhampton, England, UK"},{"name":"Staffordshire University","location":"Stoke-on-Trent, England, UK"},{"name":"University of Worcester","location":"Worcester, England, UK"},{"name":"University of Gloucestershire","location":"Cheltenham / Gloucester, England, UK"},{"name":"University of Winchester","location":"Winchester, England, UK"},{"name":"York St John University","location":"York, England, UK"},{"name":"Edge Hill University","location":"Ormskirk, Lancashire, UK"},{"name":"University of Chichester","location":"Chichester, England, UK"},{"name":"University of Bolton","location":"Bolton, Greater Manchester, UK"},{"name":"University of Cumbria","location":"Carlisle / Lancaster, England, UK"},{"name":"Bath Spa University","location":"Bath, England, UK"},{"name":"Falmouth University","location":"Falmouth, Cornwall, UK"},{"name":"University for the Creative Arts","location":"Farnham / Canterbury, England, UK"},{"name":"Norwich Univesity of the Arts","location":"Norwich, England, UK"},{"name":"Ravensbourne University London","location":"London, England, UK"},{"name":"Solent University","location":"Southampton, England, UK"},{"name":"University of Suffolk","location":"Ipswich, England, UK"},{"name":"University of Buckingham","location":"Buckingham, England, UK"},{"name":"Royal Agricultural University","location":"Cirencester, England, UK"},{"name":"Liverpool Hope University","location":"Liverpool, England, UK"},{"name":"St. Mary's University, Twickenham","location":"Twickenham, London, UK"},{"name":"Queen Margaret University","location":"Edinburgh, Scotland, UK"},{"name":"University of the Highlands and Islands","location":"Inverness, Scotland, UK"},{"name":"University of Wales Trinity St. David","location":"Carmarthen / Swansea, Wales, UK"},{"name":"Wrexham Glyndwr University","location":"Wrexham, Wales, UK"},{"name":"Leeds Trinity University","location":"Leeds, England, UK"},{"name":"Bishop Grosseteste University","location":"Lincoln, England, UK"},{"name":"University College Birmingham","location":"Birmingham, England, UK"},{"name":"University of Leeds","location":"Leeds"},{"name":"University of Glasgow","location":"Glasgow, Scotland"}]},{"id":"europe","regionLabel":"Europe (EU & EEA)","universities":[{"name":"Trinity College Dublin","location":"Dublin, Ireland"},{"name":"Uppsala University","location":"Uppsala, Sweden"},{"name":"University College Dublin","location":"Dublin, Ireland"},{"name":"University of Galway","location":"Galway, Ireland"},{"name":"Lappeenranta University (LUT)","location":"Lappeenranta, Finland"},{"name":"University of Limerick","location":"Limerick, Ireland"},{"name":"Tampere University","location":"Tampere, Finland"},{"name":"Dublin City University","location":"Dublin, Ireland"},{"name":"University of Debrecen","location":"Debrecen, Hungary"},{"name":"University of Zagreb","location":"Zagreb, Croatia"},{"name":"University of Pecs","location":"Pécs, Hungary"},{"name":"Maynooth University","location":"Maynooth, Ireland"},{"name":"Technological University Dublin","location":"Dublin, Ireland"},{"name":"Technology University Dublin","location":"Dublin, Ireland"},{"name":"Linnaeus University","location":"Växjö / Kalmar, Sweden"},{"name":"Corvinus University of Budapest","location":"Budapest, Hungary"},{"name":"Obuda University","location":"Budapest, Hungary"},{"name":"Skema Business School","location":"Paris / Lille / Sophia Antipolis, France"},{"name":"Audencia Business School","location":"Nantes, France"},{"name":"Neoma Business School (France)","location":"Reims / Rouen / Paris, France"},{"name":"Halmstad University","location":"Halmstad, Sweden"},{"name":"Jonkoping University","location":"Jönköping, Sweden"},{"name":"University of Szczecin","location":"Szczecin, Poland"},{"name":"University of Sopron","location":"Sopron, Hungary"},{"name":"International University of Applied Sciences","location":"Berlin / Bad Honnef, Germany"},{"name":"University of Skovde","location":"Skövde, Sweden"},{"name":"Dalarna University","location":"Falun / Borlänge, Sweden"},{"name":"Kristianstad University","location":"Kristianstad, Sweden"},{"name":"Atlantic Technological University","location":"Galway / Sligo / Letterkenny, Ireland"},{"name":"Atlantic Technological University Sligo","location":"Sligo, Ireland"},{"name":"South East Technological University Carlow","location":"Carlow, Ireland"},{"name":"Southeast Technological University Carlow","location":"Carlow, Ireland"},{"name":"Technology University of the Shannon","location":"Athlone / Limerick, Ireland"},{"name":"Metropolia University of Applied Sciences","location":"Helsinki, Finland"},{"name":"Arcada University of Applied Sciences","location":"Helsinki, Finland"},{"name":"Satakunta University of Applied Sciences","location":"Pori, Finland"},{"name":"Kaajani University of Applied Sciences","location":"Kajaani, Finland"},{"name":"Universidad Europa (Spain)","location":"Madrid / Valencia, Spain"},{"name":"Universidad Católica San Antonio de Murcia (UCAM)","location":"Murcia, Spain"},{"name":"Universidad Católica San Antonio de Murcia (UCAM) (Spain)","location":"Murcia, Spain"},{"name":"Universidade Europeia","location":"Lisbon, Portugal"},{"name":"EBS University","location":"Oestrich-Winkel / Wiesbaden, Germany"},{"name":"SRH Berlin University of Applied Sciences","location":"Berlin, Germany"},{"name":"University of Europe for Applied Sciences","location":"Berlin / Potsdam / Hamburg, Germany"},{"name":"FOM University of Applied Sciences","location":"Essen / Berlin / Munich, Germany"},{"name":"FOM University of Applied Sciences for Economics & Management","location":"Essen / Berlin / Munich, Germany"},{"name":"PFH Private University of Applied Sciences","location":"Göttingen / Stade, Germany"},{"name":"CBS International Business School","location":"Cologne, Germany"},{"name":"EU Business School","location":"Munich / Barcelona / Geneva, Germany & Spain"},{"name":"European University - Barcelona (Spain)","location":"Barcelona, Spain"},{"name":"EAE Business School (Spain)","location":"Madrid / Barcelona, Spain"},{"name":"ICN Business School","location":"Nancy / Paris / Berlin, France"},{"name":"GISMA Business School","location":"Potsdam / Berlin, Germany"},{"name":"Berlin School of Business & Innovation","location":"Berlin, Germany"},{"name":"Wittenborg University of Applied Sciences","location":"Apeldoorn, Netherlands"},{"name":"University West","location":"Trollhättan, Sweden"},{"name":"Vistula University","location":"Warsaw, Poland"},{"name":"John Von Neumann University","location":"Kecskemét, Hungary"},{"name":"Budapest Metropolitan University","location":"Budapest, Hungary"},{"name":"Kodolanyi Janos University","location":"Budapest / Székesfehérvár, Hungary"},{"name":"University of Dunaujvaros","location":"Dunaújváros, Hungary"},{"name":"Anglo American University","location":"Prague, Czech Republic"},{"name":"Neapolis University Pafos","location":"Paphos, Cyprus"},{"name":"Le Cordon Bleu","location":"Paris, France"},{"name":"Instituto Europeo di Design (IED)","location":"Madrid / Barcelona / Milan, Spain & Italy"},{"name":"ESEI International Business School (Spain)","location":"Barcelona, Spain"},{"name":"Ostelea Tourism Management School (Spain)","location":"Madrid / Barcelona, Spain"},{"name":"International University SDI München","location":"Munich, Germany"},{"name":"International University SDI Munchen","location":"Munich, Germany"},{"name":"Stienbies School of Management & Innovation","location":"Berlin / Stuttgart, Germany"},{"name":"United Business Institute (UBI)","location":"Brussels, Belgium"},{"name":"College De Paris - Elfe (France)","location":"Paris, France"},{"name":"ISAM - International School of Agri Management (Spain)","location":"Almería, Spain"},{"name":"Vern University","location":"Zagreb, Croatia"},{"name":"International European University","location":"Gzira, Malta"},{"name":"European Institute of Education","location":"Msida, Malta"},{"name":"IBA International Business Academy","location":"Kolding, Denmark"},{"name":"Eurasia Institute for International Education","location":"Berlin, Germany"},{"name":"Sports Management School","location":"Paris, France"},{"name":"Institut Culinare de France","location":"Bordeaux, France"},{"name":"IEFT - Tourism & Hospitality Management","location":"Paris, France"},{"name":"Lappeenranta-Lahti University of Technology (LUT University)","location":"Finland"},{"name":"Kajaani University of Applied Sciences","location":"Finland"},{"name":"Atlantic Technological University (Sligo)","location":"Ireland"},{"name":"Technological University of the Shannon","location":"Ireland"},{"name":"Jönköping University","location":"Sweden"},{"name":"University of Skövde","location":"Sweden"},{"name":"Modul University Vienna","location":"Austria"},{"name":"United Business Institutes (UBI)","location":"Belgium"},{"name":"NEOMA Business School","location":"France"},{"name":"Collège de Paris - Elfe","location":"France"},{"name":"Institut Culinaire de France","location":"France"},{"name":"IU International University of Applied Sciences","location":"Germany"},{"name":"Munich Business School","location":"Germany"},{"name":"Berlin School of Business & Innovation (BSBI)","location":"Germany"},{"name":"Steinbeis School of Management & Innovation","location":"Germany"},{"name":"VERN' University","location":"Croatia"},{"name":"Universidad Europea","location":"Spain"},{"name":"European University - Barcelona","location":"Spain"},{"name":"EAE Business School","location":"Spain"},{"name":"ESEI International Business School","location":"Spain"},{"name":"Ostelea Tourism Management School","location":"Spain"},{"name":"ISAM - International School of Agri Management","location":"Spain"},{"name":"University of Pécs","location":"Hungary"},{"name":"Óbuda University","location":"Hungary"},{"name":"Kodolányi János University","location":"Hungary"},{"name":"University of Dunaújváros","location":"Hungary"},{"name":"University of Information Technology and Management in Rzeszow (UITM)","location":"Poland"},{"name":"Berlin School of Business Innovation","location":"Europe"},{"name":"University of Information Technology and Management in Rzeszow","location":"Europe"},{"name":"Modul University","location":"Europe"},{"name":"Berlin School of Business and Innovation (BSBI)","location":"Europe (Germany)"}]},{"id":"australia-nz","regionLabel":"Australia & New Zealand","universities":[{"name":"University of New South Wales (UNSW) (Group of Eight)","location":"Sydney, New South Wales, Australia"},{"name":"The Australian National University (Group of Eight)","location":"Canberra, ACT, Australia"},{"name":"University of Queensland (Group of Eight)","location":"Brisbane, Queensland, Australia"},{"name":"The University of West Australia (Group of Eight)","location":"Perth, Western Australia, Australia"},{"name":"University of West Australia (Group of Eight)","location":"Perth, Western Australia, Australia"},{"name":"University of Adelaide (Group of Eight)","location":"Adelaide, South Australia, Australia"},{"name":"Royal Melbourne Institute of Technology (RMIT)","location":"Melbourne, Victoria, Australia"},{"name":"University of Wollongong","location":"Wollongong, New South Wales, Australia"},{"name":"The University of Newcastle","location":"Newcastle, New South Wales, Australia"},{"name":"Deakin University","location":"Melbourne / Geelong, Victoria, Australia"},{"name":"La Trobe University","location":"Melbourne, Victoria, Australia"},{"name":"Griffith University","location":"Brisbane / Gold Coast, Queensland, Australia"},{"name":"Swinburne University of Technology","location":"Melbourne, Victoria, Australia"},{"name":"University of Tasmania","location":"Hobart / Launceston, Tasmania, Australia"},{"name":"Flinders University","location":"Adelaide, South Australia, Australia"},{"name":"Western Sydney University","location":"Sydney, New South Wales, Australia"},{"name":"University of Southern Queensland","location":"Toowoomba, Queensland, Australia"},{"name":"University of Canberra","location":"Canberra, ACT, Australia"},{"name":"University of Canberra - Sydney Hills","location":"Sydney, New South Wales, Australia"},{"name":"Murdoch University","location":"Perth, Western Australia, Australia"},{"name":"James Cook University","location":"Townsville / Cairns, Queensland, Australia"},{"name":"Central Queensland University","location":"Rockhampton, Queensland, Australia"},{"name":"Edith Cowan University","location":"Perth, Western Australia, Australia"},{"name":"Bond University","location":"Gold Coast, Queensland, Australia"},{"name":"Charles Darwin University","location":"Darwin, Northern Territory, Australia"},{"name":"Southern Cross University","location":"Lismore / Gold Coast, NSW & QLD, Australia"},{"name":"Victoria University","location":"Melbourne, Victoria, Australia"},{"name":"Federation University","location":"Ballarat, Victoria, Australia"},{"name":"Charles Sturt University","location":"Bathurst / Wagga Wagga, NSW, Australia"},{"name":"Charles Sturt University - Melbourne","location":"Melbourne, Victoria, Australia"},{"name":"Charles Sturt University - Sydney","location":"Sydney, New South Wales, Australia"},{"name":"University of New England","location":"Armidale, New South Wales, Australia"},{"name":"University of the Sunshine Coast","location":"Sunshine Coast, Queensland, Australia"},{"name":"The University of Notre Dame Australia","location":"Fremantle / Sydney, Australia"},{"name":"Torrens University Australia","location":"Adelaide / Sydney / Melbourne, Australia"},{"name":"Kaplan Business School","location":"Sydney / Melbourne / Brisbane, Australia"},{"name":"University of Sydney","location":"Sydney, NSW"},{"name":"University of New South Wales (UNSW)","location":"Sydney, NSW"},{"name":"University of Queensland (Go8)","location":"Brisbane, QLD"},{"name":"University of New South Wales","location":"Australia / Global"},{"name":"UC (University of Canberra)","location":"Australia / Global"},{"name":"Auckland University of Technology","location":"New Zealand"},{"name":"Victoria University of Wellington","location":"New Zealand"},{"name":"LCB (Le Cordon Bleu)","location":"Australia / Global"}]},{"id":"malaysia","regionLabel":"Malaysia","universities":[{"name":"Monash University Malaysia","location":"Bandar Sunway, Subang Jaya, Malaysia"},{"name":"University of Nottingham Malaysia","location":"Semenyih, Selangor, Malaysia"},{"name":"University of Southampton Malaysia","location":"Iskandar Puteri, Johor, Malaysia"},{"name":"University of Wollongong Malaysia","location":"Shah Alam / George Town, Malaysia"},{"name":"Taylor's University","location":"Subang Jaya, Selangor, Malaysia"},{"name":"UCSI University","location":"Cheras, Kuala Lumpur, Malaysia"},{"name":"Heriot-Watt University Malaysia","location":"Putrajaya, Malaysia"},{"name":"Sunway University","location":"Bandar Sunway, Selangor, Malaysia"},{"name":"INTI International University","location":"Nilai, Negeri Sembilan, Malaysia"},{"name":"Universiti Tenaga Nasional (UNITEN)","location":"Kajang / Putrajaya, Selangor, Malaysia"},{"name":"Asia Pacific University of Technology and Innovation (APU)","location":"Bukit Jalil, Kuala Lumpur, Malaysia"},{"name":"Lincoln University College","location":"Petaling Jaya, Selangor, Malaysia"},{"name":"SEGi University","location":"Kota Damansara, Petaling Jaya, Malaysia"},{"name":"Multimedia University (MMU)","location":"Cyberjaya / Melaka, Malaysia"},{"name":"International Medical University (IMU)","location":"Bukit Jalil, Kuala Lumpur, Malaysia"},{"name":"University of Cyberjaya","location":"Cyberjaya, Selangor, Malaysia"},{"name":"Universiti Teknikal Malaysia Melaka (UTeM)","location":"Durian Tunggal, Melaka, Malaysia"},{"name":"Universiti Kuala Lumpur (UniKL)","location":"Kuala Lumpur, Malaysia"},{"name":"MAHSA University","location":"Bandar Saujana Putra, Selangor, Malaysia"},{"name":"Tunku Abdul Rahman University of Management and Technology (TAR UMT)","location":"Setapak, Kuala Lumpur, Malaysia"},{"name":"Asia Metropolitan University (AMU)","location":"Johor Bahru / Cheras, Malaysia"},{"name":"Australian National Institute of Business and Technology (ANIBT)","location":"Kuala Lumpur, Malaysia"},{"name":"City University","location":"Petaling Jaya, Selangor, Malaysia"},{"name":"International College of Management (ICMS)","location":"Petaling Jaya, Selangor, Malaysia"},{"name":"MILA University","location":"Nilai, Negeri Sembilan, Malaysia"},{"name":"Nilai University","location":"Nilai, Negeri Sembilan, Malaysia"},{"name":"University College MAIWP International (UCMI)","location":"Batu Muda, Kuala Lumpur, Malaysia"},{"name":"University College of Aviation Malaysia (UNICAM)","location":"Dengkil, Selangor, Malaysia"},{"name":"University Malaysia of Computer Science & Engineering (UNIMY)","location":"Petaling Jaya, Selangor, Malaysia"},{"name":"Universiti Tun Abdul Razak (UniRazak)","location":"Kuala Lumpur, Malaysia"},{"name":"UNITAR International University","location":"Kelana Jaya, Petaling Jaya, Malaysia"},{"name":"Universiti Poly-Tech Malaysia (UPTM)","location":"Cheras, Kuala Lumpur, Malaysia"},{"name":"University of Malaya-Wales (UM-Wales)","location":"Kuala Lumpur, Malaysia"},{"name":"Veritas University College","location":"Petaling Jaya, Selangor, Malaysia"}]},{"id":"east-asia-global","regionLabel":"East Asia & Global Medical","universities":[{"name":"Ritsumeikan Asia Pacific University (APU)","location":"Beppu, Japan"},{"name":"Yonsei University (Underwood)","location":"Seoul, South Korea"},{"name":"Rostov State Medical University","location":"Rostov-on-Don, Russia"},{"name":"Budapest Metropolitan University","location":"Budapest, Hungary"}]}],"TOTAL_ENLISTED_UNIVERSITIES":627,"CONSULTANCY_TEAM":[{"name":"Chittagong Advisory Desk","role":"Headquarters · Admissions & Visa Compliance","specialization":"UK, Europe, Canada, USA & Medical Pathways","experience":"House 11, Road 1, Nasirabad Housing Society, Chattogram","languages":"English, Bengali","bio":"Handles complete profile assessments, university offer processing, scholarship applications, and embassy visa file preparation for students nationwide."},{"name":"Khulna Regional Desk","role":"Regional Counseling & Document Verification","specialization":"Malaysia, Australia, Europe & Undergraduate Pathways","experience":"United Tower, KDA Avenue, Khulna 9100","languages":"English, Bengali","bio":"Provides in-person transcript audits, IELTS planning, guardian budget consultations, and pre-departure orientation briefings."},{"name":"International Placement Network","role":"University Liaison & Scholarship Strategy","specialization":"50+ Direct Institutional Agreements Worldwide","experience":"North America, UK, EU, Malaysia & East Asia","languages":"Multi-region partner admissions coordination","bio":"Coordinates direct conditional offer reviews, merit bursary nominations, and arrival transitions across partner universities."}],"OFFICIAL_PARTNERS":[{"id":"university-of-ottawa","name":"University of Ottawa","city":"Ottawa, Ontario","country":"Canada","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"Public Research University","flagshipPrograms":"Software Engineering, Public Policy, Health Sciences, Business","intakes":"January, May & September","overview":"World-renowned bilingual public research institution in Canada’s capital offering extensive paid co-op terms and PGWP pathways.","image":"./assets/partners/university-of-ottawa.png","destinationTarget":"canada"},{"id":"university-of-waterloo","name":"University of Waterloo","city":"Waterloo, Ontario","country":"Canada","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"Public Research University","flagshipPrograms":"Computer Science, Engineering, Co-op Mathematics, Data Science","intakes":"January, May & September","overview":"Canada’s leading innovation and engineering hub operating the largest post-secondary co-op employment network worldwide.","image":"./assets/partners/university-of-waterloo.png","destinationTarget":"canada"},{"id":"ryerson-university","name":"Ryerson University","city":"Toronto, Ontario","country":"Canada","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"Public Urban University (Toronto Metropolitan University)","flagshipPrograms":"Business Management, Media, Engineering, Computer Science","intakes":"January & September","overview":"Career-focused downtown Toronto campus connecting students directly with Canadian tech, finance, and creative industry internships.","image":"./assets/partners/ryerson-university.png","destinationTarget":"canada"},{"id":"suny","name":"State University of New York SUNY","city":"New York State Campuses (incl. Oswego, Buffalo, Stony Brook)","country":"United States","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"Public University System","flagshipPrograms":"Biochemistry, Engineering, Computer Science, Business Analytics","intakes":"January (Spring) & August (Fall)","overview":"New York’s comprehensive public university network offering competitive US tuition rates, merit scholarships, and STEM OPT access.","image":"./assets/partners/suny.png","destinationTarget":"usa"},{"id":"nyit","name":"NYIT","city":"New York City & Long Island, NY","country":"United States","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"New York Institute of Technology","flagshipPrograms":"Data Science, Cybersecurity, Architecture, MBA","intakes":"January & September","overview":"Career-oriented technological institution in Manhattan and Old Westbury specializing in STEM, architecture, and graduate management.","image":"./assets/partners/nyit.png","destinationTarget":"usa"},{"id":"rochester-institute-of-technology","name":"Rochester Institute of Technology","city":"Rochester, New York","country":"United States","region":"canada-usa","regionLabel":"Canada & USA","institutionType":"Private Research University (RIT)","flagshipPrograms":"Cybersecurity, Game Design, Industrial Engineering, Computing","intakes":"January & August","overview":"Globally recognized US STEM and design university combining rigorous applied labs with required paid co-op work placements.","image":"./assets/partners/rochester-institute-of-technology.png","destinationTarget":"usa"},{"id":"university-of-sydney","name":"University of Sydney","city":"Sydney, New South Wales","country":"Australia","region":"australia-nz","regionLabel":"Australia & New Zealand","institutionType":"Group of Eight Public University","flagshipPrograms":"Mechanical Engineering, Data Science, Commerce, Public Health","intakes":"February & July","overview":"Australia’s oldest Group of Eight university ranked globally for graduate employability, engineering, and health research.","image":"./assets/partners/university-of-sydney.png","destinationTarget":"australia"},{"id":"unsw-sydney","name":"University of New South Wales","city":"Sydney, New South Wales","country":"Australia","region":"australia-nz","regionLabel":"Australia & New Zealand","institutionType":"Group of Eight Public University (UNSW Sydney)","flagshipPrograms":"Software Engineering, Renewable Energy, Finance, Architecture","intakes":"February, May & September (Tri-semester)","overview":"Flagship Australian research powerhouse in Kensington, Sydney offering merit scholarships and strong STEM industry partnerships.","image":"./assets/partners/unsw-sydney.png","destinationTarget":"australia"},{"id":"university-of-canberra","name":"UC (University of Canberra)","city":"Canberra, ACT","country":"Australia","region":"australia-nz","regionLabel":"Australia & New Zealand","institutionType":"Public University · Regional Post-Study Advantage","flagshipPrograms":"IT, Nursing, Business, Government & Policy, Design","intakes":"February & July","overview":"Modern public university in Australia’s capital eligible for extended regional Subclass 485 post-study work rights and merit bursaries.","image":"./assets/partners/university-of-canberra.png","destinationTarget":"australia"},{"id":"auckland-university-of-technology","name":"Auckland University of Technology","city":"Auckland","country":"New Zealand","region":"australia-nz","regionLabel":"Australia & New Zealand","institutionType":"Public University (AUT)","flagshipPrograms":"Engineering, Computer Science, Hospitality, Health Sciences","intakes":"February & July","overview":"New Zealand’s leading technology-driven modern university situated in downtown Auckland with workplace-integrated degree tracks.","image":"./assets/partners/auckland-university-of-technology.png","destinationTarget":"australia"},{"id":"victoria-university-of-wellington","name":"Victoria University of Wellington","city":"Wellington","country":"New Zealand","region":"australia-nz","regionLabel":"Australia & New Zealand","institutionType":"Public Research University","flagshipPrograms":"Law, Public Policy, Architecture, Data Science, Commerce","intakes":"February & July","overview":"Historic New Zealand capital-city institution recognized for top-tier research output and international undergraduate/postgraduate scholarships.","image":"./assets/partners/victoria-university-of-wellington.png","destinationTarget":"australia"},{"id":"university-of-nottingham-malaysia","name":"University of Nottingham Malaysia","city":"Semenyih, Selangor","country":"Malaysia","region":"malaysia","regionLabel":"Malaysia","institutionType":"UK Russell Group Branch Campus","flagshipPrograms":"Mechanical Engineering, Computer Science, Pharmacy, Business","intakes":"February, July & September","overview":"Full British Russell Group branch campus awarding identical University of Nottingham UK degrees with lower Malaysian living costs.","image":"./assets/partners/university-of-nottingham-malaysia.png","destinationTarget":"malaysia"},{"id":"ucsi-university","name":"UCSI University","city":"Cheras, Kuala Lumpur","country":"Malaysia","region":"malaysia","regionLabel":"Malaysia","institutionType":"Private Premier University","flagshipPrograms":"Engineering, Pharmacy, Medicine, Hospitality, Business","intakes":"January, May & September","overview":"QS-ranked private Malaysian university featuring Malaysia’s largest university-industry Co-op internship placement program.","image":"./assets/partners/ucsi-university.png","destinationTarget":"malaysia"},{"id":"segi-university","name":"SEGi University","city":"Kota Damansara, Selangor","country":"Malaysia","region":"malaysia","regionLabel":"Malaysia","institutionType":"Private University & Colleges Network","flagshipPrograms":"Foundation, Computer Science, International Business, Hospitality, Engineering","intakes":"January, May & September","overview":"Multi-campus Malaysian university offering accessible Foundation, Diploma, Degree, and dual-award UK pathways with merit scholarships.","image":"./assets/partners/segi-university.png","destinationTarget":"malaysia"},{"id":"wittenborg-university","name":"Wittenborg University of Applied Sciences","city":"Apeldoorn & Amsterdam","country":"Netherlands","region":"europe","regionLabel":"Europe","institutionType":"Boutique Business University of Applied Sciences","flagshipPrograms":"International Business Administration, Entrepreneurship, Hospitality, MBA","intakes":"6 Entry Blocks Yearly (Feb, Mar, May, Aug, Oct, Nov)","overview":"100% English-taught Dutch university of applied sciences offering flexible six-intake admissions and EU post-study orientation visas.","image":"./assets/partners/wittenborg-university.png","destinationTarget":"europe"},{"id":"university-west","name":"University West","city":"Trollhättan","country":"Sweden","region":"europe","regionLabel":"Europe","institutionType":"Public University","flagshipPrograms":"Robotics & Automation, Manufacturing Engineering, IT, International Business","intakes":"January & August/September","overview":"Swedish public university pioneering Work-Integrated Learning (WIL) in advanced manufacturing, robotics, and software engineering.","image":"./assets/partners/university-west.png","destinationTarget":"europe"},{"id":"iu-international-university","name":"International University of Applied Sciences","city":"Berlin & Bad Honnef","country":"Germany","region":"europe","regionLabel":"Europe","institutionType":"State-Accredited University of Applied Sciences (IU)","flagshipPrograms":"Computer Science, Artificial Intelligence, Data Science, International Management","intakes":"April & October (On-Campus)","overview":"Germany’s largest private applied sciences university delivering English-taught STEM and management degrees eligible for the 18-month German Job Seeker Visa.","image":"./assets/partners/iu-international-university.png","destinationTarget":"europe"},{"id":"munich-business-school","name":"Munich Business School","city":"Munich","country":"Germany","region":"europe","regionLabel":"Europe","institutionType":"Private Accredited Business School","flagshipPrograms":"International Business, Innovation & Entrepreneurship, Sports Management, MBA","intakes":"February & September","overview":"Top-ranked Bavarian private business school located in Munich with strong German corporate ties and English-taught MBA tracks.","image":"./assets/partners/munich-business-school.png","destinationTarget":"europe"},{"id":"berlin-school-of-business-innovation","name":"Berlin School of Business Innovation","city":"Berlin (with partner hubs)","country":"Germany","region":"europe","regionLabel":"Europe","institutionType":"International Business & Technology School (BSBI)","flagshipPrograms":"Global MBA, Data Analytics, Digital Marketing, Tourism & Hospitality","intakes":"February, May & October","overview":"Berlin-based international business school offering English-taught postgraduate and undergraduate degrees with merit tuition scholarships.","image":"./assets/partners/berlin-school-of-business-innovation.png","destinationTarget":"europe"},{"id":"budapest-metropolitan-university","name":"Budapest Metropolitan University","city":"Budapest","country":"Hungary","region":"europe","regionLabel":"Europe","institutionType":"Private Accredited University","flagshipPrograms":"Business & Marketing, Tourism Management, Media & Communication, Design","intakes":"February & September","overview":"Hungary’s largest private university in the heart of Budapest offering affordable Schengen-zone English degrees and Stipendium pathways.","image":"./assets/partners/budapest-metropolitan-university.png","destinationTarget":"europe"},{"id":"uitm-rzeszow","name":"University of Information Technology and Management in Rzeszow","city":"Rzeszów","country":"Poland","region":"europe","regionLabel":"Europe","institutionType":"Private University (UITM)","flagshipPrograms":"Information Technology, Aviation Management, International Business, Cybersecurity","intakes":"February & October","overview":"Leading Polish higher education institution recognized for Cisco/IT industry labs, aviation management, and accessible EU tuition fees.","image":"./assets/partners/uitm-rzeszow.png","destinationTarget":"europe"},{"id":"arcada-university","name":"Arcada University of Applied Sciences","city":"Helsinki","country":"Finland","region":"europe","regionLabel":"Europe","institutionType":"University of Applied Sciences","flagshipPrograms":"Mechanical & Sustainable Engineering, International Business, Big Data Analytics","intakes":"January & August","overview":"Modern Helsinki applied sciences campus featuring English-taught Bachelor’s and Master’s degrees with early-bird and merit tuition waivers.","image":"./assets/partners/arcada-university.png","destinationTarget":"europe"},{"id":"dublin-city-university","name":"Dublin City University","city":"Dublin","country":"Ireland","region":"europe","regionLabel":"Europe","institutionType":"Public Research University (DCU)","flagshipPrograms":"Computing, Business Analytics, Data Science, Electronic Engineering","intakes":"September","overview":"Innovative Irish public university connecting graduates directly with Dublin’s European tech and financial headquarters and 2-year Stay Back Visas.","image":"./assets/partners/dublin-city-university.png","destinationTarget":"europe"},{"id":"modul-university","name":"Modul University","city":"Vienna","country":"Austria","region":"europe","regionLabel":"Europe","institutionType":"Private International University (Vienna)","flagshipPrograms":"International Management, Data Science, Tourism & Hospitality, Sustainable Development","intakes":"February & September","overview":"Austria’s premier international private university situated in Vienna offering 100% English-medium BBA, BSc, and MSc degrees.","image":"./assets/partners/modul-university.png","destinationTarget":"europe"},{"id":"le-cordon-bleu","name":"LCB (Le Cordon Bleu)","city":"Paris · London · Sydney · Global Campuses","country":"France · UK · Australia","region":"europe","regionLabel":"Europe & Global","institutionType":"Global Culinary & Hospitality Institute","flagshipPrograms":"Culinary Arts, Pâtisserie, Hospitality Management, Gastronomy","intakes":"Quarterly Intakes (Jan, Apr, Jul, Oct)","overview":"World-renowned culinary arts and hospitality institution operating accredited campuses across France, the UK, Australia, and partner hubs.","image":"./assets/partners/le-cordon-bleu.png","destinationTarget":"europe"}],"GLOBAL_SCHOLARSHIPS":[{"slNo":1,"award":"Educations.com Scholarships","country":"Europe","levels":["Undergraduate","Masters"],"funding":"Educations.com Scholarships","comments":"Varies by Scholarship Qualification"},{"slNo":2,"award":"Berows International Scholarship Program Test (BISPT) - Spain","country":"","levels":["Undergraduate","Masters"],"funding":"Berows International Scholarship Program Test (BISPT) - Spain","comments":"Varies by Scholarship Qualification"},{"slNo":3,"award":"Spanish Government Scholarships","country":"Spain","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":4,"award":"AMIDEAST","country":"","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":5,"award":"United Nations","country":"","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":6,"award":"Open Society Foundations","country":"","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":7,"award":"Eramus Mundus Joint Masters Scholarships","country":"Sweden, Ireland, Germany","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":8,"award":"Netherlands Fellowship Programme (NFP)","country":"Netherlands","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":9,"award":"Netherland Government Scholarships","country":"Netherlands","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":10,"award":"IRCHSS","country":"Ireland","levels":["Masters"],"funding":"Varies by award","comments":"Research Scholarship"},{"slNo":11,"award":"The Walsh Scholarship","country":"Ireland","levels":["Undergraduate","Masters"],"funding":"The Walsh Scholarship","comments":"related to agriculture"},{"slNo":12,"award":"Ireland Fellows Programme","country":"Ireland","levels":["Masters"],"funding":"Varies by award","comments":"Closed for Bangladesh at present"},{"slNo":13,"award":"Ireland Government Scholarship","country":"Ireland","levels":["Undergraduate","Masters"],"funding":"Full-Ride","comments":"Full tuition waiver + living expense support"},{"slNo":14,"award":"Maanaki New Zealand Scholarships Programme","country":"New Zealand","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":15,"award":"New Zealand Commonwealth Scholarships","country":"New Zealand","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":16,"award":"ADB-Japan Scholarship","country":"New Zealand","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":17,"award":"Rotary Foundation Ambassadorial Scholarship","country":"USA","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":18,"award":"Microsoft Scholarship","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":19,"award":"The Stamps Scholars Program","country":"USA & UK","levels":["Undergraduate"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":20,"award":"#Youarewelcomehere scholarship","country":"USA","levels":["Undergraduate"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":21,"award":"NAFSA: Financial Aid for Undergraduate International Students","country":"USA","levels":["Undergraduate"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":22,"award":"Internationalscholarships.com","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":23,"award":"OAS Partnerships Program for Education & Training (PAEC)","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":24,"award":"International Financial Aid & College Scholarship Search","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":25,"award":"College Board","country":"USA","levels":["Undergraduate"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":26,"award":"Campus Compact","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":27,"award":"NAFSA Undergraduate Scholarship Information","country":"USA","levels":["Undergraduate"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":28,"award":"Organization of American States (OAS)","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":29,"award":"UNESCO Guide to Study Opportunities & Scholarships","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":30,"award":"Mobility International USA","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":31,"award":"IREX","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":32,"award":"www.internationalstudent.com","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":33,"award":"Edupass.org","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":34,"award":"Institute for Humane Studies","country":"USA","levels":["Undergraduate","Masters"],"funding":"Institute for Humane Studies","comments":"Merit support under Institute for Humane Studies"},{"slNo":35,"award":"AAUW Educational Foundation","country":"USA","levels":["Masters"],"funding":"AAUW Educational Foundation","comments":"Must return home after completion of PG degree"},{"slNo":36,"award":"International Peace Scholarship Fund","country":"USA & Canada","levels":["Undergraduate","Masters"],"funding":"International Peace Scholarship Fund","comments":"Restricted to foreign female applicants"},{"slNo":37,"award":"The American Association of University Women","country":"USA","levels":["Undergraduate","Masters"],"funding":"The American Association of University Women","comments":"Restricted to foreign female applicants"},{"slNo":38,"award":"ASEF Scholarhip","country":"USA","levels":["Undergraduate"],"funding":"ASEF Scholarhip","comments":"Open to both UG & PG"},{"slNo":39,"award":"IEFA.org","country":"USA","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":40,"award":"Humphrey Fellowship","country":"USA","levels":["Masters"],"funding":"Fully Funded","comments":"Varies by Scholarship Qualification"},{"slNo":41,"award":"Fullbright Foreign Student Program","country":"USA","levels":["Masters"],"funding":"Fully Funded","comments":"Merit funding under Fullbright Foreign Student Program"},{"slNo":42,"award":"The Education for Sustainable Energy Development (ESED)","country":"Multiple Countries - LDC Nations","levels":["Undergraduate","Masters"],"funding":"The Education for Sustainable Energy Development (ESED)","comments":"Restricted to graduate degrees related to Renewable Energy - funded by OECD"},{"slNo":43,"award":"Google Scholarships","country":"Multiple Countries","levels":["Undergraduate","Masters"],"funding":"Varies by Contests","comments":"Varies by Scholarship Qualification"},{"slNo":44,"award":"Rotary International Scholarships","country":"Multiple Countries","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Also available for Undegraduate Students"},{"slNo":45,"award":"Student Video Contest","country":"MPOWER Listed Universities","levels":["Undergraduate","Masters"],"funding":"Student Video Contest","comments":"Varies by Scholarship Qualification"},{"slNo":46,"award":"MPOWER MBA Scholarship","country":"MPOWER Listed Universities","levels":["Masters"],"funding":"MPOWER MBA Scholarship","comments":"Only valid for MBA students"},{"slNo":47,"award":"Monthly Scholarship Series by MPOWER","country":"MPOWER Listed Universities","levels":["Masters"],"funding":"Monthly Scholarship Series by MPOWER","comments":"Offered every month by MPOWER Financing"},{"slNo":48,"award":"Women in STEM Scholarship by MPOWER","country":"MPOWER Listed Universities","levels":["Masters"],"funding":"Women in STEM Scholarship by MPOWER","comments":"Only for females"},{"slNo":49,"award":"MPOWER Global Citizen Scholarship","country":"MPOWER Listed Universities","levels":["Masters"],"funding":"MPOWER Global Citizen Scholarship","comments":"Varies by Scholarship Qualification"},{"slNo":50,"award":"Rotary Ambassadorial Scholarships","country":"Multiple Countries","levels":["Masters"],"funding":"Rotary Ambassadorial Scholarships","comments":"Not applicable for USA and Canada"},{"slNo":51,"award":"Flywire Charitable Foundation's Academic Scholarships","country":"Multiple Countries","levels":["Undergraduate","Masters"],"funding":"Flywire Charitable Foundation's Academic Scholarships","comments":"Varies by Scholarship Qualification"},{"slNo":52,"award":"Aga Khan Foundation Scholarship","country":"Multiple Countries","levels":["Undergraduate","Masters"],"funding":"Aga Khan Foundation Scholarship","comments":"Merit funding under Aga Khan Foundation Scholarship"},{"slNo":53,"award":"GEN Foundation Scholarship","country":"All","levels":["Undergraduate","Masters"],"funding":"GEN Foundation Scholarship","comments":"Applicable for all countries. Restricted to Natural Sciences."},{"slNo":54,"award":"Quebec Provincial Government Scholarship","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":55,"award":"National Research Council of Canada (NRCC)","country":"Canada","levels":["Masters"],"funding":"National Research Council of Canada (NRCC)","comments":"Varies by Scholarship Qualification"},{"slNo":56,"award":"Banting Postdoctoral Fellowships","country":"Canada","levels":["Masters"],"funding":"Banting Postdoctoral Fellowships","comments":"Limited to environmental related science degrees"},{"slNo":57,"award":"Hugh Morris Scholarship","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Hugh Morris Scholarship","comments":"Restricted to female applicants pursuing a Master's degree in a business-related field in British Columbia"},{"slNo":58,"award":"Mary B. Jordan YVR Scholarship for Women in Business","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Mary B. Jordan YVR Scholarship for Women in Business","comments":"Varies by Scholarship Qualification"},{"slNo":59,"award":"Scholarship in Food Insecurity","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Scholarship in Food Insecurity","comments":"Varies by Scholarship Qualification"},{"slNo":60,"award":"W.L. Mackenzie King Memorial Scholarships","country":"Canada","levels":["Masters"],"funding":"W.L. Mackenzie King Memorial Scholarships","comments":"Only for Doctoral Studies"},{"slNo":61,"award":"NSERC Postgraduate Scholarship - Doctoral Program","country":"Canada","levels":["Masters"],"funding":"NSERC Postgraduate Scholarship - Doctoral Program","comments":"Doctoral Studies - Social Sciences & Humanities"},{"slNo":62,"award":"SSHRC Doctoral Fellowships","country":"Canada","levels":["Masters"],"funding":"SSHRC Doctoral Fellowships","comments":"Only for Doctoral Studies"},{"slNo":63,"award":"Canada Graduate Scholarship - Doctoral Program","country":"Canada","levels":["Masters"],"funding":"Canada Graduate Scholarship - Doctoral Program","comments":"Only for Master Studies"},{"slNo":64,"award":"Canada Graduate Scholarship - Masters Program","country":"Canada","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":65,"award":"Study in Canada Scholarship","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Study in Canada Scholarship","comments":"Varies by Scholarship Qualification"},{"slNo":66,"award":"Alberta Graduate Scholarship","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":67,"award":"Ontario Trillium Scholarship","country":"Canada","levels":["Masters"],"funding":"Varies by award","comments":"Restricted to universities located in Ontario"},{"slNo":68,"award":"Ontario Graduate Scholarship","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":69,"award":"Pierre Elliot Tredeau Foundation Scholarships","country":"Canada","levels":["Undergraduate","Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":70,"award":"Vanier Canada Graduate Scholarship","country":"Canada","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":71,"award":"Canadian Commonwealth Scholarship & Fellowship Plan","country":"Canada","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":72,"award":"Masters Compare Scholarship","country":"UK","levels":["Masters"],"funding":"Masters Compare Scholarship","comments":"Conditions Apply"},{"slNo":73,"award":"Postgraduate Funding UK","country":"UK","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":74,"award":"The Stamps Scholars Program","country":"USA & UK","levels":["Undergraduate"],"funding":"Varies by award","comments":"Also available for Undergraduate Students"},{"slNo":75,"award":"Felix Scholarships","country":"UK","levels":["Masters"],"funding":"Full Ride","comments":"Restricted to Oxford, SOAS and Reading."},{"slNo":76,"award":"Funds for Women Graduates","country":"UK","levels":["Masters"],"funding":"Funds for Women Graduates","comments":"Female Doctoral Students"},{"slNo":77,"award":"The Charles Wallace Trust","country":"UK","levels":["Masters"],"funding":"The Charles Wallace Trust","comments":"Final Year Doctoral Students"},{"slNo":78,"award":"Scotland's Saltire Scholarship","country":"Scotland (UK)","levels":["Masters"],"funding":"Scotland's Saltire Scholarship","comments":"Varies by Scholarship Qualification"},{"slNo":79,"award":"Global Wales Postgraduate Scholarship (GWPS)","country":"Wales (UK)","levels":["Masters"],"funding":"Global Wales Postgraduate Scholarship (GWPS)","comments":"Varies by Scholarship Qualification"},{"slNo":80,"award":"GREAT Scholarships for Justice & Law","country":"UK","levels":["Undergraduate","Masters"],"funding":"GREAT Scholarships for Justice & Law","comments":"Varies by Scholarship Qualification"},{"slNo":81,"award":"GREAT Scholarships","country":"UK","levels":["Undergraduate","Masters"],"funding":"GREAT Scholarships","comments":"Varies by Scholarship Qualification"},{"slNo":82,"award":"Chevening Fellowship","country":"UK","levels":["Masters"],"funding":"Full Ride","comments":"Must have an existing postgraduate degree and work experience"},{"slNo":83,"award":"Chevening Partner Scholarship Scheme","country":"UK","levels":["Masters"],"funding":"Varies by award","comments":"Varies by Scholarship Qualification"},{"slNo":84,"award":"Chevening Scholarship Scheme","country":"UK","levels":["Masters"],"funding":"Full Ride","comments":"Varies by Scholarship Qualification"},{"slNo":85,"award":"British Council Scholarship for Women in STEM","country":"UK","levels":["Undergraduate","Masters"],"funding":"Full Ride","comments":"Varies by Scholarship Qualification"},{"slNo":86,"award":"Commonwealth Shared Scholarship","country":"UK","levels":["Masters"],"funding":"Full Ride","comments":"Have to return home or enter a PhD following completion of thr Mastes program"},{"slNo":87,"award":"Commonwealth Masters Scholarship","country":"UK","levels":["Masters"],"funding":"Full Ride","comments":"Have to return home or enter a PhD following completion of thr Mastes program"},{"slNo":88,"award":"Tasmania Graduate Research Scholarship","country":"Australia","levels":["Masters"],"funding":"Research Masters & Doctorate","comments":"Restricted to the University of Tasmania"},{"slNo":89,"award":"John Allwright Fellowship (JAF)","country":"Australia","levels":["Masters"],"funding":"Research Masters & Doctorate","comments":"Scholars are required to leave Australia for a minimum of two years after completing their scholarship."},{"slNo":90,"award":"Unlimited Work Hours - Postgraduate Students","country":"Australia","levels":["Masters"],"funding":"Research Masters & Doctorate","comments":"Only for students in Mastes in Research (Mres) & Doctorate Programs"},{"slNo":91,"award":"Teaching & Research Assistantships","country":"Australia","levels":["Masters"],"funding":"Research Masters & Doctorate","comments":"Full-Ride Scholarship"},{"slNo":92,"award":"Study in Australia Scholarship","country":"Australia","levels":["Undergraduate","Masters"],"funding":"Study in Australia Scholarship","comments":"Australian government scholarship search engine"},{"slNo":93,"award":"Australian Government Research & Training Program (RTP)","country":"Australia","levels":["Masters"],"funding":"Only Research Degrees (MS & PHD)","comments":"Annual research stipend"},{"slNo":94,"award":"Destination Australia Program (only Regional Universities)","country":"Australia","levels":["Undergraduate"],"funding":"Destination Australia Program (only Regional Universities)","comments":"Students applying for Diplomas & UG can also apply for this scholarship"},{"slNo":95,"award":"Australia Awards","country":"Australia","levels":["Undergraduate","Masters"],"funding":"Full Ride","comments":"Scholars are required to leave Australia for a minimum of two years after completing their scholarship."},{"slNo":96,"award":"Malaysian International Scholarship (MIS)","country":"Malaysia","levels":["Masters"],"funding":"Malaysian International Scholarship (MIS)","comments":"Government of Malaysia merit scholarship for postgraduate study"},{"slNo":97,"award":"Malaysia Technical Cooperation Programme (MTCP) Scholarship","country":"Malaysia","levels":["Masters"],"funding":"Malaysia Technical Cooperation Programme (MTCP) Scholarship","comments":"Government-sponsored postgraduate award for partner countries"},{"slNo":98,"award":"Malaysia Partner University Merit Scholarship","country":"Malaysia","levels":["Diploma","Foundation","Undergraduate","Masters"],"funding":"Malaysia Partner University Merit Scholarship","comments":"Merit tuition waivers across Diploma, Foundation, Undergraduate, and Masters at partner campuses"},{"slNo":99,"award":"Malaysia International Pathway & Bursary Award","country":"Malaysia","levels":["Diploma","Foundation","Undergraduate","Masters"],"funding":"Malaysia International Pathway & Bursary Award","comments":"Institutional bursary for incoming Diploma, Foundation, Undergraduate, and Masters students"}],"SUCCESS_STORY_GALLERY":[{"id":1,"studentName":"Writban Alim Gohon","program":"MSc in Computer Science","university":"University of Glasgow","country":"UK","region":"uk","image":"./assets/stories/1.png","alt":"Writban Alim Gohon — MSc in Computer Science at University of Glasgow (UK)"},{"id":2,"studentName":"Ramim Haque","program":"Certificate in Business","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"20% Scholarship","image":"./assets/stories/2.png","alt":"Ramim Haque — Certificate in Business at SEGi University & Colleges (Malaysia), 20% Scholarship"},{"id":3,"studentName":"Anika Sultana","program":"American Degree Transfer Program","university":"INTI International University","country":"Malaysia","region":"malaysia","scholarship":"20% Scholarship","image":"./assets/stories/3.png","alt":"Anika Sultana — American Degree Transfer Program at INTI International University (Malaysia), 20% Scholarship"},{"id":4,"studentName":"Diprajit Das","program":"Bachelors of Business Management","university":"Trent University","country":"Canada","region":"canada","image":"./assets/stories/4.png","alt":"Diprajit Das — Bachelors of Business Management at Trent University (Canada)"},{"id":5,"studentName":"Pragga Das","program":"MS in Marketing Analytics","university":"Pace University","country":"USA","region":"usa","scholarship":"25% Scholarship","image":"./assets/stories/5.png","alt":"Pragga Das — MS in Marketing Analytics at Pace University (USA), 25% Scholarship"},{"id":6,"studentName":"Nusrat Jahan","program":"BBA – Business Analytics","university":"Western Michigan University","country":"USA","region":"usa","image":"./assets/stories/6.png","alt":"Nusrat Jahan — BBA Business Analytics at Western Michigan University (USA)"},{"id":7,"studentName":"Maxine Hypatia Meera","program":"Bachelors in Psychology","university":"The University of Southern Mississippi","country":"USA","region":"usa","scholarship":"100% Scholarship","image":"./assets/stories/7.png","alt":"Maxine Hypatia Meera — Bachelors in Psychology at The University of Southern Mississippi (USA), 100% Scholarship"},{"id":8,"studentName":"Ali Raiyan Surman","program":"Bachelors in Computer Science","university":"RMIT University","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/8.png","alt":"Ali Raiyan Surman — Bachelors in Computer Science at RMIT University (Australia), 20% Scholarship"},{"id":9,"studentName":"Jyoto Barua","program":"Bachelors in Accounting","university":"University of Tasmania","country":"Australia","region":"australia","scholarship":"15% Scholarship","image":"./assets/stories/9.png","alt":"Jyoto Barua — Bachelors in Accounting at University of Tasmania (Australia), 15% Scholarship"},{"id":10,"studentName":"Md. Iftekharul Islam","program":"Bachelor of Accounting","university":"Swinburne University of Technology","country":"Australia","region":"australia","image":"./assets/stories/10.png","alt":"Md. Iftekharul Islam — Bachelor of Accounting at Swinburne University of Technology (Australia)"},{"id":11,"studentName":"Syful Islam","program":"Masters in Business Administration","university":"Berlin School of Business and Innovation (BSBI)","country":"Germany","region":"europe","image":"./assets/stories/11.png","alt":"Syful Islam — MBA at Berlin School of Business and Innovation (Germany)"},{"id":12,"studentName":"Asef Sajjad Abir","program":"MS in Industrial & Manufacturing Engineering","university":"North Dakota State University (NDSU)","country":"USA","region":"usa","scholarship":"100% Scholarship","image":"./assets/stories/12.png","alt":"Asef Sajjad Abir — MS in Industrial & Manufacturing Engineering at North Dakota State University (USA), 100% Scholarship"},{"id":13,"studentName":"Jarin Bushra","program":"Masters in Cybersecurity","university":"Asia Pacific University of Technology & Innovation (APU)","country":"Malaysia","region":"malaysia","image":"./assets/stories/13.png","alt":"Jarin Bushra — Masters in Cybersecurity at Asia Pacific University (Malaysia)"},{"id":14,"studentName":"Tanjila Akhter","program":"Bachelors in Computer Science","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"30% Scholarship","image":"./assets/stories/14.png","alt":"Tanjila Akhter — Bachelors in Computer Science at SEGi University & Colleges (Malaysia), 30% Scholarship"},{"id":15,"studentName":"Md. Abdus Samad","program":"Software Engineers For Green Deal (SE4GD)","university":"Erasmus Mundus Consortium","country":"Italy / Europe","region":"europe","scholarship":"100% Scholarship","image":"./assets/stories/15.png","alt":"Md. Abdus Samad — Erasmus Mundus SE4GD (Europe), 100% Scholarship"},{"id":16,"studentName":"Mohammed Hossain Toha","program":"Foundation – ICT","university":"Murdoch University","country":"Australia","region":"australia","scholarship":"25% Scholarship","image":"./assets/stories/16.png","alt":"Mohammed Hossain Toha — Foundation ICT at Murdoch University (Australia), 25% Scholarship"},{"id":17,"studentName":"Ashfaq Ahmed","program":"MSc in Engineering Management","university":"Central Michigan University (CMU)","country":"USA","region":"usa","image":"./assets/stories/17.png","alt":"Ashfaq Ahmed — MSc in Engineering Management at Central Michigan University (USA)"},{"id":18,"studentName":"Jakob Schriebel","program":"MSc in Behavioural Economics","university":"City, University of London","country":"UK","region":"uk","image":"./assets/stories/18.png","alt":"Jakob Schriebel — MSc in Behavioural Economics at City, University of London (UK)"},{"id":19,"studentName":"Waziha Zarin Subah","program":"Bachelor of Business Administration (BBA)","university":"Taylor's University","country":"Malaysia","region":"malaysia","image":"./assets/stories/19.png","alt":"Waziha Zarin Subah — BBA at Taylor's University (Malaysia)"},{"id":20,"studentName":"Mohammad Talha","program":"BSc in Computer Science","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"20% Scholarship","image":"./assets/stories/20.png","alt":"Mohammad Talha — BSc in Computer Science at SEGi University & Colleges (Malaysia), 20% Scholarship"},{"id":21,"studentName":"Jabur Bin Quassar","program":"Foundation Program","university":"Sunway University","country":"Malaysia","region":"malaysia","image":"./assets/stories/21.png","alt":"Jabur Bin Quassar — Foundation at Sunway University (Malaysia)"},{"id":22,"studentName":"Mohammed Tahin","program":"Foundation Program","university":"Sunway University","country":"Malaysia","region":"malaysia","image":"./assets/stories/22.png","alt":"Mohammed Tahin — Foundation at Sunway University (Malaysia)"},{"id":23,"studentName":"Araf Rahman","program":"BSc in Computer Science","university":"Duquesne University","country":"USA","region":"usa","scholarship":"45% Scholarship","image":"./assets/stories/23.png","alt":"Araf Rahman — BSc in Computer Science at Duquesne University (USA), 45% Scholarship"},{"id":24,"studentName":"Ragib Alam","program":"Master of Laws (LLM)","university":"SOAS, University of London","country":"UK","region":"uk","image":"./assets/stories/24.png","alt":"Ragib Alam — LLM at SOAS, University of London (UK)"},{"id":25,"studentName":"Omar Faruque Chowdhury","program":"BSc in Biochemistry","university":"SUNY Oswego","country":"USA","region":"usa","scholarship":"25% Scholarship","image":"./assets/stories/25.png","alt":"Omar Faruque Chowdhury — BSc in Biochemistry at SUNY Oswego (USA), 25% Scholarship"},{"id":26,"studentName":"Sujana Islam","program":"BSc in Computer Science","university":"University of Manitoba","country":"Canada","region":"canada","image":"./assets/stories/26.png","alt":"Sujana Islam — BSc in Computer Science at University of Manitoba (Canada)"},{"id":27,"studentName":"Abrar Shahriar Rafi","program":"BSc in Computer Science","university":"Illinois Institute of Technology","country":"USA","region":"usa","scholarship":"100% Scholarship","image":"./assets/stories/27.png","alt":"Abrar Shahriar Rafi — BSc in Computer Science at Illinois Institute of Technology (USA), 100% Scholarship"},{"id":28,"studentName":"Faiyaz Khandaker","program":"Foundation – ICT","university":"Murdoch University","country":"Australia","region":"australia","scholarship":"25% Scholarship","image":"./assets/stories/28.png","alt":"Faiyaz Khandaker — Foundation ICT at Murdoch University (Australia), 25% Scholarship"},{"id":29,"studentName":"Mashiur Rahman Wazid","program":"Foundation – ICT","university":"Murdoch University","country":"Australia","region":"australia","scholarship":"25% Scholarship","image":"./assets/stories/29.png","alt":"Mashiur Rahman Wazid — Foundation ICT at Murdoch University (Australia), 25% Scholarship"},{"id":30,"studentName":"Raisa Sultana","program":"Masters in Architecture","university":"University of Tasmania","country":"Australia","region":"australia","image":"./assets/stories/30.png","alt":"Raisa Sultana — Masters in Architecture at University of Tasmania (Australia)"},{"id":31,"studentName":"Faris Afsan Alam","program":"Foundation – Business","university":"RMIT University","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/31.png","alt":"Faris Afsan Alam — Foundation Business at RMIT University (Australia), 20% Scholarship"},{"id":32,"studentName":"Ahrar Hossain","program":"BSc in Computer Science","university":"RMIT University","country":"Australia","region":"australia","scholarship":"20% Scholarship + 1 Year Paid Co-op","image":"./assets/stories/32.png","alt":"Ahrar Hossain — BSc in Computer Science at RMIT University (Australia), 20% Scholarship + 1 Year Paid Co-op"},{"id":33,"studentName":"Mohammed Kawsar","program":"MS in Analytics & Information Management","university":"Duquesne University","country":"USA","region":"usa","image":"./assets/stories/33.png","alt":"Mohammed Kawsar — MS in Analytics & Information Management at Duquesne University (USA)"},{"id":34,"studentName":"Mohammad Kawsar Hasan Bhuyan","program":"Bachelor of I.T. Systems & Project Management","university":"Britts Imperial University College","country":"UAE","region":"global","scholarship":"50% Scholarship","image":"./assets/stories/34.png","alt":"Mohammad Kawsar Hasan Bhuyan — Bachelor of I.T. Systems & Project Management at Britts Imperial University College (UAE), 50% Scholarship"},{"id":35,"studentName":"Umme Habiba","program":"BSc in Mechanical Engineering","university":"University of South Florida","country":"USA","region":"usa","scholarship":"40% Scholarship","image":"./assets/stories/35.png","alt":"Umme Habiba — BSc in Mechanical Engineering at University of South Florida (USA), 40% Scholarship"},{"id":36,"studentName":"Ayman Sajjad Akash","program":"MSc in Industrial Engineering","university":"Youngstown State University","country":"USA","region":"usa","image":"./assets/stories/36.png","alt":"Ayman Sajjad Akash — MSc in Industrial Engineering at Youngstown State University (USA)"},{"id":37,"studentName":"Syed Muhammed Saqif","program":"BSc in Computer Science","university":"University of Waterloo","country":"Canada","region":"canada","image":"./assets/stories/37.png","alt":"Syed Muhammed Saqif — BSc in Computer Science at University of Waterloo (Canada)"},{"id":38,"studentName":"Nurrun Nessa Nuri","program":"MBA in Business Analytics","university":"Midwestern State University (MSU)","country":"USA","region":"usa","scholarship":"33% Scholarship","image":"./assets/stories/38.png","alt":"Nurrun Nessa Nuri — MBA in Business Analytics at Midwestern State University (USA), 33% Scholarship"},{"id":39,"studentName":"Sanjana Chowdhury","program":"MSc in Economics","university":"University of Essex","country":"UK","region":"uk","scholarship":"£5,000 Scholarship","image":"./assets/stories/39.png","alt":"Sanjana Chowdhury — MSc in Economics at University of Essex (UK), £5,000 Scholarship"},{"id":40,"studentName":"Safat Al Fahim","program":"BSc in Industrial Engineering","university":"Jacobs University","country":"Germany","region":"europe","scholarship":"80% Scholarship","image":"./assets/stories/40.png","alt":"Safat Al Fahim — BSc in Industrial Engineering at Jacobs University (Germany), 80% Scholarship"},{"id":41,"studentName":"Shaheen Ahmed","program":"BSc Engineering","university":"SUNY Oswego","country":"USA","region":"usa","scholarship":"86% Scholarship","image":"./assets/stories/41.png","alt":"Shaheen Ahmed — BSc Engineering at SUNY Oswego (USA), 86% Scholarship"},{"id":42,"studentName":"Ayman Mobashir Nabil","program":"BSc Engineering","university":"Swinburne University of Technology","country":"Australia","region":"australia","scholarship":"75% Scholarship","image":"./assets/stories/42.png","alt":"Ayman Mobashir Nabil — BSc Engineering at Swinburne University of Technology (Australia), 75% Scholarship"},{"id":43,"studentName":"Ahnaf Hossain","program":"BSc Engineering","university":"Swinburne University of Technology","country":"Australia","region":"australia","scholarship":"50% Scholarship","image":"./assets/stories/43.png","alt":"Ahnaf Hossain — BSc Engineering at Swinburne University of Technology (Australia), 50% Scholarship"},{"id":44,"studentName":"Sapthak Mohajon Turjya","program":"Engineering","university":"KIIT University","country":"India","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/44.png","alt":"Sapthak Mohajon Turjya — Engineering at KIIT University (India), 100% Scholarship"},{"id":45,"studentName":"Sumaya Mahajabin","program":"BSc in Electrical Engineering","university":"Minnesota State University, Mankato","country":"USA","region":"usa","image":"./assets/stories/45.png","alt":"Sumaya Mahajabin — BSc in Electrical Engineering at Minnesota State University, Mankato (USA)"},{"id":46,"studentName":"Priontu Chowdhury","program":"BSc in Electrical & Computer Engineering","university":"Jacobs University","country":"Germany","region":"europe","scholarship":"80% Scholarship","image":"./assets/stories/46.png","alt":"Priontu Chowdhury — BSc in Electrical & Computer Engineering at Jacobs University (Germany), 80% Scholarship"},{"id":47,"studentName":"Fabiha Bushra","program":"MBBS (General Medicine)","university":"Rostov State Medical University","country":"Russia","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/47.png","alt":"Fabiha Bushra — MBBS at Rostov State Medical University (Russia), 100% Scholarship"},{"id":48,"studentName":"Sakhina Khan Pathan","program":"MBBS (General Medicine)","university":"Rostov State Medical University","country":"Russia","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/48.png","alt":"Sakhina Khan Pathan — MBBS at Rostov State Medical University (Russia), 100% Scholarship"},{"id":49,"studentName":"Suraiya Khanam Niven","program":"MBBS (General Medicine)","university":"Rostov State Medical University","country":"Russia","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/49.png","alt":"Suraiya Khanam Niven — MBBS at Rostov State Medical University (Russia), 100% Scholarship"},{"id":50,"studentName":"Md. Abu Talha","program":"MBBS (General Medicine)","university":"Rostov State Medical University","country":"Russia","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/50.png","alt":"Md. Abu Talha — MBBS at Rostov State Medical University (Russia), 100% Scholarship"},{"id":51,"studentName":"Alina Boiko","program":"Intensive ELC","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/51.png","alt":"Alina Boiko — Intensive ELC at David Game College (UK)"},{"id":52,"studentName":"Safwan Mahbub","program":"Bachelor of Business Administration (BBA)","university":"Capilano University","country":"Canada","region":"canada","image":"./assets/stories/52.png","alt":"Safwan Mahbub — BBA at Capilano University (Canada)"},{"id":53,"studentName":"Monjo Thoya","program":"Foundation – Engineering","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/53.png","alt":"Monjo Thoya — Foundation Engineering at David Game College (UK)"},{"id":54,"studentName":"Andalib Chowdhury","program":"Intensive Law","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/54.png","alt":"Andalib Chowdhury — Intensive Law at David Game College (UK)"},{"id":55,"studentName":"Syed Nazmus Sadat","program":"MSc in Computing","university":"Edinburgh Napier University","country":"UK (Scotland)","region":"uk","image":"./assets/stories/55.png","alt":"Syed Nazmus Sadat — MSc in Computing at Edinburgh Napier University (UK)"},{"id":56,"studentName":"Sadaf Dilshad","program":"BSc in Management Information Systems (MIS)","university":"Rowan University","country":"USA","region":"usa","scholarship":"33% Scholarship","image":"./assets/stories/56.png","alt":"Sadaf Dilshad — BSc in MIS at Rowan University (USA), 33% Scholarship"},{"id":57,"studentName":"Sazzad Mahmud Ekram","program":"BSc in Electrical & Electronic Engineering (EEE)","university":"Tiangong University","country":"China","region":"global","scholarship":"100% Scholarship","image":"./assets/stories/57.png","alt":"Sazzad Mahmud Ekram — BSc in EEE at Tiangong University (China), 100% Scholarship"},{"id":58,"studentName":"Abrar Shahriyar Raiyan","program":"Advanced College Diploma in Computer Engineering Technology","university":"Seneca Polytechnic","country":"Canada","region":"canada","image":"./assets/stories/58.png","alt":"Abrar Shahriyar Raiyan — Advanced College Diploma in CET at Seneca Polytechnic (Canada)"},{"id":59,"studentName":"Ahanaf Rafid","program":"BSc in Computer Engineering","university":"Southern New Hampshire University (SNHU)","country":"USA","region":"usa","image":"./assets/stories/59.png","alt":"Ahanaf Rafid — BSc in Computer Engineering at Southern New Hampshire University (USA)"},{"id":60,"studentName":"Anika Bushra Khan","program":"BA in Labour Studies","university":"University of Manitoba","country":"Canada","region":"canada","image":"./assets/stories/60.png","alt":"Anika Bushra Khan — BA in Labour Studies at University of Manitoba (Canada)"},{"id":61,"studentName":"Shoumik Dey","program":"BSc in Mechanical Engineering","university":"The University of Sydney","country":"Australia","region":"australia","image":"./assets/stories/61.png","alt":"Shoumik Dey — BSc in Mechanical Engineering at The University of Sydney (Australia)"},{"id":62,"studentName":"Yalid Husain","program":"Foundation in Business","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/62.png","alt":"Yalid Husain — Foundation in Business at David Game College (UK)"},{"id":63,"studentName":"Nishat Tasnim","program":"BSc Chemical Engineering","university":"RMIT University","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/63.png","alt":"Nishat Tasnim — BSc Chemical Engineering at RMIT University (Australia), 20% Scholarship"},{"id":64,"studentName":"Nazmul Islam Nahid","program":"Bachelors of Business Management","university":"University of Wolverhampton","country":"UK","region":"uk","scholarship":"20% Scholarship","image":"./assets/stories/64.png","alt":"Nazmul Islam Nahid — Bachelors of Business Management at University of Wolverhampton (UK), 20% Scholarship"},{"id":65,"studentName":"Nazifa Sultana","program":"BA Business Management","university":"UOW Malaysia","country":"Malaysia","region":"malaysia","image":"./assets/stories/65.png","alt":"Nazifa Sultana — BA Business Management at UOW Malaysia (Malaysia)"},{"id":66,"studentName":"Musabbir Ahmed Ramim","program":"Bachelors of Mechanical Engineering","university":"Swinburne University of Technology","country":"Australia","region":"australia","scholarship":"30% Scholarship","image":"./assets/stories/66.png","alt":"Musabbir Ahmed Ramim — Bachelors of Mechanical Engineering at Swinburne University of Technology (Australia), 30% Scholarship"},{"id":67,"studentName":"Muntasir Pasha","program":"BSc Mechatronics","university":"Sunway University","country":"Malaysia","region":"malaysia","scholarship":"40% Scholarship","image":"./assets/stories/67.png","alt":"Muntasir Pasha — BSc Mechatronics at Sunway University (Malaysia), 40% Scholarship"},{"id":68,"studentName":"Muhammed Minhaz","program":"Bachelor of Information Technology (IT)","university":"Murdoch University","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/68.png","alt":"Muhammed Minhaz — Bachelor of IT at Murdoch University (Australia), 20% Scholarship"},{"id":69,"studentName":"Mohammed Hasan","program":"Diploma + Bachelors in IT","university":"University of Wollongong Australia","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/69.png","alt":"Mohammed Hasan — Diploma + Bachelors in IT at University of Wollongong (Australia), 20% Scholarship"},{"id":70,"studentName":"Mohammed Abdullah","program":"Bachelor of Information Systems","university":"UOW Malaysia","country":"Malaysia","region":"malaysia","image":"./assets/stories/70.png","alt":"Mohammed Abdullah — Bachelor of Information Systems at UOW Malaysia (Malaysia)"},{"id":71,"studentName":"Miftahul Jannat Ashra","program":"Bachelor of Nursing","university":"UOW Malaysia","country":"Malaysia","region":"malaysia","scholarship":"25% Scholarship","image":"./assets/stories/71.png","alt":"Miftahul Jannat Ashra — Bachelor of Nursing at UOW Malaysia (Malaysia), 25% Scholarship"},{"id":72,"studentName":"MD Rahatuzzaman Risat","program":"Bachelor of International Business","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"20% Scholarship","image":"./assets/stories/72.png","alt":"MD Rahatuzzaman Risat — Bachelor of International Business at SEGi University & Colleges (Malaysia), 20% Scholarship"},{"id":73,"studentName":"Urmee Helal","program":"Masters of Business Analytics","university":"Wichita State University (WSU)","country":"USA","region":"usa","scholarship":"45% Scholarship","image":"./assets/stories/73.png","alt":"Urmee Helal — Masters of Business Analytics at Wichita State University (USA), 45% Scholarship"},{"id":74,"studentName":"MD Ariful Islam Chowdhury","program":"Bachelors of Community Service","university":"Stanley College","country":"Australia","region":"australia","image":"./assets/stories/74.png","alt":"MD Ariful Islam Chowdhury — Bachelors of Community Service at Stanley College (Australia)"},{"id":75,"studentName":"Matthias Jaidl","program":"MSc Behavioural Economics","university":"City, University of London","country":"UK","region":"uk","image":"./assets/stories/75.png","alt":"Matthias Jaidl — MSc Behavioural Economics at City, University of London (UK)"},{"id":76,"studentName":"Faisol Anowar","program":"Diploma in Mechanical Engineering","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","image":"./assets/stories/76.png","alt":"Faisol Anowar — Diploma in Mechanical Engineering at SEGi University & Colleges (Malaysia)"},{"id":77,"studentName":"Faiaz Hussain Mahim","program":"Bachelors of Computer Science","university":"RMIT University","country":"Australia","region":"australia","scholarship":"20% Scholarship","image":"./assets/stories/77.png","alt":"Faiaz Hussain Mahim — Bachelors of Computer Science at RMIT University (Australia), 20% Scholarship"},{"id":78,"studentName":"Fabiha Tahnim Raina","program":"Foundation in Business","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/78.png","alt":"Fabiha Tahnim Raina — Foundation in Business at David Game College (UK)"},{"id":79,"studentName":"Ayaan Selim","program":"Foundation in Arts","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"50% Scholarship","image":"./assets/stories/79.png","alt":"Ayaan Selim — Foundation in Arts at SEGi University & Colleges (Malaysia), 50% Scholarship"},{"id":80,"studentName":"Amdadul Hoque Sarjel","program":"Masters in Computer Science","university":"UK University Placement","country":"UK","region":"uk","scholarship":"20% Scholarship","image":"./assets/stories/80.png","alt":"Amdadul Hoque Sarjel — Masters in Computer Science (UK), 20% Scholarship"},{"id":81,"studentName":"Al Mohaimen Takee","program":"Foundation in Science","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","image":"./assets/stories/81.png","alt":"Al Mohaimen Takee — Foundation in Science at SEGi University & Colleges (Malaysia)"},{"id":82,"studentName":"Ahona Dutta","program":"BSc Medical Imaging","university":"Queensland University of Technology (QUT)","country":"Australia","region":"australia","scholarship":"30% Scholarship","image":"./assets/stories/82.png","alt":"Ahona Dutta — BSc Medical Imaging at Queensland University of Technology (Australia), 30% Scholarship"},{"id":83,"studentName":"Afrida Ahmed","program":"Bachelor of Business Analytics","university":"Sunway University","country":"Malaysia","region":"malaysia","image":"./assets/stories/83.png","alt":"Afrida Ahmed — Bachelor of Business Analytics at Sunway University (Malaysia)"},{"id":84,"studentName":"Towhid Afridy","program":"MRes Engineering","university":"ALFA University College","country":"Malaysia","region":"malaysia","scholarship":"45% Scholarship","image":"./assets/stories/84.png","alt":"Towhid Afridy — MRes Engineering at ALFA University College (Malaysia), 45% Scholarship"},{"id":85,"studentName":"Abdullah Walid","program":"BSc Mechanical Engineering","university":"MILA University","country":"Malaysia","region":"malaysia","scholarship":"30% Scholarship","image":"./assets/stories/85.png","alt":"Abdullah Walid — BSc Mechanical Engineering at MILA University (Malaysia), 30% Scholarship"},{"id":86,"studentName":"Dip Dibyo Joy Saha","program":"MSc in International Economy and Business","university":"University of Debrecen","country":"Hungary","region":"europe","image":"./assets/stories/86.png","alt":"Dip Dibyo Joy Saha — MSc in International Economy and Business at University of Debrecen (Hungary)"},{"id":88,"studentName":"Priyota Chhoa","program":"Diploma in Hotel Management","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","image":"./assets/stories/88.png","alt":"Priyota Chhoa — Diploma in Hotel Management at SEGi University & Colleges (Malaysia)"},{"id":89,"studentName":"Md. Abu Talha","program":"MBBS (General Medicine)","university":"Rostov State Medical University","country":"Russia","region":"global","image":"./assets/stories/89.png","alt":"Md. Abu Talha — MBBS at Rostov State Medical University (Russia)"},{"id":90,"studentName":"Alina Boiko","program":"Intensive ELC","university":"David Game College","country":"UK","region":"uk","image":"./assets/stories/90.png","alt":"Alina Boiko — Intensive ELC at David Game College (UK)"},{"id":91,"studentName":"Safwan Mahbub","program":"Bachelor of Business Administration (BBA)","university":"Capilano University","country":"Canada","region":"canada","image":"./assets/stories/91.png","alt":"Safwan Mahbub — BBA at Capilano University (Canada)"},{"id":92,"studentName":"Tasmia Rahim","program":"BSc Electrical Engineering","university":"University of Central Lancashire (UCLan Cyprus)","country":"Cyprus","region":"europe","scholarship":"50% Scholarship","image":"./assets/stories/92.png","alt":"Tasmia Rahim — BSc Electrical Engineering at UCLan Cyprus (Cyprus), 50% Scholarship"},{"id":93,"studentName":"Sherantha Calvin Wikramasinghe","program":"Bachelor of Computer Science","university":"Swinburne University of Technology","country":"Australia","region":"australia","scholarship":"30% Scholarship","image":"./assets/stories/93.png","alt":"Sherantha Calvin Wikramasinghe — Bachelor of Computer Science at Swinburne University of Technology (Australia), 30% Scholarship"},{"id":94,"studentName":"Sajedatunnesa","program":"Masters in Medical Biotechnology","university":"University of Wollongong Australia","country":"Australia","region":"australia","scholarship":"25% Scholarship","image":"./assets/stories/94.png","alt":"Sajedatunnesa — Masters in Medical Biotechnology at University of Wollongong (Australia), 25% Scholarship"},{"id":95,"studentName":"Sadman Arefin","program":"Certificate in Business","university":"INTI International University & Colleges","country":"Malaysia","region":"malaysia","image":"./assets/stories/95.png","alt":"Sadman Arefin — Certificate in Business at INTI International University & Colleges (Malaysia)"},{"id":96,"studentName":"Rikta Chakraborty","program":"Master of Business Administration (MBA)","university":"GBS Malta","country":"Malta","region":"europe","scholarship":"50% Scholarship","image":"./assets/stories/96.png","alt":"Rikta Chakraborty — MBA at GBS Malta (Malta), 50% Scholarship"},{"id":97,"studentName":"Rafi Sarkar","program":"BA Business Management","university":"SEGi University & Colleges","country":"Malaysia","region":"malaysia","scholarship":"20% Scholarship","image":"./assets/stories/97.png","alt":"Rafi Sarkar — BA Business Management at SEGi University & Colleges (Malaysia), 20% Scholarship"}],"DESTINATION_DIRECTORIES":{"canada":[{"slNo":1,"universityName":"University of Waterloo","program":"ALL Levels","universityLocation":"Waterloo, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"Western University","program":"ALL Levels","universityLocation":"London, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"University of Ottawa","program":"ALL Levels","universityLocation":"Ottawa, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"Queen's University","program":"ALL Levels","universityLocation":"Kingston, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"Simon Fraser University","program":"ALL Levels","universityLocation":"Burnaby, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"University of Saskatchewan","program":"ALL Levels","universityLocation":"Saskatoon, Saskatchewan, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"University of Victoria","program":"ALL Levels","universityLocation":"Victoria, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"University of Guelph","program":"ALL Levels","universityLocation":"Guelph, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"University of Guelph - Humber","program":"ALL Levels","universityLocation":"Toronto, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"University of Windsor","program":"ALL Levels","universityLocation":"Windsor, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"Memorial University of Newfoundland","program":"ALL Levels","universityLocation":"St. John's, Newfoundland and Labrador, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"University of Manitoba","program":"ALL Levels","universityLocation":"Winnipeg, Manitoba, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"University of New Brunswick","program":"ALL Levels","universityLocation":"Fredericton, New Brunswick, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"Carleton University","program":"ALL Levels","universityLocation":"Ottawa, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"Ontario Tech University","program":"ALL Levels","universityLocation":"Oshawa, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"Wilfrid Laurier University","program":"ALL Levels","universityLocation":"Waterloo, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"Lakehead University","program":"ALL Levels","universityLocation":"Thunder Bay, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"University of North British Columbia","program":"ALL Levels","universityLocation":"Prince George, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"University of Regina","program":"ALL Levels","universityLocation":"Regina, Saskatchewan, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Brock University","program":"ALL Levels","universityLocation":"St. Catharines, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"Trent University","program":"ALL Levels","universityLocation":"Peterborough, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"University of Lethbridge","program":"ALL Levels","universityLocation":"Lethbridge, Alberta, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"University of Winnipeg","program":"ALL Levels","universityLocation":"Winnipeg, Manitoba, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"Thompson Rivers University","program":"ALL Levels","universityLocation":"Kamloops, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"University of Prince Edward Island","program":"ALL Levels","universityLocation":"Charlottetown, Prince Edward Island, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"Laurentian University","program":"ALL Levels","universityLocation":"Sudbury, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"Acadia University","program":"ALL Levels","universityLocation":"Wolfville, Nova Scotia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"St. Francis Xavier University","program":"ALL Levels","universityLocation":"Antigonish, Nova Scotia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"Mount Allison University","program":"ALL Levels","universityLocation":"Sackville, New Brunswick, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"Mount Royal University","program":"ALL Levels","universityLocation":"Calgary, Alberta, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"MacEwan University","program":"ALL Levels","universityLocation":"Edmonton, Alberta, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"OCAD University","program":"ALL Levels","universityLocation":"Toronto, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"Royal Roads University","program":"ALL Levels","universityLocation":"Victoria, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"University of the Fraser Valley","program":"ALL Levels","universityLocation":"Abbotsford, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":35,"universityName":"Kwantlen Polytechnic University","program":"ALL Levels","universityLocation":"Surrey, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":36,"universityName":"Capilano University","program":"ALL Levels","universityLocation":"North Vancouver, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":37,"universityName":"Mount Saint Vincent University","program":"ALL Levels","universityLocation":"Halifax, Nova Scotia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":38,"universityName":"Nipissing University","program":"ALL Levels","universityLocation":"North Bay, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":39,"universityName":"Cape Breton University","program":"ALL Levels","universityLocation":"Sydney, Nova Scotia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":40,"universityName":"Trinity Western University","program":"ALL Levels","universityLocation":"Langley, British Columbia, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":41,"universityName":"St. Thomas University","program":"ALL Levels","universityLocation":"Fredericton, New Brunswick, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":42,"universityName":"King's University College","program":"ALL Levels","universityLocation":"London, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":43,"universityName":"Algoma University - Sault Ste. Marie","program":"ALL Levels","universityLocation":"Sault Ste. Marie, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":44,"universityName":"Algoma University - Brampton","program":"ALL Levels","universityLocation":"Brampton, Ontario, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":45,"universityName":"Concordia University of Edmonton","program":"ALL Levels","universityLocation":"Edmonton, Alberta, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":46,"universityName":"St. Mary's University - Calgary","program":"ALL Levels","universityLocation":"Calgary, Alberta, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":47,"universityName":"Crandall University","program":"ALL Levels","universityLocation":"Moncton, New Brunswick, Canada","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}],"usa":[{"slNo":1,"universityName":"John Hopkins University","program":"ALL Levels","universityLocation":"Baltimore, Maryland, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"University of Illinois","program":"ALL Levels","universityLocation":"Urbana-Champaign, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"Arizona State University","program":"ALL Levels","universityLocation":"Tempe, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"Arizona State University - Tempe","program":"ALL Levels","universityLocation":"Tempe, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"Arizona State University - West","program":"ALL Levels","universityLocation":"Glendale, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"Arizona State University - Downtown Phoenix","program":"ALL Levels","universityLocation":"Phoenix, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"Arizona State University - Polytechnic","program":"ALL Levels","universityLocation":"Mesa, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"Case Western University","program":"ALL Levels","universityLocation":"Cleveland, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"University of Massachusetts - Amherst","program":"ALL Levels","universityLocation":"Amherst, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"University of Arizona (Public Ivy)","program":"ALL Levels","universityLocation":"Tucson, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"University of Illinois at Chicago","program":"ALL Levels","universityLocation":"Chicago, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"Stoony Brook University","program":"ALL Levels","universityLocation":"Stony Brook, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"Northeastern University","program":"ALL Levels","universityLocation":"Boston, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"Colorado State University","program":"ALL Levels","universityLocation":"Fort Collins, Colorado, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"Colorado State University - Pueblo","program":"ALL Levels","universityLocation":"Pueblo, Colorado, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"Illinois Institute of Technology","program":"ALL Levels","universityLocation":"Chicago, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"University of Utah","program":"ALL Levels","universityLocation":"Salt Lake City, Utah, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"University of Connecticut (Public Ivy)","program":"ALL Levels","universityLocation":"Storrs, Connecticut, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"Washington State University","program":"ALL Levels","universityLocation":"Pullman, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Iowa State University","program":"ALL Levels","universityLocation":"Ames, Iowa, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"The University of Tennessee","program":"ALL Levels","universityLocation":"Knoxville, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"The University of Tennessee - Knoxville","program":"ALL Levels","universityLocation":"Knoxville, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"The University of Tennessee - Chattanooga","program":"ALL Levels","universityLocation":"Chattanooga, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"University of Iowa (Public Ivy)","program":"ALL Levels","universityLocation":"Iowa City, Iowa, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"Oregon State University - Corvallis","program":"ALL Levels","universityLocation":"Corvallis, Oregon, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"Oregon State University - Cascades","program":"ALL Levels","universityLocation":"Bend, Oregon, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"University of South Florida","program":"ALL Levels","universityLocation":"Tampa, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"University of Delaware (Public Ivy)","program":"ALL Levels","universityLocation":"Newark, Delaware, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"University of Alabama - Birmingham","program":"ALL Levels","universityLocation":"Birmingham, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"University of Cincinnati","program":"ALL Levels","universityLocation":"Cincinnati, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"Louisiana State University","program":"ALL Levels","universityLocation":"Baton Rouge, Louisiana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"University of Oklahoma","program":"ALL Levels","universityLocation":"Norman, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"University of Oregon","program":"ALL Levels","universityLocation":"Eugene, Oregon, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"University of Nebraska - Lincoln","program":"ALL Levels","universityLocation":"Lincoln, Nebraska, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":35,"universityName":"New Jersey Institute of Technology","program":"ALL Levels","universityLocation":"Newark, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":36,"universityName":"Yeshiva University","program":"ALL Levels","universityLocation":"New York, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":37,"universityName":"Worcester Polytechnic Institute","program":"ALL Levels","universityLocation":"Worcester, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":38,"universityName":"Stevens Institute of Technology","program":"ALL Levels","universityLocation":"Hoboken, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":39,"universityName":"Auburn University","program":"ALL Levels","universityLocation":"Auburn, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":40,"universityName":"Auburn University at Montgomery","program":"ALL Levels","universityLocation":"Montgomery, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":41,"universityName":"Texas Tech University","program":"ALL Levels","universityLocation":"Lubbock, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":42,"universityName":"George Mason University","program":"ALL Levels","universityLocation":"Fairfax, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":43,"universityName":"Florida International University","program":"ALL Levels","universityLocation":"Miami, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":44,"universityName":"University of South Carolina","program":"ALL Levels","universityLocation":"Columbia, South Carolina, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":45,"universityName":"University of Central Florida","program":"ALL Levels","universityLocation":"Orlando, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":46,"universityName":"University of New Mexico - Albuquerque","program":"ALL Levels","universityLocation":"Albuquerque, New Mexico, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":47,"universityName":"Oklahoma State University","program":"ALL Levels","universityLocation":"Stillwater, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":48,"universityName":"Rochester Institute of Technology","program":"ALL Levels","universityLocation":"Rochester, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":49,"universityName":"University of Alabama","program":"ALL Levels","universityLocation":"Tuscaloosa, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":50,"universityName":"Missouri University of Science & Technology","program":"ALL Levels","universityLocation":"Rolla, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":51,"universityName":"San Diego State University","program":"ALL Levels","universityLocation":"San Diego, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":52,"universityName":"Saint Louis University","program":"ALL Levels","universityLocation":"St. Louis, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":53,"universityName":"Kent State University","program":"ALL Levels","universityLocation":"Kent, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":54,"universityName":"Kent State University - Kent","program":"ALL Levels","universityLocation":"Kent, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":55,"universityName":"University of Louisville","program":"ALL Levels","universityLocation":"Louisville, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":56,"universityName":"University of Massachusetts - Lowell","program":"ALL Levels","universityLocation":"Lowell, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":57,"universityName":"University of Massachusetts - Boston","program":"ALL Levels","universityLocation":"Boston, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":58,"universityName":"University of Massachusetts - Dartmouth","program":"ALL Levels","universityLocation":"North Dartmouth, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":59,"universityName":"Miami University (Public Ivy)","program":"ALL Levels","universityLocation":"Oxford, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":60,"universityName":"University of Idaho","program":"ALL Levels","universityLocation":"Moscow, Idaho, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":61,"universityName":"University of New Hampshire","program":"ALL Levels","universityLocation":"Durham, New Hampshire, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":62,"universityName":"University of Nebraska Omaha","program":"ALL Levels","universityLocation":"Omaha, Nebraska, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":63,"universityName":"University of Nevada - Reno","program":"ALL Levels","universityLocation":"Reno, Nevada, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":64,"universityName":"University of Nevada - Las Vegas","program":"ALL Levels","universityLocation":"Las Vegas, Nevada, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":65,"universityName":"Clark University","program":"ALL Levels","universityLocation":"Worcester, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":66,"universityName":"Rutgers University - Camden","program":"ALL Levels","universityLocation":"Camden, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":67,"universityName":"University of Wyoming","program":"ALL Levels","universityLocation":"Laramie, Wyoming, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":68,"universityName":"University of Mississippi","program":"ALL Levels","universityLocation":"Oxford, Mississippi, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":69,"universityName":"The University of Maine","program":"ALL Levels","universityLocation":"Orono, Maine, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":70,"universityName":"Marquette University","program":"ALL Levels","universityLocation":"Milwaukee, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":71,"universityName":"Duquesne University","program":"ALL Levels","universityLocation":"Pittsburgh, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":72,"universityName":"University of Dayton","program":"ALL Levels","universityLocation":"Dayton, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":73,"universityName":"University of Tulsa","program":"ALL Levels","universityLocation":"Tulsa, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":74,"universityName":"The University of Tulsa","program":"ALL Levels","universityLocation":"Tulsa, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":75,"universityName":"University of Wisconsin - Milwaukee","program":"ALL Levels","universityLocation":"Milwaukee, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":76,"universityName":"Illinois State University","program":"ALL Levels","universityLocation":"Normal, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":77,"universityName":"Texas State University","program":"ALL Levels","universityLocation":"San Marcos, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":78,"universityName":"Florida Atlantic University","program":"ALL Levels","universityLocation":"Boca Raton, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":79,"universityName":"Portland State University","program":"ALL Levels","universityLocation":"Portland, Oregon, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":80,"universityName":"San Jose State University","program":"ALL Levels","universityLocation":"San Jose, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":81,"universityName":"San Francisco State University","program":"ALL Levels","universityLocation":"San Francisco, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":82,"universityName":"San Francisco State University - Graduate","program":"ALL Levels","universityLocation":"San Francisco, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":83,"universityName":"California State University - Long Beach","program":"ALL Levels","universityLocation":"Long Beach, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":84,"universityName":"California State University - Northridge","program":"ALL Levels","universityLocation":"Northridge, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":85,"universityName":"California State University - Sacramento","program":"ALL Levels","universityLocation":"Sacramento, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":86,"universityName":"Calfifornia State University - Sacramento","program":"ALL Levels","universityLocation":"Sacramento, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":87,"universityName":"California State University - Fresno","program":"ALL Levels","universityLocation":"Fresno, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":88,"universityName":"California State University - Chico","program":"ALL Levels","universityLocation":"Chico, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":89,"universityName":"California State University - East Bay","program":"ALL Levels","universityLocation":"Hayward, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":90,"universityName":"California State University - San Marcos","program":"ALL Levels","universityLocation":"San Marcos, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":91,"universityName":"California State University San Marcos","program":"ALL Levels","universityLocation":"San Marcos, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":92,"universityName":"California State University - San Bernadino","program":"ALL Levels","universityLocation":"San Bernardino, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":93,"universityName":"California State University - Bakersfield","program":"ALL Levels","universityLocation":"Bakersfield, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":94,"universityName":"California State University - Dominguez Hills","program":"ALL Levels","universityLocation":"Carson, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":95,"universityName":"California State University - Stanislaus","program":"ALL Levels","universityLocation":"Turlock, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":96,"universityName":"California State University Monterey Bay","program":"ALL Levels","universityLocation":"Seaside, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":97,"universityName":"California State University - Channel Islands","program":"ALL Levels","universityLocation":"Camarillo, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":98,"universityName":"California State University Channel Islands","program":"ALL Levels","universityLocation":"Camarillo, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":99,"universityName":"Western Michigan University - Kalamazoo","program":"ALL Levels","universityLocation":"Kalamazoo, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":100,"universityName":"Central Michigan University","program":"ALL Levels","universityLocation":"Mount Pleasant, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":101,"universityName":"Eastern Michigan University","program":"ALL Levels","universityLocation":"Ypsilanti, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":102,"universityName":"University of Memphis","program":"ALL Levels","universityLocation":"Memphis, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":103,"universityName":"University of North Texas","program":"ALL Levels","universityLocation":"Denton, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":104,"universityName":"James Madison University","program":"ALL Levels","universityLocation":"Harrisonburg, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":105,"universityName":"Ohio University","program":"ALL Levels","universityLocation":"Athens, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":106,"universityName":"Boise State University","program":"ALL Levels","universityLocation":"Boise, Idaho, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":107,"universityName":"Montana State University","program":"ALL Levels","universityLocation":"Bozeman, Montana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":108,"universityName":"University of Montana","program":"ALL Levels","universityLocation":"Missoula, Montana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":109,"universityName":"University of Colorado - Denver","program":"ALL Levels","universityLocation":"Denver, Colorado, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":110,"universityName":"University of Colorado - Colorado Springs","program":"ALL Levels","universityLocation":"Colorado Springs, Colorado, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":111,"universityName":"University of Missouri - St. Louis","program":"ALL Levels","universityLocation":"St. Louis, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":112,"universityName":"University of South Dakota","program":"ALL Levels","universityLocation":"Vermillion, South Dakota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":113,"universityName":"Wichita State University","program":"ALL Levels","universityLocation":"Wichita, Kansas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":114,"universityName":"University of Toledo","program":"ALL Levels","universityLocation":"Toledo, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":115,"universityName":"Cleveland State University","program":"ALL Levels","universityLocation":"Cleveland, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":116,"universityName":"Wright State University","program":"ALL Levels","universityLocation":"Dayton, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":117,"universityName":"Middle Tennessee State University","program":"ALL Levels","universityLocation":"Murfreesboro, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":118,"universityName":"East Tennessee State University","program":"ALL Levels","universityLocation":"Johnson City, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":119,"universityName":"Tennessee Technological University","program":"ALL Levels","universityLocation":"Cookeville, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":120,"universityName":"University of Southern Mississippi","program":"ALL Levels","universityLocation":"Hattiesburg, Mississippi, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":121,"universityName":"University of Illinois - Springfield","program":"ALL Levels","universityLocation":"Springfield, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":122,"universityName":"Southern Illinois University - Edwardsville","program":"ALL Levels","universityLocation":"Edwardsville, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":123,"universityName":"Rowan University","program":"ALL Levels","universityLocation":"Glassboro, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":124,"universityName":"Northern Arizona University","program":"ALL Levels","universityLocation":"Flagstaff, Arizona, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":125,"universityName":"Seattle University","program":"ALL Levels","universityLocation":"Seattle, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":126,"universityName":"Western Washington University","program":"ALL Levels","universityLocation":"Bellingham, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":127,"universityName":"Central Washington University","program":"ALL Levels","universityLocation":"Ellensburg, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":128,"universityName":"Eastern Washington University","program":"ALL Levels","universityLocation":"Cheney, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":129,"universityName":"Arkansas State University","program":"ALL Levels","universityLocation":"Jonesboro, Arkansas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":130,"universityName":"Arkansas State University - Jonesboro","program":"ALL Levels","universityLocation":"Jonesboro, Arkansas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":131,"universityName":"Towson University","program":"ALL Levels","universityLocation":"Towson, Maryland, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":132,"universityName":"University of Maryland - Baltimore County","program":"ALL Levels","universityLocation":"Baltimore, Maryland, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":133,"universityName":"Embry-Riddle Aeronautical University","program":"ALL Levels","universityLocation":"Daytona Beach, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":134,"universityName":"Embry-Riddle Aeronautical University - Florida","program":"ALL Levels","universityLocation":"Daytona Beach, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":135,"universityName":"Thomas Jefferson University","program":"ALL Levels","universityLocation":"Philadelphia, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":136,"universityName":"MCPHS University - Boston","program":"ALL Levels","universityLocation":"Boston, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":137,"universityName":"Suffolk University","program":"ALL Levels","universityLocation":"Boston, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":138,"universityName":"Pace University","program":"ALL Levels","universityLocation":"New York, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":139,"universityName":"Drew University","program":"ALL Levels","universityLocation":"Madison, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":140,"universityName":"South Dakota School of Mines & Technology","program":"ALL Levels","universityLocation":"Rapid City, South Dakota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":141,"universityName":"Rose-Hulman Institute of Technology","program":"ALL Levels","universityLocation":"Terre Haute, Indiana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":142,"universityName":"Lawrence Technological University","program":"ALL Levels","universityLocation":"Southfield, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":143,"universityName":"Purdue University Northwest","program":"ALL Levels","universityLocation":"Hammond, Indiana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":144,"universityName":"Texas A&M University - Corpus Christi","program":"ALL Levels","universityLocation":"Corpus Christi, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":145,"universityName":"University of Houston Clear Lake","program":"ALL Levels","universityLocation":"Houston, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":146,"universityName":"Long Island University","program":"ALL Levels","universityLocation":"Brookville, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":147,"universityName":"Long Island University - Brooklyn","program":"ALL Levels","universityLocation":"Brooklyn, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":148,"universityName":"Long Island University -Post","program":"ALL Levels","universityLocation":"Brookville, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":149,"universityName":"State University of New York (SUNY) at Geneseo","program":"ALL Levels","universityLocation":"Geneseo, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":150,"universityName":"SUNY New Paltz+B8:K8","program":"ALL Levels","universityLocation":"New Paltz, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":151,"universityName":"SUNY Polytechnic Institute - Albany","program":"ALL Levels","universityLocation":"Albany, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":152,"universityName":"SUNY Polytechnic Institute Albany","program":"ALL Levels","universityLocation":"Albany, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":153,"universityName":"SUNY Polytechnic Institute - Utica","program":"ALL Levels","universityLocation":"Utica, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":154,"universityName":"State University of New York (SUNY) - Buffalo State","program":"ALL Levels","universityLocation":"Buffalo, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":155,"universityName":"State University of New York (SUNY) at Oswego","program":"ALL Levels","universityLocation":"Oswego, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":156,"universityName":"State University of New York (SUNY) at Oswego - Graduate","program":"ALL Levels","universityLocation":"Oswego, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":157,"universityName":"State University of New York (SUNY) at Oswego - MBA","program":"ALL Levels","universityLocation":"Oswego, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":158,"universityName":"State University of New York (SUNY) - Plattsburgh","program":"ALL Levels","universityLocation":"Plattsburgh, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":159,"universityName":"SUNY Fredonia","program":"ALL Levels","universityLocation":"Fredonia, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":160,"universityName":"SUNY Old Westbury","program":"ALL Levels","universityLocation":"Old Westbury, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":161,"universityName":"SUNY Cobleskill","program":"ALL Levels","universityLocation":"Cobleskill, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":162,"universityName":"Ohio Wesleyan University","program":"ALL Levels","universityLocation":"Delaware, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":163,"universityName":"Hope College","program":"ALL Levels","universityLocation":"Holland, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":164,"universityName":"Belmont University","program":"ALL Levels","universityLocation":"Nashville, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":165,"universityName":"Bellarmine University","program":"ALL Levels","universityLocation":"Louisville, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":166,"universityName":"University of Tampa","program":"ALL Levels","universityLocation":"Tampa, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":167,"universityName":"Jacksonville University","program":"ALL Levels","universityLocation":"Jacksonville, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":168,"universityName":"Bryant University","program":"ALL Levels","universityLocation":"Smithfield, Rhode Island, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":169,"universityName":"Rider University","program":"ALL Levels","universityLocation":"Lawrenceville, New Jersey, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":170,"universityName":"La Salle University","program":"ALL Levels","universityLocation":"Philadelphia, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":171,"universityName":"Wilkes University","program":"ALL Levels","universityLocation":"Wilkes-Barre, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":172,"universityName":"University of Hartford","program":"ALL Levels","universityLocation":"West Hartford, Connecticut, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":173,"universityName":"Southern New Hampshire University","program":"ALL Levels","universityLocation":"Manchester, New Hampshire, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":174,"universityName":"Western New England University","program":"ALL Levels","universityLocation":"Springfield, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":175,"universityName":"Westfield State University","program":"ALL Levels","universityLocation":"Westfield, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":176,"universityName":"Lasell University","program":"ALL Levels","universityLocation":"Newton, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":177,"universityName":"Fisher College","program":"ALL Levels","universityLocation":"Boston, Massachusetts, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":178,"universityName":"Hartwick College","program":"ALL Levels","universityLocation":"Oneonta, New York, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":179,"universityName":"Illinois College","program":"ALL Levels","universityLocation":"Jacksonville, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":180,"universityName":"Elmhurst University","program":"ALL Levels","universityLocation":"Elmhurst, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":181,"universityName":"Rockford University","program":"ALL Levels","universityLocation":"Rockford, Illinois, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":182,"universityName":"Southwestern University","program":"ALL Levels","universityLocation":"Georgetown, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":183,"universityName":"Texas Wesleyan University","program":"ALL Levels","universityLocation":"Fort Worth, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":184,"universityName":"Lynn University","program":"ALL Levels","universityLocation":"Boca Raton, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":185,"universityName":"Saint Leo University","program":"ALL Levels","universityLocation":"St. Leo, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":186,"universityName":"University of West Florida","program":"ALL Levels","universityLocation":"Pensacola, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":187,"universityName":"University of West Florida - Pensacola","program":"ALL Levels","universityLocation":"Pensacola, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":188,"universityName":"University of West Florida Emerald Coast","program":"ALL Levels","universityLocation":"Fort Walton Beach, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":189,"universityName":"Florida Polytechnic University","program":"ALL Levels","universityLocation":"Lakeland, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":190,"universityName":"Florida Agricultural & Mechanical University","program":"ALL Levels","universityLocation":"Tallahassee, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":191,"universityName":"Humboldt State University","program":"ALL Levels","universityLocation":"Arcata, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":192,"universityName":"Minnesota State University - Mankato","program":"ALL Levels","universityLocation":"Mankato, Minnesota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":193,"universityName":"Southeast Minnesota State University","program":"ALL Levels","universityLocation":"Winona, Minnesota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":194,"universityName":"University of Northern Iowa","program":"ALL Levels","universityLocation":"Cedar Falls, Iowa, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":195,"universityName":"University of North Iowa","program":"ALL Levels","universityLocation":"Cedar Falls, Iowa, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":196,"universityName":"University of Minnesota Duluth","program":"ALL Levels","universityLocation":"Duluth, Minnesota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":197,"universityName":"University of Wisconsin - Eau Claire","program":"ALL Levels","universityLocation":"Eau Claire, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":198,"universityName":"University of Wisconsin - La Crosse","program":"ALL Levels","universityLocation":"La Crosse, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":199,"universityName":"University of Wisconsin - Stout","program":"ALL Levels","universityLocation":"Menomonie, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":200,"universityName":"University of Wisconsin - Whitewater","program":"ALL Levels","universityLocation":"Whitewater, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":201,"universityName":"University of Wisconsin - Park Side","program":"ALL Levels","universityLocation":"Kenosha, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":202,"universityName":"University of Wisconsin - Superior","program":"ALL Levels","universityLocation":"Superior, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":203,"universityName":"City University of Seattle","program":"ALL Levels","universityLocation":"Seattle, Washington, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":204,"universityName":"The University of West Alabama","program":"ALL Levels","universityLocation":"Livingston, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":205,"universityName":"University of Central Arkansas","program":"ALL Levels","universityLocation":"Conway, Arkansas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":206,"universityName":"University of Central Missouri","program":"ALL Levels","universityLocation":"Warrensburg, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":207,"universityName":"University of Central Missouri - Lee's Summit","program":"ALL Levels","universityLocation":"Lee's Summit, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":208,"universityName":"University of Central Missouri - Warrensburg","program":"ALL Levels","universityLocation":"Warrensburg, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":209,"universityName":"University of Central Oklahoma","program":"ALL Levels","universityLocation":"Edmond, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":210,"universityName":"University of Indianapolis","program":"ALL Levels","universityLocation":"Indianapolis, Indiana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":211,"universityName":"University of Lynchburg","program":"ALL Levels","universityLocation":"Lynchburg, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":212,"universityName":"University of Mount Union","program":"ALL Levels","universityLocation":"Alliance, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":213,"universityName":"University of Nebraska - Kearney","program":"ALL Levels","universityLocation":"Kearney, Nebraska, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":214,"universityName":"University of North Alabama","program":"ALL Levels","universityLocation":"Florence, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":215,"universityName":"University of South Alabama","program":"ALL Levels","universityLocation":"Mobile, Alabama, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":216,"universityName":"Dakota State University","program":"ALL Levels","universityLocation":"Madison, South Dakota, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":217,"universityName":"Kansas State University - Polytechnic","program":"ALL Levels","universityLocation":"Salina, Kansas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":218,"universityName":"Midwestern State University","program":"ALL Levels","universityLocation":"Wichita Falls, Texas, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":219,"universityName":"Missouri State University","program":"ALL Levels","universityLocation":"Springfield, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":220,"universityName":"Murray State University","program":"ALL Levels","universityLocation":"Murray, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":221,"universityName":"Saginaw Valley State University","program":"ALL Levels","universityLocation":"University Center, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":222,"universityName":"Weber State University","program":"ALL Levels","universityLocation":"Ogden, Utah, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":223,"universityName":"Youngstown State University","program":"ALL Levels","universityLocation":"Youngstown, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":224,"universityName":"Ashland University","program":"ALL Levels","universityLocation":"Ashland, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":225,"universityName":"Campbellsville University","program":"ALL Levels","universityLocation":"Campbellsville, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":226,"universityName":"Capital University","program":"ALL Levels","universityLocation":"Columbus, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":227,"universityName":"Caroll University","program":"ALL Levels","universityLocation":"Waukesha, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":228,"universityName":"Chatham University","program":"ALL Levels","universityLocation":"Pittsburgh, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":229,"universityName":"Cleary University","program":"ALL Levels","universityLocation":"Howell, Michigan, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":230,"universityName":"Colorado Mesa University","program":"ALL Levels","universityLocation":"Grand Junction, Colorado, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":231,"universityName":"Hawaii Pacific University","program":"ALL Levels","universityLocation":"Honolulu, Hawaii, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":232,"universityName":"Husson University","program":"ALL Levels","universityLocation":"Bangor, Maine, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":233,"universityName":"Johnson & Wales University - Providence","program":"ALL Levels","universityLocation":"Providence, Rhode Island, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":234,"universityName":"Lakeland University","program":"ALL Levels","universityLocation":"Plymouth, Wisconsin, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":235,"universityName":"Lincoln University","program":"ALL Levels","universityLocation":"Jefferson City, Missouri, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":236,"universityName":"Lipscomb University","program":"ALL Levels","universityLocation":"Nashville, Tennessee, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":237,"universityName":"Longwood University","program":"ALL Levels","universityLocation":"Farmville, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":238,"universityName":"Luoisiana Tech University","program":"ALL Levels","universityLocation":"Ruston, Louisiana, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":239,"universityName":"Marshall University","program":"ALL Levels","universityLocation":"Huntington, West Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":240,"universityName":"Millesville University","program":"ALL Levels","universityLocation":"Millersville, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":241,"universityName":"Mount St. Mary's University","program":"ALL Levels","universityLocation":"Emmitsburg, Maryland, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":242,"universityName":"Nebraska Wesleyan University","program":"ALL Levels","universityLocation":"Lincoln, Nebraska, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":243,"universityName":"Northern Kentucky University","program":"ALL Levels","universityLocation":"Highland Heights, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":244,"universityName":"Oklahoma City University","program":"ALL Levels","universityLocation":"Oklahoma City, Oklahoma, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":245,"universityName":"Radford University","program":"ALL Levels","universityLocation":"Radford, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":246,"universityName":"Saint Francis University","program":"ALL Levels","universityLocation":"Loretto, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":247,"universityName":"Seton Hill University","program":"ALL Levels","universityLocation":"Greensburg, Pennsylvania, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":248,"universityName":"Southern Utah University","program":"ALL Levels","universityLocation":"Cedar City, Utah, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":249,"universityName":"Utah Tech University","program":"ALL Levels","universityLocation":"St. George, Utah, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":250,"universityName":"Virginia Wesleyan University","program":"ALL Levels","universityLocation":"Virginia Beach, Virginia, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":251,"universityName":"Walsh University","program":"ALL Levels","universityLocation":"North Canton, Ohio, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":252,"universityName":"Westcliff University - California","program":"ALL Levels","universityLocation":"Irvine, California, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":253,"universityName":"Western Kentucky University","program":"ALL Levels","universityLocation":"Bowling Green, Kentucky, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":254,"universityName":"Western Oregon University","program":"ALL Levels","universityLocation":"Monmouth, Oregon, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":255,"universityName":"Wilmington University","program":"ALL Levels","universityLocation":"New Castle, Delaware, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":256,"universityName":"Broward College","program":"ALL Levels","universityLocation":"Fort Lauderdale, Florida, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":257,"universityName":"New England Institute of Technology","program":"ALL Levels","universityLocation":"East Greenwich, Rhode Island, USA","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}],"uk":[{"slNo":1,"universityName":"University College London (Russell Group)","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"The University of Edinburgh (Russell Group)","program":"ALL Levels","universityLocation":"Edinburgh, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"The University of Manchester (Russell Group)","program":"ALL Levels","universityLocation":"Manchester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"King's College London (Russell Group)","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"University of Bristol (Russell Group)","program":"ALL Levels","universityLocation":"Bristol, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"University of Warwick (Russell Group)","program":"ALL Levels","universityLocation":"Coventry, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"University of Birmingham (Russell Group)","program":"ALL Levels","universityLocation":"Birmingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"University of Leeds (Russell Group)","program":"ALL Levels","universityLocation":"Leeds, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"University of Southampton (Russell Group)","program":"ALL Levels","universityLocation":"Southampton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"Durham University (Russell Group)","program":"ALL Levels","universityLocation":"Durham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"The University of Sheffield (Russell Group)","program":"ALL Levels","universityLocation":"Sheffield, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"The University of Nottingham (Russell Group)","program":"ALL Levels","universityLocation":"Nottingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"Queen Mary, University of London (Russell Group)","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"Newcastle University (Russell Group)","program":"ALL Levels","universityLocation":"Newcastle upon Tyne, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"Lancaster University","program":"ALL Levels","universityLocation":"Lancaster, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"University of Liverpool (Russell Group)","program":"ALL Levels","universityLocation":"Liverpool, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"University of Exeter (Russell Group)","program":"ALL Levels","universityLocation":"Exeter, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"University of Reading","program":"ALL Levels","universityLocation":"Reading, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"University of York (Russell Group)","program":"ALL Levels","universityLocation":"York, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Cardiff University (Russell Group)","program":"ALL Levels","universityLocation":"Cardiff, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"Queens University Belfast (Russell Group)","program":"ALL Levels","universityLocation":"Belfast, Northern Ireland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"Loughborough University (Main Campus)","program":"ALL Levels","universityLocation":"Loughborough, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"Loughborough University","program":"ALL Levels","universityLocation":"Loughborough, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"University of Aberdeen","program":"ALL Levels","universityLocation":"Aberdeen, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"University of Sussex","program":"ALL Levels","universityLocation":"Brighton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"Heriot Watt University","program":"ALL Levels","universityLocation":"Edinburgh, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"University of Strathclyde","program":"ALL Levels","universityLocation":"Glasgow, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"University of Surrey","program":"ALL Levels","universityLocation":"Guildford, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"University of Leicester","program":"ALL Levels","universityLocation":"Leicester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"Swansea University","program":"ALL Levels","universityLocation":"Swansea, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"University of East Anglia","program":"ALL Levels","universityLocation":"Norwich, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"Brunel (University of London)","program":"ALL Levels","universityLocation":"Uxbridge, London, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"City (University of London)","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"University of Kent","program":"ALL Levels","universityLocation":"Canterbury, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":35,"universityName":"Birbeck University of London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":36,"universityName":"University of Dundee","program":"ALL Levels","universityLocation":"Dundee, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":37,"universityName":"Oxford Brookes University","program":"ALL Levels","universityLocation":"Oxford, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":38,"universityName":"Aston University","program":"ALL Levels","universityLocation":"Birmingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":39,"universityName":"University of Essex","program":"ALL Levels","universityLocation":"Colchester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":40,"universityName":"Royal Holloway, University of London","program":"ALL Levels","universityLocation":"Egham, Surrey, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":41,"universityName":"University of Stirling","program":"ALL Levels","universityLocation":"Stirling, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":42,"universityName":"University of Huddersfield","program":"ALL Levels","universityLocation":"Huddersfield, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":43,"universityName":"SOAS (University of London)","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":44,"universityName":"Ulster University","program":"ALL Levels","universityLocation":"Belfast / Coleraine, Northern Ireland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":45,"universityName":"Coventry University","program":"ALL Levels","universityLocation":"Coventry, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":46,"universityName":"Northumbria University","program":"ALL Levels","universityLocation":"Newcastle upon Tyne, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":47,"universityName":"Northumbira University","program":"ALL Levels","universityLocation":"Newcastle upon Tyne, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":48,"universityName":"Northumbira University - London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":49,"universityName":"Northumbira University - London Campus","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":50,"universityName":"University of Plymouth","program":"ALL Levels","universityLocation":"Plymouth, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":51,"universityName":"University of Portsmouth","program":"ALL Levels","universityLocation":"Portsmouth, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":52,"universityName":"Goldsmiths, University of London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":53,"universityName":"Nottingham Trent University","program":"ALL Levels","universityLocation":"Nottingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":54,"universityName":"University of Bradford","program":"ALL Levels","universityLocation":"Bradford, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":55,"universityName":"Manchester Metropolitan University","program":"ALL Levels","universityLocation":"Manchester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":56,"universityName":"Middlesex University","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":57,"universityName":"Anglia Ruskin University","program":"ALL Levels","universityLocation":"Cambridge / Chelmsford, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":58,"universityName":"Bournemouth University","program":"ALL Levels","universityLocation":"Bournemouth, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":59,"universityName":"University of Greenwich","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":60,"universityName":"University of Hull","program":"ALL Levels","universityLocation":"Hull, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":61,"universityName":"Liverpool John Moores University","program":"ALL Levels","universityLocation":"Liverpool, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":62,"universityName":"University of Brighton","program":"ALL Levels","universityLocation":"Brighton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":63,"universityName":"University of the West of England","program":"ALL Levels","universityLocation":"Bristol, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":64,"universityName":"University of Hertfordshire","program":"ALL Levels","universityLocation":"Hatfield, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":65,"universityName":"De Monfort University","program":"ALL Levels","universityLocation":"Leicester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":66,"universityName":"University of Salford","program":"ALL Levels","universityLocation":"Salford, Greater Manchester, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":67,"universityName":"Keele University","program":"ALL Levels","universityLocation":"Keele, Staffordshire, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":68,"universityName":"Sheffield Hallam University","program":"ALL Levels","universityLocation":"Sheffield, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":69,"universityName":"University of East London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":70,"universityName":"University of Central Lancashire","program":"ALL Levels","universityLocation":"Preston, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":71,"universityName":"London South Bank University","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":72,"universityName":"Kingston University","program":"ALL Levels","universityLocation":"Kingston upon Thames, London, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":73,"universityName":"University of Westminster","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":74,"universityName":"University of Derby","program":"ALL Levels","universityLocation":"Derby, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":75,"universityName":"Edinburgh Napier University","program":"ALL Levels","universityLocation":"Edinburgh, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":76,"universityName":"Glasgow Caledonian University","program":"ALL Levels","universityLocation":"Glasgow, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":77,"universityName":"Robert Gordon University","program":"ALL Levels","universityLocation":"Aberdeen, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":78,"universityName":"Birmingham City University","program":"ALL Levels","universityLocation":"Birmingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":79,"universityName":"London Metropolitan University","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":80,"universityName":"University of West London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":81,"universityName":"Teesside University","program":"ALL Levels","universityLocation":"Middlesbrough, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":82,"universityName":"Leeds Beckett University","program":"ALL Levels","universityLocation":"Leeds, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":83,"universityName":"Aberystwyth University","program":"ALL Levels","universityLocation":"Aberystwyth, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":84,"universityName":"Bangor University","program":"ALL Levels","universityLocation":"Bangor, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":85,"universityName":"University of Lincoln","program":"ALL Levels","universityLocation":"Lincoln, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":86,"universityName":"University of Roehampton","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":87,"universityName":"University of Chester","program":"ALL Levels","universityLocation":"Chester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":88,"universityName":"University of Sunderland","program":"ALL Levels","universityLocation":"Sunderland, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":89,"universityName":"Canterbury Christ-Church University","program":"ALL Levels","universityLocation":"Canterbury, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":90,"universityName":"University of Bedfordshire","program":"ALL Levels","universityLocation":"Luton / Bedford, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":91,"universityName":"University of Northampton","program":"ALL Levels","universityLocation":"Northampton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":92,"universityName":"Cardiff Metropolitan University","program":"ALL Levels","universityLocation":"Cardiff, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":93,"universityName":"University of South Wales","program":"ALL Levels","universityLocation":"Pontypridd / Cardiff, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":94,"universityName":"University of Wolverhampton","program":"ALL Levels","universityLocation":"Wolverhampton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":95,"universityName":"Staffordshire University","program":"ALL Levels","universityLocation":"Stoke-on-Trent, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":96,"universityName":"University of Worcester","program":"ALL Levels","universityLocation":"Worcester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":97,"universityName":"University of Gloucestershire","program":"ALL Levels","universityLocation":"Cheltenham / Gloucester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":98,"universityName":"University of Winchester","program":"ALL Levels","universityLocation":"Winchester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":99,"universityName":"York St John University","program":"ALL Levels","universityLocation":"York, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":100,"universityName":"Edge Hill University","program":"ALL Levels","universityLocation":"Ormskirk, Lancashire, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":101,"universityName":"University of Chichester","program":"ALL Levels","universityLocation":"Chichester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":102,"universityName":"University of Bolton","program":"ALL Levels","universityLocation":"Bolton, Greater Manchester, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":103,"universityName":"University of Cumbria","program":"ALL Levels","universityLocation":"Carlisle / Lancaster, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":104,"universityName":"Bath Spa University","program":"ALL Levels","universityLocation":"Bath, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":105,"universityName":"Falmouth University","program":"ALL Levels","universityLocation":"Falmouth, Cornwall, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":106,"universityName":"University for the Creative Arts","program":"ALL Levels","universityLocation":"Farnham / Canterbury, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":107,"universityName":"Norwich Univesity of the Arts","program":"ALL Levels","universityLocation":"Norwich, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":108,"universityName":"Ravensbourne University London","program":"ALL Levels","universityLocation":"London, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":109,"universityName":"Solent University","program":"ALL Levels","universityLocation":"Southampton, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":110,"universityName":"University of Suffolk","program":"ALL Levels","universityLocation":"Ipswich, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":111,"universityName":"University of Buckingham","program":"ALL Levels","universityLocation":"Buckingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":112,"universityName":"Royal Agricultural University","program":"ALL Levels","universityLocation":"Cirencester, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":113,"universityName":"Liverpool Hope University","program":"ALL Levels","universityLocation":"Liverpool, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":114,"universityName":"St. Mary's University, Twickenham","program":"ALL Levels","universityLocation":"Twickenham, London, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":115,"universityName":"Queen Margaret University","program":"ALL Levels","universityLocation":"Edinburgh, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":116,"universityName":"University of the Highlands and Islands","program":"ALL Levels","universityLocation":"Inverness, Scotland, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":117,"universityName":"University of Wales Trinity St. David","program":"ALL Levels","universityLocation":"Carmarthen / Swansea, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":118,"universityName":"Wrexham Glyndwr University","program":"ALL Levels","universityLocation":"Wrexham, Wales, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":119,"universityName":"Leeds Trinity University","program":"ALL Levels","universityLocation":"Leeds, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":120,"universityName":"Bishop Grosseteste University","program":"ALL Levels","universityLocation":"Lincoln, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":121,"universityName":"University College Birmingham","program":"ALL Levels","universityLocation":"Birmingham, England, UK","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}],"australia":[{"slNo":1,"universityName":"University of New South Wales (UNSW) (Group of Eight)","program":"ALL Levels","universityLocation":"Sydney, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"The Australian National University (Group of Eight)","program":"ALL Levels","universityLocation":"Canberra, ACT, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"University of Queensland (Group of Eight)","program":"ALL Levels","universityLocation":"Brisbane, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"The University of West Australia (Group of Eight)","program":"ALL Levels","universityLocation":"Perth, Western Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"University of West Australia (Group of Eight)","program":"ALL Levels","universityLocation":"Perth, Western Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"University of Adelaide (Group of Eight)","program":"ALL Levels","universityLocation":"Adelaide, South Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"Royal Melbourne Institute of Technology (RMIT)","program":"ALL Levels","universityLocation":"Melbourne, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"University of Wollongong","program":"ALL Levels","universityLocation":"Wollongong, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"The University of Newcastle","program":"ALL Levels","universityLocation":"Newcastle, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"Deakin University","program":"ALL Levels","universityLocation":"Melbourne / Geelong, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"La Trobe University","program":"ALL Levels","universityLocation":"Melbourne, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"Griffith University","program":"ALL Levels","universityLocation":"Brisbane / Gold Coast, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"Swinburne University of Technology","program":"ALL Levels","universityLocation":"Melbourne, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"University of Tasmania","program":"ALL Levels","universityLocation":"Hobart / Launceston, Tasmania, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"Flinders University","program":"ALL Levels","universityLocation":"Adelaide, South Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"Western Sydney University","program":"ALL Levels","universityLocation":"Sydney, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"University of Southern Queensland","program":"ALL Levels","universityLocation":"Toowoomba, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"University of Canberra","program":"ALL Levels","universityLocation":"Canberra, ACT, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"University of Canberra - Sydney Hills","program":"ALL Levels","universityLocation":"Sydney, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Murdoch University","program":"ALL Levels","universityLocation":"Perth, Western Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"James Cook University","program":"ALL Levels","universityLocation":"Townsville / Cairns, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"Central Queensland University","program":"ALL Levels","universityLocation":"Rockhampton, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"Edith Cowan University","program":"ALL Levels","universityLocation":"Perth, Western Australia, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"Bond University","program":"ALL Levels","universityLocation":"Gold Coast, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"Charles Darwin University","program":"ALL Levels","universityLocation":"Darwin, Northern Territory, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"Southern Cross University","program":"ALL Levels","universityLocation":"Lismore / Gold Coast, NSW & QLD, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"Victoria University","program":"ALL Levels","universityLocation":"Melbourne, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"Federation University","program":"ALL Levels","universityLocation":"Ballarat, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"Charles Sturt University","program":"ALL Levels","universityLocation":"Bathurst / Wagga Wagga, NSW, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"Charles Sturt University - Melbourne","program":"ALL Levels","universityLocation":"Melbourne, Victoria, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"Charles Sturt University - Sydney","program":"ALL Levels","universityLocation":"Sydney, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"University of New England","program":"ALL Levels","universityLocation":"Armidale, New South Wales, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"University of the Sunshine Coast","program":"ALL Levels","universityLocation":"Sunshine Coast, Queensland, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"The University of Notre Dame Australia","program":"ALL Levels","universityLocation":"Fremantle / Sydney, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":35,"universityName":"Torrens University Australia","program":"ALL Levels","universityLocation":"Adelaide / Sydney / Melbourne, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":36,"universityName":"Kaplan Business School","program":"ALL Levels","universityLocation":"Sydney / Melbourne / Brisbane, Australia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}],"europe":[{"slNo":1,"universityName":"Trinity College Dublin","program":"ALL Levels","universityLocation":"Dublin, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"Uppsala University","program":"ALL Levels","universityLocation":"Uppsala, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"University College Dublin","program":"ALL Levels","universityLocation":"Dublin, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"University of Galway","program":"ALL Levels","universityLocation":"Galway, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"Lappeenranta University (LUT)","program":"ALL Levels","universityLocation":"Lappeenranta, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"University of Limerick","program":"ALL Levels","universityLocation":"Limerick, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"Tampere University","program":"ALL Levels","universityLocation":"Tampere, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"Dublin City University","program":"ALL Levels","universityLocation":"Dublin, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"University of Debrecen","program":"ALL Levels","universityLocation":"Debrecen, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"University of Zagreb","program":"ALL Levels","universityLocation":"Zagreb, Croatia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"University of Pecs","program":"ALL Levels","universityLocation":"Pécs, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"Maynooth University","program":"ALL Levels","universityLocation":"Maynooth, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"Technological University Dublin","program":"ALL Levels","universityLocation":"Dublin, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"Technology University Dublin","program":"ALL Levels","universityLocation":"Dublin, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"Linnaeus University","program":"ALL Levels","universityLocation":"Växjö / Kalmar, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"Corvinus University of Budapest","program":"ALL Levels","universityLocation":"Budapest, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"Obuda University","program":"ALL Levels","universityLocation":"Budapest, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"Skema Business School","program":"ALL Levels","universityLocation":"Paris / Lille / Sophia Antipolis, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"Audencia Business School","program":"ALL Levels","universityLocation":"Nantes, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Neoma Business School (France)","program":"ALL Levels","universityLocation":"Reims / Rouen / Paris, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"Halmstad University","program":"ALL Levels","universityLocation":"Halmstad, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"Jonkoping University","program":"ALL Levels","universityLocation":"Jönköping, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"University of Szczecin","program":"ALL Levels","universityLocation":"Szczecin, Poland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"University of Sopron","program":"ALL Levels","universityLocation":"Sopron, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"International University of Applied Sciences","program":"ALL Levels","universityLocation":"Berlin / Bad Honnef, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"University of Skovde","program":"ALL Levels","universityLocation":"Skövde, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"Dalarna University","program":"ALL Levels","universityLocation":"Falun / Borlänge, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"Kristianstad University","program":"ALL Levels","universityLocation":"Kristianstad, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"Atlantic Technological University","program":"ALL Levels","universityLocation":"Galway / Sligo / Letterkenny, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"Atlantic Technological University Sligo","program":"ALL Levels","universityLocation":"Sligo, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"South East Technological University Carlow","program":"ALL Levels","universityLocation":"Carlow, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"Southeast Technological University Carlow","program":"ALL Levels","universityLocation":"Carlow, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"Technology University of the Shannon","program":"ALL Levels","universityLocation":"Athlone / Limerick, Ireland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"Metropolia University of Applied Sciences","program":"ALL Levels","universityLocation":"Helsinki, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":35,"universityName":"Arcada University of Applied Sciences","program":"ALL Levels","universityLocation":"Helsinki, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":36,"universityName":"Satakunta University of Applied Sciences","program":"ALL Levels","universityLocation":"Pori, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":37,"universityName":"Kaajani University of Applied Sciences","program":"ALL Levels","universityLocation":"Kajaani, Finland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":38,"universityName":"Universidad Europa (Spain)","program":"ALL Levels","universityLocation":"Madrid / Valencia, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":39,"universityName":"Universidad Católica San Antonio de Murcia (UCAM)","program":"ALL Levels","universityLocation":"Murcia, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":40,"universityName":"Universidad Católica San Antonio de Murcia (UCAM) (Spain)","program":"ALL Levels","universityLocation":"Murcia, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":41,"universityName":"Universidade Europeia","program":"ALL Levels","universityLocation":"Lisbon, Portugal","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":42,"universityName":"EBS University","program":"ALL Levels","universityLocation":"Oestrich-Winkel / Wiesbaden, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":43,"universityName":"SRH Berlin University of Applied Sciences","program":"ALL Levels","universityLocation":"Berlin, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":44,"universityName":"University of Europe for Applied Sciences","program":"ALL Levels","universityLocation":"Berlin / Potsdam / Hamburg, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":45,"universityName":"FOM University of Applied Sciences","program":"ALL Levels","universityLocation":"Essen / Berlin / Munich, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":46,"universityName":"FOM University of Applied Sciences for Economics & Management","program":"ALL Levels","universityLocation":"Essen / Berlin / Munich, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":47,"universityName":"PFH Private University of Applied Sciences","program":"ALL Levels","universityLocation":"Göttingen / Stade, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":48,"universityName":"CBS International Business School","program":"ALL Levels","universityLocation":"Cologne, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":49,"universityName":"EU Business School","program":"ALL Levels","universityLocation":"Munich / Barcelona / Geneva, Germany & Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":50,"universityName":"European University - Barcelona (Spain)","program":"ALL Levels","universityLocation":"Barcelona, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":51,"universityName":"EAE Business School (Spain)","program":"ALL Levels","universityLocation":"Madrid / Barcelona, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":52,"universityName":"ICN Business School","program":"ALL Levels","universityLocation":"Nancy / Paris / Berlin, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":53,"universityName":"GISMA Business School","program":"ALL Levels","universityLocation":"Potsdam / Berlin, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":54,"universityName":"Berlin School of Business & Innovation","program":"ALL Levels","universityLocation":"Berlin, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":55,"universityName":"Wittenborg University of Applied Sciences","program":"ALL Levels","universityLocation":"Apeldoorn, Netherlands","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":56,"universityName":"University West","program":"ALL Levels","universityLocation":"Trollhättan, Sweden","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":57,"universityName":"Vistula University","program":"ALL Levels","universityLocation":"Warsaw, Poland","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":58,"universityName":"John Von Neumann University","program":"ALL Levels","universityLocation":"Kecskemét, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":59,"universityName":"Budapest Metropolitan University","program":"ALL Levels","universityLocation":"Budapest, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":60,"universityName":"Kodolanyi Janos University","program":"ALL Levels","universityLocation":"Budapest / Székesfehérvár, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":61,"universityName":"University of Dunaujvaros","program":"ALL Levels","universityLocation":"Dunaújváros, Hungary","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":62,"universityName":"Anglo American University","program":"ALL Levels","universityLocation":"Prague, Czech Republic","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":63,"universityName":"Neapolis University Pafos","program":"ALL Levels","universityLocation":"Paphos, Cyprus","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":64,"universityName":"Le Cordon Bleu","program":"ALL Levels","universityLocation":"Paris, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":65,"universityName":"Instituto Europeo di Design (IED)","program":"ALL Levels","universityLocation":"Madrid / Barcelona / Milan, Spain & Italy","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":66,"universityName":"ESEI International Business School (Spain)","program":"ALL Levels","universityLocation":"Barcelona, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":67,"universityName":"Ostelea Tourism Management School (Spain)","program":"ALL Levels","universityLocation":"Madrid / Barcelona, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":68,"universityName":"International University SDI München","program":"ALL Levels","universityLocation":"Munich, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":69,"universityName":"International University SDI Munchen","program":"ALL Levels","universityLocation":"Munich, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":70,"universityName":"Stienbies School of Management & Innovation","program":"ALL Levels","universityLocation":"Berlin / Stuttgart, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":71,"universityName":"United Business Institute (UBI)","program":"ALL Levels","universityLocation":"Brussels, Belgium","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":72,"universityName":"College De Paris - Elfe (France)","program":"ALL Levels","universityLocation":"Paris, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":73,"universityName":"ISAM - International School of Agri Management (Spain)","program":"ALL Levels","universityLocation":"Almería, Spain","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":74,"universityName":"Vern University","program":"ALL Levels","universityLocation":"Zagreb, Croatia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":75,"universityName":"International European University","program":"ALL Levels","universityLocation":"Gzira, Malta","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":76,"universityName":"European Institute of Education","program":"ALL Levels","universityLocation":"Msida, Malta","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":77,"universityName":"IBA International Business Academy","program":"ALL Levels","universityLocation":"Kolding, Denmark","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":78,"universityName":"Eurasia Institute for International Education","program":"ALL Levels","universityLocation":"Berlin, Germany","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":79,"universityName":"Sports Management School","program":"ALL Levels","universityLocation":"Paris, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":80,"universityName":"Institut Culinare de France","program":"ALL Levels","universityLocation":"Bordeaux, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":81,"universityName":"IEFT - Tourism & Hospitality Management","program":"ALL Levels","universityLocation":"Paris, France","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}],"malaysia":[{"slNo":1,"universityName":"Monash University Malaysia","program":"ALL Levels","universityLocation":"Bandar Sunway, Subang Jaya, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":2,"universityName":"University of Nottingham Malaysia","program":"ALL Levels","universityLocation":"Semenyih, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":3,"universityName":"University of Southampton Malaysia","program":"ALL Levels","universityLocation":"Iskandar Puteri, Johor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":4,"universityName":"University of Wollongong Malaysia","program":"ALL Levels","universityLocation":"Shah Alam / George Town, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":5,"universityName":"Taylor's University","program":"ALL Levels","universityLocation":"Subang Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":6,"universityName":"UCSI University","program":"ALL Levels","universityLocation":"Cheras, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":7,"universityName":"Heriot-Watt University Malaysia","program":"ALL Levels","universityLocation":"Putrajaya, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":8,"universityName":"Sunway University","program":"ALL Levels","universityLocation":"Bandar Sunway, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":9,"universityName":"INTI International University","program":"ALL Levels","universityLocation":"Nilai, Negeri Sembilan, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":10,"universityName":"Universiti Tenaga Nasional (UNITEN)","program":"ALL Levels","universityLocation":"Kajang / Putrajaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":11,"universityName":"Asia Pacific University of Technology and Innovation (APU)","program":"ALL Levels","universityLocation":"Bukit Jalil, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":12,"universityName":"Lincoln University College","program":"ALL Levels","universityLocation":"Petaling Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":13,"universityName":"SEGi University","program":"ALL Levels","universityLocation":"Kota Damansara, Petaling Jaya, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":14,"universityName":"Multimedia University (MMU)","program":"ALL Levels","universityLocation":"Cyberjaya / Melaka, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":15,"universityName":"International Medical University (IMU)","program":"ALL Levels","universityLocation":"Bukit Jalil, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":16,"universityName":"University of Cyberjaya","program":"ALL Levels","universityLocation":"Cyberjaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":17,"universityName":"Universiti Teknikal Malaysia Melaka (UTeM)","program":"ALL Levels","universityLocation":"Durian Tunggal, Melaka, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":18,"universityName":"Universiti Kuala Lumpur (UniKL)","program":"ALL Levels","universityLocation":"Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":19,"universityName":"MAHSA University","program":"ALL Levels","universityLocation":"Bandar Saujana Putra, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":20,"universityName":"Tunku Abdul Rahman University of Management and Technology (TAR UMT)","program":"ALL Levels","universityLocation":"Setapak, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":21,"universityName":"Asia Metropolitan University (AMU)","program":"ALL Levels","universityLocation":"Johor Bahru / Cheras, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":22,"universityName":"Australian National Institute of Business and Technology (ANIBT)","program":"ALL Levels","universityLocation":"Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":23,"universityName":"City University","program":"ALL Levels","universityLocation":"Petaling Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":24,"universityName":"International College of Management (ICMS)","program":"ALL Levels","universityLocation":"Petaling Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":25,"universityName":"MILA University","program":"ALL Levels","universityLocation":"Nilai, Negeri Sembilan, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":26,"universityName":"Nilai University","program":"ALL Levels","universityLocation":"Nilai, Negeri Sembilan, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":27,"universityName":"University College MAIWP International (UCMI)","program":"ALL Levels","universityLocation":"Batu Muda, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":28,"universityName":"University College of Aviation Malaysia (UNICAM)","program":"ALL Levels","universityLocation":"Dengkil, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":29,"universityName":"University Malaysia of Computer Science & Engineering (UNIMY)","program":"ALL Levels","universityLocation":"Petaling Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":30,"universityName":"Universiti Tun Abdul Razak (UniRazak)","program":"ALL Levels","universityLocation":"Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":31,"universityName":"UNITAR International University","program":"ALL Levels","universityLocation":"Kelana Jaya, Petaling Jaya, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":32,"universityName":"Universiti Poly-Tech Malaysia (UPTM)","program":"ALL Levels","universityLocation":"Cheras, Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":33,"universityName":"University of Malaya-Wales (UM-Wales)","program":"ALL Levels","universityLocation":"Kuala Lumpur, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."},{"slNo":34,"universityName":"Veritas University College","program":"ALL Levels","universityLocation":"Petaling Jaya, Selangor, Malaysia","internationalScholarship":"Varies by student eligibility and current semester university scholarship offers."}]},"DIRECTORY_COUNTRY_META":[{"slug":"canada","label":"Canada","locationLabel":"University Location"},{"slug":"usa","label":"USA","locationLabel":"University Location"},{"slug":"uk","label":"UK","locationLabel":"University Location"},{"slug":"australia","label":"Australia","locationLabel":"University Location"},{"slug":"europe","label":"Europe","locationLabel":"University Location"},{"slug":"malaysia","label":"Malaysia","locationLabel":"University Location"}]};

  const ICONS = {
    checkCyan:
      '<svg class="icon-inline text-cyan" style="margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    checkAmber:
      '<svg class="icon-inline text-amber" style="margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    award:
      '<svg class="icon-inline text-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    mapPin:
      '<svg class="icon-inline text-cyan" style="width:0.875rem;height:0.875rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    building:
      '<svg class="icon-inline text-amber" style="width:0.875rem;height:0.875rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    bookOpen:
      '<svg class="icon-inline text-cyan" style="width:0.875rem;height:0.875rem;margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    calendar:
      '<svg class="icon-inline text-cyan" style="width:0.875rem;height:0.875rem;margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    globe:
      '<svg class="icon-inline text-cyan" style="width:0.875rem;height:0.875rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    gradCap:
      '<svg class="icon-inline text-cyan" style="width:0.875rem;height:0.875rem;margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    square:
      '<svg class="icon-inline text-muted" style="margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>',
    checkSquare:
      '<svg class="icon-inline text-cyan" style="margin-top:0.15rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    menuBurger:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    menuClose:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQueryParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch {
      return null;
    }
  }

  function getInitials(name) {
    return String(name || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join('');
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  /* =========================================================
     1. Fixed World Map & Flight Network Canvas
     ========================================================= */
  function initFlightCanvas() {
    const canvas = document.getElementById('flight-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const COUNTRY_HUBS = [
      { id: 'canada', label: 'Canada', bx: 0.21, by: 0.31, labelOffsetX: 0, labelOffsetY: -16, tint: 'cyan', depth: 0.9, phase: 0.3 },
      { id: 'uk', label: 'UK', bx: 0.455, by: 0.28, labelOffsetX: -20, labelOffsetY: -14, tint: 'indigo', depth: 1.0, phase: 1.1 },
      { id: 'netherlands', label: 'Netherlands', bx: 0.495, by: 0.305, labelOffsetX: 16, labelOffsetY: -16, tint: 'cyan', depth: 1.05, phase: 2.0 },
      { id: 'germany', label: 'Germany', bx: 0.535, by: 0.355, labelOffsetX: 14, labelOffsetY: 16, tint: 'gold', depth: 1.1, phase: 2.8 },
      { id: 'malaysia', label: 'Malaysia', bx: 0.745, by: 0.585, labelOffsetX: -12, labelOffsetY: 18, tint: 'cyan', depth: 1.2, phase: 0.7 },
      { id: 'south-korea', label: 'South Korea', bx: 0.825, by: 0.36, labelOffsetX: 12, labelOffsetY: -15, tint: 'indigo', depth: 1.05, phase: 3.6 },
      { id: 'australia', label: 'Australia', bx: 0.845, by: 0.755, labelOffsetX: 0, labelOffsetY: 18, tint: 'gold', depth: 1.15, phase: 4.5 },
    ];

    const FLIGHT_ROUTES = [
      { from: 'malaysia', to: 'uk', curve: -0.24, durationSec: 11, delayRatio: 0.0, tint: 'cyan' },
      { from: 'malaysia', to: 'germany', curve: -0.21, durationSec: 10.5, delayRatio: 0.32, tint: 'gold' },
      { from: 'malaysia', to: 'australia', curve: 0.22, durationSec: 8.5, delayRatio: 0.58, tint: 'cyan' },
      { from: 'uk', to: 'canada', curve: -0.26, durationSec: 9.5, delayRatio: 0.18, tint: 'cyan' },
      { from: 'malaysia', to: 'south-korea', curve: -0.22, durationSec: 9.0, delayRatio: 0.72, tint: 'gold' },
      { from: 'netherlands', to: 'canada', curve: -0.22, durationSec: 10.0, delayRatio: 0.45, tint: 'cyan' },
      { from: 'germany', to: 'south-korea', curve: -0.25, durationSec: 11.5, delayRatio: 0.85, tint: 'gold' },
    ];

    const CONTINENT_POLYGONS = [
      [[0.08, 0.21], [0.18, 0.17], [0.29, 0.19], [0.33, 0.28], [0.29, 0.38], [0.24, 0.46], [0.21, 0.52], [0.16, 0.44], [0.12, 0.34]],
      [[0.24, 0.54], [0.31, 0.56], [0.36, 0.64], [0.33, 0.76], [0.28, 0.88], [0.24, 0.77], [0.22, 0.62]],
      [[0.44, 0.22], [0.52, 0.19], [0.59, 0.23], [0.6, 0.34], [0.54, 0.4], [0.46, 0.39], [0.44, 0.31]],
      [[0.45, 0.43], [0.55, 0.43], [0.61, 0.52], [0.58, 0.68], [0.52, 0.79], [0.47, 0.67], [0.43, 0.53]],
      [[0.6, 0.2], [0.74, 0.18], [0.88, 0.23], [0.91, 0.34], [0.84, 0.45], [0.77, 0.59], [0.68, 0.56], [0.61, 0.44]],
      [[0.78, 0.69], [0.89, 0.68], [0.92, 0.78], [0.85, 0.84], [0.77, 0.79]],
    ];

    function pointInPolygon(x, y, poly) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i][0];
        const yi = poly[i][1];
        const xj = poly[j][0];
        const yj = poly[j][1];
        const intersect =
          yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    }

    const WORLD_MAP_DOTS = [];
    for (let gx = 0.06; gx <= 0.94; gx += 0.0165) {
      for (let gy = 0.14; gy <= 0.9; gy += 0.025) {
        if (CONTINENT_POLYGONS.some(function (poly) { return pointInPolygon(gx, gy, poly); })) {
          WORLD_MAP_DOTS.push([gx, gy]);
        }
      }
    }

    const TINT_RGB = {
      cyan: '6, 182, 212',
      indigo: '79, 70, 229',
      gold: '245, 158, 11',
    };

    const reduced = prefersReducedMotion();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let smoothX = 0;
    let smoothY = 0;
    const pointer = { x: 0, y: 0, active: false };
    const landingRipples = {};
    COUNTRY_HUBS.forEach(function (hub) {
      landingRipples[hub.id] = 0;
    });

    function drawRoundedRect(x, y, w, h, r) {
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, w, h, r);
        return;
      }
      const radius = Math.min(r, w / 2, h / 2);
      ctx.moveTo(x + radius, y);
      ctx.arcTo(x + w, y, x + w, y + h, radius);
      ctx.arcTo(x + w, y + h, x, y + h, radius);
      ctx.arcTo(x, y + h, x, y, radius);
      ctx.arcTo(x, y, x + w, y, radius);
      ctx.closePath();
    }

    function updateSize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    updateSize();

    window.addEventListener('resize', function () {
      updateSize();
      if (reduced) drawFrame(0);
    });

    window.addEventListener(
      'pointermove',
      function (e) {
        if (!width || !height) return;
        pointer.x = (e.clientX / width) * 2 - 1;
        pointer.y = (e.clientY / height) * 2 - 1;
        pointer.active = true;
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', function () {
      pointer.active = false;
    });

    function drawMinimalistAirplane(x, y, angle, tint, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 14);
      glow.addColorStop(
        0,
        tint === 'gold' ? 'rgba(251, 191, 36, 0.55)' : 'rgba(103, 232, 249, 0.55)'
      );
      glow.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-4.5, -5.8);
      ctx.lineTo(-2.2, -0.8);
      ctx.lineTo(-7.2, -2.5);
      ctx.lineTo(-5.8, 0);
      ctx.lineTo(-7.2, 2.5);
      ctx.lineTo(-2.2, 0.8);
      ctx.lineTo(-4.5, 5.8);
      ctx.closePath();

      ctx.fillStyle = tint === 'gold' ? '#FDE68A' : '#ECFEFF';
      ctx.shadowColor = tint === 'gold' ? '#F59E0B' : '#06B6D4';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(timestamp) {
      if (!width || !height) return;
      const t = timestamp * 0.001;

      const targetX = pointer.active ? pointer.x : 0;
      const targetY = pointer.active ? pointer.y : 0;
      smoothX += (targetX - smoothX) * 0.055;
      smoothY += (targetY - smoothY) * 0.055;

      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const mapShiftX = smoothX * (isCompact ? 8 : 18);
      const mapShiftY = smoothY * (isCompact ? 6 : 13);

      // 1. Cartographic Grid
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
      ctx.lineWidth = 1;
      for (let lat = 0.2; lat <= 0.8; lat += 0.15) {
        const y = lat * height + mapShiftY * 0.45;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let lon = 0.15; lon <= 0.85; lon += 0.14) {
        const x = lon * width + mapShiftX * 0.45;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Continent Wireframes + Dotted Landmass
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let pIdx = 0; pIdx < CONTINENT_POLYGONS.length; pIdx++) {
        const poly = CONTINENT_POLYGONS[pIdx];
        ctx.beginPath();
        for (let i = 0; i < poly.length; i++) {
          const px = poly[i][0] * width + mapShiftX * 0.6;
          const py = poly[i][1] * height + mapShiftY * 0.6;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      const dotRadius = isCompact ? 0.9 : 1.15;
      for (let i = 0; i < WORLD_MAP_DOTS.length; i++) {
        const dot = WORLD_MAP_DOTS[i];
        const px = dot[0] * width + mapShiftX * 0.6;
        const py = dot[1] * height + mapShiftY * 0.6;
        ctx.fillRect(px - dotRadius * 0.5, py - dotRadius * 0.5, dotRadius, dotRadius);
      }
      ctx.restore();

      const hubPositions = {};
      COUNTRY_HUBS.forEach(function (hub) {
        const baseX = isCompact ? 0.05 + hub.bx * 0.9 : hub.bx;
        const baseY = isCompact ? 0.1 + hub.by * 0.8 : hub.by;
        hubPositions[hub.id] = {
          x: baseX * width + smoothX * 22 * hub.depth,
          y: baseY * height + smoothY * 15 * hub.depth,
          hub: hub,
        };
        landingRipples[hub.id] = Math.max(0, (landingRipples[hub.id] || 0) - 0.016);
      });

      const cursorPxX = (0.5 + smoothX * 0.5) * width;
      const cursorPxY = (0.5 + smoothY * 0.5) * height;

      // 3. Curved Flight Arcs & Planes
      for (let i = 0; i < FLIGHT_ROUTES.length; i++) {
        const route = FLIGHT_ROUTES[i];
        const start = hubPositions[route.from];
        const end = hubPositions[route.to];
        if (!start || !end) continue;

        const mx = (start.x + end.x) * 0.5;
        const my = (start.y + end.y) * 0.5;
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const cx = mx - dy * route.curve;
        const cy = my + dx * route.curve;

        let proximity = 0;
        if (pointer.active) {
          const dist = Math.hypot(cursorPxX - mx, cursorPxY - my);
          proximity = Math.max(0, 1 - dist / 280);
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.quadraticCurveTo(cx, cy, end.x, end.y);
        ctx.setLineDash([3, 7]);
        ctx.lineDashOffset = -t * 14;
        ctx.lineWidth = 1 + proximity * 0.5;
        ctx.strokeStyle =
          route.tint === 'gold'
            ? 'rgba(245, 158, 11, ' + (0.14 + proximity * 0.2) + ')'
            : 'rgba(6, 182, 212, ' + (0.15 + proximity * 0.22) + ')';
        ctx.stroke();
        ctx.restore();

        const rawPhase = ((t / route.durationSec) + route.delayRatio) % 1;
        const flightActiveRatio = 0.86;

        if (rawPhase <= flightActiveRatio) {
          const p = rawPhase / flightActiveRatio;
          const tailStart = Math.max(0, p - 0.24);
          const steps = 16;
          const tailPts = [];
          for (let s = 0; s <= steps; s++) {
            const u = tailStart + ((p - tailStart) * s) / steps;
            const invU = 1 - u;
            tailPts.push({
              x: invU * invU * start.x + 2 * invU * u * cx + u * u * end.x,
              y: invU * invU * start.y + 2 * invU * u * cy + u * u * end.y,
            });
          }

          if (tailPts.length >= 2) {
            const headPt = tailPts[tailPts.length - 1];
            const backPt = tailPts[0];
            const trailGrad = ctx.createLinearGradient(
              backPt.x,
              backPt.y,
              headPt.x,
              headPt.y
            );
            trailGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
            trailGrad.addColorStop(0.55, 'rgba(6, 182, 212, 0.55)');
            trailGrad.addColorStop(1, 'rgba(245, 158, 11, 0.92)');

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tailPts[0].x, tailPts[0].y);
            for (let s = 1; s < tailPts.length; s++) {
              ctx.lineTo(tailPts[s].x, tailPts[s].y);
            }
            ctx.strokeStyle = trailGrad;
            ctx.lineWidth = 2.0 + proximity * 0.7;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.restore();
          }

          const invP = 1 - p;
          const px = invP * invP * start.x + 2 * invP * p * cx + p * p * end.x;
          const py = invP * invP * start.y + 2 * invP * p * cy + p * p * end.y;
          const tx = 2 * invP * (cx - start.x) + 2 * p * (end.x - cx);
          const ty = 2 * invP * (cy - start.y) + 2 * p * (end.y - cy);
          const angle = Math.atan2(ty, tx);

          if (p > 0.94) {
            landingRipples[route.to] = Math.max(
              landingRipples[route.to],
              1 - (p - 0.94) / 0.06
            );
          }

          drawMinimalistAirplane(px, py, angle, route.tint, isCompact ? 0.82 : 1.0);
        } else {
          const arrivalProgress =
            (rawPhase - flightActiveRatio) / (1 - flightActiveRatio);
          if (arrivalProgress < 0.75) {
            landingRipples[route.to] = Math.max(
              landingRipples[route.to],
              1 - arrivalProgress / 0.75
            );
          }
        }
      }

      // 4. Hub Pins + Floating Labels
      ctx.save();
      ctx.font = (isCompact ? 10 : 11) + 'px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';
      ctx.textBaseline = 'middle';

      COUNTRY_HUBS.forEach(function (hub) {
        const pos = hubPositions[hub.id];
        if (!pos) return;
        const x = pos.x;
        const y = pos.y;
        const rgb = TINT_RGB[hub.tint];
        const beacon = 0.5 + 0.5 * Math.sin(t * 2.0 + hub.phase);
        const ripple = landingRipples[hub.id] || 0;

        const haloRadius = 18 + beacon * 6 + ripple * 14;
        const halo = ctx.createRadialGradient(x, y, 0, x, y, haloRadius);
        halo.addColorStop(0, 'rgba(' + rgb + ', ' + (0.42 + ripple * 0.35) + ')');
        halo.addColorStop(1, 'rgba(' + rgb + ', 0)');
        ctx.beginPath();
        ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        const radarRadius = 8 + ((t * 0.55 + hub.phase) % 1) * 18;
        const radarAlpha = (1 - ((t * 0.55 + hub.phase) % 1)) * 0.32;
        ctx.beginPath();
        ctx.arc(x, y, radarRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + rgb + ', ' + radarAlpha + ')';
        ctx.lineWidth = 1;
        ctx.stroke();

        if (ripple > 0.02) {
          const arrivalRing = 10 + (1 - ripple) * 28;
          ctx.beginPath();
          ctx.arc(x, y, arrivalRing, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(103, 232, 249, ' + ripple * 0.72 + ')';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x, y, 3.6 + ripple * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        const labelX = x + hub.labelOffsetX;
        const labelY = y + hub.labelOffsetY;
        const textWidth = ctx.measureText(hub.label).width;
        const boxW = textWidth + 14;
        const boxH = isCompact ? 18 : 20;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(labelX, labelY);
        ctx.strokeStyle = 'rgba(' + rgb + ', 0.32)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.fillStyle = 'rgba(11, 17, 32, 0.72)';
        ctx.strokeStyle = 'rgba(' + rgb + ', ' + (0.28 + ripple * 0.45) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawRoundedRect(labelX - boxW / 2, labelY - boxH / 2, boxW, boxH, 5);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = ripple > 0.2 ? '#A5F3FC' : 'rgba(226, 232, 240, 0.88)';
        ctx.fillText(hub.label, labelX, labelY + 0.5);
      });
      ctx.restore();
    }

    if (reduced) {
      drawFrame(0);
    } else {
      const loop = function (ts) {
        if (!document.hidden) {
          drawFrame(ts);
        }
        window.requestAnimationFrame(loop);
      };
      window.requestAnimationFrame(loop);
    }
  }

  /* =========================================================
     2. Global Shell, Mobile Drawer, Progress Bar, Reveal, Counters, Spotlights
     ========================================================= */
  let revealObserver = null;

  function observeReveals(root) {
    const scope = root || document;
    const nodes = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!nodes.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
      );
    }

    nodes.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function animateCounterEl(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const raw = (el.dataset.value || el.textContent || '').trim();
    const match = raw.match(/^([^\d]*?)([\d,]+)(.*)$/);
    if (!match) {
      el.textContent = raw;
      return;
    }
    const prefix = match[1];
    const target = Number(match[2].replace(/,/g, ''));
    const suffix = match[3];
    const hadCommas = match[2].indexOf(',') !== -1;

    if (!Number.isFinite(target) || prefersReducedMotion()) {
      el.textContent = raw;
      return;
    }

    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      const formatted = hadCommas ? current.toLocaleString('en-US') : String(current);
      el.textContent = prefix + formatted + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }

    window.requestAnimationFrame(step);
  }

  let counterObserver = null;
  function initCounters(root) {
    const scope = root || document;
    const els = scope.querySelectorAll('.counter[data-value]');
    if (!els.length) return;

    els.forEach(function (el) {
      if (el.dataset.counted === 'true') return;
      if (
        el.dataset.immediate === 'true' ||
        prefersReducedMotion() ||
        typeof IntersectionObserver === 'undefined'
      ) {
        animateCounterEl(el);
        return;
      }
      if (!counterObserver) {
        counterObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                animateCounterEl(entry.target);
                counterObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
      }
      counterObserver.observe(el);
    });
  }

  function initShell() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(Math.max(2027, new Date().getFullYear()));
    }

    // Mobile Drawer
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggleBtn && drawer) {
      function setDrawerOpen(open) {
        if (open) {
          drawer.hidden = false;
          drawer.classList.add('is-open');
          toggleBtn.setAttribute('aria-expanded', 'true');
          toggleBtn.setAttribute('aria-label', 'Close navigation menu');
          toggleBtn.innerHTML = ICONS.menuClose;
        } else {
          drawer.hidden = true;
          drawer.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.setAttribute('aria-label', 'Open navigation menu');
          toggleBtn.innerHTML = ICONS.menuBurger;
        }
      }

      toggleBtn.addEventListener('click', function () {
        const isOpen = drawer.classList.contains('is-open');
        setDrawerOpen(!isOpen);
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setDrawerOpen(false);
        });
      });

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawerOpen(false);
          toggleBtn.focus();
        }
      });

      document.addEventListener('click', function (e) {
        if (!drawer.classList.contains('is-open')) return;
        const header = toggleBtn.closest('.site-header');
        if (header && e.target instanceof Node && !header.contains(e.target)) {
          setDrawerOpen(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024 && drawer.classList.contains('is-open')) {
          setDrawerOpen(false);
        }
      });
    }

    // Scroll Progress Bar
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      function updateScrollBar() {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        progressBar.style.transform = 'scaleX(' + progress + ')';
      }
      updateScrollBar();
      window.addEventListener('scroll', updateScrollBar, { passive: true });
      window.addEventListener('resize', updateScrollBar, { passive: true });
    }

    // Radial Spotlight Mouse Tracking via delegation
    document.addEventListener(
      'mousemove',
      function (e) {
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        const card = target.closest('.spotlight-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', e.clientX - rect.left + 'px');
        card.style.setProperty('--spot-y', e.clientY - rect.top + 'px');
      },
      { passive: true }
    );

    // Resilient global image fallback for any missing content photo
    document.addEventListener(
      'error',
      function (e) {
        const img = e.target;
        if (!img || img.tagName !== 'IMG') return;
        if (img.dataset.fallbackApplied === 'true') return;
        if (img.dataset.testimonialId) {
          // Handled specifically in testimonial card rendering
          return;
        }
        img.dataset.fallbackApplied = 'true';
        if (GEX_DATA.PHOTO_FALLBACK_SRC && !img.src.endsWith('campus-fallback.jpg')) {
          img.src = GEX_DATA.PHOTO_FALLBACK_SRC;
        }
      },
      true
    );
  }

  /* =========================================================
     3. Home Page Controller
     ========================================================= */
  function initHomePage() {
    const corridors = [
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'europe', label: 'Europe' },
      { id: 'uk', label: 'UK' },
      { id: 'canada', label: 'Canada' },
      { id: 'australia', label: 'Australia' },
      { id: 'usa', label: 'USA' },
    ];

    const btnContainer = document.getElementById('hero-corridor-buttons');
    const corridorLink = document.getElementById('hero-corridor-link');
    const corridorLinkLabel = document.getElementById('hero-corridor-link-label');
    const corridorIntakes = document.getElementById('hero-corridor-intakes');
    const corridorPsw = document.getElementById('hero-corridor-psw');
    const corridorImg = document.getElementById('hero-corridor-img');
    const corridorRegion = document.getElementById('hero-corridor-region');
    const corridorTitle = document.getElementById('hero-corridor-title');
    const corridorLevels = document.getElementById('hero-corridor-levels');

    let activeCorridor = 'malaysia';

    function renderCorridor() {
      const dest =
        GEX_DATA.STUDY_DESTINATIONS.find(function (d) {
          return d.id === activeCorridor;
        }) || GEX_DATA.STUDY_DESTINATIONS[0];

      if (btnContainer) {
        btnContainer.innerHTML = corridors
          .map(function (c) {
            const active = c.id === activeCorridor;
            return (
              '<button type="button" data-corridor="' +
              escapeHtml(c.id) +
              '" class="corridor-btn' +
              (active ? ' is-active' : '') +
              '" aria-pressed="' +
              active +
              '">' +
              escapeHtml(c.label) +
              '</button>'
            );
          })
          .join('');
      }

      if (corridorLink) {
        corridorLink.setAttribute(
          'href',
          './destinations.html?region=' + encodeURIComponent(dest.id)
        );
      }
      if (corridorLinkLabel) {
        corridorLinkLabel.textContent = 'Open ' + dest.regionLabel + ' Guide';
      }
      if (corridorIntakes) corridorIntakes.textContent = dest.intakeWindows;
      if (corridorPsw) corridorPsw.textContent = dest.postStudyWork;
      if (corridorImg) {
        corridorImg.src = dest.image;
        corridorImg.alt = dest.imageAlt;
      }
      if (corridorRegion) corridorRegion.textContent = dest.regionLabel;
      if (corridorTitle) corridorTitle.textContent = dest.title;
      if (corridorLevels) {
        corridorLevels.textContent = dest.levelsSupported.join(' · ');
      }
    }

    if (btnContainer) {
      btnContainer.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-corridor]');
        if (!btn) return;
        activeCorridor = btn.dataset.corridor || 'malaysia';
        renderCorridor();
      });
      renderCorridor();
    }

    // Alumni Spotlight Carousel
    const alumniList = GEX_DATA.STUDENT_STORIES || [];
    let spotlightIdx = 0;
    const spPrev = document.getElementById('spotlight-prev');
    const spNext = document.getElementById('spotlight-next');
    const spAvatar = document.getElementById('spotlight-avatar');
    const spName = document.getElementById('spotlight-name');
    const spUni = document.getElementById('spotlight-uni');
    const spMeta = document.getElementById('spotlight-meta');

    function renderSpotlight() {
      if (!alumniList.length) return;
      const item = alumniList[spotlightIdx % alumniList.length];
      if (spAvatar) {
        if (item.portraitImage) {
          spAvatar.innerHTML =
            '<img src="' +
            escapeHtml(item.portraitImage) +
            '" alt="' +
            escapeHtml(item.studentName) +
            '" />';
        } else {
          spAvatar.innerHTML =
            '<span class="font-display text-xs font-bold text-cyan">' +
            escapeHtml(getInitials(item.studentName)) +
            '</span>';
        }
      }
      if (spName) spName.textContent = item.studentName;
      if (spUni) spUni.textContent = item.university;
      if (spMeta) {
        spMeta.textContent =
          item.destinationLabel +
          (item.outcomeMetric ? ' \u00B7 ' + item.outcomeMetric : '');
      }
    }

    if (spPrev && spNext && alumniList.length > 0) {
      spPrev.addEventListener('click', function () {
        spotlightIdx = (spotlightIdx - 1 + alumniList.length) % alumniList.length;
        renderSpotlight();
      });
      spNext.addEventListener('click', function () {
        spotlightIdx = (spotlightIdx + 1) % alumniList.length;
        renderSpotlight();
      });
      renderSpotlight();
      if (!prefersReducedMotion()) {
        window.setInterval(function () {
          spotlightIdx = (spotlightIdx + 1) % alumniList.length;
          renderSpotlight();
        }, 6500);
      }
    }

    // Interactive Study Abroad Pathfinder
    const LEVEL_OPTIONS = ['Foundation', 'Diploma', 'Undergraduate', 'Masters'];
    const GOAL_OPTIONS = [
      { id: 'affordable', label: 'Tuition Value & Public EU', hint: 'Cost-effective pathways' },
      { id: 'fast-visa', label: 'Streamlined Visa & Pathway', hint: 'Rapid intake turnaround' },
      { id: 'post-study', label: 'Post-Study Work & Settlement', hint: '2–4 yr work permits' },
      { id: 'scholarships', label: 'Merit & Gov Scholarships', hint: 'Fellowships & tuition waivers' },
    ];
    const REGION_OPTIONS = [
      { id: 'any', label: 'Recommend Best Fit' },
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'europe', label: 'Europe' },
      { id: 'uk', label: 'United Kingdom' },
      { id: 'canada', label: 'Canada' },
      { id: 'australia', label: 'Australia' },
    ];

    let pfLevel = 'Undergraduate';
    let pfGoal = 'scholarships';
    let pfRegion = 'any';

    const pfLevelsEl = document.getElementById('pf-levels');
    const pfGoalsEl = document.getElementById('pf-goals');
    const pfRegionsEl = document.getElementById('pf-regions');

    function resolveRecommendedRegion(level, goal, preferred) {
      if (preferred !== 'any') {
        if ((level === 'Foundation' || level === 'Diploma') && preferred !== 'malaysia') {
          return 'malaysia';
        }
        return preferred;
      }
      if (level === 'Foundation' || level === 'Diploma') return 'malaysia';
      switch (goal) {
        case 'affordable':
          return 'europe';
        case 'fast-visa':
          return 'malaysia';
        case 'post-study':
          return 'canada';
        default:
          return level === 'Masters' ? 'uk' : 'australia';
      }
    }

    function renderPathfinder() {
      if (pfLevelsEl) {
        pfLevelsEl.innerHTML = LEVEL_OPTIONS.map(function (opt) {
          const active = pfLevel === opt;
          return (
            '<button type="button" data-pf-level="' +
            escapeHtml(opt) +
            '" aria-pressed="' +
            active +
            '" class="corridor-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(opt) +
            '</button>'
          );
        }).join('');
      }

      if (pfGoalsEl) {
        pfGoalsEl.innerHTML = GOAL_OPTIONS.map(function (g) {
          const active = pfGoal === g.id;
          return (
            '<button type="button" data-pf-goal="' +
            escapeHtml(g.id) +
            '" aria-pressed="' +
            active +
            '" class="goal-option-btn' +
            (active ? ' is-active' : '') +
            '">' +
            '<span class="text-xs font-semibold">' +
            escapeHtml(g.label) +
            '</span>' +
            '<span class="text-xs text-muted">' +
            escapeHtml(g.hint) +
            '</span></button>'
          );
        }).join('');
      }

      if (pfRegionsEl) {
        pfRegionsEl.innerHTML = REGION_OPTIONS.map(function (r) {
          const active = pfRegion === r.id;
          return (
            '<button type="button" data-pf-region="' +
            escapeHtml(r.id) +
            '" aria-pressed="' +
            active +
            '" class="corridor-btn filter-btn-amber' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(r.label) +
            '</button>'
          );
        }).join('');
      }

      const matchedSlug = resolveRecommendedRegion(pfLevel, pfGoal, pfRegion);
      const dest =
        GEX_DATA.STUDY_DESTINATIONS.find(function (d) {
          return d.id === matchedSlug;
        }) || GEX_DATA.STUDY_DESTINATIONS[0];
      const dirRows = GEX_DATA.DESTINATION_DIRECTORIES[matchedSlug] || [];
      const uniCount = dirRows.length || dest.partnerUniversities.length;

      const matchedPartners = GEX_DATA.OFFICIAL_PARTNERS.filter(function (p) {
        if (matchedSlug === 'europe') return p.region === 'europe';
        if (matchedSlug === 'canada') return p.destinationTarget === 'canada';
        if (matchedSlug === 'australia') return p.destinationTarget === 'australia';
        if (matchedSlug === 'malaysia') return p.destinationTarget === 'malaysia';
        return p.destinationTarget === 'canada' || p.region === 'europe';
      }).slice(0, 4);

      const matchedScholarships = GEX_DATA.GLOBAL_SCHOLARSHIPS.filter(function (sch) {
        const c = (sch.country || '').toLowerCase();
        if (!sch.levels || !sch.levels.includes(pfLevel)) return false;
        if (matchedSlug === 'malaysia') return c.includes('malaysia') || c === 'all';
        if (matchedSlug === 'uk') return c.includes('uk') || c.includes('scotland') || c === 'all';
        if (matchedSlug === 'canada') return c.includes('canada') || c === 'all';
        if (matchedSlug === 'australia') return c.includes('australia') || c === 'all';
        return (
          c.includes('europe') ||
          c.includes('germany') ||
          c.includes('sweden') ||
          c.includes('spain') ||
          c.includes('ireland') ||
          c === 'all'
        );
      });

      const showFallback =
        pfRegion !== 'any' &&
        pfRegion !== 'malaysia' &&
        (pfLevel === 'Foundation' || pfLevel === 'Diploma');

      const outCount = document.getElementById('pf-uni-count');
      const outTitle = document.getElementById('pf-out-title');
      const outTagline = document.getElementById('pf-out-tagline');
      const outFallback = document.getElementById('pf-fallback-note');
      const outIntakes = document.getElementById('pf-out-intakes');
      const outPsw = document.getElementById('pf-out-psw');
      const outSchCount = document.getElementById('pf-out-sch-count');
      const outTopSch = document.getElementById('pf-out-top-sch');
      const outPartners = document.getElementById('pf-out-partners');
      const exploreBtn = document.getElementById('pf-explore-btn');
      const exploreLabel = document.getElementById('pf-explore-label');

      if (outCount) outCount.textContent = uniCount + '+ Institutions';
      if (outTitle) outTitle.textContent = dest.regionLabel + ' · ' + pfLevel;
      if (outTagline) outTagline.textContent = dest.tagline;
      if (outFallback) outFallback.hidden = !showFallback;
      if (outIntakes) outIntakes.textContent = dest.intakeWindows;
      if (outPsw) outPsw.textContent = dest.postStudyWork;
      if (outSchCount) {
        outSchCount.textContent = matchedScholarships.length + ' Indexed Awards';
      }
      if (outTopSch) {
        const topAward =
          (matchedScholarships[0] && matchedScholarships[0].award) ||
          'Merit Bursary & Tuition Waiver';
        outTopSch.textContent = 'Top Funding Track: ' + topAward;
      }
      if (outPartners) {
        outPartners.innerHTML = matchedPartners
          .map(function (p) {
            return (
              '<li class="check-item" style="font-size:0.75rem;">' +
              ICONS.checkCyan +
              '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
              escapeHtml(p.name) +
              '</span></li>'
            );
          })
          .join('');
      }
      if (exploreBtn) {
        exploreBtn.setAttribute(
          'href',
          './destinations.html?region=' + encodeURIComponent(matchedSlug)
        );
      }
      if (exploreLabel) {
        exploreLabel.textContent = 'Explore ' + dest.regionLabel;
      }
    }

    if (pfLevelsEl) {
      pfLevelsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-pf-level]');
        if (!btn) return;
        pfLevel = btn.dataset.pfLevel;
        renderPathfinder();
      });
    }
    if (pfGoalsEl) {
      pfGoalsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-pf-goal]');
        if (!btn) return;
        pfGoal = btn.dataset.pfGoal;
        renderPathfinder();
      });
    }
    if (pfRegionsEl) {
      pfRegionsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-pf-region]');
        if (!btn) return;
        pfRegion = btn.dataset.pfRegion;
        renderPathfinder();
      });
    }
    renderPathfinder();

    // Partner Dual-Track Marquee
    const row1El = document.getElementById('partner-marquee-row1');
    const row2El = document.getElementById('partner-marquee-row2');
    if (row1El && row2El && Array.isArray(GEX_DATA.OFFICIAL_PARTNERS)) {
      const p1 = GEX_DATA.OFFICIAL_PARTNERS.slice(0, 13);
      const p2 = GEX_DATA.OFFICIAL_PARTNERS.slice(13);

      function buildMarqueeCards(items) {
        return items
          .concat(items)
          .map(function (partner, idx) {
            const isDup = idx >= items.length;
            return (
              '<a href="./partners.html" class="marquee-logo-card" title="' +
              escapeHtml(partner.name) +
              ' (' +
              escapeHtml(partner.country) +
              ')"' +
              (isDup ? ' tabindex="-1" aria-hidden="true"' : '') +
              '>' +
              '<img src="' +
              escapeHtml(partner.image) +
              '" alt="' +
              (isDup ? '' : escapeHtml(partner.name + ' official logo')) +
              '" loading="lazy" />' +
              '</a>'
            );
          })
          .join('');
      }

      row1El.innerHTML = buildMarqueeCards(p1);
      row2El.innerHTML = buildMarqueeCards(p2);
    }

    // 3-Stage Interactive Roadmap
    const WORKFLOW_STAGES = [
      {
        step: '01',
        duration: 'Within 48 Hours',
        title: 'Academic & Budget Diagnostic',
        detail:
          'Evaluate grades, IELTS or SAT scores, and annual budget within 48 hours to lock in realistic country and university targets with transparent tuition math.',
        checklist: [
          'Transcript & GPA equivalence review across target countries',
          'Tuition & living-cost comparison tailored to family budget',
          'Curated shortlist of 4–6 reach, match, and safe partner campuses',
        ],
      },
      {
        step: '02',
        duration: 'Weeks 1 – 4',
        title: 'Applications & Scholarship Filing',
        detail:
          'Prepare polished statements of purpose, verify academic credentials, and submit university admissions alongside eligible merit or government bursaries.',
        checklist: [
          'Structured Statement of Purpose & academic CV editing',
          'Direct university portal filing & admission offer follow-up',
          'Simultaneous Chevening, DAAD, Erasmus, or university bursary submission',
        ],
      },
      {
        step: '03',
        duration: 'Pre-Departure',
        title: 'Visa Compliance Audit & Arrival',
        detail:
          'Complete EMGS, UKVI CAS, German APS, or study-permit financial checks, credibility mock interviews, housing booking, and pre-departure briefing.',
        checklist: [
          'Two-tier line-by-line sponsor bank & affidavit compliance audit',
          '1-on-1 embassy & university credibility mock interviews',
          'Airport pickup coordination, student housing & local banking setup',
        ],
      },
    ];

    const stageTabsEl = document.getElementById('roadmap-stage-tabs');
    const stageKicker = document.getElementById('stage-kicker');
    const stageTitle = document.getElementById('stage-title');
    const stageDetail = document.getElementById('stage-detail');
    const stageChecklist = document.getElementById('stage-checklist');
    const stageCtaLabel = document.getElementById('stage-cta-label');
    let activeStageIdx = 0;

    function renderRoadmap() {
      const stage = WORKFLOW_STAGES[activeStageIdx] || WORKFLOW_STAGES[0];
      if (stageTabsEl) {
        stageTabsEl.innerHTML = WORKFLOW_STAGES.map(function (st, idx) {
          const active = idx === activeStageIdx;
          return (
            '<button type="button" data-stage-idx="' +
            idx +
            '" class="stage-btn' +
            (active ? ' is-active' : '') +
            '">' +
            '<div class="flex-between">' +
            '<span class="font-mono text-xs font-semibold tabular-nums ' +
            (active ? 'text-amber' : 'text-muted') +
            '">Stage ' +
            escapeHtml(st.step) +
            '</span>' +
            '<span class="text-xs font-semibold ' +
            (active ? 'text-cyan' : 'text-muted') +
            '">' +
            escapeHtml(st.duration) +
            '</span></div>' +
            '<p class="font-display font-bold text-white mt-2" style="font-size:1.1rem;">' +
            escapeHtml(st.title) +
            '</p></button>'
          );
        }).join('');
      }
      if (stageKicker) {
        stageKicker.textContent = 'Stage ' + stage.step + ' · ' + stage.duration;
      }
      if (stageTitle) stageTitle.textContent = stage.title;
      if (stageDetail) stageDetail.textContent = stage.detail;
      if (stageChecklist) {
        stageChecklist.innerHTML = stage.checklist
          .map(function (item) {
            return (
              '<li class="check-item">' +
              ICONS.checkCyan +
              '<span>' +
              escapeHtml(item) +
              '</span></li>'
            );
          })
          .join('');
      }
      if (stageCtaLabel) {
        stageCtaLabel.textContent =
          'Start Stage ' + stage.step + ' With an Advisor';
      }
    }

    if (stageTabsEl) {
      stageTabsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-stage-idx]');
        if (!btn) return;
        activeStageIdx = Number(btn.dataset.stageIdx) || 0;
        renderRoadmap();
      });
      renderRoadmap();
    }
  }

  /* =========================================================
     4. Destinations Page Controller
     ========================================================= */
  function initDestinationsPage() {
    const REGION_FILTERS = [
      { id: 'all', label: 'All Regions' },
      { id: 'canada', label: 'Canada' },
      { id: 'usa', label: 'USA' },
      { id: 'uk', label: 'UK' },
      { id: 'australia', label: 'Australia' },
      { id: 'europe', label: 'Europe' },
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'east-asia', label: 'Rest of World' },
    ];
    const LEVEL_FILTERS = ['All', 'Foundation', 'Diploma', 'Undergraduate', 'Masters'];
    const DIRECTORY_SLUGS = ['canada', 'usa', 'uk', 'australia', 'europe', 'malaysia'];
    const PAGE_SIZE = 15;

    const rawParam = (getQueryParam('region') || 'all').toLowerCase();
    const initialRegion = REGION_FILTERS.some(function (r) {
      return r.id === rawParam;
    })
      ? rawParam
      : 'all';

    let selectedRegion = initialRegion;
    let selectedLevel = 'All';
    let directorySlug = DIRECTORY_SLUGS.includes(initialRegion)
      ? initialRegion
      : 'canada';
    let directorySearch = '';
    let directoryPage = 1;
    let selectedEuropeCountry = 'All';
    let flagshipRegion = initialRegion;
    let flagshipSearch = '';
    let globalNetworkRegion = 'all';
    let globalNetworkSearch = '';
    let expandGlobalNetwork = false;
    let compareLeftId = 'malaysia';
    let compareRightId = 'europe';

    const destRegionFiltersEl = document.getElementById('dest-region-filters');
    const destLevelFiltersEl = document.getElementById('dest-level-filters');
    const compareLeftEl = document.getElementById('compare-left');
    const compareRightEl = document.getElementById('compare-right');
    const compareGridEl = document.getElementById('compare-grid');
    const cardsContainerEl = document.getElementById('destination-cards-container');

    const flagshipSearchEl = document.getElementById('flagship-search');
    const flagshipRegionFiltersEl = document.getElementById('flagship-region-filters');
    const flagshipGridEl = document.getElementById('flagship-grid');

    const dirHeadingEl = document.getElementById('university-directory-heading');
    const dirSearchEl = document.getElementById('dir-search');
    const dirCountryTabsEl = document.getElementById('dir-country-tabs');
    const dirActiveCountryNameEl = document.getElementById('dir-active-country-name');
    const dirProgramNoteEl = document.getElementById('dir-program-note');
    const dirLevelPillsEl = document.getElementById('dir-level-pills');
    const dirLocationColEl = document.getElementById('dir-location-col');
    const dirTbodyEl = document.getElementById('dir-tbody');
    const dirShowingEl = document.getElementById('dir-showing');
    const dirPrevBtnEl = document.getElementById('dir-prev-btn');
    const dirPageLabelEl = document.getElementById('dir-page-label');
    const dirNextBtnEl = document.getElementById('dir-next-btn');

    const rowPathsEl = document.getElementById('row-paths');
    const rowServicesEl = document.getElementById('row-services');
    const totalRosterCountEl = document.getElementById('total-roster-count');
    const rosterVisibleLabelEl = document.getElementById('roster-visible-label');
    const rosterExpandBtnEl = document.getElementById('roster-expand-btn');
    const rosterSearchEl = document.getElementById('roster-search');
    const rosterRegionFiltersEl = document.getElementById('roster-region-filters');
    const rosterGroupsContainerEl = document.getElementById('roster-groups-container');

    function renderTopFilters() {
      if (destRegionFiltersEl) {
        destRegionFiltersEl.innerHTML = REGION_FILTERS.map(function (f) {
          const active = selectedRegion === f.id;
          return (
            '<button type="button" data-dest-region="' +
            escapeHtml(f.id) +
            '" class="filter-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(f.label) +
            '</button>'
          );
        }).join('');
      }

      if (destLevelFiltersEl) {
        const visibleLevels =
          selectedRegion === 'all' || selectedRegion === 'malaysia'
            ? LEVEL_FILTERS
            : LEVEL_FILTERS.filter(function (l) {
                return l === 'All' || l === 'Undergraduate' || l === 'Masters';
              });

        destLevelFiltersEl.innerHTML = visibleLevels
          .map(function (lvl) {
            const active = selectedLevel === lvl;
            return (
              '<button type="button" data-dest-level="' +
              escapeHtml(lvl) +
              '" class="filter-btn' +
              (active ? ' is-active' : '') +
              '">' +
              escapeHtml(lvl === 'All' ? 'All Levels' : lvl) +
              '</button>'
            );
          })
          .join('');
      }
    }

    function renderComparator() {
      if (compareLeftEl && compareLeftEl.options.length === 0) {
        const optionsHtml = GEX_DATA.STUDY_DESTINATIONS.map(function (d) {
          return (
            '<option value="' +
            escapeHtml(d.id) +
            '">' +
            escapeHtml(d.regionLabel) +
            '</option>'
          );
        }).join('');
        compareLeftEl.innerHTML = optionsHtml;
        compareRightEl.innerHTML = optionsHtml;
        compareLeftEl.value = compareLeftId;
        compareRightEl.value = compareRightId;
      }

      if (!compareGridEl) return;
      compareGridEl.innerHTML = [compareLeftId, compareRightId]
        .map(function (destId) {
          const destItem =
            GEX_DATA.STUDY_DESTINATIONS.find(function (d) {
              return d.id === destId;
            }) || GEX_DATA.STUDY_DESTINATIONS[0];
          const dirRows = GEX_DATA.DESTINATION_DIRECTORIES[destItem.id];
          const dirCount = dirRows
            ? dirRows.length
            : destItem.partnerUniversities.length;

          return (
            '<div class="glass-card p-5" style="background:rgba(6,11,22,0.8);">' +
            '<div class="flex-between" style="border-bottom:1px solid var(--border-hairline);padding-bottom:0.75rem;">' +
            '<h3 class="font-display font-bold text-white" style="font-size:1.125rem;">' +
            escapeHtml(destItem.regionLabel) +
            '</h3>' +
            '<span class="font-mono text-xs font-semibold text-amber tabular-nums">' +
            dirCount +
            '+ Campuses</span></div>' +
            '<dl class="mt-4 text-xs" style="display:flex;flex-direction:column;gap:0.75rem;">' +
            '<div><dt class="font-semibold text-muted">Study Levels</dt><dd class="mt-1 font-semibold text-cyan">' +
            escapeHtml(destItem.levelsSupported.join(' · ')) +
            '</dd></div>' +
            '<div><dt class="font-semibold text-muted">Intake Windows</dt><dd class="mt-1 text-secondary">' +
            escapeHtml(destItem.intakeWindows) +
            '</dd></div>' +
            '<div><dt class="font-semibold text-muted">Post-Study Work Pathway</dt><dd class="mt-1 text-secondary">' +
            escapeHtml(destItem.postStudyWork) +
            '</dd></div>' +
            '<div><dt class="font-semibold text-muted">Typical Entry Requirements</dt><dd class="mt-1 text-secondary">' +
            escapeHtml(destItem.entryRequirements) +
            '</dd></div></dl></div>'
          );
        })
        .join('');
    }

    function buildEuropeCountriesBlock() {
      const countries = GEX_DATA.EUROPE_COUNTRIES_UNIVERSITIES || [];
      const filterButtons = [
        '<button type="button" data-eu-country="All" class="filter-btn tabular-nums' +
          (selectedEuropeCountry === 'All' ? ' is-active' : '') +
          '">All Countries (' +
          countries.length +
          ')</button>',
      ]
        .concat(
          countries.map(function (entry) {
            const active = selectedEuropeCountry === entry.country;
            const label =
              entry.universities.length > 0
                ? entry.country + ' (' + entry.universities.length + ')'
                : entry.country;
            return (
              '<button type="button" data-eu-country="' +
              escapeHtml(entry.country) +
              '" class="filter-btn tabular-nums' +
              (active ? ' is-active' : '') +
              '">' +
              escapeHtml(label) +
              '</button>'
            );
          })
        )
        .join('');

      const visibleCountries = countries.filter(function (entry) {
        return (
          selectedEuropeCountry === 'All' ||
          entry.country === selectedEuropeCountry
        );
      });

      const cardsHtml = visibleCountries
        .map(function (entry) {
          const isTruncatedOverview =
            selectedEuropeCountry === 'All' && entry.universities.length > 15;
          const visibleUnis = isTruncatedOverview
            ? entry.universities.slice(0, 12)
            : entry.universities;

          let bodyHtml = '';
          if (entry.universities.length === 0) {
            bodyHtml =
              '<div class="europe-empty-box">Updates coming soon. Stay tuned.</div>';
          } else {
            const listClass =
              selectedEuropeCountry !== 'All' ? 'grid-3 mt-3 text-sm text-secondary' : 'check-list mt-3 text-sm text-secondary';
            const listItems = visibleUnis
              .map(function (uni) {
                return (
                  '<li class="check-item">' +
                  ICONS.checkAmber +
                  '<span>' +
                  escapeHtml(uni) +
                  '</span></li>'
                );
              })
              .join('');
            bodyHtml = '<ul class="' + listClass + '">' + listItems + '</ul>';
            if (isTruncatedOverview) {
              bodyHtml +=
                '<button type="button" data-eu-expand="' +
                escapeHtml(entry.country) +
                '" class="text-link-cyan mt-3"><span>View all ' +
                entry.universities.length +
                ' ' +
                escapeHtml(entry.country) +
                ' universities &rarr;</span></button>';
            }
          }

          const spanStyle =
            selectedEuropeCountry !== 'All' ? ' style="grid-column: 1 / -1;"' : '';

          return (
            '<div class="glass-card p-5"' +
            spanStyle +
            '>' +
            '<div class="flex-between" style="border-bottom:1px solid var(--border-hairline);padding-bottom:0.65rem;">' +
            '<h4 class="font-display font-bold text-white" style="font-size:1rem;">' +
            escapeHtml(entry.country) +
            '</h4>' +
            '<span class="font-mono text-xs font-semibold text-cyan tabular-nums">' +
            (entry.universities.length > 0
              ? entry.universities.length +
                ' ' +
                (entry.universities.length === 1 ? 'University' : 'Universities')
              : 'University List') +
            '</span></div>' +
            bodyHtml +
            '</div>'
          );
        })
        .join('');

      return (
        '<section id="europe-countries-section" aria-labelledby="europe-countries-heading" class="glass-card p-6 sm-p-8 reveal">' +
        '<div style="max-width:42rem;">' +
        '<p class="kicker">Europe · Country-by-Country University Directory</p>' +
        '<h3 id="europe-countries-heading" class="section-title">European Universities by Individual Country</h3>' +
        '<p class="text-sm text-secondary mt-2">Browse partner and indexed universities organized individually across ' +
        countries.length +
        ' European countries.</p></div>' +
        '<div id="europe-country-filters" role="group" aria-label="Filter European universities by country" class="filter-bar mt-6">' +
        filterButtons +
        '</div>' +
        '<div class="grid-3 mt-6">' +
        cardsHtml +
        '</div></section>'
      );
    }

    function renderDestinationCards() {
      if (!cardsContainerEl) return;
      const filtered = GEX_DATA.STUDY_DESTINATIONS.filter(function (dest) {
        const matchesRegion = selectedRegion === 'all' || dest.id === selectedRegion;
        const matchesLevel =
          selectedLevel === 'All' || dest.levelsSupported.includes(selectedLevel);
        return matchesRegion && matchesLevel;
      });

      if (filtered.length === 0) {
        cardsContainerEl.innerHTML =
          '<div class="glass-card p-6 text-center"><p class="text-sm text-secondary">No study destinations match the selected degree level filter.</p></div>';
        return;
      }

      cardsContainerEl.innerHTML = filtered
        .map(function (dest) {
          const isDir = DIRECTORY_SLUGS.includes(dest.id);
          const dirRows = isDir ? GEX_DATA.DESTINATION_DIRECTORIES[dest.id] || [] : [];
          const highlightsHtml = dest.highlights
            .map(function (item) {
              return (
                '<li class="check-item">' +
                ICONS.checkCyan +
                '<span>' +
                escapeHtml(item) +
                '</span></li>'
              );
            })
            .join('');

          const jumpLink = isDir
            ? '<a href="#university-directory" data-jump-dir="' +
              escapeHtml(dest.id) +
              '" class="text-link-cyan">Jump to Full ' +
              escapeHtml(dest.regionLabel) +
              ' Location &amp; Scholarship Table (' +
              dirRows.length +
              ')</a>'
            : '';

          let cardHtml =
            '<article class="glass-card spotlight-card reveal" style="overflow:hidden;">' +
            '<div class="spotlight-glow" aria-hidden="true"></div>' +
            '<div class="spotlight-content dest-card-grid">' +
            '<div class="dest-card-media">' +
            '<img src="' +
            escapeHtml(dest.image) +
            '" alt="' +
            escapeHtml(dest.imageAlt) +
            '" loading="lazy" />' +
            '<div class="media-scrim" aria-hidden="true"></div>' +
            '<div class="media-overlay-content">' +
            '<p class="kicker">' +
            escapeHtml(dest.universityLocation) +
            '</p>' +
            '<p class="font-display font-bold text-white mt-1" style="font-size:1.125rem;">' +
            escapeHtml(dest.regionLabel) +
            '</p></div></div>' +
            '<div class="dest-card-body p-6 sm-p-8">' +
            '<div class="flex-wrap-gap text-xs text-secondary" style="gap:0.5rem;">' +
            '<span class="font-semibold text-amber">' +
            escapeHtml(dest.regionLabel) +
            '</span><span aria-hidden="true">&middot;</span>' +
            '<span>Location: ' +
            escapeHtml(dest.universityLocation) +
            '</span><span aria-hidden="true">&middot;</span>' +
            '<span>Intakes: ' +
            escapeHtml(dest.intakeWindows) +
            '</span></div>' +
            '<h2 class="section-title mt-2">' +
            escapeHtml(dest.title) +
            '</h2>' +
            '<p class="text-sm text-secondary mt-2">' +
            escapeHtml(dest.tagline) +
            '</p>' +
            '<dl class="grid-3 divider-y mt-5">' +
            '<div><dt class="text-xs font-semibold text-muted">Program Section</dt><dd class="text-sm font-semibold text-cyan mt-1">' +
            escapeHtml(dest.levelsSupported.join(' · ')) +
            '</dd></div>' +
            '<div><dt class="text-xs font-semibold text-muted">Post-Study Work Pathway</dt><dd class="text-sm text-secondary mt-1">' +
            escapeHtml(dest.postStudyWork) +
            '</dd></div>' +
            '<div><dt class="text-xs font-semibold text-muted">Typical Entry Requirements</dt><dd class="text-sm text-secondary mt-1">' +
            escapeHtml(dest.entryRequirements) +
            '</dd></div></dl>' +
            '<ul class="check-list mt-4">' +
            highlightsHtml +
            '</ul>' +
            '<div class="flex-wrap-gap mt-6" style="justify-content:flex-end;">' +
            jumpLink +
            '<a href="./contact.html" class="btn btn-primary cta-sheen"><span>Book Counseling for ' +
            escapeHtml(dest.regionLabel) +
            '</span><span aria-hidden="true">&rarr;</span></a></div>' +
            '</div></div></article>';

          if (dest.id === 'europe') {
            cardHtml += buildEuropeCountriesBlock();
          }
          return cardHtml;
        })
        .join('');

      observeReveals(cardsContainerEl);
    }

    function renderFlagshipPrograms() {
      if (flagshipRegionFiltersEl) {
        flagshipRegionFiltersEl.innerHTML = REGION_FILTERS.map(function (f) {
          const active = flagshipRegion === f.id;
          return (
            '<button type="button" data-flagship-region="' +
            escapeHtml(f.id) +
            '" class="filter-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(f.label) +
            '</button>'
          );
        }).join('');
      }

      if (!flagshipGridEl) return;
      const q = flagshipSearch.trim().toLowerCase();
      const matched = [];
      GEX_DATA.STUDY_DESTINATIONS.filter(function (d) {
        return flagshipRegion === 'all' || d.id === flagshipRegion;
      }).forEach(function (dest) {
        dest.partnerUniversities.forEach(function (uni) {
          if (
            !q ||
            uni.name.toLowerCase().includes(q) ||
            uni.city.toLowerCase().includes(q) ||
            uni.flagshipPrograms.toLowerCase().includes(q) ||
            dest.regionLabel.toLowerCase().includes(q)
          ) {
            matched.push({
              regionLabel: dest.regionLabel,
              name: uni.name,
              city: uni.city,
              flagshipPrograms: uni.flagshipPrograms,
            });
          }
        });
      });

      if (matched.length === 0) {
        flagshipGridEl.innerHTML =
          '<p class="glass-card p-6 text-center text-sm text-muted" style="grid-column: 1 / -1;">No flagship programs matched your selected filter or search term.</p>';
        return;
      }

      flagshipGridEl.innerHTML = matched
        .map(function (u) {
          return (
            '<div class="glass-card p-5">' +
            '<div class="flex-between" style="align-items:baseline;">' +
            '<h3 class="font-display font-bold text-white" style="font-size:1rem;">' +
            escapeHtml(u.name) +
            '</h3>' +
            '<span class="text-xs font-semibold text-amber">' +
            escapeHtml(u.regionLabel + ' · ' + u.city) +
            '</span></div>' +
            '<p class="text-sm text-secondary mt-2">' +
            escapeHtml(u.name) +
            ' has Flagship Programs as <span class="font-semibold text-white">' +
            escapeHtml(u.flagshipPrograms) +
            '</span>.</p></div>'
          );
        })
        .join('');
    }

    function renderDirectory() {
      const meta =
        GEX_DATA.DIRECTORY_COUNTRY_META.find(function (m) {
          return m.slug === directorySlug;
        }) || GEX_DATA.DIRECTORY_COUNTRY_META[0];
      const sourceRows = GEX_DATA.DESTINATION_DIRECTORIES[directorySlug] || [];

      if (dirHeadingEl) {
        dirHeadingEl.textContent =
          meta.label +
          ' University Locations & Scholarships (' +
          sourceRows.length +
          ' Universities)';
      }
      if (dirSearchEl) {
        dirSearchEl.placeholder = 'Search ' + meta.label + ' universities...';
      }
      if (dirActiveCountryNameEl) dirActiveCountryNameEl.textContent = meta.label;
      if (dirProgramNoteEl) {
        dirProgramNoteEl.textContent =
          directorySlug === 'malaysia'
            ? 'Foundation · Diploma · Undergraduate · Masters (ALL Levels)'
            : 'Undergraduate · Masters (ALL Levels)';
      }
      if (dirLocationColEl) dirLocationColEl.textContent = meta.locationLabel;

      if (dirCountryTabsEl) {
        dirCountryTabsEl.innerHTML = GEX_DATA.DIRECTORY_COUNTRY_META.map(function (m) {
          const active = directorySlug === m.slug;
          const cnt = (GEX_DATA.DESTINATION_DIRECTORIES[m.slug] || []).length;
          return (
            '<button type="button" role="tab" aria-selected="' +
            active +
            '" data-dir-slug="' +
            escapeHtml(m.slug) +
            '" class="filter-btn tabular-nums' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(m.label) +
            ' (' +
            cnt +
            ')</button>'
          );
        }).join('');
      }

      if (dirLevelPillsEl) {
        const dirLevels =
          directorySlug === 'malaysia'
            ? LEVEL_FILTERS
            : LEVEL_FILTERS.filter(function (l) {
                return l === 'All' || l === 'Undergraduate' || l === 'Masters';
              });
        dirLevelPillsEl.innerHTML = dirLevels
          .map(function (lvl) {
            const active = selectedLevel === lvl;
            return (
              '<button type="button" data-dir-level="' +
              escapeHtml(lvl) +
              '" class="corridor-btn' +
              (active ? ' is-active' : '') +
              '">' +
              escapeHtml(lvl === 'All' ? 'All Programs' : lvl) +
              '</button>'
            );
          })
          .join('');
      }

      const q = directorySearch.trim().toLowerCase();
      const filteredRows = sourceRows.filter(function (row) {
        const matchesLevel =
          selectedLevel === 'All' ||
          row.program === selectedLevel ||
          row.program === 'ALL Levels' ||
          (row.program === 'Undergraduate & Masters' &&
            (selectedLevel === 'Undergraduate' || selectedLevel === 'Masters'));
        const matchesQuery =
          !q ||
          row.universityName.toLowerCase().includes(q) ||
          row.program.toLowerCase().includes(q) ||
          row.universityLocation.toLowerCase().includes(q) ||
          row.internationalScholarship.toLowerCase().includes(q);
        return matchesLevel && matchesQuery;
      });

      const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
      if (directoryPage > totalPages) directoryPage = totalPages;
      const start = (directoryPage - 1) * PAGE_SIZE;
      const pageRows = filteredRows.slice(start, start + PAGE_SIZE);

      if (dirTbodyEl) {
        if (pageRows.length === 0) {
          dirTbodyEl.innerHTML =
            '<tr><td colspan="5" class="text-center text-muted" style="padding:2rem;">No universities in ' +
            escapeHtml(meta.label) +
            ' matched your search or degree filter.</td></tr>';
        } else {
          dirTbodyEl.innerHTML = pageRows
            .map(function (row) {
              return (
                '<tr>' +
                '<td class="font-mono text-xs text-muted tabular-nums">' +
                escapeHtml(row.slNo) +
                '</td>' +
                '<td class="font-semibold text-white">' +
                escapeHtml(row.universityName) +
                '</td>' +
                '<td class="text-cyan" style="white-space:nowrap;">' +
                escapeHtml(row.program) +
                '</td>' +
                '<td class="text-xs text-secondary">' +
                escapeHtml(row.universityLocation) +
                '</td>' +
                '<td class="text-xs text-secondary">' +
                escapeHtml(row.internationalScholarship) +
                '</td></tr>'
              );
            })
            .join('');
        }
      }

      if (dirShowingEl) {
        const end = Math.min(directoryPage * PAGE_SIZE, filteredRows.length);
        dirShowingEl.textContent =
          filteredRows.length === 0
            ? 'Showing 0 of 0 entries'
            : 'Showing ' + (start + 1) + '–' + end + ' of ' + filteredRows.length + ' entries';
      }
      if (dirPageLabelEl) {
        dirPageLabelEl.textContent = 'Page ' + directoryPage + ' / ' + totalPages;
      }
      if (dirPrevBtnEl) dirPrevBtnEl.disabled = directoryPage <= 1;
      if (dirNextBtnEl) dirNextBtnEl.disabled = directoryPage >= totalPages;
    }

    function renderGlobalRoster() {
      const q = globalNetworkSearch.trim().toLowerCase();
      const allGroups = GEX_DATA.ALL_WEBSITE_UNIVERSITIES_GROUPS || [];
      const filteredGroups = allGroups
        .filter(function (grp) {
          return globalNetworkRegion === 'all' || grp.id === globalNetworkRegion;
        })
        .map(function (grp) {
          return {
            id: grp.id,
            regionLabel: grp.regionLabel,
            universities: q
              ? grp.universities.filter(function (u) {
                  return (
                    u.name.toLowerCase().includes(q) ||
                    (u.location && u.location.toLowerCase().includes(q))
                  );
                })
              : grp.universities,
          };
        })
        .filter(function (grp) {
          return grp.universities.length > 0;
        });

      const visibleCount = filteredGroups.reduce(function (sum, g) {
        return sum + g.universities.length;
      }, 0);

      if (rosterVisibleLabelEl) {
        rosterVisibleLabelEl.textContent =
          'Showing ' +
          visibleCount +
          ' of ' +
          GEX_DATA.TOTAL_ENLISTED_UNIVERSITIES +
          ' universities';
      }

      if (rosterRegionFiltersEl) {
        rosterRegionFiltersEl.innerHTML = [
          '<button type="button" data-roster-region="all" class="filter-btn tabular-nums' +
            (globalNetworkRegion === 'all' ? ' is-active' : '') +
            '">All Regions (' +
            GEX_DATA.TOTAL_ENLISTED_UNIVERSITIES +
            ')</button>',
        ]
          .concat(
            allGroups.map(function (grp) {
              const active = globalNetworkRegion === grp.id;
              return (
                '<button type="button" data-roster-region="' +
                escapeHtml(grp.id) +
                '" class="filter-btn tabular-nums' +
                (active ? ' is-active' : '') +
                '">' +
                escapeHtml(grp.regionLabel) +
                ' (' +
                grp.universities.length +
                ')</button>'
              );
            })
          )
          .join('');
      }

      if (!rosterGroupsContainerEl) return;
      if (filteredGroups.length === 0) {
        rosterGroupsContainerEl.innerHTML =
          '<p class="glass-card p-6 text-center text-sm text-muted">No universities matched your search term. Clear the search box to browse all ' +
          GEX_DATA.TOTAL_ENLISTED_UNIVERSITIES +
          ' universities.</p>';
        return;
      }

      rosterGroupsContainerEl.innerHTML = filteredGroups
        .map(function (group) {
          const cards = group.universities
            .map(function (uni, idx) {
              return (
                '<div class="glass-card p-5" style="padding:0.65rem 0.875rem;display:flex;align-items:flex-start;gap:0.625rem;">' +
                '<span class="font-mono text-xs text-cyan tabular-nums">' +
                String(idx + 1).padStart(3, '0') +
                '</span>' +
                '<div style="min-width:0;">' +
                '<p class="text-xs font-semibold text-white">' +
                escapeHtml(uni.name) +
                '</p>' +
                (uni.location
                  ? '<p class="text-xs text-muted mt-1">' +
                    escapeHtml(uni.location) +
                    '</p>'
                  : '') +
                '</div></div>'
              );
            })
            .join('');

          return (
            '<div class="mt-6">' +
            '<div class="flex-between" style="border-bottom:1px solid var(--border-hairline);padding-bottom:0.65rem;">' +
            '<h4 class="font-display font-bold text-white">' +
            escapeHtml(group.regionLabel) +
            '</h4>' +
            '<span class="font-mono text-xs text-cyan tabular-nums">' +
            group.universities.length +
            ' Universities</span></div>' +
            '<div class="grid-3 mt-4" style="gap:0.625rem;">' +
            cards +
            '</div></div>'
          );
        })
        .join('');
    }

    // Wire events
    if (destRegionFiltersEl) {
      destRegionFiltersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-dest-region]');
        if (!btn) return;
        selectedRegion = btn.dataset.destRegion || 'all';
        if (
          selectedRegion !== 'all' &&
          selectedRegion !== 'malaysia' &&
          (selectedLevel === 'Foundation' || selectedLevel === 'Diploma')
        ) {
          selectedLevel = 'All';
        }
        flagshipRegion = selectedRegion;
        if (DIRECTORY_SLUGS.includes(selectedRegion)) {
          directorySlug = selectedRegion;
          directoryPage = 1;
        }
        renderTopFilters();
        renderDestinationCards();
        renderFlagshipPrograms();
        renderDirectory();
      });
    }

    if (destLevelFiltersEl) {
      destLevelFiltersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-dest-level]');
        if (!btn) return;
        selectedLevel = btn.dataset.destLevel || 'All';
        if (selectedLevel === 'Diploma' || selectedLevel === 'Foundation') {
          directorySlug = 'malaysia';
        }
        directoryPage = 1;
        renderTopFilters();
        renderDestinationCards();
        renderDirectory();
      });
    }

    if (compareLeftEl) {
      compareLeftEl.addEventListener('change', function () {
        compareLeftId = compareLeftEl.value;
        renderComparator();
      });
    }
    if (compareRightEl) {
      compareRightEl.addEventListener('change', function () {
        compareRightId = compareRightEl.value;
        renderComparator();
      });
    }

    if (cardsContainerEl) {
      cardsContainerEl.addEventListener('click', function (e) {
        const euBtn = e.target.closest('button[data-eu-country]');
        if (euBtn) {
          selectedEuropeCountry = euBtn.dataset.euCountry || 'All';
          renderDestinationCards();
          return;
        }
        const expandBtn = e.target.closest('button[data-eu-expand]');
        if (expandBtn) {
          selectedEuropeCountry = expandBtn.dataset.euExpand || 'All';
          renderDestinationCards();
          return;
        }
        const jumpLink = e.target.closest('a[data-jump-dir]');
        if (jumpLink) {
          const slug = jumpLink.dataset.jumpDir;
          if (slug && DIRECTORY_SLUGS.includes(slug)) {
            directorySlug = slug;
            directoryPage = 1;
            renderDirectory();
          }
        }
      });
    }

    if (flagshipRegionFiltersEl) {
      flagshipRegionFiltersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-flagship-region]');
        if (!btn) return;
        flagshipRegion = btn.dataset.flagshipRegion || 'all';
        renderFlagshipPrograms();
      });
    }
    if (flagshipSearchEl) {
      flagshipSearchEl.addEventListener('input', function () {
        flagshipSearch = flagshipSearchEl.value;
        renderFlagshipPrograms();
      });
    }

    if (dirCountryTabsEl) {
      dirCountryTabsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-dir-slug]');
        if (!btn) return;
        directorySlug = btn.dataset.dirSlug || 'canada';
        if (
          directorySlug !== 'malaysia' &&
          (selectedLevel === 'Foundation' || selectedLevel === 'Diploma')
        ) {
          selectedLevel = 'All';
          renderTopFilters();
          renderDestinationCards();
        }
        directoryPage = 1;
        renderDirectory();
      });
    }

    if (dirLevelPillsEl) {
      dirLevelPillsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-dir-level]');
        if (!btn) return;
        selectedLevel = btn.dataset.dirLevel || 'All';
        directoryPage = 1;
        renderTopFilters();
        renderDestinationCards();
        renderDirectory();
      });
    }

    if (dirSearchEl) {
      dirSearchEl.addEventListener('input', function () {
        directorySearch = dirSearchEl.value;
        directoryPage = 1;
        renderDirectory();
      });
    }
    if (dirPrevBtnEl) {
      dirPrevBtnEl.addEventListener('click', function () {
        directoryPage = Math.max(1, directoryPage - 1);
        renderDirectory();
      });
    }
    if (dirNextBtnEl) {
      dirNextBtnEl.addEventListener('click', function () {
        directoryPage += 1;
        renderDirectory();
      });
    }

    if (rowPathsEl) {
      rowPathsEl.textContent = (GEX_DATA.REST_OF_WORLD_PATHS || []).join(' · ');
    }
    if (rowServicesEl) {
      rowServicesEl.innerHTML = (GEX_DATA.REST_OF_WORLD_SERVICES || [])
        .map(function (svc) {
          return (
            '<li class="check-item">' +
            ICONS.checkCyan +
            '<span>' +
            escapeHtml(svc) +
            '</span></li>'
          );
        })
        .join('');
    }
    if (totalRosterCountEl) {
      totalRosterCountEl.textContent = String(
        GEX_DATA.TOTAL_ENLISTED_UNIVERSITIES || 576
      );
    }
    if (rosterSearchEl) {
      rosterSearchEl.placeholder =
        'Search all ' +
        GEX_DATA.TOTAL_ENLISTED_UNIVERSITIES +
        ' universities by name or country...';
      rosterSearchEl.addEventListener('input', function () {
        globalNetworkSearch = rosterSearchEl.value;
        renderGlobalRoster();
      });
    }
    if (rosterRegionFiltersEl) {
      rosterRegionFiltersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-roster-region]');
        if (!btn) return;
        globalNetworkRegion = btn.dataset.rosterRegion || 'all';
        renderGlobalRoster();
      });
    }
    if (rosterExpandBtnEl && rosterGroupsContainerEl) {
      rosterExpandBtnEl.addEventListener('click', function () {
        expandGlobalNetwork = !expandGlobalNetwork;
        rosterGroupsContainerEl.classList.toggle('is-expanded', expandGlobalNetwork);
        rosterExpandBtnEl.textContent = expandGlobalNetwork
          ? 'Compact Scroll View'
          : 'Expand All Universities';
      });
    }

    renderTopFilters();
    renderComparator();
    renderDestinationCards();
    renderFlagshipPrograms();
    renderDirectory();
    renderGlobalRoster();
  }

  /* =========================================================
     5. Services Page Controller
     ========================================================= */
  function initServicesPage() {
    const servicesListEl = document.getElementById('services-list');
    if (servicesListEl && Array.isArray(GEX_DATA.CORE_SERVICES)) {
      servicesListEl.innerHTML = GEX_DATA.CORE_SERVICES.map(function (service) {
        const deliverablesHtml = service.deliverables
          .map(function (d) {
            return (
              '<li class="check-item">' +
              ICONS.checkCyan +
              '<span>' +
              escapeHtml(d) +
              '</span></li>'
            );
          })
          .join('');

        return (
          '<div class="service-row">' +
          '<div class="service-thumb">' +
          '<div class="service-thumb-frame">' +
          '<img src="' +
          escapeHtml(service.image) +
          '" alt="' +
          escapeHtml(service.imageAlt) +
          '" loading="lazy" />' +
          '<div class="media-scrim" aria-hidden="true"></div>' +
          '<span class="font-mono text-xs font-semibold text-amber tabular-nums" style="position:absolute;bottom:0.65rem;left:0.75rem;">' +
          escapeHtml(service.number + ' ' + service.timeline) +
          '</span></div></div>' +
          '<div class="service-body">' +
          '<div class="flex-wrap-gap text-xs text-muted" style="gap:0.5rem;">' +
          '<span class="font-mono font-semibold text-amber tabular-nums">' +
          escapeHtml(service.number) +
          '</span><span aria-hidden="true">&middot;</span><span>' +
          escapeHtml(service.stage) +
          '</span><span aria-hidden="true">&middot;</span><span>' +
          escapeHtml(service.timeline) +
          '</span></div>' +
          '<h2 class="section-title mt-2" style="font-size:1.35rem;">' +
          escapeHtml(service.title) +
          '</h2>' +
          '<p class="text-sm text-secondary mt-3">' +
          escapeHtml(service.summary) +
          '</p></div>' +
          '<div class="service-deliverables">' +
          '<h3 class="kicker">Included Deliverables</h3>' +
          '<ul class="check-list mt-3">' +
          deliverablesHtml +
          '</ul></div></div>'
        );
      }).join('');
    }

    const READINESS_CHECKLIST = [
      {
        id: 'passport',
        label: 'Valid Passport (18+ months validity)',
        tip: 'Required before EMGS, CAS, or university portal filing.',
      },
      {
        id: 'transcripts',
        label: 'Academic Transcripts & Certificates',
        tip: 'SSC/HSC, O/A-Levels, or Bachelor mark sheets & provisional certificates.',
      },
      {
        id: 'english',
        label: 'IELTS / TOEFL / SAT or MOI Letter',
        tip: 'Need prep? Our IELTS desk provides mock diagnostics and fast-track coaching.',
      },
      {
        id: 'sop',
        label: 'Statement of Purpose & Academic CV',
        tip: 'We review and sharpen your SOP to satisfy both admissions and scholarship panels.',
      },
      {
        id: 'finance',
        label: 'Sponsor Bank Plan / Scholarship Target',
        tip: 'Line-by-line liquidity verification for embassy compliance.',
      },
    ];

    const readyItems = { passport: true, transcripts: true };
    const checklistEl = document.getElementById('readiness-checklist');
    const pctEl = document.getElementById('readiness-pct');
    const countEl = document.getElementById('readiness-count');
    const barEl = document.getElementById('readiness-bar');
    const adviceEl = document.getElementById('readiness-advice');

    function renderReadiness() {
      const completed = READINESS_CHECKLIST.filter(function (it) {
        return Boolean(readyItems[it.id]);
      }).length;
      const pct = Math.round((completed / READINESS_CHECKLIST.length) * 100);

      if (checklistEl) {
        checklistEl.innerHTML = READINESS_CHECKLIST.map(function (item) {
          const checked = Boolean(readyItems[item.id]);
          return (
            '<button type="button" data-ready-id="' +
            escapeHtml(item.id) +
            '" aria-pressed="' +
            checked +
            '" class="readiness-item-btn' +
            (checked ? ' is-checked' : '') +
            '">' +
            (checked ? ICONS.checkSquare : ICONS.square) +
            '<div style="min-width:0;flex:1;">' +
            '<p class="text-sm font-semibold">' +
            escapeHtml(item.label) +
            '</p>' +
            '<p class="text-xs text-muted mt-1">' +
            escapeHtml(item.tip) +
            '</p></div></button>'
          );
        }).join('');
      }

      if (pctEl) pctEl.textContent = pct + '%';
      if (countEl) {
        countEl.textContent =
          '(' + completed + ' of ' + READINESS_CHECKLIST.length + ' documents ready)';
      }
      if (barEl) barEl.style.transform = 'scaleX(' + pct / 100 + ')';
      if (adviceEl) {
        if (pct >= 80) {
          adviceEl.textContent =
            'Your file is ready for immediate university application & scholarship submission across our 2026–2027 intake windows.';
        } else if (pct >= 40) {
          adviceEl.textContent =
            'You have a solid starting base. Book a free diagnostic session so a counselor can finalize your shortlist and close your remaining document gaps.';
        } else {
          adviceEl.textContent =
            'Start early with a 1-on-1 profile planning call—our team will map out your passport, IELTS prep, and academic timeline step by step.';
        }
      }
    }

    if (checklistEl) {
      checklistEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-ready-id]');
        if (!btn) return;
        const id = btn.dataset.readyId;
        readyItems[id] = !readyItems[id];
        renderReadiness();
      });
      renderReadiness();
    }
  }

  /* =========================================================
     6. Scholarships Page Controller
     ========================================================= */
  function initScholarshipsPage() {
    const allSch = GEX_DATA.GLOBAL_SCHOLARSHIPS || [];
    const PAGE_SIZE = 15;

    const REGION_FILTERS = [
      { id: 'all', label: 'All Countries (' + allSch.length + ')' },
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'usa', label: 'USA' },
      { id: 'canada', label: 'Canada' },
      { id: 'uk', label: 'UK' },
      { id: 'australia', label: 'Australia' },
      { id: 'europe', label: 'Europe' },
      { id: 'global', label: 'New Zealand & Global' },
    ];
    const LEVEL_FILTERS = ['All', 'Foundation', 'Diploma', 'Undergraduate', 'Masters'];

    let regionFilter = 'all';
    let levelFilter = 'All';
    let searchQuery = '';
    let page = 1;

    const searchEl = document.getElementById('scholarship-search');
    const regionEl = document.getElementById('scholarship-region-filters');
    const levelEl = document.getElementById('scholarship-level-filters');
    const tbodyEl = document.getElementById('scholarships-tbody');
    const showingEl = document.getElementById('scholarships-showing');
    const prevBtn = document.getElementById('sch-prev-btn');
    const pageLabelEl = document.getElementById('sch-page-label');
    const nextBtn = document.getElementById('sch-next-btn');

    function matchesRegion(countryRaw, region) {
      if (region === 'all') return true;
      const c = (countryRaw || '').trim().toLowerCase();
      switch (region) {
        case 'malaysia':
          return c.includes('malaysia');
        case 'usa':
          return c.includes('usa');
        case 'canada':
          return c.includes('canada');
        case 'uk':
          return c.includes('uk') || c.includes('scotland') || c.includes('wales');
        case 'australia':
          return c.includes('australia');
        case 'europe':
          return (
            c.includes('europe') ||
            c.includes('spain') ||
            c.includes('sweden') ||
            c.includes('ireland') ||
            c.includes('germany') ||
            c.includes('netherlands')
          );
        case 'global':
          return (
            c === '' ||
            c === 'all' ||
            c.includes('new zealand') ||
            c.includes('multiple') ||
            c.includes('mpower')
          );
        default:
          return true;
      }
    }

    function render() {
      if (regionEl) {
        regionEl.innerHTML = REGION_FILTERS.map(function (f) {
          const active = regionFilter === f.id;
          return (
            '<button type="button" data-sch-region="' +
            escapeHtml(f.id) +
            '" class="filter-btn tabular-nums' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(f.label) +
            '</button>'
          );
        }).join('');
      }

      if (levelEl) {
        levelEl.innerHTML = LEVEL_FILTERS.map(function (lvl) {
          const active = levelFilter === lvl;
          return (
            '<button type="button" data-sch-level="' +
            escapeHtml(lvl) +
            '" class="filter-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(lvl === 'All' ? 'All Levels' : lvl) +
            '</button>'
          );
        }).join('');
      }

      const q = searchQuery.trim().toLowerCase();
      const filtered = allSch.filter(function (row) {
        if (!matchesRegion(row.country, regionFilter)) return false;
        if (levelFilter !== 'All' && (!row.levels || !row.levels.includes(levelFilter))) {
          return false;
        }
        if (!q) return true;
        return (
          row.award.toLowerCase().includes(q) ||
          (row.country && row.country.toLowerCase().includes(q)) ||
          row.funding.toLowerCase().includes(q) ||
          row.levels.some(function (l) {
            return l.toLowerCase().includes(q);
          }) ||
          (row.comments && row.comments.toLowerCase().includes(q))
        );
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (page > totalPages) page = totalPages;
      const start = (page - 1) * PAGE_SIZE;
      const rows = filtered.slice(start, start + PAGE_SIZE);

      if (tbodyEl) {
        if (rows.length === 0) {
          tbodyEl.innerHTML =
            '<tr><td colspan="6" class="text-center text-muted" style="padding:2rem;">No scholarships matched your current filter or search term.</td></tr>';
        } else {
          tbodyEl.innerHTML = rows
            .map(function (item) {
              return (
                '<tr>' +
                '<td class="font-mono text-xs text-muted tabular-nums">' +
                escapeHtml(item.slNo) +
                '</td>' +
                '<td class="font-semibold text-white">' +
                escapeHtml(item.award) +
                '</td>' +
                '<td class="text-secondary">' +
                escapeHtml(item.country || 'International / Multi-Region') +
                '</td>' +
                '<td class="text-xs font-semibold text-cyan">' +
                escapeHtml(item.levels.join(' · ')) +
                '</td>' +
                '<td class="text-xs font-semibold text-amber">' +
                escapeHtml(item.funding) +
                '</td>' +
                '<td class="text-xs text-secondary">' +
                escapeHtml(item.comments || 'Varies by Scholarship Qualification') +
                '</td></tr>'
              );
            })
            .join('');
        }
      }

      if (showingEl) {
        const end = Math.min(page * PAGE_SIZE, filtered.length);
        showingEl.textContent =
          filtered.length === 0
            ? 'Showing 0 of 0 scholarships'
            : 'Showing ' + (start + 1) + '–' + end + ' of ' + filtered.length + ' scholarships';
      }
      if (pageLabelEl) {
        pageLabelEl.textContent = 'Page ' + page + ' / ' + totalPages;
      }
      if (prevBtn) prevBtn.disabled = page <= 1;
      if (nextBtn) nextBtn.disabled = page >= totalPages;
    }

    if (regionEl) {
      regionEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-sch-region]');
        if (!btn) return;
        regionFilter = btn.dataset.schRegion || 'all';
        if (
          regionFilter !== 'all' &&
          regionFilter !== 'malaysia' &&
          (levelFilter === 'Diploma' || levelFilter === 'Foundation')
        ) {
          levelFilter = 'All';
        }
        page = 1;
        render();
      });
    }
    if (levelEl) {
      levelEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-sch-level]');
        if (!btn) return;
        levelFilter = btn.dataset.schLevel || 'All';
        if (levelFilter === 'Diploma' || levelFilter === 'Foundation') {
          regionFilter = 'malaysia';
        }
        page = 1;
        render();
      });
    }
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        searchQuery = searchEl.value;
        page = 1;
        render();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        page = Math.max(1, page - 1);
        render();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        page += 1;
        render();
      });
    }

    render();
  }

  /* =========================================================
     7. Partners Page Controller
     ========================================================= */
  function initPartnersPage() {
    const partners = GEX_DATA.OFFICIAL_PARTNERS || [];
    const REGION_FILTERS = [
      { id: 'all', label: 'All Partners (' + partners.length + ')' },
      { id: 'europe', label: 'Europe (11)' },
      { id: 'canada-usa', label: 'Canada & USA (6)' },
      { id: 'australia-nz', label: 'Australia & NZ (5)' },
      { id: 'malaysia', label: 'Malaysia (3)' },
    ];

    let regionFilter = 'all';
    let searchQuery = '';

    const filtersEl = document.getElementById('partner-region-filters');
    const searchEl = document.getElementById('partner-search');
    const countLabelEl = document.getElementById('partners-count-label');
    const gridEl = document.getElementById('partners-grid');
    const emptyEl = document.getElementById('partners-empty');
    const resetBtn = document.getElementById('partners-reset-btn');
    const rosterListEl = document.getElementById('partners-roster-list');

    function render() {
      if (filtersEl) {
        filtersEl.innerHTML = REGION_FILTERS.map(function (tab) {
          const active = regionFilter === tab.id;
          return (
            '<button type="button" data-partner-region="' +
            escapeHtml(tab.id) +
            '" class="filter-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(tab.label) +
            '</button>'
          );
        }).join('');
      }

      const q = searchQuery.trim().toLowerCase();
      const filtered = partners.filter(function (p) {
        const matchesRegion = regionFilter === 'all' || p.region === regionFilter;
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.institutionType.toLowerCase().includes(q) ||
          p.flagshipPrograms.toLowerCase().includes(q) ||
          p.regionLabel.toLowerCase().includes(q);
        return matchesRegion && matchesSearch;
      });

      if (countLabelEl) {
        countLabelEl.textContent =
          'Showing ' +
          filtered.length +
          ' of ' +
          partners.length +
          ' partner institutions';
      }

      if (gridEl && emptyEl) {
        if (filtered.length === 0) {
          gridEl.innerHTML = '';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
          gridEl.innerHTML = filtered
            .map(function (partner) {
              return (
                '<article class="glass-card spotlight-card p-5 reveal">' +
                '<div class="spotlight-glow" aria-hidden="true"></div>' +
                '<div class="spotlight-content" style="display:flex;flex-direction:column;justify-content:space-between;">' +
                '<div>' +
                '<div class="partner-logo-stage">' +
                '<img src="' +
                escapeHtml(partner.image) +
                '" alt="' +
                escapeHtml(partner.name + ' official logo') +
                '" loading="lazy" /></div>' +
                '<div class="flex-wrap-gap mt-4 text-xs text-muted" style="gap:0.4rem;">' +
                '<span class="flex-wrap-gap text-cyan font-semibold" style="gap:0.25rem;">' +
                ICONS.mapPin +
                '<span>' +
                escapeHtml(partner.city + ', ' + partner.country) +
                '</span></span>' +
                '<span aria-hidden="true">&middot;</span><span>' +
                escapeHtml(partner.regionLabel) +
                '</span></div>' +
                '<h3 class="font-display font-bold text-white mt-2" style="font-size:1.1rem;line-height:1.35;">' +
                escapeHtml(partner.name) +
                '</h3>' +
                '<p class="flex-wrap-gap text-xs font-semibold text-amber mt-1" style="gap:0.35rem;">' +
                ICONS.building +
                '<span>' +
                escapeHtml(partner.institutionType) +
                '</span></p>' +
                '<p class="text-xs text-secondary mt-3">' +
                escapeHtml(partner.overview) +
                '</p>' +
                '<dl class="divider-top mt-4 text-xs" style="display:flex;flex-direction:column;gap:0.5rem;">' +
                '<div style="display:flex;align-items:flex-start;gap:0.5rem;">' +
                ICONS.bookOpen +
                '<div><dt class="font-semibold text-white">Flagship Faculties</dt><dd class="text-secondary">' +
                escapeHtml(partner.flagshipPrograms) +
                '</dd></div></div>' +
                '<div style="display:flex;align-items:flex-start;gap:0.5rem;">' +
                ICONS.calendar +
                '<div><dt class="font-semibold text-white">Intake Windows</dt><dd class="text-secondary">' +
                escapeHtml(partner.intakes) +
                '</dd></div></div></dl></div>' +
                '<div class="flex-between divider-top mt-5">' +
                '<a href="./destinations.html?region=' +
                encodeURIComponent(partner.destinationTarget) +
                '" class="text-link-cyan">' +
                ICONS.globe +
                '<span>Country Guide</span></a>' +
                '<a href="./contact.html" class="text-xs font-semibold text-amber">Apply Now &rarr;</a>' +
                '</div></div></article>'
              );
            })
            .join('');
          observeReveals(gridEl);
        }
      }
    }

    if (rosterListEl) {
      rosterListEl.innerHTML = partners
        .map(function (partner, idx) {
          return (
            '<li class="glass-card flex-between" style="padding:0.65rem 0.875rem;align-items:flex-start;gap:0.75rem;min-width:0;">' +
            '<div style="display:flex;align-items:flex-start;gap:0.625rem;min-width:0;flex:1;">' +
            '<span class="font-mono text-xs font-semibold text-cyan tabular-nums">' +
            String(idx + 1).padStart(2, '0') +
            '.</span>' +
            '<span class="text-xs font-semibold text-white" style="min-width:0;overflow-wrap:anywhere;">' +
            escapeHtml(partner.name) +
            '</span></div>' +
            '<span class="text-xs text-muted" style="flex-shrink:0;">' +
            escapeHtml(partner.country) +
            '</span></li>'
          );
        })
        .join('');
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-partner-region]');
        if (!btn) return;
        regionFilter = btn.dataset.partnerRegion || 'all';
        render();
      });
    }
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        searchQuery = searchEl.value;
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        regionFilter = 'all';
        searchQuery = '';
        if (searchEl) searchEl.value = '';
        render();
      });
    }

    render();
  }

  /* =========================================================
     8. Stories Page Controller (Testimonials, Gallery, Lightbox)
     ========================================================= */
  function initStoriesPage() {
    const storiesData = GEX_DATA.STUDENT_STORIES || [];
    const galleryData = GEX_DATA.SUCCESS_STORY_GALLERY || [];
    const PAGE_SIZE = 12;

    const STORY_FILTERS = [
      { id: 'all', label: 'All Outcomes' },
      { id: 'australia', label: 'Australia' },
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'usa', label: 'USA' },
      { id: 'uk', label: 'UK' },
      { id: 'canada', label: 'Canada' },
      { id: 'europe', label: 'Europe' },
      { id: 'global', label: 'Russia & Global' },
    ];

    const schTotalCount = galleryData.filter(function (p) {
      return Boolean(p.scholarship);
    }).length;

    const schTotalEl = document.getElementById('story-sch-total');
    if (schTotalEl) {
      schTotalEl.dataset.value = String(schTotalCount);
      schTotalEl.textContent = String(schTotalCount);
    }

    const toggleLabelEl = document.getElementById('stories-scholarship-toggle-label');
    if (toggleLabelEl) {
      toggleLabelEl.textContent = 'Scholarships Only (' + schTotalCount + ')';
    }

    let regionFilter = 'all';
    let searchQuery = '';
    let scholarshipsOnly = false;
    let galleryPage = 1;
    let lightboxIdx = null;
    let currentFilteredPosters = [];

    const filtersEl = document.getElementById('stories-region-filters');
    const searchEl = document.getElementById('stories-search');
    const schToggleBtn = document.getElementById('stories-scholarship-toggle');
    const testimonialsSectionEl = document.getElementById('testimonials-section');
    const testimonialsCountEl = document.getElementById('testimonials-count');
    const testimonialsGridEl = document.getElementById('testimonials-grid');
    const galleryDividerEl = document.getElementById('gallery-divider');
    const galleryShowingEl = document.getElementById('gallery-showing');
    const galleryGridEl = document.getElementById('stories-gallery-grid');
    const galleryEmptyEl = document.getElementById('stories-gallery-empty');
    const resetBtnEl = document.getElementById('stories-reset-btn');
    const paginationEl = document.getElementById('stories-pagination');
    const prevBtnEl = document.getElementById('gallery-prev-btn');
    const pageNumsEl = document.getElementById('gallery-page-numbers');
    const nextBtnEl = document.getElementById('gallery-next-btn');

    const lightboxEl = document.getElementById('story-lightbox');
    const lightboxDialogEl = document.getElementById('lightbox-dialog');
    const lightboxTitleEl = document.getElementById('lightbox-title');
    const lightboxSubEl = document.getElementById('lightbox-sub');
    const lightboxSchEl = document.getElementById('lightbox-scholarship');
    const lightboxCloseEl = document.getElementById('lightbox-close');
    const lightboxImgEl = document.getElementById('lightbox-img');
    const lightboxPrevEl = document.getElementById('lightbox-prev');
    const lightboxCounterEl = document.getElementById('lightbox-counter');
    const lightboxNextEl = document.getElementById('lightbox-next');

    function renderLightbox() {
      if (!lightboxEl) return;
      if (
        lightboxIdx === null ||
        lightboxIdx < 0 ||
        lightboxIdx >= currentFilteredPosters.length
      ) {
        lightboxEl.hidden = true;
        lightboxEl.classList.remove('is-open');
        return;
      }

      const poster = currentFilteredPosters[lightboxIdx];
      lightboxEl.hidden = false;
      lightboxEl.classList.add('is-open');

      if (lightboxTitleEl) lightboxTitleEl.textContent = poster.studentName;
      if (lightboxSubEl) {
        lightboxSubEl.innerHTML =
          escapeHtml(poster.program) +
          ' &middot; <span class="text-cyan">' +
          escapeHtml(poster.university) +
          '</span> (' +
          escapeHtml(poster.country) +
          ')';
      }
      if (lightboxSchEl) {
        if (poster.scholarship) {
          lightboxSchEl.hidden = false;
          lightboxSchEl.innerHTML =
            ICONS.award + '<span>' + escapeHtml(poster.scholarship) + '</span>';
        } else {
          lightboxSchEl.hidden = true;
          lightboxSchEl.textContent = '';
        }
      }
      if (lightboxImgEl) {
        lightboxImgEl.src = poster.image;
        lightboxImgEl.alt = poster.alt;
      }
      if (lightboxCounterEl) {
        lightboxCounterEl.textContent =
          lightboxIdx + 1 + ' / ' + currentFilteredPosters.length;
      }
    }

    function render() {
      if (filtersEl) {
        filtersEl.innerHTML = STORY_FILTERS.map(function (tab) {
          const active = regionFilter === tab.id;
          return (
            '<button type="button" data-story-region="' +
            escapeHtml(tab.id) +
            '" class="filter-btn' +
            (active ? ' is-active' : '') +
            '">' +
            escapeHtml(tab.label) +
            '</button>'
          );
        }).join('');
      }

      if (schToggleBtn) {
        schToggleBtn.setAttribute('aria-pressed', String(scholarshipsOnly));
        schToggleBtn.classList.toggle('is-active', scholarshipsOnly);
      }

      const q = searchQuery.trim().toLowerCase();

      // 1. Testimonials
      const matchedStories = storiesData.filter(function (s) {
        const matchesRegion =
          regionFilter === 'all' ||
          (regionFilter === 'global'
            ? s.destinationId === 'east-asia'
            : s.destinationId === regionFilter);
        const matchesSearch =
          !q ||
          s.studentName.toLowerCase().includes(q) ||
          s.university.toLowerCase().includes(q) ||
          s.program.toLowerCase().includes(q) ||
          s.destinationLabel.toLowerCase().includes(q);
        const matchesSch =
          !scholarshipsOnly ||
          s.outcomeMetric.toLowerCase().includes('scholarship');
        return matchesRegion && matchesSearch && matchesSch;
      });

      if (testimonialsSectionEl && testimonialsGridEl) {
        if (matchedStories.length === 0) {
          testimonialsSectionEl.hidden = true;
        } else {
          testimonialsSectionEl.hidden = false;
          if (testimonialsCountEl) {
            testimonialsCountEl.textContent =
              'Showing ' +
              matchedStories.length +
              ' of ' +
              storiesData.length +
              ' featured reviews';
          }
          testimonialsGridEl.innerHTML = matchedStories
            .map(function (story) {
              const imgClass = story.isCircularPortrait ? 'is-circular' : '';
              return (
                '<article class="glass-card spotlight-card reveal" style="overflow:hidden;">' +
                '<div class="spotlight-glow" aria-hidden="true"></div>' +
                '<div class="spotlight-content" style="display:flex;flex-direction:column;justify-content:space-between;">' +
                '<div>' +
                '<div class="testimonial-media">' +
                '<img src="' +
                escapeHtml(story.portraitImage) +
                '" alt="' +
                escapeHtml(story.portraitAlt || story.studentName) +
                '" data-testimonial-id="' +
                escapeHtml(story.id) +
                '" loading="lazy" class="' +
                imgClass +
                '" />' +
                '<div class="media-scrim" aria-hidden="true" style="height:3rem;top:auto;"></div>' +
                '</div>' +
                '<div class="p-6" style="padding-bottom:0;">' +
                '<div class="flex-wrap-gap text-xs text-secondary" style="gap:0.4rem;">' +
                '<span class="font-semibold text-cyan">' +
                escapeHtml(story.destinationLabel) +
                '</span><span aria-hidden="true">&middot;</span><span>' +
                escapeHtml(story.degreeLevel) +
                '</span></div>' +
                '<p class="font-display text-sm font-semibold text-amber mt-2">' +
                escapeHtml(story.outcomeMetric) +
                '</p>' +
                '<blockquote class="text-sm text-secondary mt-3">&ldquo;' +
                escapeHtml(story.quote) +
                '&rdquo;</blockquote></div></div>' +
                '<div class="divider-top p-6" style="margin-top:1.5rem;padding-top:1rem;">' +
                '<p class="font-display font-semibold text-white">' +
                escapeHtml(story.studentName) +
                '</p>' +
                '<p class="text-xs text-secondary mt-1">Origin: ' +
                escapeHtml(story.originCountry) +
                ' &middot; Admitted to ' +
                escapeHtml(story.university) +
                '</p>' +
                '<p class="text-xs text-muted mt-1">' +
                escapeHtml(story.program + ' · ' + story.intakeYear) +
                '</p></div></div></article>'
              );
            })
            .join('');

          // Attach graceful initials fallback if any portrait fails
          testimonialsGridEl
            .querySelectorAll('img[data-testimonial-id]')
            .forEach(function (img) {
              img.addEventListener('error', function () {
                const story = storiesData.find(function (s) {
                  return s.id === img.dataset.testimonialId;
                });
                const parent = img.parentElement;
                if (!parent || !story) return;
                parent.innerHTML =
                  '<div class="testimonial-initials">' +
                  '<div class="testimonial-initials-badge">' +
                  escapeHtml(getInitials(story.studentName)) +
                  '</div>' +
                  '<p class="text-xs font-semibold text-cyan mt-3">' +
                  escapeHtml(story.destinationLabel) +
                  '</p>' +
                  '<p class="text-xs text-muted mt-1">' +
                  escapeHtml(story.university) +
                  '</p></div>';
              });
            });

          observeReveals(testimonialsGridEl);
        }
      }

      if (galleryDividerEl) {
        galleryDividerEl.classList.toggle('divider-top', matchedStories.length > 0);
      }

      // 2. Archive Posters
      currentFilteredPosters = galleryData.filter(function (poster) {
        const matchesRegion =
          regionFilter === 'all' || poster.region === regionFilter;
        const matchesSch = !scholarshipsOnly || Boolean(poster.scholarship);
        const matchesSearch =
          !q ||
          poster.studentName.toLowerCase().includes(q) ||
          poster.university.toLowerCase().includes(q) ||
          poster.program.toLowerCase().includes(q) ||
          poster.country.toLowerCase().includes(q) ||
          (poster.scholarship && poster.scholarship.toLowerCase().includes(q));
        return matchesRegion && matchesSch && matchesSearch;
      });

      const totalPages = Math.max(
        1,
        Math.ceil(currentFilteredPosters.length / PAGE_SIZE)
      );
      if (galleryPage > totalPages) galleryPage = totalPages;
      const start = (galleryPage - 1) * PAGE_SIZE;
      const visiblePosters = currentFilteredPosters.slice(start, start + PAGE_SIZE);

      if (galleryShowingEl) {
        galleryShowingEl.textContent =
          currentFilteredPosters.length === 0
            ? '0 matching placements'
            : 'Showing ' +
              (start + 1) +
              '–' +
              Math.min(start + PAGE_SIZE, currentFilteredPosters.length) +
              ' of ' +
              currentFilteredPosters.length;
      }

      if (galleryGridEl && galleryEmptyEl) {
        if (currentFilteredPosters.length === 0) {
          galleryGridEl.innerHTML = '';
          galleryEmptyEl.hidden = false;
        } else {
          galleryEmptyEl.hidden = true;
          galleryGridEl.innerHTML = visiblePosters
            .map(function (poster, idx) {
              const absIdx = start + idx;
              return (
                '<article class="glass-card spotlight-card" style="overflow:hidden;">' +
                '<div class="spotlight-glow" aria-hidden="true"></div>' +
                '<div class="spotlight-content" style="display:flex;flex-direction:column;justify-content:space-between;">' +
                '<button type="button" data-poster-idx="' +
                absIdx +
                '" class="story-poster-btn">' +
                '<img src="' +
                escapeHtml(poster.image) +
                '" alt="' +
                escapeHtml(poster.alt) +
                '" loading="lazy" />' +
                '<span class="expand-tag">Expand</span></button>' +
                '<div class="divider-top p-5" style="flex:1;padding:1rem;">' +
                '<div class="flex-between" style="gap:0.5rem;">' +
                '<span class="flex-wrap-gap text-xs font-semibold text-cyan" style="gap:0.25rem;">' +
                ICONS.mapPin +
                '<span>' +
                escapeHtml(poster.country) +
                '</span></span>' +
                (poster.scholarship
                  ? '<span class="scholarship-chip">' +
                    ICONS.award +
                    '<span>' +
                    escapeHtml(poster.scholarship) +
                    '</span></span>'
                  : '') +
                '</div>' +
                '<h3 class="font-display font-bold text-white mt-2" style="font-size:1rem;">' +
                escapeHtml(poster.studentName) +
                '</h3>' +
                '<p class="text-xs font-semibold text-secondary mt-1">' +
                escapeHtml(poster.university) +
                '</p>' +
                '<p class="flex-wrap-gap text-xs text-muted mt-1" style="align-items:flex-start;gap:0.35rem;">' +
                ICONS.gradCap +
                '<span>' +
                escapeHtml(poster.program) +
                '</span></p></div></div></article>'
              );
            })
            .join('');
        }
      }

      if (paginationEl) {
        if (totalPages <= 1 || currentFilteredPosters.length === 0) {
          paginationEl.hidden = true;
        } else {
          paginationEl.hidden = false;
          if (prevBtnEl) prevBtnEl.disabled = galleryPage <= 1;
          if (nextBtnEl) nextBtnEl.disabled = galleryPage >= totalPages;
          if (pageNumsEl) {
            const buttons = [];
            for (let p = 1; p <= totalPages; p++) {
              const active = p === galleryPage;
              buttons.push(
                '<button type="button" data-gallery-page="' +
                  p +
                  '" aria-current="' +
                  (active ? 'page' : 'false') +
                  '" class="page-num-btn' +
                  (active ? ' is-active' : '') +
                  '">' +
                  p +
                  '</button>'
              );
            }
            pageNumsEl.innerHTML = buttons.join('');
          }
        }
      }
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-story-region]');
        if (!btn) return;
        regionFilter = btn.dataset.storyRegion || 'all';
        galleryPage = 1;
        lightboxIdx = null;
        renderLightbox();
        render();
      });
    }
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        searchQuery = searchEl.value;
        galleryPage = 1;
        lightboxIdx = null;
        renderLightbox();
        render();
      });
    }
    if (schToggleBtn) {
      schToggleBtn.addEventListener('click', function () {
        scholarshipsOnly = !scholarshipsOnly;
        galleryPage = 1;
        lightboxIdx = null;
        renderLightbox();
        render();
      });
    }
    if (resetBtnEl) {
      resetBtnEl.addEventListener('click', function () {
        regionFilter = 'all';
        searchQuery = '';
        scholarshipsOnly = false;
        galleryPage = 1;
        if (searchEl) searchEl.value = '';
        render();
      });
    }
    if (galleryGridEl) {
      galleryGridEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-poster-idx]');
        if (!btn) return;
        lightboxIdx = Number(btn.dataset.posterIdx);
        renderLightbox();
        if (lightboxCloseEl) lightboxCloseEl.focus();
      });
    }
    if (prevBtnEl) {
      prevBtnEl.addEventListener('click', function () {
        galleryPage = Math.max(1, galleryPage - 1);
        render();
      });
    }
    if (nextBtnEl) {
      nextBtnEl.addEventListener('click', function () {
        galleryPage += 1;
        render();
      });
    }
    if (pageNumsEl) {
      pageNumsEl.addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-gallery-page]');
        if (!btn) return;
        galleryPage = Number(btn.dataset.galleryPage) || 1;
        render();
      });
    }

    // Lightbox Controls & Keyboard
    if (lightboxEl) {
      lightboxEl.addEventListener('click', function (e) {
        if (lightboxDialogEl && !lightboxDialogEl.contains(e.target)) {
          lightboxIdx = null;
          renderLightbox();
        }
      });
    }
    if (lightboxCloseEl) {
      lightboxCloseEl.addEventListener('click', function () {
        lightboxIdx = null;
        renderLightbox();
      });
    }
    if (lightboxPrevEl) {
      lightboxPrevEl.addEventListener('click', function () {
        if (lightboxIdx === null || !currentFilteredPosters.length) return;
        lightboxIdx =
          (lightboxIdx - 1 + currentFilteredPosters.length) %
          currentFilteredPosters.length;
        renderLightbox();
      });
    }
    if (lightboxNextEl) {
      lightboxNextEl.addEventListener('click', function () {
        if (lightboxIdx === null || !currentFilteredPosters.length) return;
        lightboxIdx = (lightboxIdx + 1) % currentFilteredPosters.length;
        renderLightbox();
      });
    }
    window.addEventListener('keydown', function (e) {
      if (lightboxIdx === null || !currentFilteredPosters.length) return;
      if (e.key === 'Escape') {
        lightboxIdx = null;
        renderLightbox();
      } else if (e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % currentFilteredPosters.length;
        renderLightbox();
      } else if (e.key === 'ArrowLeft') {
        lightboxIdx =
          (lightboxIdx - 1 + currentFilteredPosters.length) %
          currentFilteredPosters.length;
        renderLightbox();
      }
    });

    render();
  }

  /* =========================================================
     9. About Page Controller
     ========================================================= */
  function initAboutPage() {
    const teamGridEl = document.getElementById('about-team-grid');
    if (teamGridEl && Array.isArray(GEX_DATA.CONSULTANCY_TEAM)) {
      teamGridEl.innerHTML = GEX_DATA.CONSULTANCY_TEAM.map(function (member) {
        return (
          '<article class="glass-card spotlight-card p-6 reveal">' +
          '<div class="spotlight-glow" aria-hidden="true"></div>' +
          '<div class="spotlight-content" style="display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div>' +
          '<p class="text-xs font-semibold text-amber">' +
          escapeHtml(member.specialization) +
          '</p>' +
          '<h3 class="font-display font-bold text-white mt-2" style="font-size:1.25rem;">' +
          escapeHtml(member.name) +
          '</h3>' +
          '<p class="text-sm font-semibold text-cyan mt-1">' +
          escapeHtml(member.role) +
          '</p>' +
          '<p class="text-sm text-secondary mt-3">' +
          escapeHtml(member.bio) +
          '</p></div>' +
          '<div class="divider-top mt-5 text-xs text-muted">' +
          '<p>' +
          escapeHtml(member.experience) +
          '</p>' +
          '<p class="mt-1">Languages: ' +
          escapeHtml(member.languages) +
          '</p></div></div></article>'
        );
      }).join('');
      observeReveals(teamGridEl);
    }
  }

  /* =========================================================
     10. Contact & Consultation Page Controller
     ========================================================= */
  function initContactPage() {
    const CONSULTATION_EMAIL =
      (GEX_DATA.COMPANY_CONTACT && GEX_DATA.COMPANY_CONTACT.email) ||
      'info.globaleduexp@gmail.com';

    const STUDY_DESTINATION_OPTIONS = [
      'Malaysia',
      'Europe (Germany / EU)',
      'United Kingdom',
      'East Asia (Japan / South Korea)',
      'Canada / USA / Australia',
      'Rest of the World',
      'Undecided / Need Guidance',
    ];
    const DEGREE_LEVELS = ['Foundation', 'Diploma', 'Undergraduate', 'Masters'];
    const COUNSELING_TIME_SLOTS = [
      '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
      '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
      '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
    ];

    const UNSAFE_BIDI_AND_CONTROL_REGEX =
      /[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
    const SCRIPT_URI_OR_EVENT_REGEX =
      /(?:<\s*\/?\s*script|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:error|load|click|mouseover|focus)\s*=)/i;
    const PREFERRED_DATE_TIME_REGEX =
      /^(0?[1-9]|[12][0-9]|3[01])\/(0?[1-9]|1[0-2])\/(\d{4}),\s*(0?[1-9]|1[0-2]):([0-5][0-9])\s*(AM|PM)$/i;

    function sanitizeInput(value) {
      return String(value || '')
        .replace(UNSAFE_BIDI_AND_CONTROL_REGEX, ' ')
        .replace(/[<>]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function stripHeaderBreaks(value) {
      return String(value || '')
        .replace(/[\r\n\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]+/g, ' ')
        .replace(/[<>]/g, '')
        .trim();
    }

    function isValidCalendarDate(day, month, year) {
      if (month < 1 || month > 12 || day < 1 || year < 1900 || year > 2100) {
        return false;
      }
      const dt = new Date(year, month - 1, day);
      return (
        dt.getFullYear() === year &&
        dt.getMonth() === month - 1 &&
        dt.getDate() === day
      );
    }

    function normalizePreferredDateTime(raw) {
      const cleaned = sanitizeInput(raw);
      const match = cleaned.match(PREFERRED_DATE_TIME_REGEX);
      if (!match) return cleaned;
      return (
        match[1].padStart(2, '0') +
        '/' +
        match[2].padStart(2, '0') +
        '/' +
        match[3] +
        ', ' +
        match[4].padStart(2, '0') +
        ':' +
        match[5] +
        ' ' +
        match[6].toUpperCase()
      );
    }

    function extractIsoDateFromPreferred(preferred) {
      const match = String(preferred || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
      if (!match) return '';
      const d = Number(match[1]);
      const m = Number(match[2]);
      const y = Number(match[3]);
      if (!isValidCalendarDate(d, m, y)) return '';
      return (
        match[3] +
        '-' +
        match[2].padStart(2, '0') +
        '-' +
        match[1].padStart(2, '0')
      );
    }

    function extractTimeFromPreferred(preferred) {
      const match = String(preferred || '').match(
        /,\s*(0?[1-9]|1[0-2]):([0-5][0-9])\s*(AM|PM)$/i
      );
      if (!match) return '';
      return (
        match[1].padStart(2, '0') +
        ':' +
        match[2] +
        ' ' +
        match[3].toUpperCase()
      );
    }

    function formatIsoDateToSlash(iso) {
      const match = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!match) return '';
      return match[3] + '/' + match[2] + '/' + match[1];
    }

    function getTodaySlashDate() {
      const now = new Date();
      return (
        String(now.getDate()).padStart(2, '0') +
        '/' +
        String(now.getMonth() + 1).padStart(2, '0') +
        '/' +
        String(now.getFullYear())
      );
    }

    const previewTitleEl = document.getElementById('preview-title');
    const previewDestEl = document.getElementById('preview-dest');
    const previewDegreeEl = document.getElementById('preview-degree');
    const previewSlotEl = document.getElementById('preview-slot');

    const confirmedBoxEl = document.getElementById('consultation-confirmed');
    const confirmSummaryEl = document.getElementById('confirm-summary');
    const confirmRefIdEl = document.getElementById('confirm-ref-id');
    const confirmMailtoEl = document.getElementById('confirm-mailto-btn');
    const confirmResetBtnEl = document.getElementById('confirm-reset-btn');

    const formEl = document.getElementById('consultation-form');
    const submitErrorEl = document.getElementById('form-submit-error');
    const honeypotEl = document.getElementById('consultation-website');
    const fullNameEl = document.getElementById('fullName');
    const emailEl = document.getElementById('email');
    const phoneEl = document.getElementById('phone');
    const prefDtEl = document.getElementById('preferredDateTime');
    const pickDateEl = document.getElementById('pick-date');
    const pickTimeEl = document.getElementById('pick-time');
    const destEl = document.getElementById('destination');
    const degreeEl = document.getElementById('degreeLevel');
    const msgEl = document.getElementById('message');
    const submitBtnEl = document.getElementById('submit-btn');

    if (!formEl) return;

    // Populate destination & time options
    if (destEl) {
      destEl.innerHTML = STUDY_DESTINATION_OPTIONS.map(function (opt) {
        return '<option value="' + escapeHtml(opt) + '">' + escapeHtml(opt) + '</option>';
      }).join('');
      destEl.value = STUDY_DESTINATION_OPTIONS[0];
    }

    if (pickTimeEl) {
      pickTimeEl.innerHTML =
        '<option value="">Select time slot</option>' +
        COUNSELING_TIME_SLOTS.map(function (slot) {
          return '<option value="' + escapeHtml(slot) + '">' + escapeHtml(slot) + '</option>';
        }).join('');
    }

    function refreshDegreeOptions() {
      if (!degreeEl || !destEl) return;
      const destVal = destEl.value;
      const allowPathway =
        destVal === 'Malaysia' || destVal === 'Undecided / Need Guidance';
      const available = allowPathway
        ? DEGREE_LEVELS
        : DEGREE_LEVELS.filter(function (l) {
            return l === 'Undergraduate' || l === 'Masters';
          });
      const current = degreeEl.value;
      degreeEl.innerHTML = available
        .map(function (lvl) {
          return '<option value="' + escapeHtml(lvl) + '">' + escapeHtml(lvl) + '</option>';
        })
        .join('');
      if (available.includes(current)) {
        degreeEl.value = current;
      } else {
        degreeEl.value = 'Undergraduate';
      }
    }

    function updatePreview() {
      if (previewTitleEl && fullNameEl) {
        const trimmed = fullNameEl.value.trim();
        previewTitleEl.textContent = trimmed
          ? 'Brief for ' + trimmed
          : 'Your Consultation Summary';
      }
      if (previewDestEl && destEl) previewDestEl.textContent = destEl.value;
      if (previewDegreeEl && degreeEl) previewDegreeEl.textContent = degreeEl.value;
      if (previewSlotEl && prefDtEl) {
        previewSlotEl.textContent =
          prefDtEl.value.trim() || 'Select date & time';
      }
    }

    function syncPickersFromInput() {
      if (!prefDtEl) return;
      const val = prefDtEl.value;
      if (pickDateEl) pickDateEl.value = extractIsoDateFromPreferred(val);
      if (pickTimeEl) pickTimeEl.value = extractTimeFromPreferred(val);
      updatePreview();
    }

    if (pickDateEl) {
      pickDateEl.addEventListener('change', function () {
        const dateSlash = formatIsoDateToSlash(pickDateEl.value);
        if (!dateSlash || !prefDtEl) return;
        const currentTime =
          extractTimeFromPreferred(prefDtEl.value) || '12:00 PM';
        prefDtEl.value = dateSlash + ', ' + currentTime;
        syncPickersFromInput();
      });
    }

    if (pickTimeEl) {
      pickTimeEl.addEventListener('change', function () {
        const slot = pickTimeEl.value;
        if (!slot || !prefDtEl) return;
        const existingIso = extractIsoDateFromPreferred(prefDtEl.value);
        const dateSlash = existingIso
          ? formatIsoDateToSlash(existingIso)
          : getTodaySlashDate();
        prefDtEl.value = dateSlash + ', ' + slot;
        syncPickersFromInput();
      });
    }

    if (prefDtEl) {
      prefDtEl.addEventListener('input', syncPickersFromInput);
    }
    if (fullNameEl) fullNameEl.addEventListener('input', updatePreview);
    if (destEl) {
      destEl.addEventListener('change', function () {
        refreshDegreeOptions();
        updatePreview();
      });
    }
    if (degreeEl) {
      degreeEl.addEventListener('change', updatePreview);
    }

    refreshDegreeOptions();
    updatePreview();

    function setFieldError(id, msg) {
      const el = document.getElementById('err-' + id);
      if (!el) return;
      if (msg) {
        el.textContent = msg;
        el.hidden = false;
      } else {
        el.textContent = '';
        el.hidden = true;
      }
    }

    function clearAllErrors() {
      [
        'fullName',
        'email',
        'phone',
        'preferredDateTime',
        'destination',
        'degreeLevel',
        'message',
      ].forEach(function (field) {
        setFieldError(field, '');
      });
      if (submitErrorEl) {
        submitErrorEl.textContent = '';
        submitErrorEl.hidden = true;
      }
    }

    function validateForm() {
      const errors = {};
      const fullName = sanitizeInput(fullNameEl ? fullNameEl.value : '');
      const email = sanitizeInput(emailEl ? emailEl.value : '');
      const phone = sanitizeInput(phoneEl ? phoneEl.value : '');
      const rawDt = sanitizeInput(prefDtEl ? prefDtEl.value : '');
      const destination = destEl ? destEl.value : '';
      const degreeLevel = degreeEl ? degreeEl.value : '';
      const message = sanitizeInput(msgEl ? msgEl.value : '');

      if (fullName.length < 2) {
        errors.fullName = 'Please enter your full name (at least 2 characters).';
      } else if (fullName.length > 100) {
        errors.fullName = 'Full name cannot exceed 100 characters.';
      } else if (SCRIPT_URI_OR_EVENT_REGEX.test(fullName)) {
        errors.fullName = 'Invalid characters detected in full name.';
      }

      if (
        email.length < 5 ||
        email.length > 120 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        errors.email = 'Please provide a valid email address.';
      }

      if (phone.length < 7 || !/^\+?[0-9\s\-()]{7,30}$/.test(phone)) {
        errors.phone =
          'Use digits, spaces, parentheses, hyphens, or a leading + sign (7–30 chars).';
      }

      const dtMatch = rawDt.match(PREFERRED_DATE_TIME_REGEX);
      if (
        !dtMatch ||
        !isValidCalendarDate(
          Number(dtMatch[1]),
          Number(dtMatch[2]),
          Number(dtMatch[3])
        )
      ) {
        errors.preferredDateTime =
          'Use Date, Time format — Example: 01/01/2026, 12:00 PM';
      }

      if (!STUDY_DESTINATION_OPTIONS.includes(destination)) {
        errors.destination = 'Please select a preferred study destination.';
      }
      if (!DEGREE_LEVELS.includes(degreeLevel)) {
        errors.degreeLevel = 'Please select your desired degree level.';
      }
      if (message.length > 1500) {
        errors.message = 'Message cannot exceed 1,500 characters.';
      } else if (SCRIPT_URI_OR_EVENT_REGEX.test(message)) {
        errors.message = 'Unsupported markup or script pattern detected in message.';
      }

      return {
        ok: Object.keys(errors).length === 0,
        errors: errors,
        data: {
          fullName: fullName,
          email: email,
          phone: phone,
          preferredDateTime: normalizePreferredDateTime(rawDt),
          destination: destination,
          degreeLevel: degreeLevel,
          message: message,
        },
      };
    }

    let lastSubmitTs = 0;

    formEl.addEventListener('submit', async function (e) {
      e.preventDefault();
      clearAllErrors();

      if (honeypotEl && honeypotEl.value.trim().length > 0) {
        return;
      }

      const validation = validateForm();
      if (!validation.ok) {
        Object.keys(validation.errors).forEach(function (field) {
          setFieldError(field, validation.errors[field]);
        });
        return;
      }

      const now = Date.now();
      if (now - lastSubmitTs < 5000) {
        if (submitErrorEl) {
          submitErrorEl.textContent =
            'Please wait a few seconds before submitting another request.';
          submitErrorEl.hidden = false;
        }
        return;
      }

      const data = validation.data;
      let refId =
        'GEX-' +
        Date.now().toString(36).toUpperCase() +
        '-' +
        Math.random().toString(36).slice(2, 6).toUpperCase();

      if (submitBtnEl) {
        submitBtnEl.disabled = true;
        submitBtnEl.textContent = 'Submitting Request...';
      }

      if (
        window.GEX_FIREBASE_PUBLIC &&
        typeof window.GEX_FIREBASE_PUBLIC.submitConsultation === 'function'
      ) {
        try {
          const firestoreId = await window.GEX_FIREBASE_PUBLIC.submitConsultation(data);
          if (firestoreId) {
            refId = firestoreId;
          }
        } catch {
          // Continue with email relay & local backup if offline
        }
      }

      let emailRelayed = false;
      try {
        const controller =
          typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller
          ? window.setTimeout(function () {
              controller.abort();
            }, 6500)
          : null;

        const safeSubject = stripHeaderBreaks(
          'New Consultation Booking: ' +
            data.fullName +
            ' (' +
            data.destination +
            ')'
        ).slice(0, 180);
        const safeReplyTo = stripHeaderBreaks(data.email).slice(0, 120);

        const res = await fetch(
          'https://formsubmit.co/ajax/' + encodeURIComponent(CONSULTATION_EMAIL),
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            signal: controller ? controller.signal : undefined,
            body: JSON.stringify({
              _subject: safeSubject,
              _replyto: safeReplyTo,
              referenceId: refId,
              fullName: data.fullName,
              email: data.email,
              phone: data.phone,
              destination: data.destination,
              degreeLevel: data.degreeLevel,
              preferredDateTime: data.preferredDateTime,
              message: data.message,
            }),
          }
        );
        if (timer) window.clearTimeout(timer);
        emailRelayed = Boolean(res && res.ok);
      } catch {
        emailRelayed = false;
      } finally {
        if (submitBtnEl) {
          submitBtnEl.disabled = false;
          submitBtnEl.textContent = 'Confirm Consultation Booking';
        }
      }

      lastSubmitTs = Date.now();
      try {
        window.localStorage.setItem(
          'gex_last_consultation',
          JSON.stringify({ id: refId, createdAt: new Date().toISOString(), ...data })
        );
      } catch {
        // Ignore storage quota / private mode restrictions
      }

      // Show confirmation view
      formEl.hidden = true;
      if (confirmedBoxEl) confirmedBoxEl.hidden = false;
      if (confirmRefIdEl) confirmRefIdEl.textContent = refId;
      if (confirmSummaryEl) {
        confirmSummaryEl.innerHTML =
          'Thank you, <span class="font-semibold text-white">' +
          escapeHtml(data.fullName) +
          '</span>. Your consultation inquiry for <span class="font-semibold text-cyan">' +
          escapeHtml(data.destination) +
          '</span> (' +
          escapeHtml(data.degreeLevel) +
          ') on <span class="font-semibold text-white">' +
          escapeHtml(data.preferredDateTime) +
          '</span> has been recorded with Reference ID <span class="font-mono text-white">' +
          escapeHtml(refId) +
          '</span>.' +
          (emailRelayed
            ? ' It has been dispatched to <a href="mailto:' +
              escapeHtml(CONSULTATION_EMAIL) +
              '" class="text-cyan">' +
              escapeHtml(CONSULTATION_EMAIL) +
              '</a>. A senior advisor will contact you within 24–48 hours.'
            : ' Click &ldquo;Send Email Copy to Counselor&rdquo; below to dispatch directly via your email app to <a href="mailto:' +
              escapeHtml(CONSULTATION_EMAIL) +
              '" class="text-cyan">' +
              escapeHtml(CONSULTATION_EMAIL) +
              '</a>.');
      }

      if (confirmMailtoEl) {
        const subject = encodeURIComponent(
          'Consultation Booking (' +
            refId +
            '): ' +
            data.fullName +
            ' - ' +
            data.destination
        );
        const body = encodeURIComponent(
          [
            'Reference ID: ' + refId,
            'Full Name: ' + data.fullName,
            'Email Address: ' + data.email,
            'Phone / WhatsApp Number: ' + data.phone,
            'Preferred Date & Time: ' + data.preferredDateTime,
            'Preferred Study Destination: ' + data.destination,
            'Desired Degree Level: ' + data.degreeLevel,
            'Message: ' + (data.message || 'N/A'),
          ].join('\n')
        );
        confirmMailtoEl.setAttribute(
          'href',
          'mailto:' + CONSULTATION_EMAIL + '?subject=' + subject + '&body=' + body
        );
      }

      formEl.reset();
      if (destEl) destEl.value = STUDY_DESTINATION_OPTIONS[0];
      refreshDegreeOptions();
      updatePreview();
    });

    if (confirmResetBtnEl) {
      confirmResetBtnEl.addEventListener('click', function () {
        if (confirmedBoxEl) confirmedBoxEl.hidden = true;
        formEl.hidden = false;
        clearAllErrors();
      });
    }
  }

  /* =========================================================
     11. Bootstrapper
     ========================================================= */
  function bootstrap() {
    initFlightCanvas();
    initShell();

    const page = document.body ? document.body.dataset.page : '';
    switch (page) {
      case 'home':
        initHomePage();
        break;
      case 'destinations':
        initDestinationsPage();
        break;
      case 'services':
        initServicesPage();
        break;
      case 'scholarships':
        initScholarshipsPage();
        break;
      case 'partners':
        initPartnersPage();
        break;
      case 'stories':
        initStoriesPage();
        break;
      case 'about':
        initAboutPage();
        break;
      case 'contact':
        initContactPage();
        break;
      default:
        break;
    }

    observeReveals(document);
    initCounters(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
