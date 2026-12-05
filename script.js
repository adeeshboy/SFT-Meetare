// ==========================================================================
// 🚀 TECHWADDO - FINAL PRODUCTION READY CODE (SFT | ET | ICT + ADMIN & MCQ DB)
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

// Helper to find any lesson name across all streams (for Admin Panel & Quiz Header)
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
    // ================= SFT QUESTIONS =================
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
        { q: "සමාන්තරාස්‍රයක ආධාරක පාදයේ දිග 15 cm හා එහි වර්ගඵලය 120 cm² වේ නම්, එහි ලම්බක උස කොපමණද?", options: ["6 cm", "8 cm", "10 cm", "12 cm"], correct: 1 },
        { q: "පදනම සමචතුරස්‍රාකාර වන පිරමීඩයක පදනමේ පැත්තක දිග 10 cm වේ. එහි සිරස් උස 12 cm නම්, පිරමීඩයේ පරිමාව කොපමණද?", options: ["1200 cm³", "600 cm³", "400 cm³", "300 cm³"], correct: 2 },
        { q: "අරය r වන ඝන අර්ධ ගෝලයක් මත, පතුලේ අරය r හා සිරස් උස h වන කේතුවක් හරියටම සවිකර ඇත. මෙම සංයුක්ත ඝනයේ මුළු පරිමාව කුමක්ද?", options: ["(1/3)πr²(2r + h)", "(1/3)πr²(r + h)", "(2/3)πr²(r + h)", "(1/3)πr²(r + 2h)"], correct: 0 },
        { q: "පැත්තක දිග 4 cm වන සමපාද ත්‍රිකෝණයක වර්ගඵලය කුමක්ද?", options: ["4√3 cm²", "8√3 cm²", "16√3 cm²", "12 cm²"], correct: 0 },
        { q: "පැත්තක දිග 14 cm වන සමචතුරස්‍රයක් තුළ හරියටම ස්පර්ශ වන සේ ඇඳිය හැකි විශාලතම වෘත්තයේ වර්ගඵලය කොපමණද? (π = 22/7)", options: ["196 cm²", "154 cm²", "44 cm²", "88 cm²"], correct: 1 },
        { q: "ගෝලයක අරය 10% කින් අඩු කළහොත්, එහි පරිමාව අඩුවන ආසන්න ප්‍රතිශතය කොපමණද?", options: ["10%", "20%", "27.1%", "30%"], correct: 2 },
        { q: "කේතුවක පරිමාව 12π cm³ වේ. එහි සිරස් උස 4 cm නම්, පතුලේ අරය කොපමණද?", options: ["3 cm", "4 cm", "6 cm", "9 cm"], correct: 0 },
        { q: "දිග 10 m වන ඇළක හරස්කඩ ත්‍රපීසියම් හැඩයක් ගනී. එහි පතුලේ පළල 2 m ද, මතුපිට ජල මට්ටමේ පළල 4 m ද, ජලයේ ගැඹුර 1.5 m ද වේ. එහි ඇති ජල පරිමාව කොපමණද?", options: ["30 m³", "45 m³", "60 m³", "15 m³"], correct: 1 }
    ],
    2: [
        { q: "පහත දැක්වෙන ඒවායින් SI මූලික ඒකකයක් (Base SI unit) නොවන එකක් කුමක්ද?", options: ["මීටරය", "කිලෝග්‍රෑමය", "නිව්ටන්", "තත්පරය"], correct: 2 },
        { q: "සම්මත බර්නියර් කැලිපරයක (Vernier Caliper) අවම මිනුම (Least Count) කොපමණද?", options: ["0.1 mm", "0.01 mm", "1 mm", "0.001 mm"], correct: 0 },
        { q: "සම්මත ස්ක්‍රූ මයික්‍රමීටරයක (Micrometer Screw Gauge) අවම මිනුම කොපමණද?", options: ["0.1 mm", "0.01 mm", "0.001 mm", "1 mm"], correct: 1 },
        { q: "බර්නියර් කැලිපරයක හනු (jaws) එකිනෙක ස්පර්ශ කර ඇති විට, බර්නියර් පරිමාණයේ '0' ලකුණ ප්‍රධාන පරිමාණයේ '0' ලකුණට දකුණු පසින් පිහිටා ඇත. මෙහි පවතින ශුන්‍ය දෝෂය කුමන වර්ගයේ එකක්ද?", options: ["ධන ශුන්‍ය දෝෂයකි", "ඍණ ශුන්‍ය දෝෂයකි", "ශුන්‍ය දෝෂයක් නොමැත", "ක්‍රාමාංකන දෝෂයකි"], correct: 0 },
        { q: "ගෝලමීටරයක් (Spherometer) මඟින් ප්‍රධාන වශයෙන් මැනිය හැක්කේ කුමක්ද?", options: ["සිහින් තහඩුවක ඝණකම හෝ ගෝලීය පෘෂ්ඨයක වක්‍රතා අරය", "ද්‍රවයක ඝනත්වය", "කම්බියක විෂ්කම්භය පමණි", "වායුගෝලීය පීඩනය"], correct: 0 },
        { q: "ඝනත්වයේ SI ඒකකය කුමක්ද?", options: ["g cm⁻³", "kg m⁻³", "N m⁻²", "kg m⁻² s⁻¹"], correct: 1 },
        { q: "0.00450 යන අංකයේ අර්ථවත් ඉලක්කම් (Significant figures) ගණන කොපමණද?", options: ["2", "3", "5", "6"], correct: 1 },
        { q: "පර්යේෂණයකදී උපකරණයක් නිසා නිතිපතා සිදුවන ක්‍රමික දෝෂයක් (Systematic error) අවම කරගන්නේ කෙසේද?", options: ["කියවීම් රාශියක් ගෙන සාමාන්‍යය ගැනීමෙන්", "උපකරණය නිසි ලෙස ක්‍රමාංකනය කිරීමෙන් (Calibration)", "ඉක්මනින් කියවීම් ලබා ගැනීමෙන්", "පරිසර උෂ්ණත්වය වැඩි කිරීමෙන්"], correct: 1 },
        { q: "ස්ක්‍රූ මයික්‍රමීටරයක වෘත්තීය පරිමාණයේ එක් සම්පූර්ණ භ්‍රමණයකදී කුරුස්නා (spindle) ඉදිරියට හෝ පසුපසට ගමන් කරන දුර හැඳින්වෙන්නේ කුමන නමකින්ද?", options: ["අවම මිනුම", "පිච් එක (Pitch)", "මයික්‍රෝ අරය", "ශුන්‍ය දෝෂය"], correct: 1 },
        { q: "බර්නියර් කැලිපරයක ප්‍රධාන පරිමාණ පාඨාංකය 2.3 cm ද, බර්නියර් පරිමාණයේ සමපාත වන කොටස 6 (අවම මිනුම 0.01 cm වන) වේ නම්, මුළු පාඨාංකය කොපමණද?", options: ["2.36 cm", "2.9 cm", "2.306 cm", "2.6 cm"], correct: 0 }
    ],
    3: [
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණය හැර අනෙක් පාද දෙකෙහි දිග පිළිවෙළින් 5 cm සහ 12 cm වේ. එහි කර්ණයේ දිග කොපමණද?", options: ["14 cm", "13 cm", "15 cm", "17 cm"], correct: 1 },
        { q: "සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ දිග 25 cm ද, එක් පාදයක දිග 7 cm ද වේ. අනෙක් පාදයේ දිග කොපමණද?", options: ["20 cm", "22 cm", "24 cm", "18 cm"], correct: 2 },
        { q: "දිග 10 m වන ඉණිමඟක් සිරස් බිත්තියකට හේත්තු කර ඇත. ඉණිමඟේ ඉහළ කෙළවර බිම සිට 8 m උසකින් පිහිටයි නම්, ඉණිමඟේ පාමුල සිට බිත්තියට ඇති තිරස් දුර කොපමණද?", options: ["5 m", "2 m", "4 m", "6 m"], correct: 3 },
        { q: "දිග 15 cm සහ පළල 8 cm වන සෘජුකෝණාස්‍රයක විකර්ණයක (Diagonal) දිග කොපමණද?", options: ["17 cm", "23 cm", "19 cm", "21 cm"], correct: 0 },
        { q: "සමචතුරස්‍රයක විකර්ණයේ දිග 10√2 cm වේ. එහි පැත්තක දිග කොපමණද?", options: ["20 cm", "100 cm", "5 cm", "10 cm"], correct: 3 }
    ],
    5: [
        { q: "දිග 10 m හා ස්කන්ධය 2 kg වූ ඒකාකාර දණ්ඩක් එහි එක් කෙළවරක සිට 2 m දුරින් පිහිටි ලක්ෂ්‍යයකින් සමතුලිත කර ඇත. දණ්ඩ තිරස්ව තබා ගැනීමට එම කෙළවරේ එල්ලා තැබිය යුතු ස්කන්ධය කොපමණද?", options: ["4 kg", "3 kg", "2 kg", "6 kg"], correct: 1 },
        { q: "තිරසට θ කෝණයකින් ආනත වූ රළු තලයක් මත m ස්කන්ධයක් සහිත වස්තුවක් නිශ්චලව පවතී. වස්තුව මත ක්‍රියා කරන ඝර්ෂණ බලයේ විශාලත්වය කුමක්ද?", options: ["μmg cosθ", "mg cosθ", "μmg sinθ", "mg sinθ"], correct: 3 },
        { q: "0.5 kg ස්කන්ධයක් ඇති බෝලයක් 10 m s⁻¹ ක ප්‍රවේගයකින් ගොස් සිරස් බිත්තියක වැදී, නැවත 6 m s⁻¹ ක ප්‍රවේගයකින් ආපසු පැමිණේ. බෝලය මත ඇති වූ ආවේගය (Impulse) කොපමණද?", options: ["2 N s", "4 N s", "8 N s", "16 N s"], correct: 2 }
    ],
    6: [
        { q: "තිරසට 60° ක කෝණයකින් ආනතව ක්‍රියා කරන 50 N ක නියත බලයක් මගින් වස්තුවක් තිරස්ව 10 m දුරක් චලනය කරනු ලබයි. එම බලය මගින් කරන ලද කාර්යය (Work) කොපමණද?", options: ["250 J", "500 J", "433 J", "125 J"], correct: 0 },
        { q: "2 kg ස්කන්ධයක් ඇති වස්තුවක ප්‍රවේගය 2 m s⁻¹ සිට 4 m s⁻¹ දක්වා වැඩිකිරීම සඳහා එය මත කළ යුතු අවම කාර්යය කොපමණද?", options: ["8 J", "12 J", "16 J", "24 J"], correct: 1 }
    ],
    7: [
        { q: "සෘජුකෝණී ත්‍රිකෝණයක යම් θ කෝණයක් සඳහා 'sin θ' අනුපාතය අර්ථ දක්වන්නේ කෙසේද?", options: ["සම්මුඛ පාදය / කර්ණය", "යාබද පාදය / කර්ණය", "සම්මුඛ පාදය / යාබද පාදය", "යාබද පාදය / සම්මුඛ පාදය"], correct: 0 },
        { q: "tan 45° හි අගය කොපමණද?", options: ["0", "1", "√3", "1/√3"], correct: 1 }
    ],
    8: [
        { q: "කෝණික ප්‍රවේගයේ (Angular velocity) ජාත්‍යන්තර සම්මත (SI) ඒකකය කුමක්ද?", options: ["m s⁻¹", "rad s⁻¹", "rad s⁻²", "Hz"], correct: 1 },
        { q: "අරය 'r' වූ වෘත්තාකාර පථයක 'ω' කෝණික ප්‍රවේගයකින් ගමන් කරන අංශුවක රේඛීය ප්‍රවේගය (v) සඳහා නිවැරදි සමීකරණය කුමක්ද?", options: ["v = rω", "v = ω/r", "v = r/ω", "v = r²ω"], correct: 0 }
    ],
    9: [
        { q: "අංශු දෙකක් අතර දුර දෙගුණ කළ විට, ඒවා අතර පවතින විද්‍යුත් ස්ථිති විකර්ෂණ බලයට කුමක් සිදුවේද? (කූලෝම් නියමය)", options: ["2 ගුණයක් වේ", "4 ගුණයක් වේ", "1/2 ක් වේ", "1/4 ක් වේ"], correct: 3 },
        { q: "විද්‍යුත් ක්ෂේත්‍ර තීව්‍රතාවයේ (Electric Field Intensity) ජාත්‍යන්තර සම්මත (SI) ඒකකය කුමක්ද?", options: ["J C⁻¹", "V m⁻¹", "N m C⁻¹", "C V⁻¹"], correct: 1 }
    ],
    10: [
        { q: "ජාත්‍යන්තර සම්මත (SI) ක්‍රමයට අනුව විශිෂ්ට තාප ධාරිතාවේ (Specific heat capacity) ඒකකය කුමක්ද?", options: ["J kg⁻¹", "J kg⁻¹ K⁻¹", "J K⁻¹", "W m⁻¹ K⁻¹"], correct: 1 },
        { q: "නිරපේක්ෂ ශුන්‍යය (Absolute zero) සෙල්සියස් පරිමාණයෙන් දක්වන නිවැරදි අගය කොපමණද?", options: ["0 °C", "-100 °C", "-273.15 °C", "273.15 °C"], correct: 2 }
    ],
    11: [
        { q: "රසායනික ප්‍රතික්‍රියාවකදී පරිසරයට තාපය පිටකරයි නම්, එම ප්‍රතික්‍රියාව හඳුන්වනු ලබන්නේ කුමන නමකින්ද?", options: ["තාපඅවශෝෂක ප්‍රතික්‍රියාවක් (Endothermic)", "තාපදායක ප්‍රතික්‍රියාවක් (Exothermic)", "සමෝෂ්ණ ප්‍රතික්‍රියාවක් (Isothermal)", "තාපෝෂ්ණ ප්‍රතික්‍රියාවක් (Adiabatic)"], correct: 1 }
    ],
    12: [
        { q: "රසායනික ප්‍රතික්‍රියාවක සීඝ්‍රතාවය (Rate of reaction) අර්ථ දක්වනු ලබන ජාත්‍යන්තර සම්මත (SI) ඒකකය කුමක්ද?", options: ["mol dm⁻³", "mol dm⁻³ s⁻¹", "s⁻¹", "mol⁻¹ dm³ s⁻¹"], correct: 1 }
    ],
    13: [
        { q: "කාබෝහයිඩ්‍රේටවල මූලික තැනුම් ඒකකය (මොනොමරය) කුමක්ද?", options: ["ඇමයිනෝ අම්ල", "මේද අම්ල", "මොනොසැකරයිඩ", "නියුක්ලියෝටයිඩ"], correct: 2 }
    ],

    // ================= ET SAMPLE QUESTIONS =================
    101: [
        { q: "වැඩපොළක (Workshop) අනතුරු වළක්වා ගැනීම සඳහා පළඳින පුද්ගලික ආරක්ෂක උපකරණ හඳුන්වන කෙටි නාමය කුමක්ද?", options: ["PPE (Personal Protective Equipment)", "ISO", "CAD", "CPU"], correct: 0 },
        { q: "විදුලි කාන්දුවකින් ඇති වූ ගින්නක් (Class E / Electrical Fire) නිවීම සඳහා වඩාත්ම සුදුසු ගිනි නිවන උපකරණය කුමක්ද?", options: ["ජලය (Water)", "පෙණ (Foam)", "කාබන් ඩයොක්සයිඩ් (CO₂)", "වැලි සහ ජලය"], correct: 2 }
    ],
    102: [
        { q: "ඉංජිනේරු ඇඳීමේදී (Engineering Drawing) A4 කඩදාසියක සම්මත මිනුම් (Dimensions) කොපමණද?", options: ["210 mm × 297 mm", "297 mm × 420 mm", "148 mm × 210 mm", "420 mm × 594 mm"], correct: 0 },
        { q: "සමමිතික ප්‍රක්ෂේපණයේදී (Isometric Projection) තිරස් අක්ෂ දෙක තිරස සමඟ සාදන කෝණය කොපමණද?", options: ["45°", "30°", "60°", "90°"], correct: 1 }
    ],
    106: [
        { q: "සිව්-පහර (Four-stroke) පෙට්‍රල් එන්ජිමක නිවැරදි පහර අනුපිළිවෙළ කුමක්ද?", options: ["චූෂණ → සම්පීඩන → බල → පිටාර", "සම්පීඩන → චූෂණ → බල → පිටාර", "බල → චූෂණ → සම්පීඩන → පිටාර", "චූෂණ → බල → සම්පීඩන → පිටාර"], correct: 0 },
        { q: "ඩීසල් එන්ජිමක ඉන්ධන දහනය ආරම්භ වන්නේ කෙසේද?", options: ["පුළිඟු පේනු (Spark plug) මගිනි", "ඉහළ පීඩනයකට සම්පීඩනය කළ වාතයේ උෂ්ණත්වය මගිනි", "කාබියුරේටරය මගිනි", "රේඩියේටරය මගිනි"], correct: 1 }
    ],
    107: [
        { q: "ශ්‍රී ලංකාවේ ගෘහස්ථ තනි කලා (Single Phase) විදුලි සැපයුමේ සම්මත වෝල්ටීයතාව සහ සංඛ්‍යාතය කොපමණද?", options: ["110 V, 60 Hz", "230 V, 50 Hz", "400 V, 50 Hz", "230 V, 60 Hz"], correct: 1 },
        { q: "විදුලි පරිපථයක අධිධාරාවකින් (Overcurrent / Short Circuit) උපකරණ ආරක්ෂා කිරීමට යොදන උපාංගය කුමක්ද?", options: ["MCB (Miniature Circuit Breaker)", "Transformer", "Capacitor", "Inverter"], correct: 0 }
    ],
    109: [
        { q: "සම්මත කොන්ක්‍රීට් මිශ්‍රණයක (1 : 2 : 4) අනුපාතයෙන් දැක්වෙන ද්‍රව්‍ය පිළිවෙළ කුමක්ද?", options: ["වැලි : සිමෙන්ති : කළුගල්", "සිමෙන්ති : වැලි : කළුගල්", "කළුගල් : වැලි : සිමෙන්ති", "සිමෙන්ති : කළුගල් : වැලි"], correct: 1 }
    ],

    // ================= ICT SAMPLE QUESTIONS =================
    201: [
        { q: "දත්ත (Data) සකස් කිරීමෙන් (Processing) ලබා ගන්නා අර්ථවත් ප්‍රතිඵලය හඳුන්වන්නේ කුමන නමකින්ද?", options: ["දෘඩාංග (Hardware)", "තොරතුරු (Information)", "ආදාන (Input)", "දත්ත සමුදාය (Database)"], correct: 1 }
    ],
    202: [
        { q: "පරිගණකයක ප්‍රධාන සැකසුම් ඒකකය (CPU) තුළ අඩංගු නොවන කොටස කුමක්ද?", options: ["CU (Control Unit)", "ALU (Arithmetic Logic Unit)", "RAM (Random Access Memory)", "Registers"], correct: 2 },
        { q: "1 GB සමාන වන්නේ මෙයින් කුමකටද?", options: ["1024 MB", "1024 KB", "1000 MB", "1024 Bytes"], correct: 0 }
    ],
    203: [
        { q: "දශමය සංඛ්‍යා (Decimal) 13 හි ද්වීමය (Binary) නිරූපණය කුමක්ද?", options: ["1011₂", "1101₂", "1110₂", "1001₂"], correct: 1 },
        { q: "ෂඩ් දශමය (Hexadecimal) සංඛ්‍යා පද්ධතියේ 15 නිරූපණය කරන අක්ෂරය කුමක්ද?", options: ["A", "D", "E", "F"], correct: 3 }
    ],
    204: [
        { q: "ආදාන දෙකම '1' වූ විට පමණක් ප්‍රතිදානය '0' වන තාර්කික ද්වාරය (Logic Gate) කුමක්ද?", options: ["AND", "OR", "NAND", "NOR"], correct: 2 }
    ],
    205: [
        { q: "පහත දැක්වෙන ඒවායින් විවෘත කේත (Open Source) මෙහෙයුම් පද්ධතියක් වන්නේ කුමක්ද?", options: ["Windows 11", "macOS", "Ubuntu Linux", "iOS"], correct: 2 }
    ],
    206: [
        { q: "HTTP හි සම්පූර්ණ අර්ථය කුමක්ද?", options: ["Hypertext Transfer Protocol", "Hyper Transfer Tool Protocol", "High Tech Transfer Protocol", "Hyper Text Transmission Program"], correct: 0 },
        { q: "IPv4 ලිපිනයක් සමන්විත වන බිටු (Bits) ගණන කොපමණද?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], correct: 1 }
    ],
    208: [
        { q: "සම්බන්ධතා දත්ත සමුදායක (Relational Database) වගුවක ඇති සෑම පේළියක්ම අනන්‍ය ලෙස හඳුනා ගැනීමට භාවිතා කරන යතුර කුමක්ද?", options: ["Foreign Key", "Primary Key", "Secondary Key", "Candidate Key"], correct: 1 }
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
// 🔴 FIREBASE CONFIGURATION & AUTHENTICATION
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

let auth = null;
let db = null;
let provider = null;
let firebaseReady = false;

try {
    if (typeof firebase !== "undefined") {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        auth = firebase.auth();
        db = firebase.firestore();
        provider = new firebase.auth.GoogleAuthProvider();
        firebaseReady = true;
    }
} catch (fbInitErr) {
    console.warn("Firebase init fallback mode:", fbInitErr);
}

// Database එකෙන් අනුමත කරපු ප්‍රශ්න ටික App එකට Load කරගැනීම
async function loadApprovedQuestions() {
    if (!db) return;
    try {
        const snapshot = await db.collection('approved_mcqs').get();
        snapshot.forEach(doc => {
            const data = doc.data();
            if(!questionsDatabase[data.lessonId]) {
                questionsDatabase[data.lessonId] = [];
            }
            questionsDatabase[data.lessonId].push({
                q: data.question,
                options: data.options,
                correct: parseInt(data.correctOption)
            });
        });
        console.log("Approved Community Questions Loaded!");
    } catch (e) {
        console.error("Error loading approved questions", e);
    }
}
loadApprovedQuestions();

function getStoredUser() {
    try {
        return (sessionStorage.getItem('techwaddo_user') || localStorage.getItem('techwaddo_user') || '').trim();
    } catch (e) {
        return '';
    }
}

function setStoredUser(name) {
    try {
        sessionStorage.setItem('techwaddo_user', name);
        localStorage.setItem('techwaddo_user', name);
    } catch (e) {}
}

function clearStoredUser() {
    try {
        sessionStorage.removeItem('techwaddo_user');
        localStorage.removeItem('techwaddo_user');
    } catch (e) {}
}

function loginSuccess(username) {
    const cleanName = (username || "Student").trim() || "Student";
    const nameEl = document.getElementById('user-display-name');
    const loginPage = document.getElementById('login-page');
    const homePage = document.getElementById('home-page');

    if (nameEl) nameEl.innerText = cleanName;
    if (loginPage) loginPage.classList.remove('active');
    if (homePage) homePage.classList.add('active');

    try { renderSubjectFilters(); } catch (err) { console.error(err); }
    try { generateDashboard(); } catch (err) { console.error(err); }
    try { fetchPapers(); } catch (err) { console.error(err); }
    try { loadWeeklyLeaderboard(); } catch (err) { console.error(err); }
}

function showLoginPage() {
    const homePage = document.getElementById('home-page');
    const loginPage = document.getElementById('login-page');
    if (homePage) homePage.classList.remove('active');
    if (loginPage) loginPage.classList.add('active');
}

function bindAuthAndLoginEvents() {
    const googleBtn = document.getElementById('google-login-btn');
    if (googleBtn) {
        googleBtn.addEventListener('click', () => {
            if (!auth || !provider) {
                alert("Google Sign-In දැනට offline/fallback mode එකේ ඇත. කරුණාකර නම සහ Password (1234) භාවිතා කර Login වන්න.");
                return;
            }
            auth.signInWithPopup(provider).catch((error) => {
                alert("Google ගිණුම හරහා ඇතුළු වීමේදී ගැටළුවක්! Error: " + error.message);
            });
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userInput = document.getElementById('username');
            const passInput = document.getElementById('password');
            const usernameValue = userInput ? userInput.value.trim() : "Student";
            const passwordValue = passInput ? passInput.value.trim() : "";

            if (passwordValue === "1234") {
                const finalName = usernameValue || "Student";
                setStoredUser(finalName);
                loginSuccess(finalName);
            } else {
                alert("වැරදි මුරපදයක්! (නිවැරදි මුරපදය: 1234)");
            }
        });
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            clearStoredUser();
            if (auth && auth.currentUser) {
                auth.signOut().finally(() => {
                    showLoginPage();
                });
            } else {
                showLoginPage();
            }
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAuthAndLoginEvents);
} else {
    bindAuthAndLoginEvents();
}

// App State Check (Firebase Auth Observer)
if (auth) {
    auth.onAuthStateChanged((user) => {
        if (user) {
            const displayName = user.displayName || (user.email ? user.email.split("@")[0] : "Student");
            setStoredUser(displayName);
            loginSuccess(displayName);

            // ADMIN CHECK ⚙️
            if (user.email && user.email.toLowerCase() === ADMIN_EMAIL) {
                const adminTab = document.getElementById('tab-admin');
                if (adminTab) adminTab.style.display = "flex";
            }
        } else {
            const savedUser = getStoredUser();
            if (savedUser) {
                loginSuccess(savedUser);
            } else {
                showLoginPage();
            }
        }
    });
} else {
    const savedUser = getStoredUser();
    if (savedUser) {
        loginSuccess(savedUser);
    } else {
        showLoginPage();
    }
}

document.getElementById('toggle-password').addEventListener('click', function() { 
    const p = document.getElementById('password'); 
    p.type = (p.type === 'password') ? 'text' : 'password'; 
    this.classList.toggle('fa-eye'); 
    this.classList.toggle('fa-eye-slash');
});

// ==========================================
// ➕ ADD MCQ TO DATABASE SYSTEM
// ==========================================
function populateModalLessons() {
    const streamSelect = document.getElementById('mcq-stream');
    const lessonSelect = document.getElementById('mcq-lesson');
    if(!streamSelect || !lessonSelect) return;

    const chosenStream = streamSelect.value;
    const lessonsObj = lessonsByStream[chosenStream] || {};
    lessonSelect.innerHTML = "";

    Object.keys(lessonsObj).forEach(key => {
        lessonSelect.innerHTML += `<option value="${key}">${lessonsObj[key].name}</option>`;
    });
}

function showAddMcqModal() {
    const streamSelect = document.getElementById('mcq-stream');
    if(streamSelect) {
        streamSelect.value = currentStream;
    }
    populateModalLessons();
    const modal = document.getElementById('add-mcq-modal');
    if(modal) modal.style.display = "flex";
}

function openAddMcqFromSidebar() {
    closeSidebar();
    showAddMcqModal();
}

function closeAddMcqModal() {
    const modal = document.getElementById('add-mcq-modal');
    if(modal) modal.style.display = "none";
}

async function submitNewMcq() {
    const user = auth ? auth.currentUser : null;
    if(!user) return alert("ප්‍රශ්න යැවීමට කරුණාකර Google ගිණුම හරහා ලොග් වෙන්න!");

    const stream = document.getElementById('mcq-stream').value;
    const lessonId = document.getElementById('mcq-lesson').value;
    const q = document.getElementById('mcq-q').value.trim();
    const o0 = document.getElementById('mcq-opt0').value.trim();
    const o1 = document.getElementById('mcq-opt1').value.trim();
    const o2 = document.getElementById('mcq-opt2').value.trim();
    const o3 = document.getElementById('mcq-opt3').value.trim();
    const correct = document.getElementById('mcq-correct').value;

    if(!q || !o0 || !o1 || !o2 || !o3) {
        return alert("කරුණාකර ප්‍රශ්නය සහ පිළිතුරු 4 ම සම්පූර්ණ කරන්න!");
    }

    if (!db) return alert("Database සම්බන්ධ වී නැත.");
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
    if(!container) return;
    container.innerHTML = "<p style='color:#007bff; text-align:center;'>🔄 පරීක්ෂා කරමින් පවතී...</p>";
    
    try {
        const snapshot = await db.collection('pending_mcqs').orderBy('timestamp', 'asc').get();
        container.innerHTML = "";
        
        if(snapshot.empty) {
            container.innerHTML = "<p style='color:#9ca3af; text-align:center;'>මේ මොහොතේ අලුතින් ප්‍රශ්න කිසිවක් ලැබී නැත.</p>";
            return;
        }
        
        snapshot.forEach(doc => {
            const data = doc.data();
            const div = document.createElement('div');
            div.style = "background:#1a2332; padding:15px; border-radius:10px; border:1px solid #374151;";
            div.innerHTML = `
                <p style="color:#fbbf24; font-size:12px; margin-bottom:5px;"><strong>පාඩම:</strong> ${getLessonNameById(data.lessonId)}</p>
                <p style="font-size:15px; margin-bottom:10px;"><strong>Q:</strong> ${data.question}</p>
                <ul style="list-style:none; padding:0; font-size:14px; margin-bottom:10px; color:#d1d5db;">
                    <li style="margin-bottom:3px;">1. ${data.options[0]} ${data.correctOption == 0 ? "✅" : ""}</li>
                    <li style="margin-bottom:3px;">2. ${data.options[1]} ${data.correctOption == 1 ? "✅" : ""}</li>
                    <li style="margin-bottom:3px;">3. ${data.options[2]} ${data.correctOption == 2 ? "✅" : ""}</li>
                    <li>4. ${data.options[3]} ${data.correctOption == 3 ? "✅" : ""}</li>
                </ul>
                <p style="font-size:11px; color:#9ca3af; margin-bottom:15px;">යැව්වේ: ${data.author} (${data.email})</p>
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
        if(docSnap.exists) {
            const data = docSnap.data();
            await db.collection('approved_mcqs').add(data);
            await docRef.delete();
            
            alert("ප්‍රශ්නය සාර්ථකව පබ්ලිශ් කළා!");
            loadAdminPanel(); 
            
            if(!questionsDatabase[data.lessonId]) questionsDatabase[data.lessonId] = [];
            questionsDatabase[data.lessonId].push({
                q: data.question,
                options: data.options,
                correct: parseInt(data.correctOption)
            });
        }
    } catch(e) { alert("දෝෂයක්! Approve කිරීමට නොහැක."); console.error(e); }
}

async function rejectMcq(docId) {
    if(confirm("මෙම ප්‍රශ්නය ප්‍රතික්ෂේප කර මකා දැමීමට අවශ්‍ය බව විශ්වාසද?")) {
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

    // Update stream tab active state
    ["SFT", "ET", "ICT"].forEach(s => {
        const btn = document.getElementById(`stream-${s}`);
        if (btn) btn.classList.toggle("active", s === streamName);
    });

    // Update section titles dynamically
    const syllabusTitle = document.getElementById("syllabus-section-title");
    const papersTitle = document.getElementById("papers-section-title");
    if (syllabusTitle) syllabusTitle.innerHTML = `<i class="fas fa-book-bookmark"></i> ${streamName} විෂය නිර්දේශයේ පාඩම්`;
    if (papersTitle) papersTitle.innerHTML = `<i class="fas fa-file-invoice"></i> ${streamName} ප්‍රශ්න පත්‍ර (Papers)`;

    renderSubjectFilters();
    generateDashboard();
    fetchPapers();
    loadWeeklyLeaderboard();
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
    const lSection = document.getElementById('section-leaderboard');
    const fBar = document.getElementById('subject-filter-bar');
    
    document.querySelectorAll('.side-nav-btn').forEach(b => b.classList.remove('active'));
    const activeTab = document.getElementById(`tab-${viewType}`);
    if(activeTab) activeTab.classList.add('active');
    
    sSection.style.display = "none";
    pSection.style.display = "none";
    if(aSection) aSection.style.display = "none";
    if(lSection) lSection.style.display = "none";
    fBar.style.display = "none";

    if (viewType === 'all') { 
        if(lSection) lSection.style.display = "block";
        sSection.style.display = "block"; 
        pSection.style.display = "block"; 
        fBar.style.display = "flex"; 
        loadWeeklyLeaderboard();
    }
    else if (viewType === 'leaderboard') {
        if(lSection) lSection.style.display = "block";
        loadWeeklyLeaderboard();
    }
    else if (viewType === 'syllabus') { 
        sSection.style.display = "block"; 
        fBar.style.display = "flex"; 
    }
    else if (viewType === 'papers') { 
        pSection.style.display = "block"; 
    }
    else if (viewType === 'admin') {
        if(aSection) aSection.style.display = "block";
        loadAdminPanel();
    }
    
    generateDashboard();
    if(viewType === 'papers' || viewType === 'all') fetchPapers();
}

function selectSideView(viewType) {
    switchView(viewType);
    closeSidebar();
}

function filterSubject(sub, clickedBtn) { 
    currentSelectedSubject = sub; 
    document.querySelectorAll('.sub-filter-btn').forEach(btn => btn.classList.remove('active'));
    if(clickedBtn) clickedBtn.classList.add('active');
    generateDashboard(); 
}

function generateDashboard() {
    const lContainer = document.getElementById('lessons-container'); 
    if(!lContainer) return;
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
// --- API FETCHING & PAPER RENDERING ---
// ==========================================
async function fetchPapers() {
    const pContainer = document.getElementById('papers-container');
    if(!pContainer) return;
    const searchInput = document.getElementById('paper-search-input');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    pContainer.innerHTML = ""; 
    const streamPapers = papersByStream[currentStream] || [];

    streamPapers.forEach(p => {
        if(query === "" || p.title.toLowerCase().includes(query)) {
            const div = document.createElement('div'); 
            div.className = 'lesson-box';
            div.innerHTML = `<span class="box-emoji">${p.emoji}</span><h3>${p.title}</h3>`;
            div.onclick = () => startQuiz(p.id, 'paper'); 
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
                        <h3 style="font-size: 15px; margin-bottom: 15px;">${paperTitle}</h3>
                        <button onclick="downloadPaper('${paperUrl}', this)" class="btn-primary" style="border: none; cursor: pointer; display:inline-block; padding: 10px 15px; font-size: 14px; background:#001f3f; color:#fff; border-radius:8px; width:100%; text-align:center; border: 1px solid #004080;">
                            💻 ඇප් එක තුළින්ම කියවන්න
                        </button>
                    `;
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
            } else { alert("PDF ලින්ක් එක සොයාගැනීමට නොහැකි විය!"); }
        } else { alert("API එකෙන් නිවැරදි දත්ත ලැබුණේ නැත!"); }
    } catch (e) {
        alert("බාගත කිරීමේදී දෝෂයක්! අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කරන්න.");
    } finally {
        btnElement.innerHTML = originalText;
        btnElement.style.pointerEvents = "auto";
        btnElement.style.opacity = "1";
    }
}

// ==========================================
// --- DYNAMIC QUIZ ENGINE ---
// ==========================================
function startQuiz(id, type) {
    currentLesson = id; 
    currentQuestionIndex = 0; 
    score = 0;
    quizSessionCorrect = 0;
    quizSessionAnswered = 0;
    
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
            
            quizSessionAnswered++;
            if(idx === currentQ.correct) { 
                btn.classList.add('correct'); 
                score++; 
                quizSessionCorrect++;
                recordWeeklyLeaderboardProgress(1, 1);
            } else { 
                btn.classList.add('wrong'); 
                container.children[currentQ.correct].classList.add('correct');
                recordWeeklyLeaderboardProgress(0, 1);
            } 
            document.getElementById('next-btn').style.display = 'block'; 
        };
        container.appendChild(btn);
    });
    
    timerInterval = setInterval(() => { 
        timeLeft--; 
        document.getElementById('time-sec').innerText = timeLeft; 
        if(timeLeft <= 0) {
            clearInterval(timerInterval);
            document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');
            container.children[currentQ.correct].classList.add('correct'); 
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
    if(currentQuestionIndex < activeQuestionsList.length) {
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

// --- SIDEBAR & COUNTDOWN ---
function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-overlay').classList.add('open');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
}

document.getElementById('menu-btn').onclick = openSidebar;
document.getElementById('close-btn').onclick = closeSidebar;
document.getElementById('sidebar-overlay').onclick = closeSidebar;

function updateCountdown() {
    const diff = new Date("August 1, 2027").getTime() - new Date().getTime();
    const el = document.getElementById("days-count");
    if(el) el.innerText = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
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

// Initialize saved theme on startup
applyTheme(localStorage.getItem('techwaddo_theme') || 'dark');


// ==========================================
// 🏆 WEEKLY LEADERBOARD SYSTEM (FIRESTORE)
// ==========================================
let leaderboardScope = "STREAM"; // "STREAM" or "ALL"
let quizSessionCorrect = 0;
let quizSessionAnswered = 0;

function getCurrentWeekId() {
    const now = new Date();
    const utcDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const dayNum = utcDate.getUTCDay() || 7;
    utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((utcDate - yearStart) / 86400000) + 1) / 7);
    return `${utcDate.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function getActiveStudentIdentity() {
    const user = auth ? auth.currentUser : null;
    if (user) {
        return {
            userId: user.uid,
            name: user.displayName || (user.email ? user.email.split("@")[0] : "Student"),
            email: user.email || ""
        };
    }
    const savedName = (sessionStorage.getItem("techwaddo_user") || "").trim();
    if (savedName) {
        return {
            userId: "guest_" + savedName.toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 24),
            name: savedName,
            email: ""
        };
    }
    return null;
}

function setLeaderboardScope(scope) {
    leaderboardScope = scope;
    const streamBtn = document.getElementById("lb-scope-STREAM");
    const allBtn = document.getElementById("lb-scope-ALL");
    if (streamBtn) streamBtn.classList.toggle("active", scope === "STREAM");
    if (allBtn) allBtn.classList.toggle("active", scope === "ALL");
    loadWeeklyLeaderboard();
}

function getLocalLeaderboardEntries(weekId) {
    try {
        const raw = localStorage.getItem(`techwaddo_lb_${weekId}`);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveLocalLeaderboardEntry(weekId, entry) {
    try {
        const list = getLocalLeaderboardEntries(weekId);
        const idx = list.findIndex(item => item.id === entry.id);
        if (idx >= 0) {
            list[idx].correctMcqs = (list[idx].correctMcqs || 0) + entry.addedCorrect;
            list[idx].totalAttempts = (list[idx].totalAttempts || 0) + entry.addedAttempts;
            list[idx].name = entry.name;
            list[idx].stream = entry.stream;
        } else {
            list.push({
                id: entry.id,
                name: entry.name,
                stream: entry.stream,
                correctMcqs: entry.addedCorrect,
                totalAttempts: entry.addedAttempts
            });
        }
        localStorage.setItem(`techwaddo_lb_${weekId}`, JSON.stringify(list));
    } catch (e) {
        console.warn("Local leaderboard save skipped:", e);
    }
}

async function recordWeeklyLeaderboardProgress(correctDelta, attemptsDelta) {
    if (attemptsDelta <= 0 && correctDelta <= 0) return;
    const identity = getActiveStudentIdentity();
    if (!identity) return;

    const weekId = getCurrentWeekId();
    const docId = `${weekId}_${identity.userId}`;

    saveLocalLeaderboardEntry(weekId, {
        id: docId,
        name: identity.name,
        stream: currentStream,
        addedCorrect: Math.max(0, correctDelta),
        addedAttempts: Math.max(0, attemptsDelta)
    });

    try {
        const docRef = db.collection("weekly_leaderboard").doc(docId);
        await db.runTransaction(async (tx) => {
            const snap = await tx.get(docRef);
            if (!snap.exists) {
                tx.set(docRef, {
                    weekId: weekId,
                    userId: identity.userId,
                    name: identity.name,
                    stream: currentStream,
                    correctMcqs: Math.max(0, correctDelta),
                    totalAttempts: Math.max(0, attemptsDelta),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            } else {
                const prev = snap.data() || {};
                tx.update(docRef, {
                    name: identity.name,
                    stream: currentStream,
                    correctMcqs: (prev.correctMcqs || 0) + Math.max(0, correctDelta),
                    totalAttempts: (prev.totalAttempts || 0) + Math.max(0, attemptsDelta),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            }
        });
    } catch (e) {
        console.warn("Firestore weekly leaderboard update fallback:", e);
    }

    loadWeeklyLeaderboard();
}

async function loadWeeklyLeaderboard() {
    const container = document.getElementById("leaderboard-container");
    const weekLabel = document.getElementById("leaderboard-week-label");
    if (!container) return;

    const weekId = getCurrentWeekId();
    const scopeText = leaderboardScope === "ALL" ? "සියලුම Streams (SFT • ET • ICT)" : `${currentStream} Stream`;
    if (weekLabel) {
        weekLabel.innerText = `සතිය: ${weekId} • ${scopeText} • වැඩිම නිවැරදි MCQ අනුව`;
    }

    let entries = [];
    try {
        const snap = await db.collection("weekly_leaderboard")
            .where("weekId", "==", weekId)
            .get();
        snap.forEach(doc => {
            entries.push({ id: doc.id, ...doc.data() });
        });
    } catch (e) {
        entries = [];
    }

    // Merge local fallback if Firestore has no entries yet
    const localEntries = getLocalLeaderboardEntries(weekId);
    if (entries.length === 0 && localEntries.length > 0) {
        entries = localEntries;
    }

    if (leaderboardScope === "STREAM") {
        entries = entries.filter(item => (item.stream || "SFT") === currentStream);
    }

    entries.sort((a, b) => {
        const diff = (b.correctMcqs || 0) - (a.correctMcqs || 0);
        if (diff !== 0) return diff;
        return (a.totalAttempts || 0) - (b.totalAttempts || 0);
    });

    const topEntries = entries.slice(0, 10);
    container.innerHTML = "";

    if (topEntries.length === 0) {
        container.innerHTML = `<p class="leaderboard-empty">මෙම සතිය සඳහා තවම Leaderboard ලකුණු සටහන් වී නැත. Quiz එකක් කරලා මුල් තැනට එන්න! 🚀</p>`;
        return;
    }

    const medals = ["🥇", "🥈", "🥉"];
    topEntries.forEach((item, idx) => {
        const rank = idx + 1;
        const correct = item.correctMcqs || 0;
        const attempts = item.totalAttempts || 0;
        const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
        const badge = medals[idx] || `#${rank}`;
        const rankClass = rank <= 3 ? `rank-${rank}` : "";

        const row = document.createElement("div");
        row.className = `leaderboard-row ${rankClass}`;
        row.innerHTML = `
            <div class="lb-left">
                <span class="lb-rank-badge">${badge}</span>
                <div class="lb-user-meta">
                    <div class="lb-name">${escapeHtmlText(item.name || "Student")}</div>
                    <div class="lb-sub">${escapeHtmlText(item.stream || "SFT")} • උත්සාහ: ${attempts}</div>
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

function escapeHtmlText(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// ==========================================
// 📄 PRIVACY POLICY, TERMS & CONTACT MODAL
// ==========================================
function openInfoModal(type) {
    closeSidebar();
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("info-modal-title");
    const subEl = document.getElementById("info-modal-sub");
    const bodyEl = document.getElementById("info-modal-body");
    if (!modal || !titleEl || !subEl || !bodyEl) return;

    if (type === "privacy") {
        titleEl.innerHTML = '<i class="fas fa-shield-alt"></i> Privacy Policy (පෞද්ගලිකත්ව ප්‍රතිපත්තිය)';
        subEl.innerText = "Techwaddo Educational Portal • Last Updated: December 2026";
        bodyEl.innerHTML = `
            <h4>1. අප රැස්කරන තොරතුරු</h4>
            <ul>
                <li>Google Login හෝ නම ඇතුළත් කර login වන විට ඔබේ නම, email ලිපිනය, සහ user ID.</li>
                <li>Quiz ලකුණු, නිවැරදි MCQ ගණන (`Weekly Leaderboard`), සහ Community ප්‍රශ්න (Add MCQ).</li>
                <li>Subscription සක්‍රිය කරන විට අදාළ subscription status (`ACTIVE` / `INACTIVE`) සහ billing validity තත්ත්වය.</li>
            </ul>
            <h4>2. තොරතුරු භාවිතය සහ ආරක්ෂාව</h4>
            <ul>
                <li>ඔබේ ලකුණු සහ නම Weekly Leaderboard එකේ ප්‍රදර්ශනය කිරීමට සහ ඔබේ learning progress පවත්වාගෙන යාමට භාවිතා කරයි.</li>
                <li>පෞද්ගලික තොරතුරු අනවසරයෙන් තෙවන පාර්ශවයන්ට විකුණන්නේ හෝ බෙදා දෙන්නේ නැත.</li>
            </ul>
            <h4>3. සම්බන්ධ වීම</h4>
            <p>Privacy ගැටළු හෝ data ඉවත් කිරීමේ ඉල්ලීම් සඳහා <strong>techwaddosupport@gmail.com</strong> වෙත විමසන්න.</p>
        `;
    } else if (type === "terms") {
        titleEl.innerHTML = '<i class="fas fa-file-contract"></i> Terms of Service (සේවා කොන්දේසි)';
        subEl.innerText = "Techwaddo (SFT • ET • ICT) • Student Usage & Subscriptions";
        bodyEl.innerHTML = `
            <h4>1. අධ්‍යාපනික භාවිතය</h4>
            <ul>
                <li>Techwaddo සේවාව A/L Technology (SFT, ET, ICT) සිසුන්ගේ පුහුණුව සහ අධ්‍යාපනික අවශ්‍යතා සඳහා සපයනු ලැබේ.</li>
                <li>Leaderboard ලකුණු සාධාරණ ලෙස පවත්වාගෙන යා යුතු අතර පද්ධතියට හානි කරන ක්‍රියා තහනම් වේ.</li>
            </ul>
            <h4>2. Free Quizzes & Subscription Access</h4>
            <ul>
                <li>නව සිසුන්ට මූලිකව නොමිලේ Quizzes 10 ක් දක්වා අත්හදා බැලීමේ පහසුකම ලබා දිය හැක.</li>
                <li>Full site access සහ Weekly Leaderboard පහසුකම් සඳහා අදාළ subscription සක්‍රිය කිරීම අවශ්‍ය විය හැක.</li>
                <li>Subscription ගාස්තු, billing cycle, සහ unsubscribe කරන ක්‍රමවේදය (උදා: STOP/unsubscribe විකල්පය) සේවාව සක්‍රිය කරන අවස්ථාවේ පැහැදිලිව පෙන්වනු ලැබේ.</li>
            </ul>
        `;
    } else {
        titleEl.innerHTML = '<i class="fab fa-whatsapp" style="color:#25d366;"></i> Contact Us (අපව සම්බන්ධ කරගන්න)';
        subEl.innerText = "Techwaddo Student Support • SFT | ET | ICT";
        bodyEl.innerHTML = `
            <p>ප්‍රශ්න, subscription/account උදව්, හෝ යෝජනා සඳහා පහත WhatsApp button එක හෝ Email ලිපිනය භාවිතා කර අපව සම්බන්ධ කරගන්න:</p>
            <div class="contact-action-grid">
                <a class="whatsapp-contact-btn" href="https://wa.me/94785831107?text=Hello%20Techwaddo%20Support%2C%20I%20need%20help%20with%20my%20account%2Fquiz." target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-whatsapp" style="font-size:20px;"></i>
                    <span>WhatsApp හරහා සම්බන්ධ වන්න (+94 78 583 1107)</span>
                </a>
                <div class="email-contact-box">
                    <strong>📧 Support Email:</strong>
                    <a href="mailto:techwaddosupport@gmail.com">techwaddosupport@gmail.com</a>
                </div>
            </div>
        `;
    }

    modal.style.display = "flex";
}

function closeInfoModal() {
    const modal = document.getElementById("info-modal");
    if (modal) modal.style.display = "none";
}

function handleInfoBackdropClick(event) {
    if (event.target && event.target.id === "info-modal") {
        closeInfoModal();
    }
}


(function ensureTechwaddoCoreBindings() {
    function bindAll() {
        const gBtn = document.getElementById('google-login-btn');
        if (gBtn && !gBtn.dataset.twBound) {
            gBtn.dataset.twBound = '1';
            gBtn.addEventListener('click', function () {
                if (typeof auth !== 'undefined' && auth && typeof provider !== 'undefined' && provider) {
                    auth.signInWithPopup(provider).catch(function (err) {
                        alert("Google Login Error: " + (err && err.message ? err.message : err));
                    });
                } else {
                    alert("Google Sign-In දැනට active නැත. කරුණාකර නම සහ Password (1234) භාවිතා කර Login වන්න.");
                }
            });
        }

        const lForm = document.getElementById('login-form');
        if (lForm && !lForm.dataset.twBound) {
            lForm.dataset.twBound = '1';
            lForm.addEventListener('submit', function (e) {
                e.preventDefault();
                const uEl = document.getElementById('username');
                const pEl = document.getElementById('password');
                const uVal = uEl ? uEl.value.trim() : 'Student';
                const pVal = pEl ? pEl.value.trim() : '';
                if (pVal === '1234') {
                    const finalName = uVal || 'Student';
                    if (typeof setStoredUser === 'function') setStoredUser(finalName);
                    if (typeof loginSuccess === 'function') {
                        loginSuccess(finalName);
                    } else {
                        const lp = document.getElementById('login-page');
                        const hp = document.getElementById('home-page');
                        const dn = document.getElementById('user-display-name');
                        if (dn) dn.innerText = finalName;
                        if (lp) lp.classList.remove('active');
                        if (hp) hp.classList.add('active');
                    }
                } else {
                    alert("වැරදි මුරපදයක්! (නිවැරදි මුරපදය: 1234)");
                }
            });
        }

        ['login-theme-btn', 'navbar-theme-btn', 'sidebar-theme-btn'].forEach(function (id) {
            const tBtn = document.getElementById(id);
            if (tBtn && !tBtn.dataset.twBound) {
                tBtn.dataset.twBound = '1';
                tBtn.addEventListener('click', function (ev) {
                    ev.preventDefault();
                    if (typeof toggleTheme === 'function') {
                        toggleTheme();
                    } else {
                        document.body.classList.toggle('light-mode');
                    }
                });
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindAll);
    } else {
        bindAll();
    }
    window.addEventListener('load', bindAll);
})();
