// ==========================================================================
// 🚀 TECHWADDO - COMPLETE CODE (SFT | ET | ICT + GOOGLE AUTH + PRO + LEADERBOARD)
// ==========================================================================

// --- STATE VARIABLES ---
let currentStream = "SFT"; // SFT, ET, ICT
let currentSelectedSubject = "ALL";
let currentLesson = 1;
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 120;
let activeQuestionsList = [];

// Admin Email Validation
const ADMIN_EMAIL = "adeeshboy0@gmail.com".toLowerCase();

// Free Limit & IdeaMart Subscription Config (Pending IdeaMart approval)
const FREE_MCQ_LIMIT = 10;
const IDEAMART_SUBSCRIBE_URL = ""; // IdeaMart approve වුණාම subscription URL එක මෙතැනට දාන්න
let activeFirestorePro = false;

// --- STREAM SUBJECT FILTERS ---
const streamSubjectFilters = {
    SFT: [
        { id: "ALL", label: "All Subjects" },
        { id: "MATHS", label: "📐 Maths" },
        { id: "PHYSICS", label: "🔬 Physics" },
        { id: "CHEMISTRY", label: "🧪 Chemistry" },
        { id: "BIO", label: "🦠 Bio" }
    ],
    ET: [
        { id: "ALL", label: "All Units" },
        { id: "MECHANICAL", label: "⚙️ Mechanical & Auto" },
        { id: "ELECTRICAL", label: "⚡ Electrical & Electronic" },
        { id: "CIVIL", label: "🏗️ Civil & Construction" },
        { id: "GENERAL_ET", label: "🛠️ Core & Management" }
    ],
    ICT: [
        { id: "ALL", label: "All Units" },
        { id: "SYSTEMS", label: "💻 Hardware & OS" },
        { id: "NETWORKS", label: "🌐 Networking & Web" },
        { id: "PROGRAMMING", label: "👨‍💻 Programming & DBMS" },
        { id: "EMERGING", label: "🤖 Systems & Emerging Tech" }
    ]
};

// --- DATA LISTS (SFT | ET | ICT LESSONS) ---
const lessonsByStream = {
    SFT: {
        1: { name: "01. වර්ගඵලය හා පරිමාව", emoji: "📐", subject: "MATHS" },
        3: { name: "03. පයිතගරස් සම්බන්ධය", emoji: "🧮", subject: "MATHS" },
        7: { name: "07. ත්‍රිකෝණමිතික අනුපාත", emoji: "📈", subject: "MATHS" },
        19: { name: "19. ඛණ්ඩාංක ජ්‍යාමිතිය", emoji: "🗺️", subject: "MATHS" },
        20: { name: "20. සංඛ්‍යානය", emoji: "📊", subject: "MATHS" },
        2: { name: "02. මිනුම් ඒකක හා උපකරණ", emoji: "🔬", subject: "PHYSICS" },
        5: { name: "05. බලය", emoji: "🏋️‍♂️", subject: "PHYSICS" },
        6: { name: "06. කාර්යය, ශක්තිය, ජවය", emoji: "⚙️", subject: "PHYSICS" },
        8: { name: "08. භ්‍රමණ චලිතය", emoji: "🔄", subject: "PHYSICS" },
        9: { name: "09. විද්‍යුතය", emoji: "⚡", subject: "PHYSICS" },
        10: { name: "10. තාපය", emoji: "🔥", subject: "PHYSICS" },
        16: { name: "16. තරල", emoji: "🌊", subject: "PHYSICS" },
        11: { name: "11. තාප රසායනය", emoji: "🧪", subject: "CHEMISTRY" },
        12: { name: "12. චාලක රසායනය", emoji: "⏳", subject: "CHEMISTRY" },
        13: { name: "13. ජෛව අණු", emoji: "🧬", subject: "CHEMISTRY" },
        14: { name: "14. බහුඅවයවික", emoji: "💎", subject: "CHEMISTRY" },
        15: { name: "15. පදාර්ථයේ යාන්ත්‍රික ගුණ", emoji: "🧱", subject: "CHEMISTRY" },
        17: { name: "17. රසායනික කර්මාන්ත", emoji: "🏭", subject: "CHEMISTRY" },
        18: { name: "18. ස්වභාවික නිෂ්පාදන", emoji: "🥥", subject: "CHEMISTRY" },
        25: { name: "25. පාරිසරික සමතුලිතතාව", emoji: "🌲", subject: "CHEMISTRY" },
        41: { name: "04.1. සෛල සංවිධානය", emoji: "🦠", subject: "BIO" },
        42: { name: "04.2. ශාක පටක", emoji: "🌿", subject: "BIO" },
        43: { name: "04.3. ජීවීන් වර්ගීකරණය", emoji: "🦁", subject: "BIO" },
        44: { name: "04.4. ක්ෂුද්‍ර ජීවීන්", emoji: "🧫", subject: "BIO" },
        45: { name: "04.5. ක්ෂුද්‍ර ජීවීන් ආශ්‍රිත කර්මාන්ත", emoji: "🍞", subject: "BIO" },
        46: { name: "04.6. පටක රෝපණය", emoji: "🌱", subject: "BIO" },
        47: { name: "04.7. ශාක වර්ගීකරණය", emoji: "🌾", subject: "BIO" },
        48: { name: "04.8. ස්වභාවික වනාන්තර", emoji: "🦊", subject: "BIO" },
        49: { name: "04.9. පෘෂ්ඨවංශීන් සහ අපෘෂ්ඨවංශීන්", emoji: "🐟", subject: "BIO" }
    },
    ET: {
        101: { name: "01. තාක්ෂණවේදය හැඳින්වීම හා ආරක්ෂාව", emoji: "🦺", subject: "GENERAL_ET" },
        102: { name: "02. ඉංජිනේරු ඇඳීම (Engineering Drawing)", emoji: "📐", subject: "CIVIL" },
        103: { name: "03. මිනුම් සහ මිනුම් උපකරණ", emoji: "📏", subject: "GENERAL_ET" },
        104: { name: "04. ඉංජිනේරු ද්‍රව්‍ය හා ගුණ", emoji: "🔩", subject: "MECHANICAL" },
        105: { name: "05. යාන්ත්‍රික තාක්ෂණය හා යන්ත්‍රෝපකරණ", emoji: "⚙️", subject: "MECHANICAL" },
        106: { name: "06. මෝටර් රථ තාක්ෂණය (Automobile)", emoji: "🚗", subject: "MECHANICAL" },
        107: { name: "07. විද්‍යුත් තාක්ෂණය (Electrical Tech)", emoji: "⚡", subject: "ELECTRICAL" },
        108: { name: "08. ඉලෙක්ට්‍රොනික තාක්ෂණය (Electronics)", emoji: "🔌", subject: "ELECTRICAL" },
        109: { name: "09. සිවිල් හා ඉදිකිරීම් තාක්ෂණය", emoji: "🏗️", subject: "CIVIL" },
        110: { name: "10. බිම් මැනුම් (Surveying)", emoji: "🧭", subject: "CIVIL" },
        111: { name: "11. තරල යන්ත්‍රෝපකරණ හා ජල සම්පාදනය", emoji: "🚰", subject: "MECHANICAL" },
        112: { name: "12. ව්‍යවසායකත්වය හා කළමනාකරණය", emoji: "📈", subject: "GENERAL_ET" }
    },
    ICT: {
        201: { name: "01. තොරතුරු හා සන්නිවේදන තාක්ෂණ සංකල්ප", emoji: "💡", subject: "SYSTEMS" },
        202: { name: "02. පරිගණකයේ පරිණාමය හා පද්ධති", emoji: "💻", subject: "SYSTEMS" },
        203: { name: "03. දත්ත නිරූපණය (Number Systems)", emoji: "🔢", subject: "SYSTEMS" },
        204: { name: "04. තාර්කික ද්වාර හා බූලියන් වීජ ගණිතය", emoji: "🎛️", subject: "SYSTEMS" },
        205: { name: "05. මෙහෙයුම් පද්ධති (Operating Systems)", emoji: "💽", subject: "SYSTEMS" },
        206: { name: "06. දත්ත සන්නිවේදනය හා ජාලකරණය", emoji: "🌐", subject: "NETWORKS" },
        207: { name: "07. පද්ධති විශ්ලේෂණය හා නිර්මාණය (SAD)", emoji: "📊", subject: "EMERGING" },
        208: { name: "08. දත්ත සමුදා කළමනාකරණය (DBMS)", emoji: "🗄️", subject: "PROGRAMMING" },
        209: { name: "09. ක්‍රමලේඛනය (Python Programming)", emoji: "🐍", subject: "PROGRAMMING" },
        210: { name: "10. වෙබ් අඩවි සංවර්ධනය (HTML/CSS/PHP)", emoji: "🕸️", subject: "NETWORKS" },
        211: { name: "11. අන්තර්ජාල දේවල් (IoT) හා නව ප්‍රවණතා", emoji: "🤖", subject: "EMERGING" },
        212: { name: "12. ව්‍යාපාර තුළ ICT භාවිතය", emoji: "🏢", subject: "EMERGING" }
    }
};

function getLessonNameById(lessonId) {
    for (const stream of Object.keys(lessonsByStream)) {
        if (lessonsByStream[stream][lessonId]) {
            return `[${stream}] ${lessonsByStream[stream][lessonId].name}`;
        }
    }
    return lessonId;
}

// --- FULL MCQ QUESTIONS DATABASE (SFT + ET + ICT) ---
const questionsDatabase = {
    1: [
        { q: "අරය 6 cm වන ඝන ලෝහමය ගෝලයක් සම්පූර්ණයෙන් උණු කර, පතුලේ අරය 2 cm හා සිරස් උස 3 cm වන කුඩා ඝන කේතු සාදන්නේ නම්, සෑදිය හැකි උපරිම කේතු ගණන කීයද?", options: ["36", "72", "144", "18"], correct: 1 },
        { q: "වෘත්තයක අරය 10% කින් වැඩි කළ හොත්, එහි වර්ගඵලය වැඩි වන ප්‍රතිශතය කොපමණද?", options: ["10%", "20%", "21%", "100%"], correct: 2 },
        { q: "හරස්කඩ වර්ගඵලය 45 cm² වන ඒකාකාර ප්‍රිස්මයක දිග 20 cm වේ. එහි පරිමාව කුමක්ද?", options: ["900 cm³", "450 cm³", "90 cm³", "9000 cm³"], correct: 0 },
        { q: "පතුලේ අරය 7 cm හා ආනත උස 10 cm වන ඝන කේතුවක මුළු පෘෂ්ඨ වර්ගඵලය කොපමණද? (π = 22/7)", options: ["220 cm²", "154 cm²", "374 cm²", "474 cm²"], correct: 2 },
        { q: "අරය 7 m සහ ගැඹුර 2 m වන සිලින්ඩරාකාර ටැංකියක අඩංගු කළ හැකි උපරිම ජල පරිමාව ලීටර (Liters) වලින් කොපමණද? (π = 22/7)", options: ["308 L", "308,000 L", "30,800 L", "154,000 L"], correct: 1 },
        { q: "සමාන්තර පාදවල දිග 12 cm හා 8 cm වන ද, එම පාද අතර ලම්බක දුර 5 cm වන ද ත්‍රපීසියමක වර්ගඵලය කුමක්ද?", options: ["100 cm²", "50 cm²", "480 cm²", "25 cm²"], correct: 1 },
        { q: "අරය 14 cm සහ කේන්ද්‍රික කෝණය 90° වන වෘත්ත ඛණ්ඩයක පරිමිතිය කොපමණද? (π = 22/7)", options: ["22 cm", "36 cm", "50 cm", "44 cm"], correct: 2 },
        { q: "අරය r වන ඝන අර්ධ ගෝලයක මුළු පෘෂ්ඨ වර්ගඵලය සෙවීම සඳහා නිවැරදි සූත්‍රය කුමක්ද?", options: ["2πr²", "3πr²", "4πr²", "(2/3)πr³"], correct: 1 },
        { q: "දිග, පළල සහ උස පිළිවෙළින් 8 cm, 6 cm සහ 4 cm වන ඝනකාභයකින් සම්පූර්ණයෙන් කපා ඉවත් කළ හැකි පැත්තක දිග 2 cm වන කුඩා ඝනක ගණන කීයද?", options: ["12", "24", "48", "96"], correct: 1 },
        { q: "කේතුවක පතුලේ අරය දෙගුණ කර එහි සිරස් උස අඩක් කළහොත්, එහි නව පරිමාව හා මුල් පරිමාව අතර අනුපාතය කුමක්ද?", options: ["1:1", "2:1", "4:1", "1:2"], correct: 1 },
        { q: "හරස්කඩ වර්ගඵලය 5 cm² වන නළයක් තුලින් තත්පරයට 10 cm වේගයකින් ජලය ගලා යයි. මිනිත්තුවකදී ගලා යන ජල පරිමාව ලීටර වලින් කොපමණද?", options: ["3 L", "30 L", "50 L", "300 L"], correct: 0 },
        { q: "වක්‍ර පෘෂ්ඨ වර්ගඵලය 440 cm² ද, උස 10 cm ද වන සෘජු වෘත්තාකාර සිලින්ඩරයක පතුලේ අරය කොපමණද? (π = 22/7)", options: ["7 cm", "14 cm", "21 cm", "3.5 cm"], correct: 0 },
        { q: "අරය 3 cm හා උස 8 cm වන සිලින්ඩරයකට ඉහළින් අරය 3 cm වන අර්ධගෝලයක් සවි කර ඇත. එම සංයුක්ත ඝනයේ මුළු පරිමාව කුමක්ද?", options: ["72π cm³", "81π cm³", "90π cm³", "108π cm³"], correct: 2 },
        { q: "සමාන හැඩැති ඝන දෙකක අනුරූප දිග අතර අනුපාතය 3 : 2 වේ. ඒවායේ පරිමා අතර අනුපාතය කුමක්ද?", options: ["9 : 4", "27 : 8", "3 : 2", "6 : 4"], correct: 1 },
        { q: "අරය 14 cm හා කේන්ද්‍රික කෝණය 135° වන වෘත්ත ඛණ්ඩයක වර්ගඵලය කොපමණද? (π = 22/7)", options: ["154 cm²", "308 cm²", "231 cm²", "462 cm²"], correct: 2 },
        { q: "පිටත අරය 5 cm, අභ්‍යන්තර අරය 3 cm හා දිග 14 cm වන ඝන ලෝහමය නළයක ලෝහ පරිමාව කොපමණද? (π = 22/7)", options: ["616 cm³", "704 cm³", "308 cm³", "880 cm³"], correct: 1 },
        { q: "ඉහළ හා පහළ වෘත්තීය පෘෂ්ඨවල අරයන් පිළිවෙළින් 6 cm හා 3 cm වන අතර උස 7 cm වන ඝන කේතුක ඛණ්ඩයක පරිමාව කොපමණද? (π = 22/7)", options: ["462 cm³", "308 cm³", "154 cm³", "616 cm³"], correct: 0 },
        { q: "දිග 44 cm හා පළල 20 cm වන සෘජුකෝණාස්‍රාකාර පත්‍රයක් එහි දිග 44 cm වන පැත්ත සිලින්ඩරයේ පරිධිය වන සේ රෝල් කර ඇත. සිලින්ඩරයේ පරිමාව කොපමණද? (π = 22/7)", options: ["1540 cm³", "3080 cm³", "6160 cm³", "4620 cm³"], correct: 1 },
        { q: "ඝන ගෝලයක අරය 6 cm වේ. එහි අරය දෙගුණ කළහොත් නව ගෝලයේ පරිමාව මුල් ගෝලයේ පරිමාව මෙන් කී ගුණයක් වේද?", options: ["2", "4", "6", "8"], correct: 3 },
        { q: "අරය 7 cm වන ඝන ගෝලයක් සම්පූර්ණයෙන් උණු කර, අරය 7 cm හා උස 14 cm වන සිලින්ඩරයක් සාදයි. සිලින්ඩරයේ පරිමාව හා ගෝලයේ පරිමාව අතර අනුපාතය කුමක්ද?", options: ["3 : 2", "2 : 3", "1 : 1", "4 : 3"], correct: 0 },
    ],
    2: [
        { q: "පහත දැක්වෙන ඒවායින් SI මූලික ඒකකයක් (Base SI unit) නොවන එකක් කුමක්ද?", options: ["මීටරය", "කිලෝග්‍රෑමය", "නිව්ටන්", "තත්පරය"], correct: 2 },
        { q: "සම්මත බර්නියර් කැලිපරයක (Vernier Caliper) අවම මිනුම (Least Count) කොපමණද?", options: ["0.1 mm", "0.01 mm", "1 mm", "0.001 mm"], correct: 0 },
        { q: "සම්ම ස්ක්‍රූ මයික්‍රමීටරයක (Micrometer Screw Gauge) අවම මිනුම කොපමණද?", options: ["0.1 mm", "0.01 mm", "0.001 mm", "1 mm"], correct: 1 },
        { q: "ඝනත්වයේ SI ඒකකය කුමක්ද?", options: ["g cm⁻³", "kg m⁻³", "N m⁻²", "kg m⁻² s⁻¹"], correct: 1 },
        { q: "0.00450 m යන මිනුමෙහි සැලකිය යුතු ඉලක්කම් (Significant Figures) ගණන කීයද?", options: ["2", "3", "4", "5"], correct: 1 },
        { q: "2.5 g cm⁻³ ඝනත්වය SI ඒකකයෙන් දැක්වූ විට ලැබෙන අගය කුමක්ද?", options: ["250 kg m⁻³", "2500 kg m⁻³", "25 kg m⁻³", "25000 kg m⁻³"], correct: 1 },
        { q: "ස්ක්‍රූ මයික්‍රෝමීටරයක ඉස්කුරුප්පු පිච්චය 0.5 mm වන අතර වෘත්තාකාර පරිමාණයේ කොටස් 50ක් ඇත. එහි අවම මිනුම කුමක්ද?", options: ["0.1 mm", "0.05 mm", "0.01 mm", "0.001 mm"], correct: 2 },
        { q: "වර්නියර් කැලිපරයක ප්‍රධාන පරිමාණ කොටස් 10ක දිග 1 cm වන අතර වර්නියර් පරිමාණ කොටස් 10ක දිග 0.9 cm වේ. එහි අවම මිනුම කුමක්ද?", options: ["0.1 cm", "0.01 cm", "0.001 cm", "1 cm"], correct: 1 },
        { q: "බලයේ මාන සූත්‍රය (Dimensional Formula) කුමක්ද?", options: ["MLT⁻¹", "MLT⁻²", "ML²T⁻²", "ML⁻¹T⁻²"], correct: 1 },
        { q: "පීඩනයේ මාන සූත්‍රය කුමක්ද?", options: ["MLT⁻²", "ML²T⁻²", "ML⁻¹T⁻²", "ML⁻²T⁻¹"], correct: 2 },
        { q: "72 km h⁻¹ වේගයක් m s⁻¹ ඒකකයට පරිවර්තනය කළ විට ලැබෙන අගය කුමක්ද?", options: ["15 m s⁻¹", "20 m s⁻¹", "25 m s⁻¹", "30 m s⁻¹"], correct: 1 },
        { q: "මයික්‍රෝමීටරයක් (Micrometer) යනු මීටරයකින් කුමන කොටසක්ද?", options: ["10⁻³", "10⁻⁶", "10⁻⁹", "10⁻²"], correct: 1 },
        { q: "යම් භෞතික රාශියක මිනුමක් 25.0 cm ලෙස වාර්තා කර ඇත. එහි සැලකිය යුතු ඉලක්කම් ගණන කීයද?", options: ["2", "3", "4", "5"], correct: 1 },
        { q: "සමාන කාල පරතරවලදී ලබාගත් මිනුම් කිහිපයක සාමාන්‍ය අගය ලබාගැනීමෙන් ප්‍රධාන වශයෙන් අඩු කරගත හැක්කේ කුමන දෝෂයද?", options: ["අහඹු දෝෂය", "ශුන්‍ය දෝෂය", "ක්‍රමානුකූල දෝෂය", "පරිමාණ දෝෂය"], correct: 0 },
        { q: "තරාදියක් භාවිතයෙන් සෘජුවම මැනිය හැකි භෞතික රාශිය කුමක්ද?", options: ["බර", "බලය", "ස්කන්ධය", "පීඩනය"], correct: 2 },
        { q: "නිව්ටන් (N) ඒකකය මූලික SI ඒකක භාවිතයෙන් නිවැරදිව දැක්වෙන්නේ කෙසේද?", options: ["kg m s⁻¹", "kg m s⁻²", "kg m² s⁻²", "kg m⁻¹ s⁻²"], correct: 1 },
        { q: "ත්වරණයේ මාන සූත්‍රය කුමක්ද?", options: ["LT⁻¹", "LT⁻²", "L²T⁻¹", "MLT⁻²"], correct: 1 },
        { q: "මිනුම් උපකරණයක ශුන්‍ය දෝෂය (Zero Error) ඇති විට එම උපකරණයෙන් ලබාගන්නා මිනුම්වලට සිදුවන බලපෑම කුමක්ද?", options: ["සියලු මිනුම් නිවැරදි වේ", "මිනුම්වලට ස්ථාවර දෝෂයක් එකතු වේ", "මිනුම්වල ඒකකය වෙනස් වේ", "මිනුම්වල නිරවද්‍යතාව අනිවාර්යයෙන් වැඩි වේ"], correct: 1 },
        { q: "භෞතික සමීකරණයක මාන සමජාතීයතාව (Dimensional Homogeneity) අනුව නිවැරදි විය යුත්තේ කුමක්ද?", options: ["සියලු පදවල සංඛ්‍යාත්මක අගයන් සමාන වීම", "සමීකරණයේ දෙපස මාන සමාන වීම", "සියලු පදවල ඒකක වෙනස් වීම", "සියලු පදවල මාන ශුන්‍ය වීම"], correct: 1 },
        { q: "මීටර් 0.0056 යන අගය විද්‍යාත්මක අංකනයෙන් (Scientific Notation) නිවැරදිව දැක්වෙන්නේ කෙසේද?", options: ["5.6 × 10⁻² m", "5.6 × 10⁻³ m", "56 × 10⁻⁴ m", "0.56 × 10⁻² m"], correct: 1 },
    ],
    3: [
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණය හැර අනෙක් පාද දෙකෙහි දිග පිළිවෙළින් 5 cm සහ 12 cm වේ. එහි කර්ණයේ දිග කොපමණද?", options: ["14 cm", "13 cm", "15 cm", "17 cm"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ දිග 25 cm ද, එක් පාදයක දිග 7 cm ද වේ. අනෙක් පාදයේ දිග කොපමණද?", options: ["20 cm", "22 cm", "24 cm", "18 cm"], correct: 2 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක පාද දෙකෙහි දිග 9 cm හා 12 cm වේ. එහි කර්ණයේ දිග කොපමණද?", options: ["13 cm", "15 cm", "18 cm", "21 cm"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ දිග 17 cm වන අතර එක් පාදයක දිග 8 cm වේ. අනෙක් පාදයේ දිග කොපමණද?", options: ["12 cm", "13 cm", "15 cm", "16 cm"], correct: 2 },
        { q: "දිග 10 m හා පළල 24 m වන සෘජුකෝණාස්‍රයක විකර්ණයේ දිග කොපමණද?", options: ["25 m", "26 m", "28 m", "30 m"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ දිග 26 cm හා එක් පාදයක දිග 10 cm වේ. අනෙක් පාදයේ දිග කොපමණද?", options: ["20 cm", "22 cm", "24 cm", "25 cm"], correct: 2 },
        { q: "පයිතගරස් ත්‍රිකයේ පාද දෙකෙහි දිග 7 cm හා 24 cm නම් කර්ණයේ දිග කීයද?", options: ["23 cm", "24 cm", "25 cm", "26 cm"], correct: 2 },
        { q: "දිග 15 m හා පළල 8 m වන සෘජුකෝණාස්‍රාකාර බිමක එක් මුල්ලක සිට ප්‍රතිවිරුද්ධ මුල්ලට ඇති සෘජු දුර කොපමණද?", options: ["16 m", "17 m", "18 m", "19 m"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණය 2x cm ද, අනෙක් පාද දෙක x cm හා √3x cm ද වේ. මෙම ත්‍රිකෝණය කුමන වර්ගයේ ත්‍රිකෝණයක්ද?", options: ["සමපාද ත්‍රිකෝණයක්", "සමපාද නොවන ත්‍රිකෝණයක්", "සමකෝණී ත්‍රිකෝණයක්", "සමබාහු ත්‍රිකෝණයක්"], correct: 2 },
        { q: "දිග 20 cm වන ඉණිමඟක් සිරස් බිත්තියකට හේත්තු කර ඇත. එහි පාදය බිත්තියේ සිට 12 cm දුරින් පිහිටයි. ඉණිමඟ බිත්තියේ ස්පර්ශ වන උස කොපමණද?", options: ["14 cm", "15 cm", "16 cm", "18 cm"], correct: 2 },
        { q: "පයිතගරස් ත්‍රිකයක පාද දෙකෙහි දිග 3x හා 4x නම් කර්ණයේ දිග කුමක්ද?", options: ["5x", "6x", "7x", "8x"], correct: 0 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ වර්ගය 169 cm² වන අතර එක් පාදයක දිග 5 cm වේ. අනෙක් පාදයේ දිග කීයද?", options: ["10 cm", "11 cm", "12 cm", "13 cm"], correct: 2 },
        { q: "පැත්තක දිග 10 cm වන සමචතුරස්‍රයක විකර්ණයේ දිග කුමක්ද?", options: ["10√2 cm", "20 cm", "5√2 cm", "10√3 cm"], correct: 0 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක පාද දෙක 6 cm හා 8 cm වේ. එහි පරිමිතිය කොපමණද?", options: ["20 cm", "22 cm", "24 cm", "26 cm"], correct: 2 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණය 10 cm හා එක් පාදයක් 6 cm වේ. අනෙක් පාදයේ දිග කීයද?", options: ["6 cm", "7 cm", "8 cm", "9 cm"], correct: 2 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක පාද දෙකෙහි දිග 1 m හා 1 m වේ. කර්ණයේ දිග කුමක්ද?", options: ["1 m", "√2 m", "2 m", "√3 m"], correct: 1 },
        { q: "ලක්ෂ්‍ය දෙකක ඛණ්ඩාංක (2, 3) හා (8, 11) වේ. එම ලක්ෂ්‍ය දෙක අතර දුර කොපමණද?", options: ["8", "9", "10", "12"], correct: 2 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණය 15 cm හා එක් පාදයක් 9 cm වේ. අනෙක් පාදයේ දිග කීයද?", options: ["10 cm", "11 cm", "12 cm", "13 cm"], correct: 2 },
        { q: "පැති 8 cm, 15 cm හා 17 cm වන ත්‍රිකෝණයක් කුමන වර්ගයේ ත්‍රිකෝණයක්ද?", options: ["සමබාහු ත්‍රිකෝණයක්", "සමපාද ත්‍රිකෝණයක්", "සෘජුකෝණී ත්‍රිකෝණයක්", "අපහාරකෝණී ත්‍රිකෝණයක්"], correct: 2 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ දිග 13 cm හා එක් පාදයක දිග 5 cm වේ. එහි වර්ගඵලය කොපමණද?", options: ["25 cm²", "30 cm²", "40 cm²", "60 cm²"], correct: 1 },
    ],
    7: [
        { q: "සෘජුකෝණී ත්‍රිකෝණයක θ කෝණයට විරුද්ධ පාදය 3 cm ද, කර්ණය 5 cm ද වේ. sin θ අගය කුමක්ද?", options: ["3/5", "4/5", "3/4", "5/3"], correct: 0 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක θ කෝණයට යාබද පාදය 12 cm හා කර්ණය 13 cm වේ. cos θ අගය කුමක්ද?", options: ["5/13", "12/13", "12/5", "13/12"], correct: 1 },
        { q: "tan θ = 3/4 නම් sin θ අගය කුමක්ද?", options: ["3/5", "4/5", "3/4", "4/3"], correct: 0 },
        { q: "sin 30° හි අගය කුමක්ද?", options: ["1", "√3/2", "1/2", "√2/2"], correct: 2 },
        { q: "cos 60° හි අගය කුමක්ද?", options: ["√3/2", "1/2", "1", "0"], correct: 1 },
        { q: "tan 45° හි අගය කුමක්ද?", options: ["0", "1/2", "√3", "1"], correct: 3 },
        { q: "sin² θ + cos² θ යන ප්‍රකාශනයේ අගය කුමක්ද?", options: ["0", "1", "2", "tan θ"], correct: 1 },
        { q: "tan θ = sin θ / cos θ යන සම්බන්ධතාවයෙන් θ කෝණය සඳහා කුමක් අදහස් වේද?", options: ["sin θ හා cos θ ගුණිතය", "sin θ හා cos θ එකතුව", "sin θ හා cos θ අතර අනුපාතය", "cos θ හා sin θ අතර අනුපාතය"], correct: 2 },
        { q: "sin 60° හි අගය කුමක්ද?", options: ["1/2", "1", "√3/2", "√2/2"], correct: 2 },
        { q: "cos 30° හි අගය කුමක්ද?", options: ["1/2", "√3/2", "1", "0"], correct: 1 },
        { q: "tan 30° හි අගය කුමක්ද?", options: ["1/√3", "√3", "1", "√2"], correct: 0 },
        { q: "tan 60° හි අගය කුමක්ද?", options: ["1/√3", "1", "√3", "√2"], correct: 2 },
        { q: "θ සහ (90° − θ) අනුපූරක කෝණ නම්, sin θ ට සමාන වන්නේ කුමක්ද?", options: ["sin (90° − θ)", "cos (90° − θ)", "tan (90° − θ)", "1 − cos θ"], correct: 1 },
        { q: "tan θ = 1 නම්, 0° < θ < 90° පරාසයේ θ කෝණය කීයද?", options: ["30°", "45°", "60°", "90°"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක එක් සුළු කෝණයක් 35° නම් අනෙක් සුළු කෝණය කීයද?", options: ["45°", "55°", "65°", "75°"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක θ කෝණයට විරුද්ධ පාදය 8 cm හා යාබද පාදය 6 cm වේ. tan θ අගය කුමක්ද?", options: ["3/4", "4/3", "3/5", "4/5"], correct: 1 },
        { q: "උස 10 m ක ගොඩනැගිල්ලක මුදුනේ සිට බිමට ඇති අවපාත කෝණය 45° නම්, ගොඩනැගිල්ලේ පාදයේ සිට නිරීක්ෂණ ලක්ෂ්‍යයට ඇති තිරස් දුර කොපමණද?", options: ["5 m", "10 m", "15 m", "20 m"], correct: 1 },
        { q: "ගසක සෙවණැල්ලේ දිග 10 m වන අතර සූර්යයාගේ උන්නතාංශ කෝණය 45° වේ. ගසේ උස කොපමණද?", options: ["5 m", "10 m", "10√3 m", "20 m"], correct: 1 },
        { q: "sin θ = 5/13 නම්, θ සුළු කෝණයක් වන විට cos θ අගය කුමක්ද?", options: ["5/12", "12/13", "13/12", "5/13"], correct: 1 },
        { q: "cos θ = 3/5 නම්, θ සුළු කෝණයක් වන විට tan θ අගය කුමක්ද?", options: ["3/4", "4/3", "3/5", "5/4"], correct: 1 }
    ],
    8: [
        { q: "වස්තුවක් සම්පූර්ණ වටයක් භ්‍රමණය වන විට එහි කෝණික විස්ථාපනය කොපමණද?", options: ["π rad", "π/2 rad", "2π rad", "4π rad"], correct: 2 },
        { q: "වස්තුවක් තත්පර 3කදී 12 rad කෝණික විස්ථාපනයක් සිදු කරයි. එහි සාමාන්‍ය කෝණික ප්‍රවේගය කොපමණද?", options: ["3 rad s⁻¹", "4 rad s⁻¹", "9 rad s⁻¹", "36 rad s⁻¹"], correct: 1 },
        { q: "මිනිත්තුවකට වට 120ක වේගයෙන් භ්‍රමණය වන වස්තුවක කෝණික ප්‍රවේගය කොපමණද?", options: ["2π rad s⁻¹", "2 rad s⁻¹", "120π rad s⁻¹", "4π rad s⁻¹"], correct: 3 },
        { q: "වස්තුවක කෝණික ප්‍රවේගය 3 s තුළ 4 rad s⁻¹ සිට 16 rad s⁻¹ දක්වා ඒකාකාරව වැඩි වේ. කෝණික ත්වරණය කොපමණද?", options: ["4 rad s⁻²", "6 rad s⁻²", "12 rad s⁻²", "20 rad s⁻²"], correct: 0 },
        { q: "භ්‍රමණ අක්ෂයේ සිට 0.2 m දුරින් ලම්බකව 10 N බලයක් යෙදේ. ඇතිවන බල ඝූර්ණය කොපමණද?", options: ["0.5 N m", "2 N m", "5 N m", "20 N m"], correct: 1 },
        { q: "භ්‍රමණ අක්ෂය හරහාම බලයක ක්‍රියා රේඛාව ගමන් කරන්නේ නම් ඇතිවන බල ඝූර්ණය කුමක්ද?", options: ["උපරිම වේ", "අනන්ත වේ", "ශුන්‍ය වේ", "බලයට සමාන වේ"], correct: 2 },
        { q: "භ්‍රමණ අක්ෂයෙන් 3 m දුරින් පිහිටි 2 kg ස්කන්ධයක අවස්ථිති ඝූර්ණය කොපමණද?", options: ["6 kg m²", "9 kg m²", "12 kg m²", "18 kg m²"], correct: 3 },
        { q: "අවස්ථිති ඝූර්ණය 0.5 kg m² වන වස්තුවක් 4 rad s⁻¹ කෝණික ප්‍රවේගයකින් භ්‍රමණය වේ. එහි භ්‍රමණ චාලක ශක්තිය කොපමණද?", options: ["4 J", "2 J", "8 J", "16 J"], correct: 0 },
        { q: "අවස්ථිති ඝූර්ණය 2 kg m² වන වස්තුවක කෝණික ප්‍රවේගය 3 rad s⁻¹ නම් එහි කෝණික ගම්‍යතාව කොපමණද?", options: ["3 kg m² s⁻¹", "6 kg m² s⁻¹", "9 kg m² s⁻¹", "12 kg m² s⁻¹"], correct: 1 },
        { q: "බාහිර ශුද්ධ බල ඝූර්ණය ශුන්‍ය වන පද්ධතියක සංරක්ෂණය වන රාශිය කුමක්ද?", options: ["රේඛීය ත්වරණය", "බලය", "කෝණික ගම්‍යතාව", "කෝණික ත්වරණය"], correct: 2 },
        { q: "ස්කන්ධය M හා අරය R වන ඒකාකාර ඝන තැටියක කේන්ද්‍රය හරහා යන අක්ෂය වටා අවස්ථිති ඝූර්ණය කුමක්ද?", options: ["MR²", "2MR²", "1/4 MR²", "1/2 MR²"], correct: 3 },
        { q: "නිශ්චලතාවයෙන් ආරම්භ කරන වස්තුවක කෝණික ත්වරණය 10 rad s⁻² වේ. තත්පර 5කට පසු එහි කෝණික ප්‍රවේගය කොපමණද?", options: ["50 rad s⁻¹", "25 rad s⁻¹", "15 rad s⁻¹", "100 rad s⁻¹"], correct: 0 },
        { q: "කෝණික ප්‍රවේගය 5 rad s⁻¹ වන වස්තුවක් තත්පර 4ක් ඒකාකාරව භ්‍රමණය වේ. එම කාලය තුළ කෝණික විස්ථාපනය කොපමණද?", options: ["9 rad", "20 rad", "25 rad", "40 rad"], correct: 1 },
        { q: "මිනිත්තුවකට වට 300ක වේගයෙන් භ්‍රමණය වන වස්තුවක කෝණික ප්‍රවේගය කුමක්ද?", options: ["5π rad s⁻¹", "15π rad s⁻¹", "10π rad s⁻¹", "20π rad s⁻¹"], correct: 2 },
        { q: "නියත බල ඝූර්ණයක් 4 N m වන විට වස්තුවක් 3 rad කෝණික විස්ථාපනයක් සිදු කරයි. සිදු කළ කාර්යය කොපමණද?", options: ["4 J", "7 J", "9 J", "12 J"], correct: 3 },
        { q: "ලිස්සා නොයන ලෙස පෙරළෙන රෝදයක අරය 0.2 m හා කෝණික ප්‍රවේගය 10 rad s⁻¹ වේ. කේන්ද්‍රයේ රේඛීය ප්‍රවේගය කොපමණද?", options: ["2 m s⁻¹", "5 m s⁻¹", "10 m s⁻¹", "20 m s⁻¹"], correct: 0 },
        { q: "අරය 2 m වන වස්තුවක කෝණික ත්වරණය 3 rad s⁻² වේ. ස්පර්ශීය ත්වරණය කොපමණද?", options: ["3 m s⁻²", "6 m s⁻²", "9 m s⁻²", "12 m s⁻²"], correct: 1 },
        { q: "අක්ෂයෙන් එකම දුරක පිහිටි ලක්ෂ්‍ය ස්කන්ධයක ස්කන්ධය නොවෙනස්ව තබා එහි අක්ෂයෙන් ඇති දුර දෙගුණ කළහොත් අවස්ථිති ඝූර්ණය කී ගුණයක් වේද?", options: ["2", "3", "4", "8"], correct: 2 },
        { q: "වස්තුවක් නියත කෝණික ප්‍රවේගයකින් භ්‍රමණය වන්නේ නම් එහි කෝණික ත්වරණය කුමක්ද?", options: ["උපරිම අගයක් ගනී", "කෝණික ප්‍රවේගයට සමාන වේ", "නියත ධන අගයක් ගනී", "ශුන්‍ය වේ"], correct: 3 },
        { q: "මිනිත්තුවකට වට 60ක වේගයෙන් භ්‍රමණය වන වස්තුවක එක් වටයක් සම්පූර්ණ කිරීමට ගතවන කාලය කොපමණද?", options: ["1 s", "2 s", "30 s", "60 s"], correct: 0 }
    ],
     9: [
        { q: "විද්‍යුත් ධාරාවේ SI ඒකකය කුමක්ද?", options: ["වෝල්ට් (V)", "ඇම්පියර් (A)", "ඕම් (Ω)", "වොට් (W)"], correct: 1 },
        { q: "විද්‍යුත් ආරෝපණයේ SI ඒකකය කුමක්ද?", options: ["ජූල් (J)", "වොට් (W)", "කූලෝම් (C)", "ඇම්පියර් (A)"], correct: 2 },
        { q: "තත්පර 5කදී සන්නායකයක් හරහා 20 C ආරෝපණයක් ගමන් කරයි. එහි විද්‍යුත් ධාරාව කොපමණද?", options: ["4 A", "5 A", "10 A", "100 A"], correct: 0 },
        { q: "විභව අන්තරයේ SI ඒකකය කුමක්ද?", options: ["ඕම්", "ඇම්පියර්", "කූලෝම්", "වෝල්ට්"], correct: 3 },
        { q: "ඕම් නියමය නිවැරදිව දැක්වෙන සමීකරණය කුමක්ද?", options: ["V = IR", "V = I/R", "V = R/I", "V = I + R"], correct: 0 },
        { q: "ප්‍රතිරෝධය 6 Ω වන ප්‍රතිරෝධකයක් හරහා 2 A ධාරාවක් ගලා යයි. එහි දෙකෙළවර විභව අන්තරය කොපමණද?", options: ["3 V", "8 V", "12 V", "18 V"], correct: 2 },
        { q: "සමාන ප්‍රතිරෝධක දෙකක් ශ්‍රේණිගතව සම්බන්ධ කළ විට සමස්ත ප්‍රතිරෝධය කුමක්ද?", options: ["එක් ප්‍රතිරෝධයකින් අඩක්", "එක් ප්‍රතිරෝධයකට සමානයි", "ශුන්‍යයි", "එක් ප්‍රතිරෝධයක දෙගුණය"], correct: 3 },
        { q: "ප්‍රතිරෝධක දෙකක් සමාන්තරගතව සම්බන්ධ කළ විට ඒවායේ දෙකෙළවර පවතින රාශිය කුමක්ද?", options: ["ධාරාව", "විභව අන්තරය", "ප්‍රතිරෝධය", "බලය"], correct: 1 },
        { q: "4 Ω හා 6 Ω ප්‍රතිරෝධක දෙකක් ශ්‍රේණිගතව සම්බන්ධ කළ විට සමස්ත ප්‍රතිරෝධය කොපමණද?", options: ["2 Ω", "10 Ω", "24 Ω", "1.5 Ω"], correct: 1 },
        { q: "6 Ω හා 3 Ω ප්‍රතිරෝධක දෙකක් සමාන්තරගතව සම්බන්ධ කළ විට සමස්ත ප්‍රතිරෝධය කොපමණද?", options: ["9 Ω", "3 Ω", "2 Ω", "18 Ω"], correct: 2 },
        { q: "විද්‍යුත් බලය ගණනය කිරීමට භාවිත කළ හැකි සමීකරණය කුමක්ද?", options: ["P = VI", "P = V/I", "P = I/V", "P = V + I"], correct: 0 },
        { q: "220 V විභව අන්තරයකට සම්බන්ධ උපකරණයක් හරහා 2 A ධාරාවක් ගලා යයි. එහි විද්‍යුත් බලය කොපමණද?", options: ["110 W", "220 W", "440 W", "880 W"], correct: 2 },
        { q: "විද්‍යුත් ශක්තියේ වාණිජ ඒකකය කුමක්ද?", options: ["වොට්", "කිලෝවොට් පැය (kWh)", "ඇම්පියර්", "වෝල්ට්"], correct: 1 },
        { q: "100 W විදුලි බුබුලක් පැය 5ක් ක්‍රියාත්මක කළ විට වැයවන විද්‍යුත් ශක්තිය කොපමණද?", options: ["0.5 kWh", "5 kWh", "50 kWh", "500 kWh"], correct: 0 },
        { q: "විද්‍යුත් පරිපථයක විලායකයක (Fuse) ප්‍රධාන කාර්යය කුමක්ද?", options: ["විභව අන්තරය වැඩි කිරීම", "විද්‍යුත් ධාරාව ගබඩා කිරීම", "ධාරාව මැනීම", "අධික ධාරාවක් ගලා යන විට පරිපථය විසන්ධි කිරීම"], correct: 3 },
        { q: "ලෝහ සන්නායකයක උෂ්ණත්වය වැඩි වන විට සාමාන්‍යයෙන් එහි ප්‍රතිරෝධය කෙසේ වෙනස් වේද?", options: ["අඩු වේ", "වැඩි වේ", "ශුන්‍ය වේ", "වෙනස් නොවේ"], correct: 1 },
        { q: "විද්‍යුත් ධාරාව මැනීමට භාවිත කරන උපකරණය කුමක්ද?", options: ["වෝල්ට්මීටරය", "ඕම්මීටරය", "ඇමීටරය", "වොට්මීටරය"], correct: 2 },
        { q: "පරිපථයක විභව අන්තරය මැනීමට වෝල්ට්මීටරය සම්බන්ධ කළ යුත්තේ කෙසේද?", options: ["ශ්‍රේණිගතව", "සමාන්තරගතව", "පරිපථයෙන් ඉවත් කර", "භූගතව පමණක්"], correct: 1 },
        { q: "සන්නායකයක දිග දෙගුණ කර හරස්කඩ වර්ගඵලය නොවෙනස්ව තැබුවහොත් එහි ප්‍රතිරෝධය කෙසේ වෙනස් වේද?", options: ["දෙගුණ වේ", "අඩක් වේ", "හතර ගුණයක් වේ", "වෙනස් නොවේ"], correct: 0 },
        { q: "ප්‍රතිරෝධකයක් හරහා ගලා යන ධාරාව දෙගුණ කළ විට එහි ප්‍රතිරෝධය නියත නම් ජනනය වන තාප ශක්තියේ අනුපාතය කෙසේ වෙනස් වේද?", options: ["දෙගුණ වේ", "තුන් ගුණයක් වේ", "හතර ගුණයක් වේ", "අට ගුණයක් වේ"], correct: 2 }
    ],
    10: [
        { q: "උෂ්ණත්වයේ SI ඒකකය කුමක්ද?", options: ["සෙල්සියස්", "කෙල්වින්", "ෆැරන්හයිට්", "ජූල්"], correct: 1 },
        { q: "තාප ශක්තියේ SI ඒකකය කුමක්ද?", options: ["වොට්", "කෙල්වින්", "ජූල්", "කැලරි"], correct: 2 },
        { q: "ද්‍රව්‍යයක ඒකක ස්කන්ධයක උෂ්ණත්වය 1 K කින් ඉහළ නැංවීමට අවශ්‍ය තාප ප්‍රමාණය හඳුන්වන්නේ කුමක් ලෙසද?", options: ["විශිෂ්ට තාප ධාරිතාව", "ගුප්ත තාපය", "තාප සන්නායකතාව", "තාප ප්‍රසාරණය"], correct: 0 },
        { q: "තාපය ගණනය කිරීම සඳහා භාවිත කරන නිවැරදි සමීකරණය කුමක්ද?", options: ["Q = mc", "Q = m/cΔT", "Q = cΔT/m", "Q = mcΔT"], correct: 3 },
        { q: "ද්‍රව්‍යයක උෂ්ණත්වය වෙනස් නොවී තත්ත්වය වෙනස් වීමේදී අවශෝෂණය හෝ නිදහස් කරන තාපය හඳුන්වන්නේ කුමක් ලෙසද?", options: ["විශිෂ්ට තාපය", "ගුප්ත තාපය", "තාප සන්නායකතාව", "තාප ධාරිතාව"], correct: 1 },
        { q: "ඝන ද්‍රව්‍යයක තාපය ප්‍රධාන වශයෙන් සම්ප්‍රේෂණය වන ක්‍රමය කුමක්ද?", options: ["සංවහනය", "විකිරණය", "සන්නයනය", "වාෂ්පීකරණය"], correct: 2 },
        { q: "රික්තයක් හරහා තාපය සම්ප්‍රේෂණය කළ හැකි ක්‍රමය කුමක්ද?", options: ["සන්නයනය", "සංවහනය", "වාෂ්පීකරණය", "විකිරණය"], correct: 3 },
        { q: "සෙල්සියස් 0°C උෂ්ණත්වය කෙල්වින් පරිමාණයෙන් ආසන්න වශයෙන් කොපමණද?", options: ["273 K", "100 K", "0 K", "373 K"], correct: 0 },
        { q: "සෙල්සියස් 100°C උෂ්ණත්වය කෙල්වින් පරිමාණයෙන් කොපමණද?", options: ["100 K", "273 K", "373 K", "473 K"], correct: 2 },
        { q: "ද්‍රව්‍යයක ස්කන්ධය දෙගුණ කර විශිෂ්ට තාප ධාරිතාව හා උෂ්ණත්ව වෙනස නියතව තැබුවහොත් අවශ්‍ය තාපය කෙසේ වෙනස් වේද?", options: ["අඩක් වේ", "දෙගුණ වේ", "හතර ගුණයක් වේ", "වෙනස් නොවේ"], correct: 1 },
        { q: "ජලයේ විශිෂ්ට තාප ධාරිතාව සාපේක්ෂව ඉහළ වීමෙන් ඇතිවන ප්‍රධාන ප්‍රතිඵලය කුමක්ද?", options: ["ජලය ඉක්මනින් රත් වේ", "ජලය තාපය සන්නයනය නොකරයි", "ජලය ඉක්මනින් වාෂ්ප වේ", "ජලයේ උෂ්ණත්වය වෙනස් කිරීමට වැඩි තාපයක් අවශ්‍ය වේ"], correct: 3 },
        { q: "තාප සන්නායකතාව වැඩි ද්‍රව්‍යයක් ලෙස සැලකිය හැක්කේ කුමක්ද?", options: ["තඹ", "ලී", "රබර්", "ප්ලාස්ටික්"], correct: 0 },
        { q: "ද්‍රවයක තාපය සම්ප්‍රේෂණය වීමේ ප්‍රධාන ක්‍රමය කුමක්ද?", options: ["සන්නයනය පමණි", "විකිරණය පමණි", "සංවහනය", "පරාවර්තනය"], correct: 2 },
        { q: "ඝන ද්‍රව්‍යයක් රත් කිරීමේදී සාමාන්‍යයෙන් සිදුවන්නේ කුමක්ද?", options: ["ස්කන්ධය වැඩි වේ", "ප්‍රසාරණය වේ", "ඝනත්වය සැමවිටම වැඩි වේ", "පරිමාව ශුන්‍ය වේ"], correct: 1 },
        { q: "රේඛීය තාප ප්‍රසාරණය සඳහා භාවිත කරන සමීකරණය කුමක්ද?", options: ["ΔL = αLΔT", "ΔL = L/αΔT", "ΔL = α/LΔT", "ΔL = αL/ΔT"], correct: 0 },
        { q: "උෂ්ණත්වය ඉහළ යන විට බොහෝ ද්‍රව්‍යවල ඝනත්වය සාමාන්‍යයෙන් කෙසේ වෙනස් වේද?", options: ["වැඩි වේ", "නොවෙනස් වේ", "අඩු වේ", "ශුන්‍ය වේ"], correct: 2 },
        { q: "ජලයේ උපරිම ඝනත්වය පවතින්නේ කුමන උෂ්ණත්වයේදීද?", options: ["0°C", "100°C", "10°C", "4°C"], correct: 3 },
        { q: "වාෂ්පීකරණය සිදුවිය හැක්කේ කුමන ස්ථානයේදීද?", options: ["ද්‍රවයේ මතුපිටින්", "ද්‍රවයේ පතුලෙන් පමණි", "ද්‍රවයේ සියලුම ස්ථානවල", "ඝන ද්‍රව්‍යයේ ඇතුළත"], correct: 0 },
        { q: "ද්‍රවයක් තාපාංකයේදී වාෂ්ප බවට පත්වන විට එහි උෂ්ණත්වය කෙසේ පවතීද?", options: ["අඛණ්ඩව වැඩි වේ", "අඩු වේ", "නියතව පවතී", "ශුන්‍ය වේ"], correct: 2 },
        { q: "තාප පරිවාරකයක් ලෙස සුදුසු ද්‍රව්‍යයක් කුමක්ද?", options: ["තඹ", "ඇලුමිනියම්", "යකඩ", "ලී"], correct: 3 }
    ],
    11: [
        { q: "තාප රසායනයෙන් ප්‍රධාන වශයෙන් අධ්‍යයනය කරන්නේ කුමක්ද?", options: ["රසායනික ප්‍රතික්‍රියාවලදී සිදුවන තාප වෙනස්වීම්", "විද්‍යුත් ධාරාව", "පරමාණුක ව්‍යුහය පමණක්", "ද්‍රව්‍යවල චුම්බක ගුණ"], correct: 0 },
        { q: "තාපදායක ප්‍රතික්‍රියාවකදී සිදුවන්නේ කුමක්ද?", options: ["තාපය අවශෝෂණය වේ", "තාපය නිදහස් වේ", "උෂ්ණත්වය සැමවිටම ශුන්‍ය වේ", "ප්‍රතික්‍රියාව සිදු නොවේ"], correct: 1 },
        { q: "තාප අවශෝෂක ප්‍රතික්‍රියාවකදී ΔH අගය කෙසේද?", options: ["සෘණ වේ", "ශුන්‍ය වේ", "ධන වේ", "අනිවාර්යයෙන් අනන්ත වේ"], correct: 2 },
        { q: "තාපදායක ප්‍රතික්‍රියාවක එන්තැල්පි වෙනසෙහි ලකුණ කුමක්ද?", options: ["ධන", "ශුන්‍ය", "ලකුණක් නැත", "සෘණ"], correct: 3 },
        { q: "එන්තැල්පි වෙනස සඳහා භාවිත කරන සංකේතය කුමක්ද?", options: ["ΔH", "ΔS", "ΔG", "ΔT"], correct: 0 },
        { q: "ප්‍රතික්‍රියාවක එන්තැල්පි වෙනස ගණනය කරන නිවැරදි ප්‍රකාශනය කුමක්ද?", options: ["Hප්‍රතික්‍රියක − Hඵල", "Hඵල − Hප්‍රතික්‍රියක", "Hඵල + Hප්‍රතික්‍රියක", "Hඵල × Hප්‍රතික්‍රියක"], correct: 1 },
        { q: "බන්ධන බිඳ දැමීමේදී සාමාන්‍යයෙන් සිදුවන්නේ කුමක්ද?", options: ["ශක්තිය නිදහස් වේ", "ශක්තිය වෙනස් නොවේ", "ශක්තිය අවශෝෂණය වේ", "ස්කන්ධය ශුන්‍ය වේ"], correct: 2 },
        { q: "රසායනික බන්ධනයක් සෑදීමේදී සාමාන්‍යයෙන් සිදුවන්නේ කුමක්ද?", options: ["ශක්තිය අවශෝෂණය වේ", "උෂ්ණත්වය ශුන්‍ය වේ", "ප්‍රතික්‍රියාව නවතී", "ශක්තිය නිදහස් වේ"], correct: 3 },
        { q: "ප්‍රමිත තත්ත්ව යටතේ මූලද්‍රව්‍යයක වඩාත් ස්ථායී ස්වරූපයේ ප්‍රමිත නිර්මාණ එන්තැල්පිය කීයද?", options: ["ශුන්‍ය", "1 kJ mol⁻¹", "100 kJ mol⁻¹", "−100 kJ mol⁻¹"], correct: 0 },
        { q: "හෙස් නියමය අනුව ප්‍රතික්‍රියාවක සමස්ත එන්තැල්පි වෙනස රඳා පවතින්නේ කුමක් මතද?", options: ["ප්‍රතික්‍රියා මාර්ගය මත පමණි", "ආරම්භක හා අවසාන තත්ත්ව මත", "කාලය මත පමණි", "උත්ප්‍රේරකයේ ස්කන්ධය මත"], correct: 1 },
        { q: "ඉන්ධනයක් සම්පූර්ණයෙන් දහනය වන විට සාමාන්‍යයෙන් සිදුවන්නේ කුමක්ද?", options: ["තාපය අවශෝෂණය වේ", "තාප වෙනසක් නැත", "තාපය නිදහස් වේ", "එන්තැල්පිය අනිවාර්යයෙන් ශුන්‍ය වේ"], correct: 2 },
        { q: "මවුලික දහන එන්තැල්පිය යනු කුමක්ද?", options: ["ද්‍රව්‍යයක උෂ්ණත්වය වැඩි කිරීමේ ශක්තිය", "ද්‍රව්‍යයක් දියවීමට අවශ්‍ය ශක්තිය", "ද්‍රව්‍යයක් වාෂ්ප කිරීමට අවශ්‍ය ශක්තිය", "ද්‍රව්‍ය මවුලයක් සම්පූර්ණයෙන් දහනය වන විට සිදුවන එන්තැල්පි වෙනස"], correct: 3 },
        { q: "උදාසීනීකරණ ප්‍රතික්‍රියාවකදී සාමාන්‍යයෙන් සිදුවන්නේ කුමක්ද?", options: ["තාපය නිදහස් වේ", "තාපය අවශෝෂණය වේ", "තාප වෙනසක් නැත", "ජලය සෑදෙන්නේ නැත"], correct: 0 },
        { q: "කැලරිමිතිය භාවිත කරන්නේ කුමක් මැනීමටද?", options: ["විද්‍යුත් ප්‍රතිරෝධය", "තාප ප්‍රමාණය", "පීඩනය", "ඝනත්වය"], correct: 1 },
        { q: "තාපමිතියකදී ජලය ලබාගත් තාපය ගණනය කිරීමට භාවිත කළ හැකි සමීකරණය කුමක්ද?", options: ["Q = m/cΔT", "Q = mc/ΔT", "Q = mcΔT", "Q = c/mΔT"], correct: 2 },
        { q: "ප්‍රතික්‍රියාවකදී පද්ධතියෙන් පරිසරයට තාපය ගමන් කරන්නේ නම් එය කුමන ප්‍රතික්‍රියාවක්ද?", options: ["තාප අවශෝෂක", "ප්‍රතිවර්ත", "උදාසීන", "තාපදායක"], correct: 3 },
        { q: "උත්ප්‍රේරකයක් ප්‍රතික්‍රියාවක එන්තැල්පි වෙනසට බලපාන්නේද?", options: ["නැත", "ඔව්, සෑමවිටම වැඩි කරයි", "ඔව්, සෑමවිටම අඩු කරයි", "එය ශුන්‍ය කරයි"], correct: 0 },
        { q: "ප්‍රතික්‍රියාවක සක්‍රියන ශක්තිය යනු කුමක්ද?", options: ["නිෂ්පාදනවල සම්පූර්ණ ශක්තිය", "ප්‍රතික්‍රියාව සිදුවීමට අවශ්‍ය අවම ශක්ති බාධකය", "නිදහස් වන මුළු තාපය", "ප්‍රතික්‍රියකවල ස්කන්ධය"], correct: 1 },
        { q: "තාප අවශෝෂක ප්‍රතික්‍රියාවකදී නිෂ්පාදනවල එන්තැල්පිය ප්‍රතික්‍රියකවල එන්තැල්පියට සාපේක්ෂව කෙසේද?", options: ["අඩුය", "සමානය", "වැඩිය", "ශුන්‍යය"], correct: 2 },
        { q: "හෙස් නියමය භාවිතයෙන් සෘජුව මැනිය නොහැකි ප්‍රතික්‍රියාවක එන්තැල්පි වෙනස සොයාගත හැක්කේ කෙසේද?", options: ["ප්‍රතික්‍රියාවේ වේගය මැනීමෙන්", "ද්‍රව්‍යවල වර්ණය නිරීක්ෂණයෙන්", "පීඩනය පමණක් මැනීමෙන්", "වෙනත් දන්නා එන්තැල්පි වෙනස්වීම් එකතු කිරීමෙන්"], correct: 3 }
    ],
    101: [
        { q: "වැඩපොළක (Workshop) අනතුරු වළක්වා ගැනීම සඳහා පළඳින පුද්ගලික ආරක්ෂක උපකරණ හඳුන්වන කෙටි නාමය කුමක්ද?", options: ["PPE (Personal Protective Equipment)", "ISO", "CAD", "CPU"], correct: 0 },
        { q: "විදුලි කාන්දුවකින් ඇති වූ ගින්නක් (Class E / Electrical Fire) නිවීම සඳහා වඩාත්ම සුදුසු ගිනි නිවන උපකරණය කුමක්ද?", options: ["ජලය (Water)", "පෙණ (Foam)", "කාබන් ඩයොක්සයිඩ් (CO₂)", "වැලි සහ ජලය"], correct: 2 }
    ],
    106: [
        { q: "සිව්-පහර (Four-stroke) පෙට්‍රල් එන්ජිමක නිවැරදි පහර අනුපිළිවෙළ කුමක්ද?", options: ["චූෂණ → සම්පීඩන → බල → පිටාර", "සම්පීඩන → චූෂණ → බල → පිටාර", "බල → චූෂණ → සම්පීඩන → පිටාර", "චූෂණ → බල → සම්පීඩන → පිටාර"], correct: 0 }
    ],
    201: [
        { q: "දත්ත (Data) සකස් කිරීමෙන් (Processing) ලබා ගන්නා අර්ථවත් ප්‍රතිඵලය හඳුන්වන්නේ කුමන නමකින්ද?", options: ["දෘඩාංග (Hardware)", "තොරතුරු (Information)", "ආදාන (Input)", "දත්ත සමුදාය (Database)"], correct: 1 }
    ],
    203: [
        { q: "දශමය සංඛ්‍යා (Decimal) 13 හි ද්වීමය (Binary) නිරූපණය කුමක්ද?", options: ["1011₂", "1101₂", "1110₂", "1001₂"], correct: 1 }
    ],
    209: [
        { q: "Python ක්‍රමලේඛන භාෂාවේදී `print(10 // 3)` යන්නෙහි ප්‍රතිදානය (Output) කුමක්ද?", options: ["3.33", "3", "1", "4"], correct: 1 }
    ]
};


// --- PAPERS LIST BY STREAM ---
const papersByStream = {
    SFT: [
        { id: "sft_p1", title: "2024 A/L SFT Past Paper", emoji: "📝" },
        { id: "sft_p2", title: "2025 A/L SFT Past Paper", emoji: "📜" },
        { id: "sft_p3", title: "Techwaddo SFT Model Paper - 01", emoji: "💎" }
    ],
    ET: [
        { id: "et_p1", title: "2024 A/L Engineering Technology (ET) Past Paper", emoji: "🛠️" },
        { id: "et_p2", title: "2025 A/L Engineering Technology (ET) Past Paper", emoji: "📜" },
        { id: "et_p3", title: "Techwaddo ET Model Paper - 01", emoji: "⚙️" }
    ],
    ICT: [
        { id: "ict_p1", title: "2024 A/L ICT Past Paper", emoji: "💻" },
        { id: "ict_p2", title: "2025 A/L ICT Past Paper", emoji: "📜" },
        { id: "ict_p3", title: "Techwaddo ICT Model Paper - 01", emoji: "🌐" }
    ]
};

// ==========================================
// 🔴 FIREBASE CONFIGURATION & GOOGLE AUTH
// ==========================================
const firebaseConfig = {
    apiKey: "AIzaSyBBtsKSoSb5_7_C1HNevt66IqeAQH8ASHs",
    authDomain: "sft-meetare.firebaseapp.com",
    projectId: "sft-meetare",
    storageBucket: "sft-meetare.firebasestorage.app",
    messagingSenderId: "333390520435",
    appId: "1:333390520435:web:3ee83fd2e5812160f84a06",
    measurementId: "G-NFFZSJHMM5"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();
const provider = new firebase.auth.GoogleAuthProvider();

// Database එකෙන් අනුමත කරපු ප්‍රශ්න ටික App එකට Load කරගැනීම
async function loadApprovedQuestions() {
    try {
        const snapshot = await db.collection('approved_mcqs').get();
        snapshot.forEach(doc => {
            const data = doc.data();
            if (!questionsDatabase[data.lessonId]) {
                questionsDatabase[data.lessonId] = [];
            }
            questionsDatabase[data.lessonId].push({
                q: data.question,
                options: data.options,
                correct: parseInt(data.correctOption, 10)
            });
        });
        console.log("Approved Community Questions Loaded!");
    } catch (e) {
        console.error("Error loading approved questions", e);
    }
}
loadApprovedQuestions();

// App State Check (Firebase Auth Observer - Google Login Only)
auth.onAuthStateChanged(async (user) => {
    if (user) {
        await refreshUserProStatus();
        loginSuccess(user.displayName || user.email || "Student");

        // ADMIN CHECK ⚙️
        if (user.email && user.email.toLowerCase() === ADMIN_EMAIL) {
            const adminTab = document.getElementById('tab-admin');
            if (adminTab) adminTab.style.display = "flex";
        }
    } else {
        activeFirestorePro = false;
        sessionStorage.removeItem('techwaddo_user');
        const adminTab = document.getElementById('tab-admin');
        if (adminTab) adminTab.style.display = "none";
        showLoginPage();
    }
});

function loginSuccess(username) {
    document.getElementById('user-display-name').innerText = username;
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('home-page').classList.add('active');
    renderSubjectFilters();
    generateDashboard();
    fetchPapers();
    if (typeof loadWeeklyLeaderboard === "function") loadWeeklyLeaderboard();
}

function showLoginPage() {
    document.getElementById('home-page').classList.remove('active');
    document.getElementById('quiz-page').classList.remove('active');
    document.getElementById('result-page').classList.remove('active');
    document.getElementById('login-page').classList.add('active');
}

document.getElementById('google-login-btn').addEventListener('click', () => {
    auth.signInWithPopup(provider).catch((error) => {
        alert("Google ගිණුම හරහා ඇතුළු වීමේදී ගැටළුවක්! Error: " + error.message);
    });
});

document.getElementById('logout-btn').addEventListener('click', () => {
    auth.signOut().then(() => {
        sessionStorage.removeItem('techwaddo_user');
        location.reload();
    });
});

// ==========================================
// 👑 MANUAL PRO & IDEAMART SUBSCRIPTION GATE
// ==========================================
function normalizeProKey(value) {
    return String(value || "").trim().toLowerCase();
}

async function grantManualPro() {
    const targetInput = document.getElementById("manual-pro-target");
    const daysInput = document.getElementById("manual-pro-days");
    const statusEl = document.getElementById("manual-pro-status");

    const rawTarget = (targetInput ? targetInput.value : "").trim();
    const days = Math.max(1, parseInt(daysInput ? daysInput.value : "30", 10) || 30);

    if (!rawTarget) {
        if (statusEl) statusEl.innerHTML = `<span style="color:#f87171;">කරුණාකර Student Email හෝ Firebase UID ඇතුළත් කරන්න.</span>`;
        return;
    }

    const docKey = normalizeProKey(rawTarget);
    const expiresAtMs = Date.now() + days * 24 * 60 * 60 * 1000;

    try {
        await db.collection("pro_users").doc(docKey).set({
            target: rawTarget,
            normalizedKey: docKey,
            isPro: true,
            daysGranted: days,
            expiresAtMs: expiresAtMs,
            grantedBy: ADMIN_EMAIL,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        await refreshUserProStatus();

        if (statusEl) {
            const expDate = new Date(expiresAtMs).toLocaleDateString("si-LK");
            statusEl.innerHTML = `<span style="color:#34d399;">✅ <strong>${tw_escapeHtml(rawTarget)}</strong> සඳහා දින ${days} ක Pro access ලබා දුන්නා (කල් ඉකුත් වීම: ${expDate}).</span>`;
        }
        if (targetInput) targetInput.value = "";
    } catch (err) {
        console.error("Grant manual Pro error:", err);
        if (statusEl) statusEl.innerHTML = `<span style="color:#f87171;">❌ Firestore වෙත save කිරීමට නොහැකි වුණා (Firestore rules පරීක්ෂා කරන්න).</span>`;
    }
}

async function refreshUserProStatus() {
    activeFirestorePro = false;
    if (!auth.currentUser) return false;

    const keys = [
        normalizeProKey(auth.currentUser.email),
        normalizeProKey(auth.currentUser.uid)
    ].filter(Boolean);

    for (const key of keys) {
        try {
            const snap = await db.collection("pro_users").doc(key).get();
            if (snap.exists) {
                const data = snap.data() || {};
                const notExpired = !data.expiresAtMs || Number(data.expiresAtMs) > Date.now();
                if (data.isPro && notExpired) {
                    activeFirestorePro = true;
                    return true;
                }
            }
        } catch (e) {
            console.warn("Pro lookup skipped for key:", key, e);
        }
    }
    return false;
}

function isTechwaddoPro() {
    return Boolean(activeFirestorePro);
}

function getFreeMcqUsedCount() {
    const uid = auth.currentUser ? auth.currentUser.uid : "anon";
    return parseInt(localStorage.getItem(`techwaddo_free_mcq_${uid}`) || "0", 10) || 0;
}

function incrementFreeMcqUsed() {
    if (isTechwaddoPro()) return;
    const uid = auth.currentUser ? auth.currentUser.uid : "anon";
    const next = getFreeMcqUsedCount() + 1;
    localStorage.setItem(`techwaddo_free_mcq_${uid}`, String(next));
}

function openProUpgradeModal(reasonTitle, reasonDesc) {
    const modal = document.getElementById("pro-upgrade-modal");
    const titleEl = document.getElementById("pro-modal-title");
    const descEl = document.getElementById("pro-modal-desc");

    if (titleEl && reasonTitle) titleEl.innerText = reasonTitle;
    if (descEl && reasonDesc) descEl.innerText = reasonDesc;
    if (modal) modal.style.display = "flex";
}

function closeProUpgradeModal() {
    const modal = document.getElementById("pro-upgrade-modal");
    if (modal) modal.style.display = "none";
}

function startIdeaMartSubscription() {
    if (IDEAMART_SUBSCRIBE_URL) {
        window.open(IDEAMART_SUBSCRIBE_URL, "_blank", "noopener,noreferrer");
    } else {
        alert("IdeaMart subscription එක තවම approval/setup අදියරේ පවතී. දැනට Admin Panel හරහා Manual Pro access ලබා ගත හැක.");
    }
}

// ==========================================
// ➕ ADD MCQ TO DATABASE SYSTEM
// ==========================================
function populateModalLessons() {
    const streamSelect = document.getElementById('mcq-stream');
    const lessonSelect = document.getElementById('mcq-lesson');
    if (!streamSelect || !lessonSelect) return;

    const chosenStream = streamSelect.value;
    const lessonsObj = lessonsByStream[chosenStream] || {};
    lessonSelect.innerHTML = "";

    Object.keys(lessonsObj).forEach(key => {
        lessonSelect.innerHTML += `<option value="${key}">${lessonsObj[key].name}</option>`;
    });
}

function showAddMcqModal() {
    const streamSelect = document.getElementById('mcq-stream');
    if (streamSelect) {
        streamSelect.value = currentStream;
    }
    populateModalLessons();
    const modal = document.getElementById('add-mcq-modal');
    if (modal) modal.style.display = "flex";
}

function openAddMcqFromSidebar() {
    closeSidebar();
    showAddMcqModal();
}

function closeAddMcqModal() {
    const modal = document.getElementById('add-mcq-modal');
    if (modal) modal.style.display = "none";
}

async function submitNewMcq() {
    const user = auth.currentUser;
    if (!user) return alert("ප්‍රශ්න යැවීමට කරුණාකර Google ගිණුම හරහා ලොග් වෙන්න!");

    const stream = document.getElementById('mcq-stream').value;
    const lessonId = document.getElementById('mcq-lesson').value;
    const q = document.getElementById('mcq-q').value.trim();
    const o0 = document.getElementById('mcq-opt0').value.trim();
    const o1 = document.getElementById('mcq-opt1').value.trim();
    const o2 = document.getElementById('mcq-opt2').value.trim();
    const o3 = document.getElementById('mcq-opt3').value.trim();
    const correct = document.getElementById('mcq-correct').value;

    if (!q || !o0 || !o1 || !o2 || !o3) {
        return alert("කරුණාකර ප්‍රශ්නය සහ පිළිතුරු 4 ම සම්පූර්ණ කරන්න!");
    }

    try {
        await db.collection('pending_mcqs').add({
            stream: stream,
            lessonId: lessonId,
            question: q,
            options: [o0, o1, o2, o3],
            correctOption: correct,
            author: user.displayName || "Student",
            email: user.email || "No Email",
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        alert("ඔබේ ප්‍රශ්නය සාර්ථකව යැව්වා! Admin එය පරීක්ෂා කර පබ්ලිශ් කරනු ඇත.");
        closeAddMcqModal();

        document.getElementById('mcq-q').value = "";
        document.getElementById('mcq-opt0').value = "";
        document.getElementById('mcq-opt1').value = "";
        document.getElementById('mcq-opt2').value = "";
        document.getElementById('mcq-opt3').value = "";
    } catch (e) {
        console.error(e);
        alert("දෝෂයක්! අන්තර්ජාලය පරීක්ෂා කරන්න.");
    }
}

// ==========================================
// ⚙️ ADMIN PANEL SYSTEM
// ==========================================
async function loadAdminPanel() {
    const container = document.getElementById('admin-pending-container');
    if (!container) return;
    container.innerHTML = "<p style='color:#007bff; text-align:center;'>🔄 පරීක්ෂා කරමින් පවතී...</p>";

    try {
        const snapshot = await db.collection('pending_mcqs').orderBy('timestamp', 'asc').get();
        container.innerHTML = "";

        if (snapshot.empty) {
            container.innerHTML = "<p style='color:#9ca3af; text-align:center;'>මේ මොහොතේ අලුතින් ප්‍රශ්න කිසිවක් ලැබී නැත.</p>";
            return;
        }

        snapshot.forEach(doc => {
            const data = doc.data();
            const div = document.createElement('div');
            div.style = "background:#1a2332; padding:15px; border-radius:10px; border:1px solid #374151;";
            div.innerHTML = `
                <p style="color:#fbbf24; font-size:12px; margin-bottom:5px;"><strong>පාඩම:</strong> ${tw_escapeHtml(getLessonNameById(data.lessonId))}</p>
                <p style="font-size:15px; margin-bottom:10px;"><strong>Q:</strong> ${tw_escapeHtml(data.question)}</p>
                <ul style="list-style:none; padding:0; font-size:14px; margin-bottom:10px; color:#d1d5db;">
                    <li style="margin-bottom:3px;">1. ${tw_escapeHtml(data.options[0])} ${data.correctOption == 0 ? "✅" : ""}</li>
                    <li style="margin-bottom:3px;">2. ${tw_escapeHtml(data.options[1])} ${data.correctOption == 1 ? "✅" : ""}</li>
                    <li style="margin-bottom:3px;">3. ${tw_escapeHtml(data.options[2])} ${data.correctOption == 2 ? "✅" : ""}</li>
                    <li>4. ${tw_escapeHtml(data.options[3])} ${data.correctOption == 3 ? "✅" : ""}</li>
                </ul>
                <p style="font-size:11px; color:#9ca3af; margin-bottom:15px;">යැව්වේ: ${tw_escapeHtml(data.author)} (${tw_escapeHtml(data.email)})</p>
                <div style="display:flex; gap:10px;">
                    <button onclick="approveMcq('${doc.id}')" style="padding:8px 15px; background:#28a745; color:white; border:none; border-radius:5px; cursor:pointer; width:100%;">Approve ✅</button>
                    <button onclick="rejectMcq('${doc.id}')" style="padding:8px 15px; background:#dc3545; color:white; border:none; border-radius:5px; cursor:pointer; width:100%;">Reject ❌</button>
                </div>
            `;
            container.appendChild(div);
        });
    } catch (e) {
        container.innerHTML = "<p style='color:red;'>දෝෂයක්! Admin Panel Load කිරීමට නොහැක.</p>";
        console.error(e);
    }
}

async function approveMcq(docId) {
    try {
        const docRef = db.collection('pending_mcqs').doc(docId);
        const docSnap = await docRef.get();
        if (docSnap.exists) {
            const data = docSnap.data();
            await db.collection('approved_mcqs').add(data);
            await docRef.delete();

            alert("ප්‍රශ්නය සාර්ථකව පබ්ලිශ් කළා!");
            loadAdminPanel();

            if (!questionsDatabase[data.lessonId]) questionsDatabase[data.lessonId] = [];
            questionsDatabase[data.lessonId].push({
                q: data.question,
                options: data.options,
                correct: parseInt(data.correctOption, 10)
            });
        }
    } catch (e) {
        alert("දෝෂයක්! Approve කිරීමට නොහැක.");
        console.error(e);
    }
}

async function rejectMcq(docId) {
    if (confirm("මෙම ප්‍රශ්නය ප්‍රතික්ෂේප කර මකා දැමීමට අවශ්‍ය බව විශ්වාසද?")) {
        await db.collection('pending_mcqs').doc(docId).delete();
        loadAdminPanel();
    }
}

// ==========================================
// --- STREAM & UI CONTROL ---
// ==========================================
function switchStream(streamName) {
    currentStream = streamName;
    currentSelectedSubject = "ALL";

    ["SFT", "ET", "ICT"].forEach(s => {
        const btn = document.getElementById(`stream-${s}`);
        if (btn) btn.classList.toggle("active", s === streamName);
    });

    const syllabusTitle = document.getElementById("syllabus-section-title");
    const papersTitle = document.getElementById("papers-section-title");
    if (syllabusTitle) syllabusTitle.innerHTML = `<i class="fas fa-book-bookmark"></i> ${streamName} විෂය නිර්දේශයේ පාඩම්`;
    if (papersTitle) papersTitle.innerHTML = `<i class="fas fa-file-invoice"></i> ${streamName} ප්‍රශ්න පත්‍ර (Papers)`;

    renderSubjectFilters();
    generateDashboard();
    fetchPapers();
    if (typeof loadWeeklyLeaderboard === "function") loadWeeklyLeaderboard();
}

function renderSubjectFilters() {
    const filterBar = document.getElementById("subject-filter-bar");
    if (!filterBar) return;
    filterBar.innerHTML = "";

    const filters = streamSubjectFilters[currentStream] || [];
    filters.forEach(f => {
        const btn = document.createElement("button");
        btn.className = `sub-filter-btn ${f.id === currentSelectedSubject ? "active" : ""}`;
        btn.innerText = f.label;
        btn.onclick = () => filterSubject(f.id, btn);
        filterBar.appendChild(btn);
    });
}

function switchView(viewType) {
    const sSection = document.getElementById('section-syllabus');
    const pSection = document.getElementById('section-papers');
    const aSection = document.getElementById('section-admin');
    const fBar = document.getElementById('subject-filter-bar');

    document.querySelectorAll('.side-nav-btn').forEach(b => b.classList.remove('active'));
    const activeTab = document.getElementById(`tab-${viewType}`);
    if (activeTab) activeTab.classList.add('active');

    sSection.style.display = "none";
    pSection.style.display = "none";
    if (aSection) aSection.style.display = "none";
    fBar.style.display = "none";

    if (viewType === 'all') {
        sSection.style.display = "block";
        pSection.style.display = "block";
        fBar.style.display = "flex";
    } else if (viewType === 'syllabus') {
        sSection.style.display = "block";
        fBar.style.display = "flex";
    } else if (viewType === 'papers') {
        pSection.style.display = "block";
    } else if (viewType === 'admin') {
        if (aSection) aSection.style.display = "block";
        loadAdminPanel();
    }

    generateDashboard();
    if (viewType === 'papers' || viewType === 'all') fetchPapers();
}

function selectSideView(viewType) {
    switchView(viewType);
    closeSidebar();
}

function openLeaderboardFromSidebar() {
    closeSidebar();
    openLeaderboardDrawer();
}

function filterSubject(sub, clickedBtn) {
    currentSelectedSubject = sub;
    document.querySelectorAll('.sub-filter-btn').forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');
    generateDashboard();
}

function generateDashboard() {
    const lContainer = document.getElementById('lessons-container');
    if (!lContainer) return;
    lContainer.innerHTML = "";

    const currentLessonsObj = lessonsByStream[currentStream] || {};

    Object.keys(currentLessonsObj).forEach(key => {
        if (currentSelectedSubject !== "ALL" && currentLessonsObj[key].subject !== currentSelectedSubject) return;
        const div = document.createElement('div');
        div.className = 'lesson-box';
        div.innerHTML = `<span class="box-emoji">${currentLessonsObj[key].emoji}</span><h3>${currentLessonsObj[key].name}</h3>`;
        div.onclick = () => startQuiz(key, 'syllabus');
        lContainer.appendChild(div);
    });
}

// ==========================================
// --- API FETCHING & PAPER RENDERING (PRO GATE) ---
// ==========================================
async function fetchPapers() {
    const pContainer = document.getElementById('papers-container');
    if (!pContainer) return;
    const searchInput = document.getElementById('paper-search-input');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    pContainer.innerHTML = "";
    const streamPapers = papersByStream[currentStream] || [];

    streamPapers.forEach(p => {
        if (query === "" || p.title.toLowerCase().includes(query)) {
            const div = document.createElement('div');
            div.className = 'lesson-box';
            div.innerHTML = `<span class="box-emoji">${p.emoji}</span><h3>${p.title}</h3>`;
            div.onclick = () => {
                if (!isTechwaddoPro()) {
                    openProUpgradeModal(
                        "Past Papers Download — Pro Only",
                        "Past papers බාගත කිරීමට සහ කියවීමට IdeaMart Pro subscription එක අවශ්‍ය වේ."
                    );
                    return;
                }
                startQuiz(p.id, 'paper');
            };
            pContainer.appendChild(div);
        }
    });

    if (query.length >= 3) {
        pContainer.innerHTML += `<div id="api-loading" style="text-align:center; width:100%; color:#007bff; margin-top:20px;">🔄 "${query}" සඳහා API එකෙන් සොයමින්...</div>`;
        try {
            const response = await fetch(`https://pastpaperapi.dileepatechyt.workers.dev/search?q=${encodeURIComponent(query)}`);
            const apiData = await response.json();
            const loadingMsg = document.getElementById('api-loading');
            if (loadingMsg) loadingMsg.remove();
            let papersArray = Array.isArray(apiData) ? apiData : (apiData.data || apiData.results || []);

            if (papersArray.length > 0) {
                papersArray.forEach(p => {
                    const div = document.createElement('div');
                    div.className = 'lesson-box';
                    const paperTitle = p.title || p.name || `${currentStream} Past Paper`;
                    const paperUrl = p.url || p.link || "";

                    div.innerHTML = `
                        <div style="font-size: 10px; background: #1a2332; display: inline-block; padding: 3px 8px; border-radius: 4px; color: #9ca3af; margin-bottom: 5px; font-weight: bold;">WIKI PAPER</div>
                        <h3 style="font-size: 15px; margin-bottom: 15px;">${tw_escapeHtml(paperTitle)}</h3>
                        <button type="button" class="btn-primary" style="border: none; cursor: pointer; display:inline-block; padding: 10px 15px; font-size: 14px; background:#001f3f; color:#fff; border-radius:8px; width:100%; text-align:center; border: 1px solid #004080;">
                            💻 ඇප් එක තුළින්ම කියවන්න
                        </button>
                    `;
                    const btn = div.querySelector("button");
                    btn.onclick = (ev) => {
                        ev.stopPropagation();
                        downloadPaper(paperUrl, btn);
                    };
                    pContainer.appendChild(div);
                });
            } else {
                pContainer.innerHTML += `<p style='text-align:center; width:100%; color:#9ca3af; margin-top:15px;'>මෙම නමින් ප්‍රශ්න පත්‍ර හමුවුණේ නැත.</p>`;
            }
        } catch (e) {
            const loadingMsg = document.getElementById('api-loading');
            if (loadingMsg) loadingMsg.remove();
            pContainer.innerHTML += `<p style='text-align:center; width:100%; color:#ff4d4d; margin-top:15px; font-size: 13px;'>API සම්බන්ධතා දෝෂයක්!</p>`;
        }
    }
}

async function downloadPaper(originalUrl, btnElement) {
    if (!isTechwaddoPro()) {
        openProUpgradeModal(
            "Past Papers Download — Pro Only",
            "Past papers බාගත කිරීමට IdeaMart Pro subscription එක අවශ්‍ය වේ."
        );
        return;
    }

    const originalText = btnElement.innerHTML;
    btnElement.innerHTML = "⏳ කරුණාකර රැඳී සිටින්න...";
    btnElement.style.pointerEvents = "none";
    btnElement.style.opacity = "0.7";
    try {
        const response = await fetch(`https://pastpaperapi.dileepatechyt.workers.dev/dl?url=${encodeURIComponent(originalUrl)}`);
        const data = await response.json();
        if (data && data.links) {
            const linkKeys = Object.keys(data.links);
            if (linkKeys.length > 0) {
                window.open(data.links[linkKeys[0]], '_blank');
            } else {
                alert("PDF ලින්ක් එක සොයාගැනීමට නොහැකි විය!");
            }
        } else {
            alert("API එකෙන් නිවැරදි දත්ත ලැබුණේ නැත!");
        }
    } catch (e) {
        alert("බාගත කිරීමේදී දෝෂයක්! අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.");
    } finally {
        btnElement.innerHTML = originalText;
        btnElement.style.pointerEvents = "auto";
        btnElement.style.opacity = "1";
    }
}

// ==========================================
// --- DYNAMIC QUIZ ENGINE (10 FREE MCQS LIMIT) ---
// ==========================================
function startQuiz(id, type) {
    if (!isTechwaddoPro() && getFreeMcqUsedCount() >= FREE_MCQ_LIMIT) {
        openProUpgradeModal(
            "Free MCQs 10 සීමාව අවසන්!",
            "ඔබට නොමිලේ MCQ 10ක් සම්පූර්ණ කිරීමට හැකි වුණා. තවත් MCQs කිරීමට IdeaMart Pro ලබා ගන්න."
        );
        return;
    }

    currentLesson = id;
    currentQuestionIndex = 0;
    score = 0;

    const quizTitleEl = document.getElementById('quiz-title');
    if (quizTitleEl) {
        if (type === 'syllabus') {
            quizTitleEl.innerText = getLessonNameById(id);
        } else {
            const paperObj = (papersByStream[currentStream] || []).find(p => p.id === id);
            quizTitleEl.innerText = paperObj ? paperObj.title : `${currentStream} Paper`;
        }
    }

    if (type === 'syllabus' && questionsDatabase[id] && questionsDatabase[id].length > 0) {
        activeQuestionsList = questionsDatabase[id];
    } else {
        activeQuestionsList = [
            { q: `මෙම කොටසට අදාළ ප්‍රශ්න තවම එකතු කර නොමැත. ("Add MCQ" හරහා ඔබටත් ප්‍රශ්න යැවිය හැක!)`, options: ["හරි", "එලකිරි", "මම දාන්නම්", "කවුරුහරි දායි"], correct: 2 }
        ];
    }

    document.getElementById('home-page').classList.remove('active');
    const qPage = document.getElementById('quiz-page');
    qPage.classList.add('active');
    qPage.scrollTop = 0;
    window.scrollTo(0, 0);
    loadQuestion();
}

function loadQuestion() {
    if (!isTechwaddoPro() && getFreeMcqUsedCount() >= FREE_MCQ_LIMIT) {
        clearInterval(timerInterval);
        document.getElementById('quiz-page').classList.remove('active');
        document.getElementById('home-page').classList.add('active');
        openProUpgradeModal(
            "Free MCQs 10 සීමාව අවසන්!",
            "ඔබට නොමිලේ MCQ 10ක් සම්පූර්ණ කිරීමට හැකි වුණා. තවත් MCQs කිරීමට IdeaMart Pro ලබා ගන්න."
        );
        return;
    }

    clearInterval(timerInterval);
    timeLeft = 120;
    document.getElementById('time-sec').innerText = timeLeft;
    document.getElementById('next-btn').style.display = 'none';

    const qPage = document.getElementById('quiz-page');
    if (qPage) qPage.scrollTop = 0;
    window.scrollTo(0, 0);

    const currentQ = activeQuestionsList[currentQuestionIndex];
    document.getElementById('question-text').innerText = `(${currentQuestionIndex + 1}/${activeQuestionsList.length}) ${currentQ.q}`;

    const container = document.getElementById('options-container');
    container.innerHTML = "";

    currentQ.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;

        btn.onclick = (e) => {
            if (e) e.preventDefault();
            clearInterval(timerInterval);
            document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');

            const isCorrect = idx === currentQ.correct;
            if (isCorrect) {
                btn.classList.add('correct');
                score++;
            } else {
                btn.classList.add('wrong');
                container.children[currentQ.correct].classList.add('correct');
            }

            const qKey = `${currentLesson}_${currentQuestionIndex}_${currentQ.q.slice(0, 40)}`;
            recordWeeklyMcqAnswer(isCorrect, qKey);
            incrementFreeMcqUsed();

            if (!isTechwaddoPro() && getFreeMcqUsedCount() >= FREE_MCQ_LIMIT) {
                setTimeout(() => {
                    document.getElementById('quiz-page').classList.remove('active');
                    document.getElementById('home-page').classList.add('active');
                    openProUpgradeModal(
                        "Free MCQs 10 සීමාව අවසන්!",
                        "ඔබ නොමිලේ MCQ 10ක් සම්පූර්ණ කර ඇත. තවත් MCQs කිරීමට IdeaMart Pro සක්‍රීය කරන්න."
                    );
                }, 650);
                return;
            }

            document.getElementById('next-btn').style.display = 'block';
        };
        container.appendChild(btn);
    });

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('time-sec').innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');
            container.children[currentQ.correct].classList.add('correct');
            incrementFreeMcqUsed();
            if (!isTechwaddoPro() && getFreeMcqUsedCount() >= FREE_MCQ_LIMIT) {
                document.getElementById('quiz-page').classList.remove('active');
                document.getElementById('home-page').classList.add('active');
                openProUpgradeModal(
                    "Free MCQs 10 සීමාව අවසන්!",
                    "ඔබ නොමිලේ MCQ 10ක් සම්පූර්ණ කර ඇත. තවත් MCQs කිරීමට IdeaMart Pro සක්‍රීය කරන්න."
                );
                return;
            }
            document.getElementById('next-btn').style.display = 'block';
        }
    }, 1000);
}

document.getElementById('quit-quiz-btn').onclick = () => {
    clearInterval(timerInterval);
    document.getElementById('quiz-page').classList.remove('active');
    document.getElementById('home-page').classList.add('active');
};

document.getElementById('next-btn').onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < activeQuestionsList.length) {
        loadQuestion();
    } else {
        document.getElementById('quiz-page').classList.remove('active');
        document.getElementById('result-page').classList.add('active');
        document.getElementById('result-text').innerText = `ඔබේ ලකුණු සංඛ්‍යාව: ${activeQuestionsList.length} න් ${score} කි!`;
    }
};

document.getElementById('back-home-btn').onclick = () => {
    document.getElementById('result-page').classList.remove('active');
    document.getElementById('home-page').classList.add('active');
};

// ==========================================
// --- SIDEBAR, LEADERBOARD DRAWER & COUNTDOWN ---
// ==========================================
function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-overlay').classList.add('open');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
}

function openLeaderboardDrawer() {
    const drawer = document.getElementById("leaderboard-drawer");
    const overlay = document.getElementById("leaderboard-overlay");
    if (drawer) {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
    }
    if (overlay) overlay.classList.add("open");
    if (typeof loadWeeklyLeaderboard === "function") loadWeeklyLeaderboard();
}

function closeLeaderboardDrawer() {
    const drawer = document.getElementById("leaderboard-drawer");
    const overlay = document.getElementById("leaderboard-overlay");
    if (drawer) {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
    }
    if (overlay) overlay.classList.remove("open");
}

document.getElementById('menu-btn').onclick = openSidebar;
document.getElementById('close-btn').onclick = closeSidebar;
document.getElementById('sidebar-overlay').onclick = closeSidebar;

function updateCountdown() {
    const diff = new Date("August 1, 2027").getTime() - new Date().getTime();
    const el = document.getElementById("days-count");
    if (el) el.innerText = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================
// 🌗 DARK & LIGHT MODE THEME SWITCHER
// ==========================================
function applyTheme(theme) {
    const isLight = theme === 'light';
    document.body.classList.toggle('light-mode', isLight);

    const iconClass = isLight ? 'fas fa-moon' : 'fas fa-sun';
    const navBtn = document.getElementById('navbar-theme-btn');
    const loginBtn = document.getElementById('login-theme-btn');
    const sideBtn = document.getElementById('sidebar-theme-btn');
    const sideLabel = document.getElementById('sidebar-theme-label');

    if (navBtn) navBtn.innerHTML = `<i class="${iconClass}"></i>`;
    if (loginBtn) loginBtn.innerHTML = `<i class="${iconClass}"></i>`;
    if (sideBtn) {
        const iconEl = sideBtn.querySelector('i');
        if (iconEl) iconEl.className = iconClass;
    }
    if (sideLabel) sideLabel.innerText = isLight ? 'Dark Mode' : 'Light Mode';
}

function toggleTheme() {
    const isCurrentlyLight = document.body.classList.contains('light-mode');
    const nextTheme = isCurrentlyLight ? 'dark' : 'light';
    localStorage.setItem('techwaddo_theme', nextTheme);
    applyTheme(nextTheme);
}

applyTheme(localStorage.getItem('techwaddo_theme') || 'dark');

// ==========================================
// 🏆 WEEKLY LEADERBOARD SYSTEM (WEEKLY + STREAM + RANK)
// ==========================================
let leaderboardScope = "STREAM"; // "STREAM" or "ALL"
let tw_lastRecordedKey = "";

function tw_getCurrentWeekId() {
    const now = new Date();
    const utcDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const dayNum = utcDate.getUTCDay() || 7;
    utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((utcDate - yearStart) / 86400000) + 1) / 7);
    return `${utcDate.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function tw_getStudentIdentity() {
    if (typeof auth !== "undefined" && auth && auth.currentUser) {
        const u = auth.currentUser;
        return {
            userId: u.uid,
            name: u.displayName || (u.email ? u.email.split("@")[0] : "Student"),
            email: u.email || ""
        };
    }
    return null;
}

function tw_escapeHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function setLeaderboardScope(scope) {
    leaderboardScope = scope;
    const streamBtn = document.getElementById("lb-scope-STREAM");
    const allBtn = document.getElementById("lb-scope-ALL");
    if (streamBtn) streamBtn.classList.toggle("active", scope === "STREAM");
    if (allBtn) allBtn.classList.toggle("active", scope === "ALL");
    loadWeeklyLeaderboard();
}

function tw_getLocalEntries(weekId) {
    try {
        const raw = localStorage.getItem(`techwaddo_lb_${weekId}`);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function tw_saveLocalEntry(weekId, docId, identity, streamName, isCorrect) {
    try {
        const list = tw_getLocalEntries(weekId);
        const addCorrect = isCorrect ? 1 : 0;
        const idx = list.findIndex(item => item.id === docId);
        if (idx >= 0) {
            list[idx].correctMcqs = (list[idx].correctMcqs || 0) + addCorrect;
            list[idx].totalAttempts = (list[idx].totalAttempts || 0) + 1;
            list[idx].name = identity.name;
            list[idx].stream = streamName;
            list[idx].lastUpdatedMs = Date.now();
        } else {
            list.push({
                id: docId,
                weekId: weekId,
                userId: identity.userId,
                name: identity.name,
                stream: streamName,
                correctMcqs: addCorrect,
                totalAttempts: 1,
                lastUpdatedMs: Date.now()
            });
        }
        localStorage.setItem(`techwaddo_lb_${weekId}`, JSON.stringify(list));
    } catch (e) {
        console.warn("Local leaderboard save skipped:", e);
    }
}

async function recordWeeklyMcqAnswer(isCorrect, questionKey) {
    const identity = tw_getStudentIdentity();
    if (!identity) return;

    const weekId = tw_getCurrentWeekId();
    const streamName = typeof currentStream !== "undefined" ? currentStream : "SFT";
    const uniqueKey = `${weekId}_${identity.userId}_${questionKey || ""}`;
    if (questionKey && tw_lastRecordedKey === uniqueKey) return;
    if (questionKey) tw_lastRecordedKey = uniqueKey;

    const docId = `${weekId}_${identity.userId}`;
    tw_saveLocalEntry(weekId, docId, identity, streamName, isCorrect);

    if (typeof db !== "undefined" && db) {
        try {
            const docRef = db.collection("weekly_leaderboard").doc(docId);
            await db.runTransaction(async (tx) => {
                const snap = await tx.get(docRef);
                const addCorrect = isCorrect ? 1 : 0;
                if (!snap.exists) {
                    tx.set(docRef, {
                        weekId: weekId,
                        userId: identity.userId,
                        name: identity.name,
                        stream: streamName,
                        correctMcqs: addCorrect,
                        totalAttempts: 1,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                } else {
                    const prev = snap.data() || {};
                    tx.update(docRef, {
                        name: identity.name,
                        stream: streamName,
                        correctMcqs: (prev.correctMcqs || 0) + addCorrect,
                        totalAttempts: (prev.totalAttempts || 0) + 1,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                }
            });
        } catch (err) {
            console.warn("Firestore weekly_leaderboard transaction fallback:", err);
        }
    }

    await loadWeeklyLeaderboard();
}

function tw_sortEntries(entries) {
    return [...entries].sort((a, b) => {
        const diffCorrect = (b.correctMcqs || 0) - (a.correctMcqs || 0);
        if (diffCorrect !== 0) return diffCorrect;

        const accA = (a.totalAttempts || 0) > 0 ? (a.correctMcqs || 0) / a.totalAttempts : 0;
        const accB = (b.totalAttempts || 0) > 0 ? (b.correctMcqs || 0) / b.totalAttempts : 0;
        if (Math.abs(accB - accA) > 0.0001) return accB - accA;

        return (a.totalAttempts || 0) - (b.totalAttempts || 0);
    });
}

async function loadWeeklyLeaderboard() {
    const container = document.getElementById("leaderboard-container");
    const weekLabel = document.getElementById("leaderboard-week-label");
    const myRankBox = document.getElementById("leaderboard-my-rank");
    if (!container) return;

    const weekId = tw_getCurrentWeekId();
    const streamName = typeof currentStream !== "undefined" ? currentStream : "SFT";
    if (weekLabel) {
        const scopeLabel = leaderboardScope === "ALL" ? "All Streams (SFT • ET • ICT)" : `${streamName} Stream`;
        weekLabel.innerText = `සතිය: ${weekId} • ${scopeLabel} • වැඩිම නිවැරදි MCQ අනුව`;
    }

    let cloudEntries = [];
    if (typeof db !== "undefined" && db) {
        try {
            const snap = await db.collection("weekly_leaderboard")
                .where("weekId", "==", weekId)
                .get();
            snap.forEach(doc => {
                cloudEntries.push({ id: doc.id, ...doc.data() });
            });
        } catch (err) {
            console.warn("Firestore leaderboard query skipped:", err);
        }
    }

    const localEntries = tw_getLocalEntries(weekId);
    const mergedMap = new Map();

    localEntries.forEach(item => {
        mergedMap.set(item.id, { ...item });
    });
    cloudEntries.forEach(item => {
        const key = item.id || `${weekId}_${item.userId || item.name}`;
        const localItem = mergedMap.get(key);
        if (localItem && (localItem.totalAttempts || 0) > (item.totalAttempts || 0)) {
            mergedMap.set(key, localItem);
        } else {
            mergedMap.set(key, { id: key, ...item });
        }
    });

    let entries = Array.from(mergedMap.values());
    if (leaderboardScope === "STREAM") {
        entries = entries.filter(item => (item.stream || "SFT") === streamName);
    }

    const sorted = tw_sortEntries(entries);
    const identity = tw_getStudentIdentity();
    const myDocId = identity ? `${weekId}_${identity.userId}` : "";

    if (myRankBox) {
        const myIndex = myDocId ? sorted.findIndex(item => item.id === myDocId) : -1;
        if (myIndex >= 0) {
            const me = sorted[myIndex];
            const myCorrect = me.correctMcqs || 0;
            const myAttempts = me.totalAttempts || 0;
            const myAcc = myAttempts > 0 ? Math.round((myCorrect / myAttempts) * 100) : 0;
            myRankBox.style.display = "flex";
            myRankBox.innerHTML = `
                <div><strong>ඔබේ ස්ථානය: #${myIndex + 1}</strong> <span style="opacity:0.8;">(${tw_escapeHtml(me.name || "Student")})</span></div>
                <div style="font-weight:700;color:#34d399;">${myCorrect} නිවැරදි (${myAcc}%)</div>
            `;
        } else {
            myRankBox.style.display = "none";
        }
    }

    const topTen = sorted.slice(0, 10);
    container.innerHTML = "";

    if (topTen.length === 0) {
        container.innerHTML = `<p class="leaderboard-empty">මෙම සතිය සඳහා තවම Leaderboard ලකුණු සටහන් වී නැත. Quiz එකක් කරලා මුල් තැනට එන්න! 🚀</p>`;
        return;
    }

    const medals = ["🥇", "🥈", "🥉"];
    topTen.forEach((item, idx) => {
        const rank = idx + 1;
        const correct = item.correctMcqs || 0;
        const attempts = item.totalAttempts || 0;
        const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
        const badge = medals[idx] || `#${rank}`;
        const rankClass = rank <= 3 ? `rank-${rank}` : "";
        const isMeClass = myDocId && item.id === myDocId ? "is-me" : "";
        const leaderTag = rank === 1 ? `<span class="lb-badge-pill">Weekly Leader</span>` : "";

        const row = document.createElement("div");
        row.className = `leaderboard-row ${rankClass} ${isMeClass}`.trim();
        row.innerHTML = `
            <div class="lb-left">
                <span class="lb-rank-badge">${badge}</span>
                <div class="lb-user-meta">
                    <div class="lb-name">${tw_escapeHtml(item.name || "Student")}${leaderTag}</div>
                    <div class="lb-sub">${tw_escapeHtml(item.stream || "SFT")} • උත්සාහ: ${attempts}</div>
                </div>
            </div>
            <div class="lb-right">
                <div class="lb-score">${correct} නිවැරදි</div>
                <div class="lb-accuracy">නිරවද්‍යතාව: ${accuracy}%</div>
            </div>
        `;
        container.appendChild(row);
    });
}

window.addEventListener("load", function () {
    setTimeout(function () {
        if (typeof loadWeeklyLeaderboard === "function") loadWeeklyLeaderboard();
    }, 600);
});
let currentAuthMode = "login";

function setAuthMode(mode) {
    currentAuthMode = mode;
    const isSignup = mode === "signup";
    const loginBtn = document.getElementById("auth-mode-login");
    const signupBtn = document.getElementById("auth-mode-signup");
    const nameInput = document.getElementById("auth-name-input");
    const submitBtn = document.getElementById("email-auth-submit-btn");
    const feedbackEl = document.getElementById("auth-feedback-msg");

    if (loginBtn) loginBtn.classList.toggle("active", !isSignup);
    if (signupBtn) signupBtn.classList.toggle("active", isSignup);
    if (nameInput) nameInput.style.display = isSignup ? "block" : "none";
    if (submitBtn) submitBtn.textContent = isSignup ? "Create Account" : "Sign In with Email";
    if (feedbackEl) {
        feedbackEl.style.display = "none";
        feedbackEl.textContent = "";
    }
}

function showAuthFeedback(message) {
    const feedbackEl = document.getElementById("auth-feedback-msg");
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.style.display = "block";
}

function getFriendlyAuthError(err) {
    const code = (err && err.code) || "";
    switch (code) {
        case "auth/invalid-email":
            return "Email address එක හරි නැහැ.";
        case "auth/user-not-found":
        case "auth/wrong-password":
        case "auth/invalid-credential":
            return "Email හෝ Password වැරදියි.";
        case "auth/email-already-in-use":
            return "මේ Email එකෙන් දැනටමත් account එකක් තියෙනවා. Sign In tab එකෙන් log වෙන්න.";
        case "auth/weak-password":
            return "Password එක අඩුම තරමේ අකුරු 6ක්වත් තියෙන්න ඕනේ.";
        default:
            return (err && err.message) || "Login වීමේදී ගැටලුවක් ඇති වුණා.";
    }
}

async function handleEmailAuthSubmit(event) {
    event.preventDefault();
    if (typeof firebase === "undefined" || !firebase.auth) {
        showAuthFeedback("Firebase Auth load වී නැහැ.");
        return;
    }

    const emailEl = document.getElementById("auth-email-input");
    const passEl = document.getElementById("auth-password-input");
    const nameEl = document.getElementById("auth-name-input");
    const submitBtn = document.getElementById("email-auth-submit-btn");
    const feedbackEl = document.getElementById("auth-feedback-msg");

    const email = (emailEl && emailEl.value.trim()) || "";
    const password = (passEl && passEl.value) || "";
    const fullName = (nameEl && nameEl.value.trim()) || "";

    if (!email || !password) {
        showAuthFeedback("Email සහ Password ඇතුළත් කරන්න.");
        return;
    }

    if (feedbackEl) feedbackEl.style.display = "none";
    if (submitBtn) submitBtn.disabled = true;

    try {
        const auth = firebase.auth();
        if (currentAuthMode === "signup") {
            const cred = await auth.createUserWithEmailAndPassword(email, password);
            const fallbackName = fullName || email.split("@")[0];
            if (cred.user && fallbackName) {
                await cred.user.updateProfile({ displayName: fallbackName });
            }
            if (typeof db !== "undefined" && cred.user) {
                await db.collection("users").doc(cred.user.uid).set({
                    name: fallbackName,
                    email: cred.user.email || email,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
            }
        } else {
            await auth.signInWithEmailAndPassword(email, password);
        }
    } catch (err) {
        showAuthFeedback(getFriendlyAuthError(err));
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
}

function openLegalModal(tabName = "privacy") {
    const modal = document.getElementById("legal-modal");
    if (!modal) return;
    modal.style.display = "flex";
    switchLegalTab(tabName);
}

function closeLegalModal() {
    const modal = document.getElementById("legal-modal");
    if (modal) modal.style.display = "none";
}

function switchLegalTab(tabName) {
    const tabs = ["privacy", "terms", "contact"];
    tabs.forEach((t) => {
        const btn = document.getElementById("legal-tab-" + t);
        const panel = document.getElementById("legal-content-" + t);
        if (btn) btn.classList.toggle("active", t === tabName);
        if (panel) panel.style.display = t === tabName ? "block" : "none";
    });
}
