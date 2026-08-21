import { SiteContent } from '../types';

export const defaultSiteContent: SiteContent = {
  contactInfo: {
    companyNameFa: 'کانوکس ایران',
    companyNameEn: 'CONVEX IRAN',
    sloganFa: 'پیشگام اتوماسیون صنعتی و سیستم‌های کنترل فوق‌دقیق',
    sloganEn: 'The New Standard in Industrial Automation',
    addressFa: 'تهران، منطقه صنعتی شماره ۴، فاز B، پارک فناوری، پلاک ۱۲۴',
    addressEn: '124 Industrial Ave, Tech Park, Industrial Zone 4, Sector B, Tehran, Iran',
    postalCode: '12345-678',
    phoneEngineering: '+98 (21) 555-0192',
    phoneSales: '+98 (21) 555-0200',
    phoneSupport: '+98 (21) 555-0199',
    emailHq: 'hq@convexiran.com',
    emailSales: 'sales@convexiran.com',
    emailSupport: 'support@convexiran.com',
    whatsappNumber: '+98 912 345 6789',
    instagramHandle: 'convexiran_official',
    instagramUrl: 'https://instagram.com/convexiran_official',
    baleChannel: 'convex_iran',
    baleUrl: 'https://ble.ir/convex_iran',
    workingHoursFa: 'شنبه تا چهارشنبه: ۰۸:۰۰ الی ۱۷:۰۰',
    workingHoursEn: 'Sat - Wed: 08:00 - 17:00 IRST',
    tehranLocationNameFa: 'منطقه صنعتی و پارک فناوری تهران',
    tehranLocationNameEn: 'Tehran Industrial Technology Park',
  },
  hero: {
    badgeFa: 'سیستم فعال • پایش لحظه‌ای',
    badgeEn: 'SYSTEM ACTIVE • REAL-TIME TELEMETRY',
    titleFa: 'کانوکس ایران: استاندارد نوین در اتوماسیون صنعتی',
    titleEn: 'CONVEX IRAN: THE NEW STANDARD IN INDUSTRIAL AUTOMATION',
    subtitleFa: 'مهندسی شده برای محیط‌های صنعتی بدون ضریب خطا. تلفیق استحکام فیزیکی تجهیزات سنگین با دقت نرم‌افزاری مدرن و پایداری در بالاترین سطح استاندارد.',
    subtitleEn: 'Engineered for zero-tolerance environments. We bridge the gap between heavy industrial reliability and high-tech software clarity.',
    stat1Value: '۹۹.۹۹٪',
    stat1LabelFa: 'ضریب پایداری و آپ‌تایم',
    stat1LabelEn: 'UPTIME RELIABILITY',
    stat2Value: '۰.۰۰۱mm',
    stat2LabelFa: 'دقت پردازش و سنسوری',
    stat2LabelEn: 'PRECISION RATING',
  },
  about: {
    heroTitleFa: 'مهندسی دقیق. نوآوری صنعتی پیشرفته.',
    heroTitleEn: 'Precision Engineering. Industrial Innovation.',
    heroDescFa: 'برای بیش از دو دهه، کانوکس ایران در خط مقدم اتوماسیون صنعتی، سخت‌افزارهای مقاوم و راهکارهای نرم‌افزاری دقیق را برای چالش‌برانگیزترین خطوط تولید ارائه کرده است.',
    heroDescEn: 'For over two decades, Convex Iran has been at the forefront of industrial automation, delivering robust hardware and precise software solutions designed for the most demanding environments.',
    missionTitleFa: 'ماموریت ما',
    missionTitleEn: 'Our Mission',
    missionTextFa: 'توانمندسازی صنایع کشور با فناوری‌های با بالاترین دقت. ما راهکارهایی خلق می‌کنیم که فراتر از مشخصات استاندارد، قابلیت اطمینان را بازتعریف می‌کنند. تک‌تک قطعات و کدهای اجرایی برای عملکردهای بدون وقفه و حیاتی آزموده می‌شوند.',
    missionTextEn: 'To empower industries with uncompromising precision technology. We engineer solutions that do not just meet specifications, but redefine reliability standards in mission-critical applications.',
    activeInstallations: '+۲,۴۰۰',
    visionYear: 'چشم‌انداز ۲۰۳۰',
    visionTitleFa: 'پیشگامی در هوش مصنوعی و نگهداری پیش‌بینانه',
    visionTitleEn: 'AI-Driven Predictive Maintenance',
    visionTextFa: 'پیشتازی در ادغام هوش مصنوعی و تحلیل‌های لحظه‌ای برای نگهداری و پیشگیری از توقف خطوط سنگین تولید در سطح خاورمیانه.',
    visionTextEn: 'Pioneering the integration of AI-driven predictive maintenance within heavy manufacturing sectors across the region.',
  },
  capabilities: [
    {
      id: 'cap-1',
      number: '۰۱ // سخت‌افزار',
      titleFa: 'دقت بی‌نظیر و بدون خطا',
      titleEn: 'Uncompromising Precision',
      descriptionFa: 'سنسورها و عملگرهای کالیبره شده با دقت زیر میلی‌متر، هماهنگی کامل با تجهیزات موجود کارخانه بدون ایجاد وقفه در خطوط تولید.',
      descriptionEn: 'Actuators and sensors calibrated for sub-millimeter accuracy, ensuring flawless execution in high-throughput environments.',
      iconName: 'Cpu',
    },
    {
      id: 'cap-2',
      number: '۰۲ // امنیت و شبکه',
      titleFa: 'پایداری آفلاین و امنیت ایزوله (Air-Gapped)',
      titleEn: 'Offline Reliability & Security',
      descriptionFa: 'قابلیت کارکرد کامل بدون وابستگی به اینترنت خارجی در محیط‌های حساس صنعتی همراه با رمزنگاری سخت‌افزاری اطلاعات.',
      descriptionEn: 'Air-gapped operation capability for high-security industrial environments with zero external dependencies.',
      iconName: 'ShieldCheck',
    },
    {
      id: 'cap-3',
      number: '۰۳ // نرم‌افزار و تله‌متری',
      titleFa: 'پایش و کنترل زنده (IIoT Telemetry)',
      titleEn: 'Telemetry & Control Interface',
      descriptionFa: 'رابط‌های کاربری صنعتی بلادرنگ با بار شناختی حداقلی، گزارش‌گیری و پایش مداوم پارامترها و هشدارهای پیشگیرانه.',
      descriptionEn: 'Real-time monitoring interfaces designed for clarity with low cognitive load and proactive alerts.',
      iconName: 'Activity',
    },
    {
      id: 'cap-4',
      number: '۰۴ // لجستیک و تامین',
      titleFa: 'توزیع مستقیم و پشتیبانی قطعات در سراسر کشور',
      titleEn: 'Local Distribution & Rapid Support',
      descriptionFa: 'کانال‌های تحویل فوری و تامین قطعات یدکی با حداقل زمان توقف کارخانجات و پشتیبانی فنی ۲۴ ساعته متخصصین.',
      descriptionEn: 'Direct distribution channels ensuring rapid replacement and minimal downtime across all industrial zones.',
      iconName: 'Truck',
    },
  ],
  standards: [
    {
      id: 'cert-1',
      title: 'ISO 9001:2015',
      subtitleFa: 'مدیریت کیفیت بین‌المللی',
      subtitleEn: 'Quality Management',
      icon: 'CheckCircle2',
    },
    {
      id: 'cert-2',
      title: 'IEC 61508',
      subtitleFa: 'ایمنی عملکردی سیستم‌های الکترونیک',
      subtitleEn: 'Functional Safety',
      icon: 'Shield',
    },
    {
      id: 'cert-3',
      title: 'ISO 14001',
      subtitleFa: 'استاندارد مدیریت زیست‌محیطی',
      subtitleEn: 'Environmental Management',
      icon: 'Leaf',
    },
    {
      id: 'cert-4',
      title: 'CE Marked',
      subtitleFa: 'انطباق با استانداردهای اتحادیه اروپا',
      subtitleEn: 'European Conformity',
      icon: 'Award',
    },
  ],
  products: [
    {
      id: 'series-x-plc',
      titleFa: 'کنترلر صنعتی سری X-PLC',
      titleEn: 'Series X-PLC Controller',
      category: 'plc',
      categoryLabelFa: 'سیستم‌های PLC',
      categoryLabelEn: 'PLC Systems',
      tagFa: 'پردازش فوق سریع',
      tagEn: 'SERIES X-PLC',
      descriptionFa: 'کنترلر منطقی برنامه‌پذیر پیشرفته برای سخت‌ترین محیط‌های صنعتی و اتوماسیون دقیق با سرعت پردازش نانوثانیه‌ای و اتصال بومی IIoT.',
      descriptionEn: 'High-performance industrial programmable logic controller designed for harsh environments with nanosecond execution speed.',
      detailedOverviewFa: 'کنترلر صنعتی Series X-PLC نسل جدید پردازنده‌های اتوماسیون صنعتی کانوکس ایران است. این دستگاه با معماری دو هسته‌ای ARM Cortex و مقاومت فوق‌العاده در برابر نویزهای الکترومغناطیسی (EMI)، مناسب خطوط پتروشیمی، فولاد، خودروسازی و خطوط بسته‌بندی پرسرعت می‌باشد.',
      detailedOverviewEn: 'The Series X-PLC industrial controller is the flagship automation core engineered for mission-critical industrial setups.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
      inStock: true,
      firmwareVersion: 'v2.4 Firmware',
      isFeatured: true,
      specs: [
        { label: 'پردازنده مرکزی', labelEn: 'Processor', value: 'Dual-Core ARM Cortex-A9', valueEn: 'Dual-Core ARM Cortex-A9' },
        { label: 'حافظه رم', labelEn: 'Memory', value: '2GB DDR3L RAM', valueEn: '2GB DDR3L RAM' },
        { label: 'ظرفیت ورودی/خروجی', labelEn: 'I/O Capacity', value: 'تا ۱۰۲۴ نقطه (Local + Remote)', valueEn: 'Up to 1024 points' },
        { label: 'دمای کارکرد', labelEn: 'Operating Temp', value: '-۲۰°C تا +۶۰°C صنعتی', valueEn: '-20°C to +60°C' },
        { label: 'پروتکل‌های ارتباطی', labelEn: 'Protocols', value: 'Modbus TCP, EtherNet/IP, EtherCAT', valueEn: 'Modbus TCP, EtherNet/IP' },
        { label: 'تغذیه الکتریکی', labelEn: 'Power Supply', value: '24V DC ایزوله صنعتی', valueEn: '24V DC Isolated' },
        { label: 'سرعت اجرای دستور', labelEn: 'Execution Speed', value: '۰.۰۵ میکروثانیه به ازای هر دستور پایه', valueEn: '0.05 µs / instruction' },
      ],
      featuresFa: [
        'سرعت اجرای دستورالعمل‌ها زیر ۰.۵ نانوثانیه برای پاسخ‌دهی بلادرنگ',
        'امنیت سخت‌افزاری و رمزنگاری داده‌ها برای حفاظت از مالکیت فکری برنامه',
        'پشتیبانی مستقیم از پروتکل MQTT برای اتصال به ابر و داشبوردهای سازمانی',
        'مقاومت کامل در برابر شوک و ارتعاشات سنگین صنعتی',
      ],
      featuresEn: [
        'Ultra-fast execution for real-time responsiveness in critical processes',
        'Military-grade security with hardware encryption and secure boot',
        'Seamless IIoT integration with native MQTT protocol support',
        'Heavy-duty industrial shock and vibration resilience',
      ],
    },
    {
      id: 'proportional-valve-v8',
      titleFa: 'شیر کنترلی پروپرشنال نیوماتیک V8',
      titleEn: 'Proportional Pneumatic Valve V8',
      category: 'valves',
      categoryLabelFa: 'شیرهای کنترلی',
      categoryLabelEn: 'Control Valves',
      tagFa: 'تحریک دقیق',
      tagEn: 'PNEUMATIC',
      descriptionFa: 'شیر کنترل فشار و جریان پنوماتیک با بدنه آلومینیومی سخت‌کاری شده و صفحه نمایش دیجیتال وضعیت فشار.',
      descriptionEn: 'Precision pneumatic solenoid valve with machined aluminum body and digital readout.',
      detailedOverviewFa: 'شیر پروپرشنال سری V8 با سرعت پاسخ‌دهی زیر ۵ میلی‌ثانیه برای کنترل دقیق سیلندرهای هیدرولیک و پنوماتیک در ماشین‌آلات بسته‌بندی و پرس طراحی شده است.',
      detailedOverviewEn: 'High-speed proportional valve with digital telemetry and sub-5ms response time.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt-tuaKAKHgOsCXb0FtCocA-bVTolRf7ACn4_ccVn2JtCRnnAOZHDqXzLd7oQZ_n0VqvQJb8Jpui9rmvLLvpZVyGyFTKH8v4PB5E3NPFD0Cf0LhGqA2ZxVUxXNtPPALEBSYNaaJO2x0HKtAom1zQKl3AqogoTMYtrfz0SmQgKCYx8Ivwsf4dzDKwtF82uH8tW3XDqg-kirUHlM8B6q6vGVWTBHFx2LwIfw7y2wrOUJGeS2NaL7tUF5jw',
      inStock: true,
      firmwareVersion: 'v1.8',
      isFeatured: true,
      specs: [
        { label: 'نرخ جریان عبوری', labelEn: 'Flow Rate', value: '۱,۵۰۰ لیتر در دقیقه', valueEn: '1500 l/min' },
        { label: 'محدوده فشار کاری', labelEn: 'Pressure Range', value: '۰ تا ۱۰ بار (Bar)', valueEn: '0 - 10 bar' },
        { label: 'زمان پاسخ‌دهی', labelEn: 'Response Time', value: 'کمتر از ۵ میلی‌ثانیه', valueEn: '< 5 ms' },
        { label: 'سیگنال کنترل', labelEn: 'Control Signal', value: '4-20mA یا 0-10V DC', valueEn: '4-20mA / 0-10V' },
      ],
      featuresFa: [
        'کنترل فوق‌دقیق جریان و فشار بدون نوسان',
        'طول عمر بالا با بیش از ۵۰ میلیون چرخه کاری',
        'بدنه ضدخوردگی با پوشش آنودایز سخت',
      ],
      featuresEn: [
        'Ultra-precise flow control without hysteresis',
        'Over 50 million cycles operational lifespan',
        'Hard anodized corrosion-resistant casing',
      ],
    },
    {
      id: 'smart-sensor-ind-20',
      titleFa: 'سنسور مجاورتی القایی هوشمند IND-20',
      titleEn: 'Inductive Smart Proximity Sensor IND-20',
      category: 'sensors',
      categoryLabelFa: 'سنسورهای هوشمند',
      categoryLabelEn: 'Smart Sensors',
      tagFa: 'سنجش موقعیت',
      tagEn: 'SENSOR',
      descriptionFa: 'سنسور مجاورتی استیل ضدزنگ با رینگ نمایشگر LED فیروزه‌ای و درجه حفاظتی IP68 مناسب خطوط مرطوب و غبارآلود.',
      descriptionEn: 'Advanced proximity sensor with stainless steel casing and IP68 rating.',
      detailedOverviewFa: 'سنسور IND-20 با فناوری ضد تداخل مغناطیسی، موقعیت قطعات فلزی را با دقت فوق‌العاده بدون هیچ‌گونه تماس مکانیکی تشخیص می‌دهد.',
      detailedOverviewEn: 'Rugged inductive sensor for extreme environment position sensing.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdFRnKRAClF2U4KisJPZAcPLn_7iNqU-pvq5O6Hhl7_9nKfHbkUNVWSRmGvC-o_fp7gIHTsClUjs2eRGnL3uuSjBfx1pvLLk_3eK44OxCPSQqWRS35Q-DVnyL-3MlmwJPW0xDbCc0LfIaWyeyXetGtUjJoK1hKAQwRmGYT0AxnADGJpFbxyO0Oh83_KwkEKZ-TmN6Xb0HbTZUD67JvKX23W-vyvmYIQcPmWrSsgqOj_U0yggAaBL0LOg',
      inStock: true,
      firmwareVersion: 'rev 3',
      isFeatured: true,
      specs: [
        { label: 'فاصله تشخیص', labelEn: 'Detection Range', value: '۱۵ میلی‌متر', valueEn: '15 mm' },
        { label: 'نوع خروجی', labelEn: 'Output Type', value: 'PNP / NPN قابل تنظیم', valueEn: 'PNP / NPN Selectable' },
        { label: 'درجه حفاظت محیطی', labelEn: 'Protection Rating', value: 'IP68 / IP69K ضدآب کامل', valueEn: 'IP68 / IP69K' },
        { label: 'فرکانس سوئیچینگ', labelEn: 'Switching Frequency', value: 'تا ۲,۰۰۰ هرتز', valueEn: 'Up to 2,000 Hz' },
      ],
      featuresFa: [
        'تشخیص انواع فلزات با ضریب یکسان',
        'مقاوم در برابر شستشوی اسیدی و شوینده‌های صنعتی',
        'سیگنال خروجی پایدار با نشانگر وضعیت LED ۳۶۰ درجه',
      ],
      featuresEn: [
        'Equal detection factor for all metal types',
        'Resistant to industrial chemical washdowns',
        '360-degree LED status indication ring',
      ],
    },
    {
      id: 'rugged-ethernet-sw8',
      titleFa: 'سوئیچ اترنت صنعتی مقاوم SW-800',
      titleEn: 'Rugged Industrial Ethernet Switch SW-800',
      category: 'network',
      categoryLabelFa: 'تجهیزات شبکه صنعتی',
      categoryLabelEn: 'Industrial Network',
      tagFa: 'شبکه پایدار',
      tagEn: 'NETWORK',
      descriptionFa: 'سوئیچ شبکه لایه ۲ صنعتی با ۸ پورت گیگابیتی، پشتیبانی از PoE+ و بدنه آلومینیومی هیت‌سینک بدون فن.',
      descriptionEn: 'Ruggedized industrial Ethernet switch with 8 gigabit ports and fanless heatsink.',
      detailedOverviewFa: 'طراحی شده برای پایداری ۱۰۰٪ ارتباطات شبکه در پست‌های برق، کارخانجات فولاد و محیط‌های پرنویز الکتریکی.',
      detailedOverviewEn: 'High-temperature fanless industrial switch with PoE capability.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgQ2aAoZM-OBnvWRLU2dhLppjfxH-aKrY2GFXDUMoUs9OrI0SyYuzCyANgg1EvOUhOlBORYByQGxyQOb_WSOO-LZ5tYgm5Bk5ljUIiPRgj2CaX4djnA2GO_byK3S4ei6BvNAiHa6OD2-bJUPI7uHHaBobwJl1Demg52ua431SMMVwX1_D1Ld8Wax0VeYFzQ504cin1yIiwVZovCTZcFW-HOVrRitrObOSL0DC_W4LvGvZR1okQn8b11w',
      inStock: true,
      firmwareVersion: 'v3.1.2',
      isFeatured: false,
      specs: [
        { label: 'تعداد پورت‌ها', labelEn: 'Ports', value: '۸ پورت گیگابیت RJ45 + ۲ پورت SFP فیبر', valueEn: '8x Gigabit + 2x SFP' },
        { label: 'توان خروجی PoE', labelEn: 'PoE Output', value: 'استاندارد 802.3at (۳۰ وات برای هر پورت)', valueEn: '802.3at (30W/port)' },
        { label: 'مدیریت شبکه', labelEn: 'Management', value: 'مدیریت لایه ۲ (VLAN, QoS, IGMP)', valueEn: 'L2 Managed (VLAN, QoS)' },
        { label: 'محدوده دمای کارکرد', labelEn: 'Operating Temp', value: '-۴۰°C تا +۷۵°C', valueEn: '-40°C to +75°C' },
      ],
      featuresFa: [
        'بازیابی قطعی شبکه در کمتر از ۲۰ میلی‌ثانیه (Ring Redundancy)',
        'تغذیه دوگانه Redundant با هشدار رله‌ای',
        'مقاومت در برابر تخلیه الکترواستاتیک تا ۸ کیلوولت',
      ],
      featuresEn: [
        'Fast ring redundancy recovery < 20ms',
        'Dual redundant power inputs with relay alarm',
        '8kV ESD surge protection',
      ],
    },
    {
      id: 'servo-drive-sd15',
      titleFa: 'سرو درایو و موتور دقیق SD-15',
      titleEn: 'Precision Servo Drive Unit SD-15',
      category: 'motion',
      categoryLabelFa: 'سیستم‌های حرکتی و موشن',
      categoryLabelEn: 'Motion Systems',
      tagFa: 'موشن کنترل',
      tagEn: 'MOTION',
      descriptionFa: 'درایو سروو دیجیتال با انکودر ۲۴ بیتی ابسولوت و پورت ارتباطی EtherCAT برای کنترل فوق‌دقیق گشتاور و موقعیت.',
      descriptionEn: 'High-resolution servo motor and drive unit with 24-bit absolute encoder.',
      detailedOverviewFa: 'مجموعه سرو درایو SD-15 مخصوص بازوهای رباتیک، دستگاه‌های CNC چندمحوره و ماشین‌آلات چاپ و بسته‌بندی با شتاب بالا.',
      detailedOverviewEn: 'High dynamic response servo system for CNC and multi-axis robotics.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADqqSDYWk0-rrEQ2ZCr4kC0lu-dTC7ZnwIp1J8qaN0Jslgns2wvtsjMsWR2MD05F4TiGASVdL2DylQnh5ntpmohJPYeiyH5yznFpyP0xsN3gXX3CmzHmFLctdLD1uXGzDINkSUAzqCZqePTe9OwQ4RpjiF0H0YMQ-OUEsy31lF79GkG2C9s2eqBCrEtsW6nPKyweoXcSVkXKg9iwXPcLP8SmzJNJJLxRmExW7zRplLI8xAj5-WPUATkA',
      inStock: true,
      firmwareVersion: 'v4.0',
      isFeatured: false,
      specs: [
        { label: 'توان خروجی', labelEn: 'Power Output', value: '۱.۵ کیلووات (قابل ارتقا تا ۷.۵kW)', valueEn: '1.5 kW' },
        { label: 'دقت انکودر', labelEn: 'Encoder Resolution', value: '۲۴ بیت ابسولوت (۱۶,۷۷۷,۲۱۶ پالس/دور)', valueEn: '24-bit Absolute' },
        { label: 'رابط کنترل', labelEn: 'Control Interface', value: 'EtherCAT / CANopen / Pulse-Dir', valueEn: 'EtherCAT / CANopen' },
        { label: 'پاسخ فرکانسی سرعت', labelEn: 'Frequency Response', value: 'تا ۳.۲ کیلوهرتز', valueEn: 'Up to 3.2 kHz' },
      ],
      featuresFa: [
        'فیلترهای سرکوب رزونانس مکانیکی خودکار (Auto-Notch Filter)',
        'پشتیبانی از توابع ایمنی STO (Safe Torque Off)',
        'تنظیم خودکار گین‌های کنترل با الگوریتم یادگیری آنلاین',
      ],
      featuresEn: [
        'Real-time automatic resonance suppression filters',
        'Certified Safe Torque Off (STO) function',
        'Auto-tuning with online inertia identification',
      ],
    },
  ],
  blogPosts: [
    {
      id: 'post-1',
      slug: 'plc-selection-guide-industrial-automation',
      titleFa: 'راهنمای جامع انتخاب PLC در خطوط اتوماسیون صنعتی: مقایسه سری‌های مختلف',
      titleEn: 'Comprehensive PLC Selection Guide for Industrial Automation Lines',
      summaryFa: 'بررسی فاکتورهای حیاتی در انتخاب کنترل‌کننده‌های منطقی برنامه‌پذیر (PLC) شامل توان پردازشی، افزونگی (Redundancy)، ظرفیت I/O و پروتکل‌های شبکه صنعتی.',
      summaryEn: 'Critical factors in selecting industrial PLCs including cycle times, redundancy, I/O capacity, and deterministic fieldbus protocols.',
      category: 'plc',
      categoryLabelFa: 'سیستم‌های PLC و کنترل',
      categoryLabelEn: 'PLC & Control Systems',
      tagsFa: ['اتوماسیون صنعتی', 'خرید PLC', 'راهنمای انتخاب PLC', 'کنترلر صنعتی', 'کانوکس ایران'],
      tagsEn: ['Industrial Automation', 'PLC Selection', 'Controllers', 'Convex Iran'],
      authorFa: 'مهندس محمدرضا شریفی',
      authorEn: 'Eng. M. Sharifi',
      authorRoleFa: 'مدیر ارشد مهندسی سیستم‌های کنترل کانوکس',
      authorRoleEn: 'Lead Control Systems Engineer',
      readTimeFa: '۸ دقیقه مطالعه',
      readTimeEn: '8 min read',
      publishDateFa: '۲۸ مرداد ۱۴۰۳',
      publishDateEn: 'Aug 19, 2024',
      coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
      relatedProductIds: ['series-x-plc', 'ethernet-switch-sw8'],
      metaTitleFa: 'راهنمای انتخاب PLC صنعتی | کانوکس ایران',
      metaDescFa: 'راهنمای تخصصی خرید و انتخاب PLC برای خطوط تولید و کارخانجات. مقایسه سرعت پردازش، پروتکل‌های EtherCAT و استانداردهای صنعتی.',
      isFeatured: true,
      contentFa: `
### مقدمه: چرا انتخاب صحیح PLC سرنوشت کل پروژه را تعیین می‌کند؟

کنترل‌کننده‌های منطقی برنامه‌پذیر (**PLC**) به عنوان مغز متفکر هر خط تولید و فرآیند صنعتی عمل می‌کنند. انتخاب اشتباه کنترلر می‌تواند منجر به توقف‌های ناخواسته خط (Downtime)، تاخیر در پاسخ‌دهی عملگرها و تحمیل هزینه‌های سنگین توسعه در آینده شود.

در این مقاله تخصصی از **کانوکس ایران**، مراحل مهندسی گام‌به‌گام برای انتخاب بهترین کنترلر صنعتی را بررسی می‌کنیم.

---

### ۱. محاسبه زمان سیکل و سرعت اسکن (Scan Time & Cycle Execution)

یکی از اشتباهات رایج در مهندسی اتوماسیون، عدم توجه به **زمان سیکل اجرای برنامه (Scan Time)** است. در خطوط پرسرعت مانند بسته‌بندی دارویی، ماشین‌آلات چاپ و مونتاژ رباتیک، تاخیر چند میلی‌ثانیه‌ای می‌تواند منجر به افت کیفیت محصول نهایی شود.

* **پردازنده‌های تک‌هسته‌ای سنتی:** سرعت اسکن بین ۱ الی ۱۰ میلی‌ثانیه برای ۱K دستورالعمل.
* **کنترلرهای نسل جدید (مانند سری X-PLC کانوکس):** بهره‌گیری از پردازنده‌های **Dual-Core ARM Cortex** با سرعت اجرای دستور زیر ۰.۰۵ میکروثانیه، امکان کنترل فوق‌سریع و پایدار را فراهم می‌سازند.

---

### ۲. تخمین ظرفیت ورودی/خروجی (I/O Sizing) و ضریب اطمینان ۲۰٪

یک قاعده طلایی در طراحی تابلوهای اتوماسیون وجود دارد: **همیشه حداقل ۲۰ درصد ظرفیت اضافی برای ورودی/خروجی‌ها (Reserve I/O) در نظر بگیرید.**

1. **ورودی‌های دیجیتال (DI):** کلیدها، سنسورهای مجاورتی (Proximity)، پرده‌های نوری ایمنی.
2. **خروجی‌های دیجیتال (DO):** بوبین رله‌ها، شیرهای برقی، کنتاکتورها.
3. **سیگنال‌های آنالوگ (AI / AO):** ترانسمیترهای فشار، دبی‌سنج‌ها و ترموکوپل‌های دمایی (جریان ۴-۲۰ میلی‌آمپر یا ولتاژ ۰-۱۰ ولت).

> **نکته فنی مهندسی کانوکس:** در سیستم‌های توزیع‌شده مدرن، استفاده از ماژول‌های **Remote I/O** مبتنی بر فیلدباس EtherCAT حجم سیم‌کشی تابلو را تا ۶۰٪ کاهش می‌دهد.

---

### ۳. پشتیبانی از شبکه‌ها و پروتکل‌های استاندارد صنعتی

یک PLC حرفه‌ای باید توانایی تبادل داده با تمام تجهیزات بالادستی (SCADA/MES) و پایین‌دستی (سروو درایوها، HMI و سنسورها) را داشته باشد:

* **EtherCAT:** بهترین گزینه برای موشن کنترل و همگام‌سازی فوق‌دقیق درایوها (Sub-millisecond Jitter).
* **Modbus TCP / EtherNet/IP:** استاندارد صنعتی جهانی برای اتصال به انواع سنسورها و تجهیزات جانبی.
* **پروتکل MQTT / OPC UA:** برای انتقال امن داده‌ها به داشبوردهای مانیتورینگ اینترنت اشیاء صنعتی (IIoT).

---

### ۴. ایمنی عملکردی و استانداردهای صنعتی (Functional Safety)

در صنایع حساس مانند نفت و گاز، فولاد و صنایع دارویی، رعایت استاندارد **IEC 61508** و دارا بودن سطوح اطمینان ایمنی (**SIL 2 / SIL 3**) الزامی است. کنترلرهای کانوکس با دارا بودن گواهینامه‌های معتبر اروپایی و ایزولاسیون کامل الکترومغناطیسی (EMI Shielding)، تضمین‌کننده عملکردی بدون وقفه هستند.

---

### نتیجه‌گیری و مشاوره تخصصی

انتخاب کنترلر نیازمند تحلیل دقیق نیازهای فعلی و برنامه‌های توسعه آینده خط تولید شماست. برای دریافت دیتاشیت کامل کنترلرهای **سری X-PLC کانوکس ایران** و مشاوره فنی با مهندسین سیستم‌های کنترل، می‌توانید از بخش تماس با ما یا استعلام قیمت آنلاین در سایت اقدام فرمایید.
      `,
      contentEn: `Comprehensive guide to selecting industrial PLCs for modern manufacturing lines.`,
    },
    {
      id: 'post-2',
      slug: 'proportional-valves-vs-servo-valves-differences',
      titleFa: 'مقایسه جامع شیرهای پروپرشنال هیدرولیک و شیرهای سروو در صنایع سنگین',
      titleEn: 'Comprehensive Comparison: Proportional vs Servo Hydraulic Valves',
      summaryFa: 'بررسی تفاوت‌های ساختاری، دقت کنترل، پاسخ فرکانسی و هزینه‌های نگهداری شیرهای هیدرولیک پروپرشنال و سروو در پرس‌های صنعتی و خطوط فولاد.',
      summaryEn: 'Structural differences, frequency response, hysteresis, and maintenance between proportional and servo hydraulic valves.',
      category: 'valves',
      categoryLabelFa: 'هیدرولیک و شیرهای کنترل',
      categoryLabelEn: 'Hydraulics & Control Valves',
      tagsFa: ['شیر پروپرشنال', 'شیر هیدرولیک صنعتی', 'سروو ولو', 'کانوکس ایران', 'هیدرولیک دقیق'],
      tagsEn: ['Proportional Valves', 'Hydraulic Valves', 'Servo Valves', 'Convex Iran'],
      authorFa: 'مهندس علیرضا رادمنش',
      authorEn: 'Eng. A. Radmanesh',
      authorRoleFa: 'متخصص ارشد سیستم‌های هیدرولیک کانوکس',
      authorRoleEn: 'Senior Fluid Power Specialist',
      readTimeFa: '۶ دقیقه مطالعه',
      readTimeEn: '6 min read',
      publishDateFa: '۲۲ مرداد ۱۴۰۳',
      publishDateEn: 'Aug 13, 2024',
      coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9R_qW8G-G2T_2-9aYd4zQ7iGjG-qZ9g-P9T1mP3rK1i_Z9g-P9T1mP3rK1i_Z9g-P9T1mP3rK1i_Z9g-P9T1mP3rK1i_Z9g-P9T1mP3rK',
      relatedProductIds: ['hydraulic-valve-pv40'],
      metaTitleFa: 'تفاوت شیر پروپرشنال با سروو ولو هیدرولیک | کانوکس',
      metaDescFa: 'بررسی تفاوت‌های فنی، دقت، هیسترزیس و کاربردهای صنعتی شیرهای پروپرشنال هیدرولیک کانوکس در مقایسه با شیرهای سروو سنتی.',
      isFeatured: false,
      contentFa: `
### مقدمه: نقش شیرهای کنترلی در سیستم‌های هیدرولیک مدرن

در مدارهای هیدرولیک صنعتی، کنترل پیوسته و بدون پله‌ی دبی و فشار سیال اهمیت حیاتی دارد. دو خانواده اصلی شیرها برای این منظور شامل **شیرهای پروپرشنال (Proportional Valves)** و **شیرهای سروو (Servo Valves)** هستند.

در این مقاله، تفاوت‌های عملکردی، اقتصادی و کاربردی این دو فناوری را بررسی می‌کنیم.

---

### ۱. تفاوت ساختار مکانیکی و مکانیزم تحریک

* **شیرهای سروو:** معمولاً از بوبین‌های گشتاوری (Torque Motor) و نازل-فلپر (Flapper-Nozzle) یا لوله جت (Jet Pipe) بهره می‌برند. این ساختار پاسخ فرکانسی فوق‌العاده بالایی ایجاد می‌کند اما نسبت به آلودگی روغن به شدت حساس است.
* **شیرهای پروپرشنال (مانند سری PV-40 کانوکس):** از سلونوئیدهای خطی متناسب (Proportional Solenoids) و سنسورهای موقعیت داخلی **LVDT** بهره می‌برند. این طراحی مقاومت بسیار بالاتری در برابر ذرات معلق روغن داشته و برای شرایط سخت کارخانجات ایده‌آل است.

---

### ۲. مقایسه شاخص‌های کلیدی عملکرد

| شاخص عملکردی | شیر پروپرشنال کانوکس (PV-40) | شیرهای سروو کلاسیک |
| :--- | :--- | :--- |
| **هیسترزیس (Hysteresis)** | کمتر از ۰.۲٪ با فیدبک LVDT | کمتر از ۰.۱٪ |
| **حساسیت به آلودگی روغن** | کلاس NAS 8 الی NAS 9 (مقاوم) | کلاس NAS 5 الی NAS 6 (بسیار حساس) |
| **هزینه تعمیر و کالیبراسیون** | بسیار اقتصادی با برد دیجیتال داخلی | گران‌قیمت و نیازمند تجهیزات آزمایشگاهی |
| **کنترل‌پذیری دیجیتال** | پشتیبانی از CANopen / ورودی ۴-۲۰mA | اغلب سیگنال جریانی آنالوگ میلی‌آمپر پایین |

---

### ۳. جمع‌بندی: کدام شیر برای کاربری شما مناسب‌تر است؟

اگر خط تولید شما نیازمند قابلیت اطمینان بالا، پایداری مداوم در محیط‌های پرگردوغبار و هزینه نگهداری پایین است (مانند پرس‌های فرم‌دهی، خطوط ریخته‌گری، و ماشین‌آلات تزریق پلاستیک)، **شیرهای هیدرولیک پروپرشنال مجهز به درایور دیجیتال کانوکس** بهترین توازن بین دقت، دوام و قیمت را به ارمغان می‌آورند.
      `,
      contentEn: `Technical comparison between proportional hydraulic valves and servo valves.`,
    },
    {
      id: 'post-3',
      slug: 'ethercat-vs-profinet-industrial-ethernet-comparison',
      titleFa: 'مقایسه شبکه‌های صنعتی اترنت: تفاوت EtherCAT با PROFINET در خطوط هوشمند',
      titleEn: 'Industrial Ethernet Comparison: EtherCAT vs PROFINET',
      summaryFa: 'تحلیل جامع پروتکل‌های اترنت صنعتی بلادرنگ (Real-Time Industrial Ethernet)، مقایسه جیتر، پهنای باند و توپولوژی شبکه در کارخانه‌های نسل چهارم.',
      summaryEn: 'Comprehensive breakdown of real-time industrial Ethernet protocols, bandwidth efficiency, jitter, and multi-axis synchronization.',
      category: 'network',
      categoryLabelFa: 'شبکه‌های صنعتی و IIoT',
      categoryLabelEn: 'Industrial Networks & IIoT',
      tagsFa: ['اترنت صنعتی', 'EtherCAT', 'PROFINET', 'شبکه صنعتی', 'سوئیچ صنعتی کانوکس'],
      tagsEn: ['Industrial Ethernet', 'EtherCAT', 'PROFINET', 'Convex Iran'],
      authorFa: 'دکتر آرش نوبخت',
      authorEn: 'Dr. A. Nobakht',
      authorRoleFa: 'مشاور ارشد شبکه‌های صنعتی کانوکس',
      authorRoleEn: 'Industrial Networking Consultant',
      readTimeFa: '۷ دقیقه مطالعه',
      readTimeEn: '7 min read',
      publishDateFa: '۱۵ مرداد ۱۴۰۳',
      publishDateEn: 'Aug 6, 2024',
      coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgQ2aAoZM-OBnvWRLU2dhLppjfxH-aKrY2GFXDUMoUs9OrI0SyYuzCyANgg1EvOUhOlBORYByQGxyQOb_WSOO-LZ5tYgm5Bk5ljUIiPRgj2CaX4djnA2GO_byK3S4ei6BvNAiHa6OD2-bJUPI7uHHaBobwJl1Demg52ua431SMMVwX1_D1Ld8Wax0VeYFzQ504cin1yIiwVZovCTZcFW-HOVrRitrObOSL0DC_W4LvGvZR1okQn8b11w',
      relatedProductIds: ['ethernet-switch-sw8', 'servo-drive-sd15'],
      metaTitleFa: 'مقایسه شبکه صنعتی EtherCAT با PROFINET | کانوکس ایران',
      metaDescFa: 'بررسی تفاوت‌های فنی پروتکل EtherCAT و PROFINET برای اتوماسیون کارخانجات و موشن کنترل، به همراه راهنمای انتخاب سوئیچ صنعتی مناسب.',
      isFeatured: false,
      contentFa: `
### مقدمه: مهاجرت از فیلدباس‌های سنتی به اترنت صنعتی بلادرنگ

در دهه‌های گذشته پروتکل‌هایی مانند Modbus RTU و PROFIBUS DP ستون فقرات اتوماسیون بودند، اما با افزایش حجم داده‌های سنسورها و نیاز به هماهنگی میکرونوثانیه‌ای درایوها، استانداردهای **Industrial Ethernet** جایگزین آنها شدند.

در این مقاله دو غول اترنت صنعتی یعنی **EtherCAT** و **PROFINET IRT** را مقایسه می‌کنیم.

---

### ۱. نحوه پردازش فریم داده در شبکه

* **مکانیزم EtherCAT (Processing on the Fly):** فریم اترنت از گره اول وارد شده و بدون توقف کامل از داخل سخت‌افزار ASIC هر اسلیو عبور می‌کند. داده‌ها در حین عبور خوانده و نوشته می‌شوند و فریم در انتهای حلقه به مستر بازمی‌گردد. این روش حداقل تاخیر ممکن (زیر ۱۰۰ میکروثانیه برای ۱۰۰ محور) را ارائه می‌دهد.
* **مکانیزم PROFINET:** از ساختار سوئیچینگ و بافرهای استاندارد مبتنی بر پیام‌رسانی اترنت استفاده می‌کند. برای ارتباطات فوق‌سریع نیازمند سخت‌افزار اختصاصی **PROFINET IRT** است.

---

### ۲. چه زمانی از کدام پروتکل استفاده کنیم؟

1. **موشن کنترل و رباتیک دقیق:** پروتکل EtherCAT به دلیل جیتر فوق‌العاده پایین (کمتر از ۱ میکروثانیه) پادشاه بلامنازع کنترل حرکت و سرو درایوهاست.
2. **اتوماسیون فرآیندی و خطوط کارخانه‌ای بزرگ:** پروتکل PROFINET به همراه سوئیچ‌های صنعتی مقاوم کانوکس برای کارخانجات خودرو و صنایع فولاد با هزاران نقطه کنترلی انتخاب بسیار محبوبی است.
      `,
      contentEn: `Analysis of EtherCAT vs PROFINET for smart factories.`,
    },
    {
      id: 'post-4',
      slug: 'servo-drive-motion-control-tuning-guide',
      titleFa: 'راهنمای عملی تیونینگ و پایدارسازی سروو درایوهای صنعتی در بارهای نوسانی سنگین',
      titleEn: 'Practical Industrial Servo Drive Tuning & Oscillation Suppression Guide',
      summaryFa: 'بررسی روش‌های تنظیم گین‌های موقعیت، سرعت و فیلترهای ناچ (Notch Filters) برای حذف رزونانس مکانیکی در سروو سیستم‌های پرسرعت کانوکس ایران.',
      summaryEn: 'Comprehensive engineering guide on tuning PI velocity loops, observer algorithms, and notch filters for heavy mechanical inertia loads.',
      category: 'plc',
      categoryLabelFa: 'سیستم‌های PLC و کنترل',
      categoryLabelEn: 'Motion & Servo Systems',
      tagsFa: ['سروو درایو کانوکس', 'تیونینگ سروو موتور', 'موشن کنترل صنعتی', 'فیلتر ناچ', 'کنترل حلقه بسته'],
      tagsEn: ['Servo Drive', 'Auto-Tuning', 'Motion Control', 'Convex Iran', 'Closed-Loop'],
      authorFa: 'مهندس فرشید داوودی',
      authorEn: 'Eng. F. Davoodi',
      authorRoleFa: 'سرپرست واحد موشن کنترل و درایوهای پیشرفته کانوکس',
      authorRoleEn: 'Head of Advanced Motion Control',
      readTimeFa: '۹ دقیقه مطالعه',
      readTimeEn: '9 min read',
      publishDateFa: '۳۰ مرداد ۱۴۰۳',
      publishDateEn: 'Aug 21, 2024',
      coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
      relatedProductIds: ['servo-drive-sd15', 'series-x-plc'],
      metaTitleFa: 'آموزش تیونینگ سروو درایو صنعتی و رفع لرزش | کانوکس',
      metaDescFa: 'راهنمای گام‌به‌گام تیونینگ سروو درایوهای صنعتی سری SD-15 کانوکس ایران، تنظیم فیلترهای حذف رزونانس و کاهش خطای موقعیت در اینرسی‌های نامتعادل.',
      isFeatured: true,
      contentFa: `
### مقدمه: چالش نوسان و لرزش مکانیکی در موشن کنترل

در خطوط مونتاژ رباتیک، دستگاه‌های CNC چندمحوره و ماشین‌آلات بسته‌بندی پرسرعت، رسیدن به **بالاترین دقت موقعیت (Positioning Accuracy)** در کمترین زمان ته‌نشینی (**Settling Time**) هدف اصلی مهندسین کنترل است.

با این حال، عدم تطابق اینرسی بار با روتور موتور (**Inertia Mismatch Ratio**) و لقی‌های مکانیکی کوپلینگ‌ها اغلب موجب بروز نوسانات فرکانس بالا، لرزش شفت و خطای تعقیب مسیر می‌شود.

در این مقاله تخصصی از بخش مهندسی **کانوکس ایران**، استراتژی‌های گام‌به‌گام کالیبراسیون و تیونینگ کنترل حلقه‌بسته را مرور می‌کنیم.

---

### ۱. ساختار حلقه‌های سه‌گانه کنترل (Cascade Control Architecture)

یک سروو درایو مدرن مانند **Convex Series SD-15** از سه حلقه کنترلی آبشاری تو‌در‌تو استفاده می‌کند:

* **حلقه جریان / گشتاور (Current Loop):** سریع‌ترین حلقه با فرکانس نمونه‌برداری **۳۲ کیلوهرتز** جهت کنترل مستقیم میدان برداری (FOC).
* **حلقه سرعت (Velocity Loop):** با کنترل‌کننده تناسبی-انتگرالی (PI) و ناظر اغتشاش (Disturbance Observer).
* **حلقه موقعیت (Position Loop):** وظیفه صفر کردن خطای تعقیب مسیر پالسی یا شبکه‌ای EtherCAT.

---

### ۲. جدول عیب‌یابی و تنظیم پارامترهای کنترلر

| علامت و رفتار مکانیکی محور | علت محتمل | اقدام اصلاحی در درایو SD-15 کانوکس |
| :--- | :--- | :--- |
| **سوت کشیدن و لرزش فرکانس بالا در حالت سکون** | گین تناسبی سرعت ($K_v$) بسیار بالاست | فعال‌سازی فیلتر ناچ اتوماتیک (Auto Notch Filter) یا کاهش گین $K_v$ |
| **اورشوت شدید و عبور از نقطه توقف** | گین انتگرال سرعت ($T_i$) کم است یا اینرسی اشتباه تعریف شده | استفاده از الگوریتم Auto-Tuning با تخمین آنلاین ممان اینرسی |
| **تاخیر در حرکت و خطای بالای تعقیب مسیر** | گین پیش‌خور موقعیت (Feed-forward) غیرفعال است | تنظیم پارامتر Velocity Feedforward بین ۸۰٪ تا ۹۵٪ |
| **افت گشتاور در سرعت‌های بالا** | عدم فعال بودن تضعیف میدان | فعال‌سازی مد Field Weakening در کنترل برداری |

---

### ۳. نحوه فعال‌سازی فیلترهای ناچ تطبیقی (Adaptive Notch Filters)

سیستم‌های انتقال قدرت مکانیکی (تسمه تایم، بال‌اسکرو و گیربکس‌های خورشیدی) دارای فرکانس تشدید طبیعی هستند. سروو درایو **SD-15 کانوکس** مجهز به **۴ فیلتر ناچ سخت‌افزاری بلادرنگ** است:

1. درایو در کسری از ثانیه با تحلیل تبدیل فوریه سریع (FFT) فرکانس ارتعاش را شناسایی می‌کند.
2. عمق و پهنای باند فیلتر ناچ متناسب با نقطه رزونانس (بین ۵۰ هرتز تا ۵۰۰۰ هرتز) تنظیم می‌گردد.
3. نوسان مکانیکی بدون کاهش صلبیت و بدون کند شدن پاسخ دینامیکی سیستم حذف می‌شود.

> **توصیه استاندارد کانوکس:** نسبت اینرسی بار به اینرسی روتور موتور ($J_L / J_M$) را در کاربری‌های دینامیک بالا کمتر از ۱۰ به ۱ نگه دارید تا از پایداری حرارتی و دوام سیم‌پیچ اطمینان حاصل شود.

---

### ۴. ایمنی عملکردی: استاندارد STO (Safe Torque Off)

در درایوهای صنعتی معتبر، ایمنی اپراتور در اولویت اول قرار دارد. سروو درایوهای کانوکس دارای گواهی **SIL 3 / Ple** با ورودی‌های سخت‌افزاری دوکاناله STO هستند که در شرایط اضطراری، پالس‌های PWM گیت IGBT را بدون قطع تغذیه اصلی ایزوله می‌نمایند.

---

### ۵. نتیجه‌گیری و انتخاب پکیج موشن کنترل

ترکیب سروو درایوهای هوشمند **SD-15** به همراه کنترلرهای مرکزی **Series X-PLC کانوکس** و بستر ارتباطی **EtherCAT**، راه‌حلی بدون خطا برای پیچیده‌ترین پروژه‌های رباتیک و ماشین‌سازی خطوط صنعتی در سراسر کشور است.
      `,
      contentEn: `Comprehensive tuning, notch filter configuration, and vibration suppression engineering guide for high-dynamic industrial servo drives.`,
    },
  ],
};

