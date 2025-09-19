
import type { Product, Order, Customer, HomePageSettings, LinkSettings } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((img) => img.id === id);
  if (!img) {
    return { id: 'not-found', url: 'https://picsum.photos/seed/error/600/600', alt: 'Not found', hint: 'error' };
  }
  return { id: img.id, url: img.imageUrl, alt: img.description, hint: img.imageHint };
};

export let products: Product[] = [
  {
    id: '1',
    name: 'زيت الأرجان النقي',
    description: 'زيت أرجان عضوي نقي 100% للعناية بالبشرة والشعر.',
    longDescription: 'زيت الأرجان العضوي الفاخر، المستخرج بعناية من أشجار الأرجان في جنوب المغرب. غني بفيتامين E ومضادات الأكسدة، وهو مثالي لترطيب وتغذية البشرة والشعر. استخدمه يوميًا للحصول على بشرة ناعمة وشعر لامع.',
    price: 150,
    images: [findImage('argan-oil')],
    category: 'مستحضرات تجميل',
    sku: 'JP-ARG-001',
    stock: 50,
    weight: 0.25,
    rating: 4.8,
    reviews: 120,
    slug: 'pure-argan-oil',
  },
  {
    id: '2',
    name: 'زعفران أصلي',
    description: 'زعفران تالوين الفاخر، درجة أولى.',
    longDescription: 'زعفران تالوين الأصلي، المعروف بجودته العالية ورائحته العطرية القوية. مثالي لإضافة نكهة ولون مميزين لأطباقك مثل الطاجين والأرز. يتم حصاده يدويًا وتجفيفه بعناية للحفاظ على خصائصه الفريدة.',
    price: 250,
    images: [findImage('saffron')],
    category: 'توابل',
    sku: 'JP-SAF-001',
    stock: 30,
    weight: 0.01,
    rating: 4.9,
    reviews: 250,
    slug: 'original-saffron',
  },
  {
    id: '3',
    name: 'بلغة جلدية صفراء',
    description: 'بلغة تقليدية مصنوعة يدويًا من الجلد الطبيعي.',
    longDescription: 'بلغة مغربية أصيلة مصنوعة يدويًا على يد أمهر الحرفيين في مراكش. مصنوعة من جلد طبيعي ناعم ومريح، مع نعل متين. تصميمها الأنيق يجعلها مثالية للمناسبات الخاصة والاستخدام اليومي.',
    price: 120,
    images: [findImage('leather-babouches')],
    category: 'أحذية',
    sku: 'JP-BAB-001',
    stock: 80,
    weight: 0.5,
    rating: 4.6,
    reviews: 85,
    slug: 'yellow-leather-babouches',
  },
  {
    id: '4',
    name: 'رأس الحانوت',
    description: 'خلطة توابل مغربية أصيلة لتحضير أشهى الأطباق.',
    longDescription: 'رأس الحانوت هو مزيج معقد من أفضل التوابل المغربية، ويصل عددها إلى 30 نوعًا. يستخدم هذا المزيج السري لإضفاء نكهة غنية وعمق على الطواجن والكسكس واللحوم. خلطتنا الخاصة تضمن لك تجربة طعم لا مثيل لها.',
    price: 45,
    images: [findImage('ras-el-hanout')],
    category: 'توابل',
    sku: 'JP-RAS-001',
    stock: 150,
    weight: 0.1,
    rating: 4.7,
    reviews: 150,
    slug: 'ras-el-hanout',
  },
  {
    id: '5',
    name: 'طقم شاي بالنعناع',
    description: 'طقم شاي مغربي متكامل لإعداد الشاي التقليدي.',
    longDescription: 'استمتع بطقوس الشاي المغربي الأصيل مع هذا الطقم المتكامل الذي يشتمل على براد منقوش، وصينية فضية، وستة كؤوس مزخرفة. مثالي لاستضافة الضيوف وتقديم الشاي بالنعناع بالطريقة التقليدية.',
    price: 450,
    images: [findImage('mint-tea-set')],
    category: 'أدوات منزلية',
    sku: 'JP-TEA-001',
    stock: 20,
    weight: 2.5,
    rating: 4.9,
    reviews: 95,
    slug: 'mint-tea-set',
  },
  {
    id: '6',
    name: 'طاجين فخاري',
    description: 'طاجين طيني تقليدي للطهي البطيء.',
    longDescription: 'طاجين الطهي المغربي التقليدي، مصنوع من الفخار الطبيعي الذي يوزع الحرارة بالتساوي ويحافظ على نكهة ورطوبة الطعام. مثالي لتحضير الطواجن اللذيذة والطهي البطيء على نار هادئة.',
    price: 180,
    images: [findImage('tagine-pot')],
    category: 'أدوات منزلية',
    sku: 'JP-TAG-001',
    stock: 40,
    weight: 3,
    rating: 4.8,
    reviews: 110,
    slug: 'clay-tagine-pot',
  },
  {
    id: '7',
    name: 'حقيبة جلدية يدوية الصنع',
    description: 'حقيبة كتف من الجلد الطبيعي بتصميم عصري.',
    longDescription: 'حقيبة جلدية أنيقة وعملية، مصنوعة يدويًا من أجود أنواع الجلد المغربي. تصميمها يجمع بين الأصالة والعصرية، وتوفر مساحة كافية لحمل جميع ضرورياتك اليومية. كل حقيبة هي قطعة فنية فريدة.',
    price: 350,
    images: [findImage('leather-bag')],
    category: 'إكسسوارات',
    sku: 'JP-BAG-001',
    stock: 25,
    weight: 0.8,
    rating: 4.7,
    reviews: 60,
    slug: 'handmade-leather-bag',
  },
  {
    id: '8',
    name: 'زيتون مغربي',
    description: 'تشكيلة من الزيتون المغربي المخلل بالأعشاب.',
    longDescription: 'مزيج رائع من أجود أنواع الزيتون المغربي، مخلل بالليمون الحامض والأعشاب العطرية والثوم. مثالي كفاتح للشهية أو إضافة غنية للسلطات والطواجن. طعم لا يقاوم يعكس كرم المائدة المغربية.',
    price: 35,
    images: [findImage('olives')],
    category: 'مواد غذائية',
    sku: 'JP-OLV-001',
    stock: 200,
    weight: 0.5,
    rating: 4.9,
    reviews: 180,
    slug: 'moroccan-olives',
  },
];

export let orders: Order[] = [];

export let customers: Customer[] = [
  { id: 'CUS001', name: 'أحمد علي', email: 'ahmad.ali@example.com', phone: '0661234567', totalOrders: 5, totalSpent: 3500.50, joinDate: '2023-01-15' },
  { id: 'CUS002', name: 'فاطمة الزهراء', email: 'fatima.z@example.com', phone: '0662345678', totalOrders: 8, totalSpent: 8900.00, joinDate: '2022-11-20' },
  { id: 'CUS003', name: 'يوسف حمدي', email: 'youssef.h@example.com', phone: '0663456789', totalOrders: 2, totalSpent: 1500.75, joinDate: '2023-05-10' },
  { id: 'CUS004', name: 'خديجة إبراهيم', email: 'khadija.i@example.com', phone: '0664567890', totalOrders: 10, totalSpent: 12500.00, joinDate: '2021-03-01' },
  { id: 'CUS005', name: 'محمد أمين', email: 'mohamed.amin@example.com', phone: '0665678901', totalOrders: 1, totalSpent: 2100.20, joinDate: '2023-09-28' },
  { id: 'CUS006', name: 'سارة رشيد', email: 'sara.rachid@example.com', phone: '0666789012', totalOrders: 3, totalSpent: 450.00, joinDate: '2023-02-05' },
  { id: 'CUS007', name: 'علي حسن', email: 'ali.hassan@example.com', phone: '0667890123', totalOrders: 12, totalSpent: 9800.00, joinDate: '2020-07-18' },
  { id: 'CUS008', name: 'مريم بناني', email: 'mariam.b@example.com', phone: '0668901234', totalOrders: 6, totalSpent: 7200.00, joinDate: '2022-08-30' },
];


export const salesData = [
    { name: 'يناير', "مبيعات": 4000 },
    { name: 'فبراير', "مبيعات": 3000 },
    { name: 'مارس', "مبيعات": 5000 },
    { name: 'أبريل', "مبيعات": 4500 },
    { name: 'مايو', "مبيعات": 6000 },
    { name: 'يونيو', "مبيعات": 5500 },
    { name: 'يوليو', "مبيعات": 7000 },
];

export const defaultHomePageSettings: HomePageSettings = {
  hero: {
    title: 'JomlaPro: تجارتك بالجملة تبدأ من هنا',
    subtitle: 'اكتشف مجموعة واسعة من المنتجات المغربية الأصيلة بأسعار الجملة. جودة عالية، توصيل سريع، ودعم لا مثيل له.',
    ctaText: 'تصفح المنتجات الآن',
  },
  benefitsSection: {
    title: 'لماذا تختار JomlaPro؟',
    subtitle: 'نحن شريكك المثالي للنجاح في عالم التجارة.',
  },
  benefits: [
    {
      title: 'أسعار جملة تنافسية',
      description: 'نقدم أفضل الأسعار في السوق للمشترين بالجملة لزيادة أرباحكم.',
    },
    {
      title: 'توصيل سريع وموثوق',
      description: 'نضمن توصيل طلباتكم بسرعة وأمان إلى جميع أنحاء المغرب.',
    },
    {
      title: 'جودة عالية مضمونة',
      description: 'جميع منتجاتنا مختارة بعناية لتلبية أعلى معايير الجودة.',
    },
  ],
};

export const defaultLinkSettings: LinkSettings = {
  headerLinks: [
    { href: "/", label: "الرئيسية" },
    { href: "/products", label: "المنتجات" },
  ],
  footerLinks: [
    { title: "الشركة", links: [{ href: "#", label: "من نحن" }, { href: "#", label: "وظائف" }, { href: "#", label: "الصحافة" }] },
    { title: "المنتجات", links: [{ href: "/products", label: "كل المنتجات" }, { href: "#", label: "العروض" }, { href: "#", label: "الجديد" }] },
    { title: "الدعم", links: [{ href: "#", label: "اتصل بنا" }, { href: "#", label: "الأسئلة الشائعة" }, { href: "#", label: "سياسة الإرجاع" }] },
  ],
  socialLinks: [
    { name: "facebook", href: "#" },
    { name: "whatsapp", href: "#" },
    { name: "instagram", href: "#" },
    { name: "telegram", href: "#" },
  ]
};
