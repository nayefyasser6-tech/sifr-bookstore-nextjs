export type Lang = "en" | "ar";
export type CategoryKey = "fiction" | "stories" | "children" | "history" | "self" | "science" | "philosophy" | "tech";

export interface LocalText { en: string; ar: string }

export interface Book {
  id: number;
  slug: string;
  title: LocalText;
  author: LocalText;
  category: CategoryKey;
  price: number;
  rating: number;
  reviewsCount: number;
  pages: number;
  publisher: LocalText;
  year: number;
  badge?: LocalText;
  synopsis: LocalText;
  palette: [string, string, string];
  pattern: "arch" | "diamonds" | "rays" | "waves" | "stars" | "lattice";
}

export const CATEGORIES: { key: CategoryKey; icon: string; name: LocalText; blurb: LocalText }[] = [
  { key: "fiction", icon: "📖", name: { en: "Novels", ar: "روايات" }, blurb: { en: "Timeless novels and modern classics from around the world.", ar: "روايات خالدة وكلاسيكيات حديثة من كل أنحاء العالم." } },
  { key: "stories", icon: "🕯️", name: { en: "Stories", ar: "قصص" }, blurb: { en: "Short stories and tales — a whole world in a single sitting.", ar: "قصص قصيرة وحكايات، عالم كامل في جلسة واحدة." } },
  { key: "self", icon: "🌱", name: { en: "Self-Development", ar: "تطوير الذات" }, blurb: { en: "Habits, focus and practical ideas for a better everyday life.", ar: "عادات وتركيز وأفكار عملية لحياة يومية أفضل." } },
  { key: "science", icon: "🔭", name: { en: "Science", ar: "علوم" }, blurb: { en: "The universe, evolution and the big questions, clearly explained.", ar: "الكون والتطور والأسئلة الكبرى، بشرح واضح وممتع." } },
  { key: "history", icon: "🏛️", name: { en: "History", ar: "تاريخ" }, blurb: { en: "How civilisations rose, changed and shaped our world.", ar: "كيف نهضت الحضارات وتغيّرت وشكّلت عالمنا." } },
  { key: "philosophy", icon: "🦉", name: { en: "Philosophy", ar: "فلسفة" }, blurb: { en: "Big ideas about life, meaning and how to think well.", ar: "أفكار كبرى عن الحياة والمعنى وحُسن التفكير." } },
  { key: "tech", icon: "💻", name: { en: "Technology", ar: "تقنية وبرمجة" }, blurb: { en: "The people and craft behind the digital world.", ar: "الأشخاص والحرفة خلف العالم الرقمي." } },
  { key: "children", icon: "🧸", name: { en: "Children's Stories", ar: "قصص أطفال" }, blurb: { en: "Beloved stories to share with young readers.", ar: "حكايات محبوبة تُشارك مع القرّاء الصغار." } },
];

export const categoryName = (key: CategoryKey, lang: Lang) =>
  CATEGORIES.find((c) => c.key === key)?.name[lang] ?? key;

const B = (b: Book) => b;

export const BOOKS: Book[] = [
  B({ id: 1, slug: "1984", title: { en: "1984", ar: "1984" }, author: { en: "George Orwell", ar: "جورج أورويل" }, category: "fiction",
    price: 14.99, rating: 4.9, reviewsCount: 5214, pages: 328, publisher: { en: "Penguin Books", ar: "بنغوين بوكس" }, year: 1949,
    badge: { en: "Book of the Month", ar: "كتاب الشهر" },
    synopsis: { en: "In a city watched by Big Brother, Winston Smith dares to think for himself. Orwell's chilling portrait of totalitarianism remains the defining dystopian novel — urgent, gripping and impossible to forget.", ar: "في مدينة يراقبها الأخ الأكبر، يجرؤ وينستون سميث على التفكير بنفسه. صورة أورويل المرعبة للشمولية ما تزال الرواية الديستوبية الأهم، مشوّقة ولا تُنسى." },
    palette: ["#7a3b1e", "#3d1d0e", "#e8b25c"], pattern: "arch" }),
  B({ id: 2, slug: "pride-and-prejudice", title: { en: "Pride and Prejudice", ar: "كبرياء وتحامل" }, author: { en: "Jane Austen", ar: "جين أوستن" }, category: "fiction",
    price: 12.99, rating: 4.8, reviewsCount: 4310, pages: 432, publisher: { en: "Oxford University Press", ar: "مطبعة جامعة أكسفورد" }, year: 1813,
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    synopsis: { en: "Elizabeth Bennet spars with the proud Mr Darcy in Austen's sparkling comedy of manners, love and misunderstanding. Two centuries on, its wit still feels startlingly fresh.", ar: "تواجه إليزابيث بينيت السيد دارسي المتكبر في كوميديا أوستن اللامعة عن العادات والحب وسوء الفهم. بعد قرنين ما يزال ذكاؤها طازجاً بشكل مدهش." },
    palette: ["#8c5a2b", "#4a2c12", "#f0d29a"], pattern: "lattice" }),
  B({ id: 3, slug: "the-great-gatsby", title: { en: "The Great Gatsby", ar: "غاتسبي العظيم" }, author: { en: "F. Scott Fitzgerald", ar: "ف. سكوت فيتزجيرالد" }, category: "fiction",
    price: 13.5, rating: 4.7, reviewsCount: 3892, pages: 180, publisher: { en: "Scribner", ar: "سكريبنر" }, year: 1925,
    synopsis: { en: "Jay Gatsby's glittering parties hide a single obsession across the bay. Fitzgerald's jewel of a novel captures the Jazz Age, the American Dream and the cost of longing.", ar: "تخفي حفلات جاي غاتسبي البراقة هوساً واحداً عبر الخليج. جوهرة فيتزجيرالد تلتقط عصر الجاز والحلم الأمريكي وثمن الحنين." },
    palette: ["#33506e", "#16283c", "#e8c98a"], pattern: "rays" }),
  B({ id: 4, slug: "dune", title: { en: "Dune", ar: "الكثيب" }, author: { en: "Frank Herbert", ar: "فرانك هربرت" }, category: "fiction",
    price: 19.99, rating: 4.9, reviewsCount: 6105, pages: 688, publisher: { en: "Ace Books", ar: "آيس بوكس" }, year: 1965,
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    synopsis: { en: "On the desert planet Arrakis, young Paul Atreides is swept into politics, prophecy and the battle for the spice melange. The greatest science-fiction epic ever written.", ar: "على كوكب أراكيس الصحراوي، ينجرف بول أتريديس الشاب إلى السياسة والنبوءة والمعركة على توابل الميلانج. أعظم ملحمة خيال علمي كُتبت على الإطلاق." },
    palette: ["#b06a28", "#5e3410", "#ffd98a"], pattern: "waves" }),
  B({ id: 5, slug: "atomic-habits", title: { en: "Atomic Habits", ar: "العادات الذرية" }, author: { en: "James Clear", ar: "جيمس كلير" }, category: "self",
    price: 18.99, rating: 4.8, reviewsCount: 7204, pages: 320, publisher: { en: "Avery", ar: "أفيري" }, year: 2018,
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    synopsis: { en: "Tiny changes, remarkable results. A proven, practical framework for building good habits and breaking bad ones, one percent at a time.", ar: "تغييرات صغيرة ونتائج مذهلة. إطار عملي مجرّب لبناء العادات الحسنة وكسر السيئة، واحداً بالمئة في كل مرة." },
    palette: ["#2f5d50", "#14302a", "#a8d5ba"], pattern: "diamonds" }),
  B({ id: 6, slug: "deep-work", title: { en: "Deep Work", ar: "العمل العميق" }, author: { en: "Cal Newport", ar: "كال نيوبورت" }, category: "self",
    price: 16.99, rating: 4.6, reviewsCount: 2987, pages: 304, publisher: { en: "Grand Central", ar: "غراند سنترال" }, year: 2016,
    synopsis: { en: "In a distracted world, the ability to focus deeply is a superpower. Newport shows how to reclaim your attention and produce work that truly matters.", ar: "في عالم مشتت، القدرة على التركيز العميق قوة خارقة. يوضح نيوبورت كيف تستعيد انتباهك وتنتج عملاً له قيمة حقيقية." },
    palette: ["#274156", "#0f1e2c", "#9fd0e8"], pattern: "lattice" }),
  B({ id: 7, slug: "a-brief-history-of-time", title: { en: "A Brief History of Time", ar: "موجز تاريخ الزمن" }, author: { en: "Stephen Hawking", ar: "ستيفن هوكينغ" }, category: "science",
    price: 17.99, rating: 4.7, reviewsCount: 3541, pages: 256, publisher: { en: "Bantam Books", ar: "بانتام بوكس" }, year: 1988,
    synopsis: { en: "From the Big Bang to black holes, Hawking guides us through the universe's biggest questions with clarity and wonder. The landmark book that brought cosmology to everyone.", ar: "من الانفجار العظيم إلى الثقوب السوداء، يرشدنا هوكينغ عبر أكبر أسئلة الكون بوضوح ودهشة. الكتاب الذي قرّب علم الكونيات إلى الجميع." },
    palette: ["#2e3a6e", "#111736", "#b9c6ff"], pattern: "stars" }),
  B({ id: 8, slug: "the-selfish-gene", title: { en: "The Selfish Gene", ar: "الجين الأناني" }, author: { en: "Richard Dawkins", ar: "ريتشارد دوكينز" }, category: "science",
    price: 15.99, rating: 4.6, reviewsCount: 2418, pages: 360, publisher: { en: "Oxford University Press", ar: "مطبعة جامعة أكسفورد" }, year: 1976,
    synopsis: { en: "A brilliant rethink of evolution from the gene's point of view — the book that introduced the 'meme' and changed how we see life itself.", ar: "إعادة تفكير عبقرية في التطور من وجهة نظر الجين، الكتاب الذي قدّم مفهوم «الميم» وغيّر نظرتنا إلى الحياة نفسها." },
    palette: ["#4a6741", "#1f3319", "#cfe3b8"], pattern: "diamonds" }),
  B({ id: 9, slug: "sapiens", title: { en: "Sapiens", ar: "الإنسان العاقل" }, author: { en: "Yuval Noah Harari", ar: "يوفال نوح هراري" }, category: "history",
    price: 21.99, rating: 4.7, reviewsCount: 4930, pages: 464, publisher: { en: "Harvill Secker", ar: "هارفيل سيكر" }, year: 2011,
    badge: { en: "Staff Pick", ar: "اختيار المكتبة" },
    synopsis: { en: "A sweeping history of humankind — how myths, money and empires turned an insignificant ape into the ruler of the planet. Eye-opening on every page.", ar: "تاريخ شامل للبشرية: كيف حوّلت الأساطير والمال والإمبراطوريات قرداً عادياً إلى حاكم الكوكب. كتاب يفتح العيون في كل صفحة." },
    palette: ["#8a6d3b", "#453311", "#f2ddab"], pattern: "waves" }),
  B({ id: 10, slug: "guns-germs-and-steel", title: { en: "Guns, Germs, and Steel", ar: "أسلحة وجراثيم وفولاذ" }, author: { en: "Jared Diamond", ar: "جاريد دايموند" }, category: "history",
    price: 20.5, rating: 4.6, reviewsCount: 2106, pages: 528, publisher: { en: "W. W. Norton", ar: "نورتون" }, year: 1997,
    synopsis: { en: "Why did history unfold so differently on different continents? Diamond's Pulitzer-winning answer reshaped how we understand geography, farming and power.", ar: "لماذا سار التاريخ بشكل مختلف في كل قارة؟ إجابة دايموند الحائزة على بوليتزر أعادت تشكيل فهمنا للجغرافيا والزراعة والقوة." },
    palette: ["#6b4a2f", "#33200f", "#e8c98a"], pattern: "rays" }),
  B({ id: 11, slug: "meditations", title: { en: "Meditations", ar: "التأملات" }, author: { en: "Marcus Aurelius", ar: "ماركوس أوريليوس" }, category: "philosophy",
    price: 12.99, rating: 4.8, reviewsCount: 2874, pages: 256, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: 180,
    synopsis: { en: "The private notebooks of Rome's philosopher-emperor: timeless Stoic guidance on calm, duty and dignity amid chaos, written in a war tent nearly two millennia ago.", ar: "دفاتر إمبراطور روما الفيلسوف الخاصة: إرشاد رواقي خالد عن الهدوء والواجب والكرامة وسط الفوضى، كُتب في خيمة حرب قبل ألفي عام تقريباً." },
    palette: ["#5b4a68", "#2a1f36", "#d8c6ea"], pattern: "arch" }),
  B({ id: 12, slug: "sophies-world", title: { en: "Sophie's World", ar: "عالم صوفي" }, author: { en: "Jostein Gaarder", ar: "جوستاين غاردر" }, category: "philosophy",
    price: 17.5, rating: 4.6, reviewsCount: 2319, pages: 544, publisher: { en: "Farrar, Straus and Giroux", ar: "فارار وستراوس وجيرو" }, year: 1991,
    synopsis: { en: "Mysterious letters draw fourteen-year-old Sophie into a journey through Western philosophy, from Socrates to Sartre. A novel that makes big questions irresistible.", ar: "رسائل غامضة تجذب صوفي ذات الأربعة عشر عاماً في رحلة عبر الفلسفة الغربية من سقراط إلى سارتر. رواية تجعل الأسئلة الكبرى لا تُقاوم." },
    palette: ["#7b3a5e", "#3c1730", "#f2b8d0"], pattern: "stars" }),
  B({ id: 13, slug: "steve-jobs", title: { en: "Steve Jobs", ar: "ستيف جوبز" }, author: { en: "Walter Isaacson", ar: "والتر إيزاكسون" }, category: "tech",
    price: 26.99, rating: 4.7, reviewsCount: 3120, pages: 656, publisher: { en: "Simon & Schuster", ar: "سايمون وشوستر" }, year: 2011,
    synopsis: { en: "The definitive biography of Apple's co-founder: design obsession, brutal honesty, exile and a legendary comeback that reshaped computing, music and the phone.", ar: "السيرة الأهم لمؤسس آبل المشارك: هوس بالتصميم وصراحة قاسية ومنفى وعودة أسطورية أعادت تشكيل الحاسوب والموسيقى والهاتف." },
    palette: ["#3d3d42", "#17171a", "#d8d8de"], pattern: "diamonds" }),
  B({ id: 14, slug: "clean-code", title: { en: "Clean Code", ar: "الشفرة النظيفة" }, author: { en: "Robert C. Martin", ar: "روبرت سي. مارتن" }, category: "tech",
    price: 39.99, rating: 4.7, reviewsCount: 1985, pages: 464, publisher: { en: "Prentice Hall", ar: "برنتيس هول" }, year: 2008,
    badge: { en: "For Developers", ar: "للمطورين" },
    synopsis: { en: "A handbook of agile software craftsmanship: how to write code that is readable, testable and a pleasure to maintain — essential reading for every programmer.", ar: "دليل حرفية البرمجيات الرشيقة: كيف تكتب شفرة مقروءة وقابلة للاختبار والصيانة بسرور، قراءة أساسية لكل مبرمج." },
    palette: ["#1f4d4a", "#0b2624", "#9fe0d4"], pattern: "lattice" }),
  B({ id: 15, slug: "the-little-prince", title: { en: "The Little Prince", ar: "الأمير الصغير" }, author: { en: "Antoine de Saint-Exupéry", ar: "أنطوان دو سانت إكزوبيري" }, category: "children",
    price: 9.99, rating: 4.9, reviewsCount: 5402, pages: 96, publisher: { en: "Harcourt", ar: "هاركورت" }, year: 1943,
    badge: { en: "For All Ages", ar: "لكل الأعمار" },
    synopsis: { en: "A pilot stranded in the desert meets a little prince from a tiny planet, and learns about friendship, love and seeing with the heart. The world's most beloved tale.", ar: "طيّار تائه في الصحراء يلتقي أميراً صغيراً من كوكب ضئيل، فيتعلم الصداقة والحب والرؤية بالقلب. الحكاية الأحب في العالم." },
    palette: ["#2e5a7b", "#122f47", "#ffd97a"], pattern: "stars" }),
  B({ id: 16, slug: "alice-in-wonderland", title: { en: "Alice's Adventures in Wonderland", ar: "مغامرات أليس في بلاد العجائب" }, author: { en: "Lewis Carroll", ar: "لويس كارول" }, category: "children",
    price: 10.5, rating: 4.6, reviewsCount: 2764, pages: 208, publisher: { en: "Macmillan", ar: "ماكميلان" }, year: 1865,
    synopsis: { en: "Alice follows a white rabbit into a world turned upside down: a grinning cat, a mad tea party and a queen who shouts 'Off with their heads!' Pure, joyful imagination.", ar: "تتبع أليس أرنباً أبيض إلى عالم مقلوب: قط يبتسم وحفلة شاي مجنونة وملكة تصرخ «اقطعوا رؤوسهم!» خيال خالص ومبهج." },
    palette: ["#7a2e2e", "#3a1212", "#f2c4b8"], pattern: "lattice" }),
  B({ id: 17, slug: "jane-eyre", title: { en: "Jane Eyre", ar: "جين إير" }, author: { en: "Charlotte Brontë", ar: "شارلوت برونتي" }, category: "fiction",
    price: 13.99, rating: 4.8, reviewsCount: 3980, pages: 507, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: 1847,
    synopsis: { en: "Orphaned Jane Eyre becomes governess at Thornfield Hall, where love and a locked attic secret await. A passionate story of independence and conscience.", ar: "تصبح اليتيمة جين إير مربية في قصر ثورنفيلد، حيث ينتظرها الحب وسرّ مقفل في العلية. قصة مؤثرة عن الاستقلال والضمير." },
    palette: ["#5e4632", "#2c1d10", "#e6c98f"], pattern: "arch" }),
  B({ id: 18, slug: "crime-and-punishment", title: { en: "Crime and Punishment", ar: "الجريمة والعقاب" }, author: { en: "Fyodor Dostoevsky", ar: "فيودور دوستويفسكي" }, category: "fiction",
    price: 16.5, rating: 4.8, reviewsCount: 3654, pages: 671, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: 1866,
    synopsis: { en: "Raskolnikov commits murder to prove a theory, then unravels under guilt in the streets of St Petersburg. The great psychological novel.", ar: "يرتكب راسكولنيكوف جريمة لإثبات نظرية، ثم ينهار تحت الذنب في شوارع سانت بطرسبرغ. الرواية النفسية العظمى." },
    palette: ["#4a2c3a", "#20101a", "#e0a8b8"], pattern: "rays" }),
  B({ id: 19, slug: "sherlock-holmes", title: { en: "The Adventures of Sherlock Holmes", ar: "مغامرات شيرلوك هولمز" }, author: { en: "Arthur Conan Doyle", ar: "آرثر كونان دويل" }, category: "stories",
    price: 12.5, rating: 4.8, reviewsCount: 4210, pages: 307, publisher: { en: "Oxford University Press", ar: "مطبعة جامعة أكسفورد" }, year: 1892,
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    synopsis: { en: "Twelve cases with Holmes and Watson — a scandal in Bohemia, a red-headed league, a speckled band. The detective stories that defined the genre.", ar: "اثنتا عشرة قضية مع هولمز وواتسون: فضيحة في بوهيميا وعصبة الشعر الأحمر والشريط المرقط. القصص البوليسية التي عرّفت هذا النوع." },
    palette: ["#2f4858", "#12242f", "#b8d8e8"], pattern: "lattice" }),
  B({ id: 20, slug: "dubliners", title: { en: "Dubliners", ar: "أهالي دبلن" }, author: { en: "James Joyce", ar: "جيمس جويس" }, category: "stories",
    price: 11.99, rating: 4.5, reviewsCount: 1543, pages: 224, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: 1914,
    synopsis: { en: "Fifteen luminous stories of ordinary Dublin lives, ending with 'The Dead', perhaps the finest short story in English.", ar: "خمس عشرة قصة مضيئة عن حياة أهالي دبلن العاديين، تنتهي بـ«الموتى» ربما أجمل قصة قصيرة بالإنجليزية." },
    palette: ["#3e5c48", "#16281c", "#b8e0c4"], pattern: "waves" }),
  B({ id: 21, slug: "the-metamorphosis", title: { en: "The Metamorphosis and Other Stories", ar: "المسخ وقصص أخرى" }, author: { en: "Franz Kafka", ar: "فرانتس كافكا" }, category: "stories",
    price: 11.5, rating: 4.6, reviewsCount: 2210, pages: 240, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: 1915,
    synopsis: { en: "Gregor Samsa wakes transformed into a giant insect. Kafka's unsettling, darkly funny tales of alienation still feel startlingly modern.", ar: "يستيقظ غريغور سامسا وقد تحول إلى حشرة عملاقة. حكايات كافكا المقلقة والساخرة عن الاغتراب ما تزال حديثة بشكل مدهش." },
    palette: ["#4d4438", "#211c14", "#d8c9a8"], pattern: "diamonds" }),
  B({ id: 22, slug: "the-jungle-book", title: { en: "The Jungle Book", ar: "كتاب الأدغال" }, author: { en: "Rudyard Kipling", ar: "روديارد كيبلينغ" }, category: "stories",
    price: 10.99, rating: 4.6, reviewsCount: 1876, pages: 304, publisher: { en: "Macmillan", ar: "ماكميلان" }, year: 1894,
    synopsis: { en: "Mowgli the man-cub, Baloo the bear and Bagheera the panther in Kipling's beloved tales of the Indian jungle and its law.", ar: "ماوكلي فتى الأدغال والدب بالو والنمر باغيرا في حكايات كيبلينغ المحبوبة عن أدغال الهند وقانونها." },
    palette: ["#2e5d3a", "#10261a", "#a8e0b0"], pattern: "stars" }),
  B({ id: 23, slug: "charlottes-web", title: { en: "Charlotte's Web", ar: "شبكة شارلوت" }, author: { en: "E. B. White", ar: "إي. بي. وايت" }, category: "children",
    price: 9.5, rating: 4.9, reviewsCount: 3105, pages: 192, publisher: { en: "HarperCollins", ar: "هاربر كولينز" }, year: 1952,
    synopsis: { en: "Wilbur the pig is saved by Charlotte, a spider who writes words in her web. A tender classic about friendship and the seasons of life.", ar: "ينقذ الخنزير ويلبر بفضل شارلوت، العنكبوتة التي تكتب الكلمات في شبكتها. كلاسيكية رقيقة عن الصداقة وفصول الحياة." },
    palette: ["#7b5a8c", "#37204a", "#e0c4f2"], pattern: "lattice" }),
  B({ id: 24, slug: "matilda", title: { en: "Matilda", ar: "ماتيلدا" }, author: { en: "Roald Dahl", ar: "روالد دال" }, category: "children",
    price: 10.99, rating: 4.8, reviewsCount: 4420, pages: 240, publisher: { en: "Puffin Books", ar: "بافن بوكس" }, year: 1988,
    badge: { en: "For All Ages", ar: "لكل الأعمار" },
    synopsis: { en: "Matilda loves books, outwits her dreadful parents and discovers a very special power. Dahl at his funniest and warmest.", ar: "ماتيلدا تحب الكتب وتتفوق على والديها الفظيعين وتكتشف قوة خاصة جداً. دال في أظرف حالاته وأدفئها." },
    palette: ["#8c4a2e", "#40200e", "#f2c48f"], pattern: "diamonds" }),
  B({ id: 25, slug: "spqr", title: { en: "SPQR: A History of Ancient Rome", ar: "SPQR: تاريخ روما القديمة" }, author: { en: "Mary Beard", ar: "ماري بيرد" }, category: "history",
    price: 22.99, rating: 4.6, reviewsCount: 1980, pages: 608, publisher: { en: "Profile Books", ar: "بروفايل بوكس" }, year: 2015,
    synopsis: { en: "A thousand years of Rome, from a small Italian village to an empire of three continents, told with wit and fresh evidence.", ar: "ألف عام من روما، من قرية إيطالية صغيرة إلى إمبراطورية بثلاث قارات، تُروى بذكاء وأدلة جديدة." },
    palette: ["#7a3324", "#381408", "#f0b88a"], pattern: "arch" }),
  B({ id: 26, slug: "the-silk-roads", title: { en: "The Silk Roads", ar: "طرق الحرير" }, author: { en: "Peter Frankopan", ar: "بيتر فرانكوبان" }, category: "history",
    price: 21.5, rating: 4.5, reviewsCount: 1765, pages: 672, publisher: { en: "Bloomsbury", ar: "بلومزبري" }, year: 2015,
    synopsis: { en: "A new history of the world through the networks linking East and West — silk, silver, ideas and empires in motion.", ar: "تاريخ جديد للعالم عبر الشبكات التي ربطت الشرق بالغرب: حرير وفضة وأفكار وإمبراطوريات في حركة دائمة." },
    palette: ["#6e5a2e", "#33270e", "#eed9a0"], pattern: "waves" }),
  B({ id: 27, slug: "the-subtle-art", title: { en: "The Subtle Art of Not Giving a F*ck", ar: "فن اللامبالاة" }, author: { en: "Mark Manson", ar: "مارك مانسون" }, category: "self",
    price: 15.99, rating: 4.4, reviewsCount: 5120, pages: 224, publisher: { en: "HarperOne", ar: "هاربر ون" }, year: 2016,
    synopsis: { en: "A counterintuitive guide to living well: choose what to care about, accept limits, and stop chasing constant positivity.", ar: "دليل غير تقليدي لحياة جيدة: اختر ما يهمك فعلاً، وتقبّل الحدود، وتوقف عن مطاردة الإيجابية الدائمة." },
    palette: ["#a85a28", "#522a0e", "#ffd0a0"], pattern: "rays" }),
  B({ id: 28, slug: "cosmos", title: { en: "Cosmos", ar: "الكون" }, author: { en: "Carl Sagan", ar: "كارل ساغان" }, category: "science",
    price: 19.5, rating: 4.8, reviewsCount: 2890, pages: 432, publisher: { en: "Ballantine Books", ar: "بالانتاين بوكس" }, year: 1980,
    synopsis: { en: "Sagan's poetic voyage through 13.8 billion years of cosmic evolution — science writing at its most beautiful and humane.", ar: "رحلة ساغان الشعرية عبر 13.8 مليار سنة من التطور الكوني، أجمل كتابة علمية وأكثرها إنسانية." },
    palette: ["#24365e", "#0c1428", "#a8c4f2"], pattern: "stars" }),
  B({ id: 29, slug: "the-republic", title: { en: "The Republic", ar: "الجمهورية" }, author: { en: "Plato", ar: "أفلاطون" }, category: "philosophy",
    price: 14.5, rating: 4.6, reviewsCount: 1654, pages: 416, publisher: { en: "Penguin Classics", ar: "بنغوين كلاسيكس" }, year: -375,
    synopsis: { en: "Socrates asks what justice is and imagines an ideal city — including the famous allegory of the cave. Where Western philosophy begins.", ar: "يسأل سقراط ما العدالة ويتخيل مدينة مثالية، وفيه أمثولة الكهف الشهيرة. من هنا تبدأ الفلسفة الغربية." },
    palette: ["#5e4a7a", "#281a3c", "#d0bcf0"], pattern: "arch" }),
  B({ id: 30, slug: "the-innovators", title: { en: "The Innovators", ar: "المبتكرون" }, author: { en: "Walter Isaacson", ar: "والتر إيزاكسون" }, category: "tech",
    price: 20.99, rating: 4.6, reviewsCount: 1540, pages: 560, publisher: { en: "Simon & Schuster", ar: "سايمون وشوستر" }, year: 2014,
    synopsis: { en: "How Ada Lovelace, Alan Turing and a cast of collaborators created the computer and the internet. Innovation as a team sport.", ar: "كيف صنعت آدا لوفلايس وآلان تورينغ وفريق من المتعاونين الحاسوب والإنترنت. الابتكار لعبة جماعية." },
    palette: ["#2e5e5a", "#0e2c2a", "#a0e0d8"], pattern: "lattice" }),
];

export const bookBySlug = (slug: string) => BOOKS.find((b) => b.slug === slug);
export const bookById = (id: number) => BOOKS.find((b) => b.id === id);

const REVIEW_POOL: { name: LocalText; text: LocalText; stars: number }[] = [
  { name: { en: "Emma Wilson", ar: "إيما ويلسون" }, text: { en: "One of the best books I have read this year. Beautiful edition, and I finished it in three days.", ar: "من أجمل ما قرأت هذا العام، طبعة أنيقة وأنهيته في ثلاثة أيام." }, stars: 5 },
  { name: { en: "Lukas Meyer", ar: "لوكاس ماير" }, text: { en: "Arrived carefully wrapped and the content lives up to the hype. Highly recommended.", ar: "وصل مغلفاً بعناية والمحتوى يستحق الضجة حوله. أنصح به بقوة." }, stars: 5 },
  { name: { en: "Sofia Rossi", ar: "صوفيا روسي" }, text: { en: "Enjoyable and deep at the same time — I re-read several pages just for the pleasure of them.", ar: "ممتع وعميق في آن واحد، أعدت قراءة صفحات عدة لمجرد متعتها." }, stars: 4 },
  { name: { en: "James Carter", ar: "جيمس كارتر" }, text: { en: "Great price, fast delivery, and now one of my favourite books on the shelf.", ar: "سعر منافس وتوصيل سريع، وصار من كتبي المفضلة على الرف." }, stars: 5 },
  { name: { en: "Anna Novak", ar: "آنا نوفاك" }, text: { en: "Gripping from the first page, with characters that stay with you long after the end.", ar: "آسر من أول صفحة، وشخصيات تبقى معك بعد النهاية بوقت طويل." }, stars: 5 },
  { name: { en: "Thomas Weber", ar: "توماس فيبر" }, text: { en: "Genuinely changes how you think. The e-book edition is very comfortable on a phone.", ar: "يغيّر طريقة تفكيرك فعلاً، والنسخة الإلكترونية مريحة على الجوال." }, stars: 4 },
];

export function reviewsFor(bookId: number) {
  return [REVIEW_POOL[bookId % REVIEW_POOL.length], REVIEW_POOL[(bookId + 3) % REVIEW_POOL.length]];
}

export const ebookPrice = (b: Book) => Math.round(b.price * 0.6 * 100) / 100;
export const money = (n: number) => `$${n.toFixed(2)}`;
