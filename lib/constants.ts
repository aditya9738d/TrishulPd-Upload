// Static data constants for the Field Data Upload System

// Employee Master Data
export const EMPLOYEE_DATA = [
    { zone: 'West', district: 'PUNE', hq: 'PUNE', name: 'Kannan S', designation: 'PDM', employeeCode: 'TRB001', doj: '01/06/2023', reportingToName: 'Anurag bhatnagar', reportingToDesignation: 'Tech advisor' },
    { zone: 'North', district: 'NOIDA', hq: 'NOIDA', name: 'Jagrati Bhandari', designation: 'Admin', employeeCode: 'TRB003', doj: '14/08/2023', reportingToName: 'Gagan Jeet Singh', reportingToDesignation: 'SRF' },
    { zone: 'South', district: 'HYDERABAD', hq: 'HYDERABAD', name: 'Vedukola Pulla Reddy', designation: 'PDAM', employeeCode: 'TRB006', doj: '02/05/2024', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'North', district: 'NOIDA', hq: 'NOIDA', name: 'Dr. Raktim Mitra', designation: 'AS', employeeCode: 'TRB008', doj: '20/06/2024', reportingToName: 'Anurag bhatnagar', reportingToDesignation: 'Tech advisor' },
    { zone: 'North', district: 'NOIDA', hq: 'NOIDA', name: 'Gagan Jeet Singh', designation: 'SRF', employeeCode: 'TRB010', doj: '01/06/2024', reportingToName: 'Anurag bhatnagar', reportingToDesignation: 'Tech advisor' },
    { zone: 'West', district: 'PUNE', hq: 'PUNE', name: 'Swathy PS', designation: 'JRF', employeeCode: 'TRB015', doj: '01/06/2025', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'West', district: 'PUNE', hq: 'PUNE', name: 'Dr. Rodrick Lepcha', designation: 'RA', employeeCode: 'TRB016', doj: '02/02/2025', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'North', district: 'SHIMLA', hq: 'SHIMLA', name: 'Deevansh Sharma', designation: 'PDO', employeeCode: '208660', doj: '01/04/2025', reportingToName: 'Gagan Jeet Singh', reportingToDesignation: 'SRF' },
    { zone: 'North', district: 'KARNAL', hq: 'KARNAL', name: 'Sahil', designation: 'PDO', employeeCode: '163986', doj: '20/05/2024', reportingToName: 'Gagan Jeet Singh', reportingToDesignation: 'SRF' },
    { zone: 'North', district: 'HISAR', hq: 'HISAR', name: 'Rajkumar', designation: 'TA', employeeCode: '218870', doj: '01/06/2025', reportingToName: 'Gagan Jeet Singh', reportingToDesignation: 'SRF' },
    { zone: 'North', district: 'NOIDA', hq: 'NOIDA', name: 'Abhishek Kumar', designation: 'TA', employeeCode: '187706', doj: '11/11/2024', reportingToName: 'Gagan Jeet Singh', reportingToDesignation: 'SRF' },
    { zone: 'North', district: 'NOIDA', hq: 'NOIDA', name: 'Arjun Kumar', designation: 'Assistant', employeeCode: '186691', doj: '01/11/2024', reportingToName: 'Anurag bhatnagar', reportingToDesignation: 'Tech advisor' },
    { zone: 'West', district: 'PUNE', hq: 'PUNE', name: 'Dhananjay Amruta Darawade', designation: 'PDO', employeeCode: '164033', doj: '20/05/2024', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'West', district: 'PUNE', hq: 'PUNE', name: 'Hemant Sudhakar Deshmukh', designation: 'TA', employeeCode: '209443', doj: '21/04/2025', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'West', district: 'NASHIK', hq: 'NASHIK', name: 'Akash Sampat Rajole', designation: 'TA', employeeCode: '177060', doj: '23/08/2024', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'West', district: 'NASHIK', hq: 'NASHIK', name: 'Vivek Kamble', designation: 'PDO', employeeCode: '250219', doj: '15/12/2025', reportingToName: 'Kannan S', reportingToDesignation: 'PDM' },
    { zone: 'South', district: 'HYDERABAD', hq: 'HYDERABAD', name: 'T Omkareshwar', designation: 'PDO', employeeCode: '163984', doj: '21/05/2024', reportingToName: 'Vedukola Pulla Reddy', reportingToDesignation: 'PDAM' },
    { zone: 'South', district: 'HYDERABAD', hq: 'HYDERABAD', name: 'Vedikola Narendra Reddy', designation: 'TA', employeeCode: '186045', doj: '25/10/2024', reportingToName: 'Vedukola Pulla Reddy', reportingToDesignation: 'PDAM' },
    { zone: 'South', district: 'ANANTAPUR', hq: 'ANANTAPUR', name: 'Yakkaluru Pavan Kumar', designation: 'PDO', employeeCode: '171318', doj: '15/07/2024', reportingToName: 'Vedukola Pulla Reddy', reportingToDesignation: 'PDAM' },
    { zone: 'South', district: 'HYDERABAD', hq: 'HYDERABAD', name: 'Shiva Reddy', designation: 'JRF', employeeCode: '251339', doj: '01/11/2025', reportingToName: 'Vedukola Pulla Reddy', reportingToDesignation: 'PDAM' },
    { zone: 'South', district: 'HYDERABAD', hq: 'HYDERABAD', name: 'Uday Kumar', designation: 'TA', employeeCode: '233494', doj: '12/09/2025', reportingToName: 'Vedukola Pulla Reddy', reportingToDesignation: 'PDAM' }
];

export const ZONE_OPTIONS = ['North', 'South', 'East', 'West'];
export const DESIGNATION_OPTIONS = ['PDM', 'PDAM', 'Admin', 'AS', 'SRF', 'JRF', 'RA', 'PDO', 'TA', 'Assistant', 'Tech advisor', 'MDO', 'RF', 'Zonal Head'];
export const TYPE_OF_STUDY_OPTIONS = ['Field', 'Nursery', 'Hydroponics', 'Aeroponics'];
export const DESIGN_TYPE_OPTIONS = ['CRD', 'RBD', 'NRRT'];
export const SOIL_TYPE_OPTIONS = ['Black', 'Red', 'Sandy', 'Loam', 'Sandy loam', 'Alluvial'];

export const CROP_CATEGORY_DATA: Record<string, string[]> = {
    'Aromatic': ['Basil', 'Citronella', 'Curry Leaf', 'Eucalyptus citriodora', 'Geranium', 'Japanese Mint', 'Lavender', 'Lemongrass', 'Palmarosa', 'Peppermint', 'Rosemary', 'Spearmint', 'Vetiver'],
    'Cereal': ['Amaranth Grain', 'Barley', 'Barnyard Millet', 'Black Rice', 'Brown Top Millet', 'Finger Millet', 'Foxtail Millet', 'Hybrid Maize', 'Kodo Millet', 'Little Millet', 'Maize', 'Oats', 'Pearl Millet', 'Popcorn Maize', 'Rice', 'Wheat', 'Sorghum', 'Sweet Corn', 'Triticale'],
    'Pulses': ['Black Gram', 'Chickpea', 'Cowpea', 'Field Pea', 'Green Gram', 'Horse Gram', 'Lentil', 'Pigeon Pea', 'Soybean'],
    'Oilseeds': ['Castor', 'Groundnut', 'Linseed', 'Mustard', 'Niger', 'Rapeseed', 'Safflower', 'Sesame', 'Sunflower'],
    'Vegetables': ['Brinjal', 'Cabbage', 'Capsicum', 'Carrot', 'Cauliflower', 'Chili', 'Cucumber', 'Okra', 'Onion', 'Potato', 'Radish', 'Tomato', 'Bitter Gourd', 'Bottle Gourd', 'Pumpkin', 'Ridge Gourd', 'Snake Gourd'],
    'Fruits': ['Apple', 'Banana', 'Citrus', 'Grapes', 'Guava', 'Mango', 'Papaya', 'Pomegranate', 'Watermelon', 'Muskmelon', 'Custard Apple', 'Fig'],
    'Fibre Crop': ['Cotton', 'Jute', 'Flax', 'Coir'],
    'Commercial': ['Sugarcane', 'Tea', 'Coffee', 'Rubber', 'Tobacco'],
    'Spices': ['Black Pepper', 'Cardamom', 'Cinnamon', 'Cloves', 'Coriander', 'Cumin', 'Fenugreek', 'Garlic', 'Ginger', 'Nutmeg', 'Turmeric']
};

export const OBSERVATION_PARAMETER_DATA: Record<string, Record<string, string[]>> = {
    'Morphological': {
        'Quantitative': ['Plant Height', 'Leaf area', 'Tillering /Branching', 'Stem girth', 'No Of Flowers', 'Days to Flower', 'Fruits No', 'Fruits Weight', 'Fruit Size', 'Days to Maturity', 'Grain/ Fruit yield', 'Harvest Index'],
        'Qualitative': ['Plant Vigor', 'Chlorosis', 'Necrosis', 'Leaf curl', 'Growth uniformity', 'Canopy spread', 'Root development', 'Flower and fruit abundance', 'Fruit quality', 'Fruit carcking', 'Fruit color maturity', 'Fruit uniformity', 'Firmness', 'Shelf life', 'Senescence rate', 'Stress recovery', 'Wilting']
    },
    'Physiology-Field': {
        'Basic': ['SPAD', 'NDVI', 'Pedicle Strength'],
        'Stress': ['MSI', 'RWC', 'FvFm', 'CTD', 'IRGA', 'Photosynthetic rate', 'Stomatal conductance', 'Transpiration rate', 'Water use efficiency']
    },
    'Physiology-Lab': {
        'NuE': ['Major Nutrient', 'Macronutrients', 'Micronutrients', 'NuE -Foliar', 'Leaf /Shoot/Root Analysis', 'Biomass', 'Field Yield', 'Leaf thickness', 'Growth analysis']
    },
    'Histology': {
        'Anatomy': ['Tissue development and organisation', 'Epidermal and Cuticular Characteristics', 'Vascular development', 'Photosynthetic Tissues and Chloroplast Development', 'Intercellular Space in Tissues', 'Resistance and Defense Structures'],
        'Organs': ['Flower', 'Fruit', 'Root morphology', 'Root Structure and Tissue Integrity']
    },
    'Biochem': {
        'Basic': ['Total free amino acid', 'Total Phenolic content', 'Total soluble sugar', 'Total soluble protein', 'Total Chlorophyll estimation', 'Total Carotinoides', 'Total antioxident capacity', 'starch', 'Reducing sugar', 'Amylose'],
        'Stress': ['Antioxidants enzymes', 'Antioxidants', 'Tannins/Seponins', 'Flavanoides', 'Non enzymatic antioxidents', 'Osmolytes', 'Sugar profile', 'Lipid Profile', 'Lycopene', 'Anthocyanin']
    },
    'Molecular biology': {
        'Studies': ['Gene expression studies', 'Transcriptomics', 'Proteomica']
    },
    'Microbial': {
        'Soil': ['Microbial diversity', 'Microbial colonization of roots', 'Root-Soil Microbe Interaction', 'Soil Enzyme Activity']
    }
};

export const CROP_SEASON_OPTIONS = ['Kharif', 'Rabi', 'Summer'];
export const RDF_OPTIONS = ['N', 'P', 'K', 'Other (If)*'];

export const PILLAR_DATA = [
    { id: 1, pillarName: 'RaizUp', pillarCode: 'RU', productCode: 'UPC RU 152 - L', objective: '', yearOfInnovation: 2025, yearOfRejection: '' },
    { id: 2, pillarName: 'PhytoBoost', pillarCode: 'PB', pillarCodeFull: 'PB', productCode: 'UPC PB 151 -L', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 3, pillarName: 'Stressilent', pillarCode: 'ST', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 4, pillarName: 'QualiGain', pillarCode: 'QG', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 5, pillarName: 'NutriSpike', pillarCode: 'NS', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 6, pillarName: 'BioGuard', pillarCode: 'BG', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 7, pillarName: 'BioFlow', pillarCode: 'BF', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 8, pillarName: 'NutriMix', pillarCode: 'NM', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 9, pillarName: 'TraceGain', pillarCode: 'TG', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 10, pillarName: 'BioSpike', pillarCode: 'BS', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 11, pillarName: 'SeedPrime', pillarCode: 'SP', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 12, pillarName: 'ShelfGuard', pillarCode: 'SG', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' },
    { id: 13, pillarName: 'ClimaCarbon', pillarCode: 'CC', productCode: '', objective: '', yearOfInnovation: '', yearOfRejection: '' }
];

export const FORMULATION_TYPE_OPTIONS = ['Liquid', 'WSP', 'Granules'];
export const APPLICATION_CROP_STAGE_OPTIONS = ['Seed', 'Sowing', 'Transplanting', 'Germination', 'Pre vegetative', 'Vegetative', 'Budding', 'Flowering', 'Fruiting', 'Harvesting', 'Post harvest'];
export const APPLICATION_NUMBER_OPTIONS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
export const APPLICATION_METHOD_OPTIONS = ['Seed treatment', 'Foliar', 'Soil drench', 'Broadcasting', 'Fertigation', 'Drone'];

export const LOCATION_DATA: Record<string, Record<string, string[]>> = {
    "Maharashtra": {
        "Pune": ["Haveli", "Maval", "Pune City", "Mulshi", "Ambegaon"],
        "Mumbai": ["Mumbai City", "Mumbai Suburban", "Thane", "Kalyan"],
        "Nashik": ["Nashik", "Sinnar", "Niphad", "Igatpuri", "Trimbakeshwar"],
        "Nagpur": ["Nagpur Rural", "Nagpur Urban", "Katol", "Narkhed"],
        "Aurangabad": ["Aurangabad", "Gangapur", "Paithan", "Vaijapur"]
    },
    "Karnataka": {
        "Bangalore": ["Bangalore North", "Bangalore South", "Bangalore Rural", "Bangalore East"],
        "Mysore": ["Mysore", "Nanjangud", "Hunsur", "K.R. Nagar"],
        "Belgaum": ["Belgaum", "Athani", "Gokak", "Chikodi"],
        "Hubli": ["Hubli-Dharwad", "Kalghatgi", "Navalgund", "Kundgol"],
        "Mangalore": ["Dakshina Kannada", "Bantwal", "Puttur", "Sullia"]
    },
    "Tamil Nadu": {
        "Chennai": ["Chennai", "Anna Nagar", "T Nagar", "Adyar", "Velachery", "Tambaram"],
        "Coimbatore": ["Coimbatore North", "Coimbatore South", "Mettupalayam", "Pollachi"],
        "Madurai": ["Madurai East", "Madurai West", "Melur", "Vadipatti"],
        "Trichy": ["Tiruchirappalli", "Lalgudi", "Musiri", "Thuraiyur"],
        "Salem": ["Salem", "Attur", "Mettur", "Omalur"]
    },
    "Andhra Pradesh": {
        "Visakhapatnam": ["Visakhapatnam", "Anakapalli", "Narsipatnam", "Paderu"],
        "Guntur": ["Guntur", "Tenali", "Mangalagiri", "Bapatla"],
        "Kurnool": ["Kurnool", "Nandikotkur", "Pathikonda", "Adoni"],
        "Vijayawada": ["Krishna", "Machilipatnam", "Gudivada", "Jaggayyapeta"]
    },
    "Gujarat": {
        "Ahmedabad": ["Ahmedabad City", "Gandhinagar", "Sanand", "Dholka"],
        "Surat": ["Surat City", "Bardoli", "Mandvi", "Mahuva"],
        "Vadodara": ["Vadodara", "Padra", "Karjan", "Savli"],
        "Rajkot": ["Rajkot", "Gondal", "Jetpur", "Morbi"]
    },
    "Punjab": {
        "Ludhiana": ["Ludhiana", "Khanna", "Samrala", "Payal"],
        "Amritsar": ["Amritsar", "Tarn Taran", "Patti", "Khadoor Sahib"],
        "Jalandhar": ["Jalandhar", "Phillaur", "Nakodar", "Shahkot"]
    },
    "Haryana": {
        "Gurgaon": ["Gurgaon", "Sohna", "Pataudi", "Farukh Nagar"],
        "Hisar": ["Hisar", "Hansi", "Barwala", "Narnaund"],
        "Karnal": ["Karnal", "Assandh", "Gharaunda", "Nilokheri"]
    },
    "Uttar Pradesh": {
        "Lucknow": ["Lucknow", "Mohanlalganj", "Malihabad", "Bakshi Ka Talab"],
        "Kanpur": ["Kanpur Nagar", "Kanpur Dehat", "Akbarpur", "Bhognipur"],
        "Agra": ["Agra", "Fatehabad", "Kheragarh", "Bah"]
    }
};

export const VILLAGE_DATA: Record<string, string[]> = {
    "Haveli": ["Kharadi", "Wagholi", "Lohegaon", "Hadapsar", "Mundhwa", "Magarpatta"],
    "Maval": ["Lonavala", "Kamshet", "Talegaon", "Karla", "Bhaja", "Rajmachi"],
    "Pune City": ["Shivajinagar", "Kothrud", "Warje", "Aundh", "Baner", "Wakad"],
    "Mulshi": ["Mulshi", "Tamhini", "Pabe", "Donaje", "Lavasa"],
    "Ambegaon": ["Ambegaon", "Ghodegaon", "Manchar", "Otur", "Rajgurunagar"],
    "Mumbai City": ["Colaba", "Fort", "Marine Lines", "Churchgate", "Nariman Point"],
    "Mumbai Suburban": ["Andheri", "Borivali", "Thane", "Malad", "Kandivali", "Goregaon"],
    "Thane": ["Thane East", "Thane West", "Kalwa", "Mumbra", "Diva"],
    "Kalyan": ["Kalyan East", "Kalyan West", "Dombivli", "Ambernath", "Badlapur"],
    "Nashik": ["College Road", "Gangapur Road", "Satpur", "Cidco", "Panchavati"],
    "Sinnar": ["Sinnar", "Somthane", "Malegaon", "Vani", "Ghoti"],
    "Niphad": ["Niphad", "Dindori", "Kalwan", "Chandwad", "Yeola"],
    "Igatpuri": ["Igatpuri", "Bhandardara", "Akole", "Kotul", "Ghatandevi"],
    "Trimbakeshwar": ["Trimbakeshwar", "Anjaneri", "Hariharan", "Nandgaon", "Ozhar"],
    "Nagpur Rural": ["Kamptee", "Hingna", "Parseoni", "Umred", "Bhiwapur"],
    "Nagpur Urban": ["Sadar", "Central Nagpur", "West Nagpur", "East Nagpur", "South Nagpur"],
    "Katol": ["Katol", "Kelzar", "Narkhed", "Savner", "Kalmeshwar"],
    "Narkhed": ["Narkhed", "Ramtek", "Mansar", "Mauda", "Hinganghat"],
    "Aurangabad": ["Aurangabad City", "Waluj", "Jalna Road", "Cidco", "Garkheda"],
    "Gangapur": ["Gangapur", "Kannad", "Soygaon", "Paithan", "Khultabad"],
    "Bangalore North": ["Yelahanka", "Hebbal", "Devanahalli", "Doddaballapur", "Chikkaballapur"],
    "Bangalore South": ["Jayanagar", "BTM Layout", "Electronic City", "Bannerghatta", "Anekal"],
    "Bangalore Rural": ["Nelamangala", "Doddaballapur", "Hoskote", "Ramanagara", "Kanakapura"],
    "Bangalore East": ["Whitefield", "Marathahalli", "KR Puram", "Hoodi", "Varthur"],
    "Mysore": ["Mysore City", "Hunsur Road", "Bannur", "Srirangapatna", "Mandya Road"],
    "Nanjangud": ["Nanjangud", "T Narasipur", "Gundlupet", "Chamrajnagar", "Kollegal"],
    "Hunsur": ["Hunsur", "Piriyapatna", "Hanur", "Arkalgud", "Sakleshpur"],
    "K.R. Nagar": ["K.R. Nagar", "Malavalli", "Maddur", "Mandya", "Pandavapura"],
    "Hubli-Dharwad": ["Hubli", "Dharwad", "Kalghatgi", "Kundgol", "Navalgund"],
    "Chennai": ["Anna Nagar", "T Nagar", "Adyar", "Velachery", "Tambaram"],
    "Ambattur": ["Ambattur", "Avadi", "Poonamallee", "Tiruvallur", "Madhavaram"],
    "Alandur": ["Alandur", "Guindy", "Pallavaram", "Chromepet", "Selaiyur"],
    "Tambaram": ["Tambaram", "Chengalpattu", "Urapakkam", "Vandalur", "Guduvanchery"],
    "Paithan": ["Paithan", "Aurangabad Rural", "Phulambri", "Kannad", "Sillod"],
    "Vaijapur": ["Vaijapur", "Gangapur", "Vaijapur Rural", "Newasa", "Rahuri"],
    "Belgaum": ["Belgaum City", "Belgaum Rural", "Parasgad", "Ramdurg", "Bailhongal"],
    "Athani": ["Athani", "Kagwad", "Chikodi", "Nippani", "Raibag"],
    "Gokak": ["Gokak", "Mudalagi", "Arabhavi", "Hukkeri", "Yaragatti"],
    "Chikodi": ["Chikodi", "Nippani", "Examba", "Kakati", "Konnur"],
    "Kalghatgi": ["Kalghatgi", "Lakshmeshwar", "Shirhatti", "Ron", "Gadag"],
    "Navalgund": ["Navalgund", "Shirhatti", "Mundargi", "Nargund", "Gajendragad"],
    "Kundgol": ["Kundgol", "Shiggaon", "Hirekerur", "Ranebennur", "Byadgi"],
    "Dakshina Kannada": ["Mangalore City", "Ullal", "Mulky", "Moodbidri", "Belthangady"],
    "Bantwal": ["Bantwal", "Vitla", "Panemangalore", "Thumbay", "Kalladka"],
    "Puttur": ["Puttur", "Kadaba", "Uppinangady", "Shiradi", "Alike"],
    "Sullia": ["Sullia", "Subrahmanya", "Bellare", "Sampaje", "Panja"]
};

export const PRODUCT_OPTIONS = [
    'Seeds', 'Fertilizer', 'Pesticide', 'Growth Regulator', 'Herbicide', 'Fungicide', 'Insecticide',
    'Bio-fertilizer', 'Micronutrients', 'Organic Manure', 'Plant Growth Promoters', 'Soil Conditioner',
    'Nematicide', 'Rodenticide', 'Miticide', 'Bactericide', 'Viricide', 'Adjuvant', 'Surfactant',
    'Foliar Spray', 'Seed Treatment', 'Soil Amendment', 'Compost', 'Vermicompost', 'Green Manure'
];

export const CROP_OPTIONS = [
    'Rice', 'Wheat', 'Maize', 'Cotton', 'Soybean', 'Sugarcane', 'Tomato', 'Potato', 'Onion', 'Chili', 'Groundnut', 'Sunflower',
    'Bajra', 'Jowar', 'Ragi', 'Barley', 'Gram', 'Pigeon Pea', 'Black Gram', 'Green Gram', 'Cowpea', 'Field Pea',
    'Mustard', 'Rapeseed', 'Sesame', 'Linseed', 'Safflower', 'Castor', 'Coconut', 'Oil Palm',
    'Banana', 'Mango', 'Citrus', 'Apple', 'Grapes', 'Pomegranate', 'Papaya', 'Guava', 'Fig', 'Custard Apple',
    'Brinjal', 'Okra', 'Cabbage', 'Cauliflower', 'Carrot', 'Radish', 'Beetroot', 'Turnip', 'Bitter Gourd', 'Bottle Gourd',
    'Ridge Gourd', 'Snake Gourd', 'Pumpkin', 'Cucumber', 'Watermelon', 'Muskmelon', 'Spinach', 'Fenugreek', 'Coriander', 'Cumin',
    'Turmeric', 'Ginger', 'Garlic', 'Cardamom', 'Black Pepper', 'Cloves', 'Nutmeg', 'Cinnamon', 'Tea', 'Coffee', 'Rubber'
];

export const SEASON_OPTIONS = ['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)', 'Perennial', 'Autumn', 'Spring', 'Year Round'];

export const CROP_STAGE_OPTIONS = [
    'Seed Treatment', 'Germination', 'Seedling', 'Early Vegetative', 'Vegetative', 'Tillering', 'Stem Elongation',
    'Booting', 'Heading', 'Flowering', 'Pollination', 'Grain Filling', 'Fruiting', 'Pod Formation',
    'Grain Development', 'Maturity', 'Pre-Harvest', 'Harvest', 'Post-Harvest'
];

export const PROTOCOL_OPTIONS = [
    'Efficacy Trial', 'Dose Response', 'Comparative Study', 'Field Trial', 'Greenhouse Study', 'Safety Assessment',
    'Phytotoxicity Study', 'Residue Analysis', 'Selectivity Trial', 'Timing Study', 'Application Method Study',
    'Compatibility Study', 'Resistance Management', 'IPM Validation', 'Bioassay', 'Laboratory Study',
    'Semi-Field Trial', 'On-Farm Trial', 'Demonstration Plot', 'Survey Study'
];

export const TREATMENT_COUNT_OPTIONS = [
    '1 Treatment', '2 Treatments', '3 Treatments', '4 Treatments', '5 Treatments', '6 Treatments',
    '7 Treatments', '8 Treatments', '9 Treatments', '10 Treatments', 'Split Application', 'Sequential Application',
    'Rotational Application', 'Tank Mix', 'Pre + Post Application'
];
