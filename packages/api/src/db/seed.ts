import { db } from './client';
import { states, lga, roles, permissions, rolePermissions, subjects, lessons } from './schema';
import { nanoid } from 'nanoid';

// Nigerian states data with their regions and capitals
const nigerianStates = [
  // North Central
  { name: 'Benue', code: 'BE', capital: 'Makurdi', region: 'North Central' },
  { name: 'Kogi', code: 'KO', capital: 'Lokoja', region: 'North Central' },
  { name: 'Kwara', code: 'KW', capital: 'Ilorin', region: 'North Central' },
  { name: 'Nasarawa', code: 'NA', capital: 'Lafia', region: 'North Central' },
  { name: 'Niger', code: 'NI', capital: 'Minna', region: 'North Central' },
  { name: 'Plateau', code: 'PL', capital: 'Jos', region: 'North Central' },
  { name: 'Federal Capital Territory', code: 'FC', capital: 'Abuja', region: 'North Central' },

  // North East
  { name: 'Adamawa', code: 'AD', capital: 'Yola', region: 'North East' },
  { name: 'Bauchi', code: 'BA', capital: 'Bauchi', region: 'North East' },
  { name: 'Borno', code: 'BO', capital: 'Maiduguri', region: 'North East' },
  { name: 'Gombe', code: 'GO', capital: 'Gombe', region: 'North East' },
  { name: 'Taraba', code: 'TA', capital: 'Jalingo', region: 'North East' },
  { name: 'Yobe', code: 'YO', capital: 'Damaturu', region: 'North East' },

  // North West
  { name: 'Kaduna', code: 'KD', capital: 'Kaduna', region: 'North West' },
  { name: 'Kano', code: 'KN', capital: 'Kano', region: 'North West' },
  { name: 'Katsina', code: 'KT', capital: 'Katsina', region: 'North West' },
  { name: 'Kebbi', code: 'KE', capital: 'Birnin Kebbi', region: 'North West' },
  { name: 'Sokoto', code: 'SO', capital: 'Sokoto', region: 'North West' },
  { name: 'Zamfara', code: 'ZA', capital: 'Gusau', region: 'North West' },
  { name: 'Jigawa', code: 'JI', capital: 'Dutse', region: 'North West' },

  // South East
  { name: 'Abia', code: 'AB', capital: 'Umuahia', region: 'South East' },
  { name: 'Anambra', code: 'AN', capital: 'Awka', region: 'South East' },
  { name: 'Ebonyi', code: 'EB', capital: 'Abakaliki', region: 'South East' },
  { name: 'Enugu', code: 'EN', capital: 'Enugu', region: 'South East' },
  { name: 'Imo', code: 'IM', capital: 'Owerri', region: 'South East' },

  // South South
  { name: 'Akwa Ibom', code: 'AK', capital: 'Uyo', region: 'South South' },
  { name: 'Bayelsa', code: 'BY', capital: 'Yenagoa', region: 'South South' },
  { name: 'Cross River', code: 'CR', capital: 'Calabar', region: 'South South' },
  { name: 'Delta', code: 'DE', capital: 'Asaba', region: 'South South' },
  { name: 'Edo', code: 'ED', capital: 'Benin City', region: 'South South' },
  { name: 'Rivers', code: 'RI', capital: 'Port Harcourt', region: 'South South' },

  // South West
  { name: 'Ekiti', code: 'EK', capital: 'Ado-Ekiti', region: 'South West' },
  { name: 'Lagos', code: 'LA', capital: 'Ikeja', region: 'South West' },
  { name: 'Ogun', code: 'OG', capital: 'Abeokuta', region: 'South West' },
  { name: 'Ondo', code: 'ON', capital: 'Akure', region: 'South West' },
  { name: 'Osun', code: 'OS', capital: 'Oshogbo', region: 'South West' },
  { name: 'Oyo', code: 'OY', capital: 'Ibadan', region: 'South West' },
];

// LGA data organized by state
const lgaData: Record<string, string[]> = {
  'Abia': [
    'Aba North', 'Aba South', 'Arochukwu', 'Bende', 'Ikwuano', 'Isiala Ngwa North', 'Isiala Ngwa South',
    'Isuikwuato', 'Obi Ngwa', 'Ohafia', 'Osisioma', 'Ugwunagbo', 'Ukwa East', 'Ukwa West', 'Umuahia North',
    'Umuahia South', 'Umu Nneochi'
  ],
  'Adamawa': [
    'Demsa', 'Fufure', 'Ganye', 'Girei', 'Gombi', 'Guyuk', 'Hong', 'Jada', 'Lamurde', 'Madagali',
    'Maiha', 'Mayo Belwa', 'Michika', 'Mubi North', 'Mubi South', 'Numan', 'Shelleng', 'Song', 'Toungo', 'Yola North', 'Yola South'
  ],
  'Akwa Ibom': [
    'Abak', 'Eastern Obolo', 'Eket', 'Esit Eket', 'Essien Udim', 'Etim Ekpo', 'Etinan', 'Ibeno', 'Ibesikpo Asutan',
    'Ibiono-Ibom', 'Ika', 'Ikono', 'Ikot Abasi', 'Ini', 'Itu', 'Mbo', 'Mkpat-Enin', 'Nsit-Atai', 'Nsit-Ibom', 'Nsit-Ubium',
    'Obot Akara', 'Okobo', 'Onna', 'Oron', 'Oruk Anam', 'Udung-Uko', 'Ukanafun', 'Uruan', 'Urue-Offong/Oruko', 'Uyo'
  ],
  'Anambra': [
    'Aguata', 'Anambra East', 'Anambra West', 'Anaocha', 'Awka North', 'Awka South', 'Ayamelum', 'Dunukofia',
    'Ekwusigo', 'Idemili North', 'Idemili South', 'Ihiala', 'Njikoka', 'Nnewi North', 'Nnewi South', 'Ogbaru',
    'Onitsha North', 'Onitsha South', 'Orumba North', 'Orumba South', 'Oyi'
  ],
  'Bauchi': [
    'Alkaleri', 'Bauchi', 'Bogoro', 'Damban', 'Darazo', 'Dass', 'Gamawa', 'Ganjuwa', 'Giade', 'Itas/Gadau',
    'Jama\'are', 'Katagum', 'Kirfi', 'Misau', 'Ningi', 'Shira', 'Tafawa Balewa', 'Toro', 'Warji', 'Zaki'
  ],
  'Bayelsa': [
    'Brass', 'Ekeremor', 'Kolokuma/Opokuma', 'Nembe', 'Ogbia', 'Sagbama', 'Southern Ijaw', 'Yenagoa'
  ],
  'Benue': [
    'Ado', 'Agatu', 'Apa', 'Buruku', 'Gboko', 'Guma', 'Gwer East', 'Gwer West', 'Katsina-Ala', 'Konshisha',
    'Kwande', 'Logo', 'Makurdi', 'Obi', 'Ogbadibo', 'Ohimini', 'Oju', 'Okpokwu', 'Otukpo', 'Tarka', 'Ukum', 'Ushongo', 'Vandeikya'
  ],
  'Borno': [
    'Abadam', 'Askira/Uba', 'Bama', 'Bayo', 'Biu', 'Chibok', 'Damboa', 'Dikwa', 'Gubio', 'Guzamala',
    'Gwoza', 'Hawul', 'Jere', 'Kaga', 'Kala/Balge', 'Konduga', 'Kukawa', 'Kwaya Kusar', 'Mafa', 'Magumeri',
    'Maiduguri', 'Marte', 'Mobbar', 'Monguno', 'Ngala', 'Nganzai', 'Shani'
  ],
  'Cross River': [
    'Abi', 'Akamkpa', 'Akpabuyo', 'Bakassi', 'Bekwarra', 'Biase', 'Boki', 'Calabar Municipal', 'Calabar South',
    'Etung', 'Ikom', 'Obanliku', 'Obubra', 'Obudu', 'Odukpani', 'Ogoja', 'Yakuur', 'Yala'
  ],
  'Delta': [
    'Aniocha North', 'Aniocha South', 'Bomadi', 'Burutu', 'Ethiope East', 'Ethiope West', 'Ika North East',
    'Ika South', 'Isoko North', 'Isoko South', 'Ndokwa East', 'Ndokwa West', 'Okpe', 'Oshimili North',
    'Oshimili South', 'Patani', 'Sapele', 'Udu', 'Ukwuani', 'Uvwie', 'Warri North', 'Warri South', 'Warri South West'
  ],
  'Ebonyi': [
    'Abakaliki', 'Afikpo North', 'Afikpo South', 'Ebonyi', 'Ezza North', 'Ezza South', 'Ikwo', 'Ishielu',
    'Ivo', 'Izzi', 'Ohaozara', 'Ohaukwu', 'Onicha'
  ],
  'Edo': [
    'Akoko-Edo', 'Egor', 'Esan Central', 'Esan North-East', 'Esan South-East', 'Esan West', 'Etsako Central',
    'Etsako East', 'Etsako West', 'Igueben', 'Ikpoba Okha', 'Oredo', 'Orhionmwon', 'Ovia North-East', 'Ovia South-West',
    'Owan East', 'Owan West', 'Uhunmwonde'
  ],
  'Ekiti': [
    'Ado Ekiti', 'Efon', 'Ekiti East', 'Ekiti South-West', 'Ekiti West', 'Emure', 'Gbonyin', 'Ido Osi',
    'Ijero', 'Ikole', 'Ilejemeje', 'Irepodun/Ifelodun', 'Ise/Orun', 'Moba', 'Oye'
  ],
  'Enugu': [
    'Aninri', 'Awgu', 'Enugu East', 'Enugu North', 'Enugu South', 'Ezeagu', 'Igbo Etiti', 'Igbo Eze North',
    'Igbo Eze South', 'Igboeze North', 'Isi Uzo', 'Nkanu East', 'Nkanu West', 'Nsukka', 'Oji River', 'Udenu', 'Udi', 'Uzo Uwani'
  ],
  'Federal Capital Territory': [
    'Abaji', 'Bwari', 'Gwagwalada', 'Kuje', 'Municipal Area Council', 'Kwali'
  ],
  'Gombe': [
    'Akko', 'Balanga', 'Billiri', 'Dukku', 'Funakaye', 'Gombe', 'Kaltungo', 'Kwami', 'Nafada', 'Shongom', 'Yamaltu/Deba'
  ],
  'Imo': [
    'Aboh Mbaise', 'Ahiazu Mbaise', 'Ehime Mbano', 'Ezinihitte', 'Ideato North', 'Ideato South', 'Ihitte/Uboma',
    'Ikeduru', 'Isiala Mbano', 'Isu', 'Mbaitoli', 'Ngor Okpala', 'Njaba', 'Nkwerre', 'Nwangele', 'Obowo',
    'Oguta', 'Ohaji/Egbema', 'Okigwe', 'Orlu', 'Orsu', 'Oru East', 'Oru West', 'Owerri Municipal', 'Owerri North', 'Owerri West', 'Unuimo'
  ],
  'Jigawa': [
    'Auyo', 'Babura', 'Biriniwa', 'Birnin Kudu', 'Buji', 'Dutse', 'Gagarawa', 'Garki', 'Gumel', 'Guri',
    'Gwaram', 'Gwiwa', 'Hadejia', 'Jahun', 'Kafin Hausa', 'Kazaure', 'Kiri Kasama', 'Kiyawa', 'Kaugama', 'Maigatari', 'Malam Madori', 'Miga', 'Ringim', 'Roni', 'Sule Tankarkar', 'Taura', 'Yankwashi'
  ],
  'Kaduna': [
    'Birnin Gwari', 'Chikun', 'Giwa', 'Igabi', 'Ikara', 'Jaba', 'Jema\'a', 'Kachia', 'Kaduna North', 'Kaduna South',
    'Kagarko', 'Kajuru', 'Kaura', 'Kauru', 'Kubau', 'Kudan', 'Lere', 'Makarfi', 'Sabon Gari', 'Sanga', 'Soba', 'Zangon Kataf', 'Zaria'
  ],
  'Kano': [
    'Ajingi', 'Albasu', 'Bagwai', 'Bebeji', 'Bichi', 'Bunkure', 'Dala', 'Dambatta', 'Dawakin Kudu', 'Dawakin Tofa',
    'Doguwa', 'Fagge', 'Gabasawa', 'Garko', 'Garun Mallam', 'Gaya', 'Gezawa', 'Gwale', 'Gwarzo', 'Kabo',
    'Kano Municipal', 'Karaye', 'Kibiya', 'Kiru', 'Kumbotso', 'Kunchi', 'Kura', 'Madobi', 'Makoda', 'Minjibir',
    'Nasarawa', 'Rano', 'Rimin Gado', 'Rogo', 'Shanono', 'Sumaila', 'Takai', 'Tarauni', 'Tofa', 'Tsanyawa', 'Tudun Wada', 'Ungogo', 'Warawa', 'Wudil'
  ],
  'Katsina': [
    'Bakori', 'Batagarawa', 'Batsari', 'Baure', 'Bindawa', 'Charanchi', 'Dandume', 'Danja', 'Dan Musa', 'Dutsin Ma',
    'Faskari', 'Funtua', 'Ingawa', 'Jibia', 'Kafur', 'Kaita', 'Kankara', 'Kankia', 'Katsina', 'Kurfi', 'Kusada', 'Mai\'Adua',
    'Mani', 'Mashi', 'Matazu', 'Musawa', 'Rimi', 'Sabuwa', 'Safana', 'Sandamu', 'Zango'
  ],
  'Kebbi': [
    'Aleiro', 'Arewa Dandi', 'Argungu', 'Augie', 'Bagudo', 'Bunza', 'Dandi', 'Fakai', 'Gwandu', 'Jega',
    'Kalgo', 'Koko/Besse', 'Maiyama', 'Ngaski', 'Sakaba', 'Shanga', 'Suru', 'Wasagu/Danko', 'Yauri', 'Zuru'
  ],
  'Kogi': [
    'Adavi', 'Ajaokuta', 'Ankpa', 'Bassa', 'Dekina', 'Ibaji', 'Idah', 'Igalamela Odolu', 'Ijumu', 'Kabba/Bunu',
    'Kogi', 'Lokoja', 'Mopa Muro', 'Ofu', 'Ogori/Magongo', 'Okehi', 'Okene', 'Olamaboro', 'Omala', 'Yagba East', 'Yagba West'
  ],
  'Kwara': [
    'Asa', 'Baruten', 'Edu', 'Ekiti', 'Ifelodun', 'Ilorin East', 'Ilorin South', 'Ilorin West', 'Irepodun',
    'Isin', 'Kaiama', 'Moro', 'Oke Ero', 'Oyun', 'Pategi'
  ],
  'Lagos': [
    'Agege', 'Ajeromi-Ifelodun', 'Alimosho', 'Amuwo-Odofin', 'Apapa', 'Badagry', 'Epe', 'Eti Osa', 'Ibeju-Lekki',
    'Ifako-Ijaiye', 'Ikeja', 'Ikorodu', 'Kosofe', 'Lagos Island', 'Lagos Mainland', 'Mushin', 'Ojo', 'Oshodi-Isolo',
    'Shomolu', 'Surulere'
  ],
  'Nasarawa': [
    'Akwanga', 'Awe', 'Doma', 'Karu', 'Keana', 'Keffi', 'Kokona', 'Lafia', 'Nasarawa', 'Nasarawa Egon', 'Obi', 'Toto', 'Wamba'
  ],
  'Niger': [
    'Agaie', 'Agwara', 'Bida', 'Borgu', 'Bosso', 'Chanchaga', 'Edati', 'Gbako', 'Gurara', 'Katcha', 'Kontagora',
    'Lapai', 'Lavun', 'Magama', 'Mariga', 'Mashegu', 'Mokwa', 'Moya', 'Paikoro', 'Rafi', 'Rijau', 'Shiroro', 'Suleja', 'Tafa', 'Wushishi'
  ],
  'Ogun': [
    'Abeokuta North', 'Abeokuta South', 'Ado-Odo/Ota', 'Egbado North', 'Egbado South', 'Ewekoro', 'Ifo',
    'Ijebu East', 'Ijebu North', 'Ijebu North East', 'Ijebu Ode', 'Ikenne', 'Imeko Afon', 'Ipokia', 'Obafemi Owode',
    'Odeda', 'Odogbolu', 'Ogun Waterside', 'Remo North', 'Shagamu'
  ],
  'Ondo': [
    'Akoko North-East', 'Akoko North-West', 'Akoko South-West', 'Akoko South-East', 'Akure North', 'Akure South',
    'Ese Odo', 'Idanre', 'Ifedore', 'Ilaje', 'Ile Oluji/Okeigbo', 'Irele', 'Odigbo', 'Okitipupa', 'Ondo East',
    'Ondo West', 'Ose', 'Owo'
  ],
  'Osun': [
    'Atakunmosa East', 'Atakunmosa West', 'Aiyedaade', 'Aiyedire', 'Boluwaduro', 'Boripe', 'Ede North', 'Ede South',
    'Ife Central', 'Ife East', 'Ife North', 'Ife South', 'Ifedayo', 'Ifelodun', 'Ila', 'Ilesa East', 'Ilesa West',
    'Irepodun', 'Irewole', 'Isokan', 'Iwo', 'Obokun', 'Odo Otin', 'Ola Oluwa', 'Olorunda', 'Oriade', 'Orolu', 'Osogbo'
  ],
  'Oyo': [
    'Afijio', 'Akinyele', 'Atiba', 'Atisbo', 'Egbeda', 'Ibadan North', 'Ibadan North-East', 'Ibadan North-West',
    'Ibadan South-East', 'Ibadan South-West', 'Ibarapa Central', 'Ibarapa East', 'Ibarapa North', 'Ido', 'Irepo',
    'Iseyin', 'Itesiwaju', 'Iwajowa', 'Kajola', 'Lagelu', 'Ogbomoso North', 'Ogbomoso South', 'Ogo Oluwa', 'Olorunsogo',
    'Oluyole', 'Ona Ara', 'Orelope', 'Ori Ire', 'Oyo', 'Oyo East', 'Saki East', 'Saki West', 'Surulere'
  ],
  'Plateau': [
    'Bokkos', 'Barkin Ladi', 'Bassa', 'Jos East', 'Jos North', 'Jos South', 'Kanam', 'Kanke', 'Langtang North',
    'Langtang South', 'Mangu', 'Mikang', 'Pankshin', 'Qua\'an Pan', 'Riyom', 'Shendam', 'Wase'
  ],
  'Rivers': [
    'Abua/Odual', 'Ahoada East', 'Ahoada West', 'Akuku-Toru', 'Andoni', 'Asari-Toru', 'Bonny', 'Degema', 'Eleme',
    'Emuoha', 'Etche', 'Gokana', 'Ikwerre', 'Khana', 'Obio/Akpor', 'Ogba/Egbema/Ndoni', 'Ogu/Bolo', 'Okrika',
    'Omuma', 'Opobo/Nkoro', 'Oyigbo', 'Port Harcourt', 'Tai'
  ],
  'Sokoto': [
    'Binji', 'Bodinga', 'Dange Shuni', 'Gada', 'Goronyo', 'Gudu', 'Gwadabawa', 'Illela', 'Isa', 'Kebbe',
    'Kware', 'Rabah', 'Sabon Birni', 'Shagari', 'Silame', 'Sokoto North', 'Sokoto South', 'Tambuwal', 'Tangaza', 'Tureta', 'Wamako', 'Wurno', 'Yabo'
  ],
  'Taraba': [
    'Ardo Kola', 'Bali', 'Donga', 'Gashaka', 'Gassol', 'Ibi', 'Jalingo', 'Karim Lamido', 'Kurmi', 'Lau',
    'Sardauna', 'Takum', 'Ussa', 'Wukari', 'Yorro', 'Zing'
  ],
  'Yobe': [
    'Bade', 'Bursari', 'Geidam', 'Gujba', 'Gulani', 'Fika', 'Fune', 'Jakusko', 'Karasuwa', 'Machina', 'Nangere', 'Potiskum', 'Tarmuwa', 'Yunusari', 'Yusufari'
  ],
  'Zamfara': [
    'Anka', 'Bakura', 'Birnin Magaji/Kiyaw', 'Bukkuyum', 'Bungudu', 'Gummi', 'Gusau', 'Kankara', 'Maradun',
    'Maru', 'Shinkafi', 'Talata Mafara', 'Chafe', 'Zurmi'
  ]
};

// Roles data
const rolesData = [
  { name: 'Student', description: 'Students enrolled in courses' },
  { name: 'Instructor', description: 'Teachers and course instructors' },
  { name: 'Admin', description: 'System administrators with full access' },
];

// Permissions data
const permissionsData = [
  // Student permissions
  { name: 'view_courses', description: 'View available courses', resource: 'courses', action: 'read' },
  { name: 'enroll_course', description: 'Enroll in courses', resource: 'courses', action: 'create' },
  { name: 'view_own_grades', description: 'View own grades', resource: 'grades', action: 'read' },
  { name: 'view_own_profile', description: 'View own profile', resource: 'profile', action: 'read' },
  { name: 'update_own_profile', description: 'Update own profile', resource: 'profile', action: 'update' },
  
  // Instructor permissions
  { name: 'create_course', description: 'Create new courses', resource: 'courses', action: 'create' },
  { name: 'update_course', description: 'Update course details', resource: 'courses', action: 'update' },
  { name: 'delete_course', description: 'Delete courses', resource: 'courses', action: 'delete' },
  { name: 'view_all_grades', description: 'View all student grades', resource: 'grades', action: 'read' },
  { name: 'create_grades', description: 'Create and update grades', resource: 'grades', action: 'create' },
  { name: 'update_grades', description: 'Update student grades', resource: 'grades', action: 'update' },
  { name: 'view_students', description: 'View student information', resource: 'users', action: 'read' },
  
  // Admin permissions
  { name: 'manage_users', description: 'Create, update, and delete users', resource: 'users', action: 'all' },
  { name: 'manage_roles', description: 'Assign and manage user roles', resource: 'roles', action: 'all' },
  { name: 'view_analytics', description: 'View system analytics and reports', resource: 'analytics', action: 'read' },
  { name: 'system_settings', description: 'Manage system settings', resource: 'settings', action: 'all' },
];

// Role-permission mappings
const rolePermissionMappings = {
  student: [
    'view_courses', 'enroll_course', 'view_own_grades', 'view_own_profile', 'update_own_profile'
  ],
  instructor: [
    'view_courses', 'create_course', 'update_course', 'delete_course', 
    'view_all_grades', 'create_grades', 'update_grades', 'view_students',
    'view_own_profile', 'update_own_profile',
  ],
  admin: [
    'view_courses', 'create_course', 'update_course', 'delete_course',
    'view_all_grades', 'create_grades', 'update_grades', 'view_students',
    'manage_users', 'manage_roles', 'view_analytics', 'system_settings',
    'view_own_profile', 'update_own_profile',
  ]
};

export async function seedRolesAndPermissions() {
  try {
    console.log('Starting roles and permissions seed...');

    // Insert roles
    const roleIds: Record<string, string> = {};
    
    for (const role of rolesData) {
      const roleId = nanoid();
      roleIds[role.name] = roleId;
      
      await db.insert(roles).values({
        id: roleId,
        name: role.name,
        description: role.description,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      console.log(`Inserted role: ${role.name}`);
    }

    // Insert permissions
    const permissionIds: Record<string, string> = {};
    
    for (const permission of permissionsData) {
      const permissionId = nanoid();
      permissionIds[permission.name] = permissionId;
      
      await db.insert(permissions).values({
        id: permissionId,
        name: permission.name,
        description: permission.description,
        resource: permission.resource,
        action: permission.action,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      console.log(`Inserted permission: ${permission.name}`);
    }

    // Insert role-permission mappings
    for (const [roleName, permissionNames] of Object.entries(rolePermissionMappings)) {
      const roleId = roleIds[roleName];
      if (!roleId) {
        console.warn(`Role ID not found for: ${roleName}`);
        continue;
      }

      for (const permissionName of permissionNames) {
        const permissionId = permissionIds[permissionName];
        if (!permissionId) {
          console.warn(`Permission ID not found for: ${permissionName}`);
          continue;
        }

        await db.insert(rolePermissions).values({
          id: nanoid(),
          roleId: roleId,
          permissionId: permissionId,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
      
      console.log(`Mapped ${permissionNames.length} permissions to role: ${roleName}`);
    }

    console.log(`✅ Successfully seeded ${rolesData.length} roles, ${permissionsData.length} permissions, and role-permission mappings`);
    
  } catch (error) {
    console.error('Error seeding roles and permissions:', error);
    throw error;
  }
}

export async function seedNigeriaData() {
  try {
    console.log('Starting Nigeria states and LGA seed...');

    // Insert states
    const stateIds: Record<string, string> = {};
    
    for (const state of nigerianStates) {
      const stateId = nanoid();
      stateIds[state.name] = stateId;
      
      await db.insert(states).values({
        id: stateId,
        name: state.name,
        code: state.code,
        capital: state.capital,
        region: state.region,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      console.log(`Inserted state: ${state.name}`);
    }

    // Insert LGAs
    let totalLgas = 0;
    for (const [stateName, lgaNames] of Object.entries(lgaData)) {
      const stateId = stateIds[stateName];
      if (!stateId) {
        console.warn(`State ID not found for: ${stateName}`);
        continue;
      }

      for (const lgaName of lgaNames) {
        await db.insert(lga).values({
          id: nanoid(),
          name: lgaName,
          stateId: stateId,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        totalLgas++;
      }
      
      console.log(`Inserted ${lgaNames.length} LGAs for ${stateName}`);
    }

    console.log(`✅ Successfully seeded ${nigerianStates.length} states and ${totalLgas} LGAs`);
    
  } catch (error) {
    console.error('Error seeding Nigeria data:', error);
    throw error;
  }
}

// Subjects data
const subjectsData = [
  { name: 'Mathematics', code: 'MTH', description: 'Core mathematics curriculum' },
  { name: 'English Language', code: 'ENG', description: 'English language and literature' },
  { name: 'Science', code: 'SCI', description: 'General science subjects' },
  { name: 'Social Studies', code: 'SOC', description: 'Social studies and history' },
  { name: 'Physical Education', code: 'PE', description: 'Physical education and sports' },
  { name: 'Art and Craft', code: 'ART', description: 'Creative arts and crafts' },
  { name: 'Computer Studies', code: 'COM', description: 'Computer science and ICT' },
  { name: 'Religious Studies', code: 'REL', description: 'Religious and moral education' },
];

// Lessons data for Mathematics
const mathLessons = [
  { title: 'Introduction to Numbers', description: 'Learning basic numbers 1-10' },
  { title: 'Addition and Subtraction', description: 'Basic arithmetic operations' },
  { title: 'Multiplication Tables', description: 'Learning times tables' },
  { title: 'Fractions', description: 'Understanding fractions and decimals' },
  { title: 'Geometry Basics', description: 'Shapes, angles, and measurements' },
];

// Lessons data for English Language
const englishLessons = [
  { title: 'Alphabet Recognition', description: 'Learning letters A-Z' },
  { title: 'Phonics', description: 'Letter sounds and pronunciation' },
  { title: 'Reading Comprehension', description: 'Understanding written text' },
  { title: 'Grammar Basics', description: 'Parts of speech and sentence structure' },
  { title: 'Creative Writing', description: 'Writing stories and essays' },
];

export async function seedSubjectsAndLessons() {
  try {
    console.log('Starting subjects and lessons seed...');

    // Insert subjects
    const subjectIds: Record<string, string> = {};
    
    for (const subject of subjectsData) {
      const subjectId = nanoid();
      subjectIds[subject.name] = subjectId;
      
      await db.insert(subjects).values({
        id: subjectId,
        name: subject.name,
        code: subject.code,
        description: subject.description,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      
      console.log(`Inserted subject: ${subject.name}`);
    }

    // Insert lessons for Mathematics
    const mathSubjectId = subjectIds['Mathematics'];
    if (mathSubjectId) {
      for (let i = 0; i < mathLessons.length; i++) {
        const lesson = mathLessons[i];
        await db.insert(lessons).values({
          id: nanoid(),
          subjectId: mathSubjectId,
          title: lesson.title,
          description: lesson.description,
          order: i + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
      console.log(`Inserted ${mathLessons.length} lessons for Mathematics`);
    }

    // Insert lessons for English Language
    const englishSubjectId = subjectIds['English Language'];
    if (englishSubjectId) {
      for (let i = 0; i < englishLessons.length; i++) {
        const lesson = englishLessons[i];
        await db.insert(lessons).values({
          id: nanoid(),
          subjectId: englishSubjectId,
          title: lesson.title,
          description: lesson.description,
          order: i + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
      console.log(`Inserted ${englishLessons.length} lessons for English Language`);
    }

    console.log(`✅ Successfully seeded ${subjectsData.length} subjects and ${mathLessons.length + englishLessons.length} lessons`);
    
  } catch (error) {
    console.error('Error seeding subjects and lessons:', error);
    throw error;
  }
}

export async function seedAll() {
  try {
    console.log('Starting complete database seed...');
    
    await seedRolesAndPermissions();
    await seedNigeriaData();
    await seedSubjectsAndLessons();
    
    console.log('✅ All seeding completed successfully');
  } catch (error) {
    console.error('Error during complete seed:', error);
    throw error;
  }
}

// Run the seed function if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedAll()
    .then(() => {
      console.log('Seed completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
