export type Language = 'fa' | 'en';

export type PageView = 'home' | 'catalog' | 'product-detail' | 'about' | 'contact' | 'blog' | 'blog-post' | 'admin' | 'domain-guide';

export interface BlogPost {
  id: string;
  slug: string;
  titleFa: string;
  titleEn: string;
  summaryFa: string;
  summaryEn: string;
  contentFa: string;
  contentEn: string;
  category: 'plc' | 'sensors' | 'valves' | 'network' | 'standards' | 'maintenance';
  categoryLabelFa: string;
  categoryLabelEn: string;
  tagsFa: string[];
  tagsEn: string[];
  authorFa: string;
  authorEn: string;
  authorRoleFa: string;
  authorRoleEn: string;
  readTimeFa: string;
  readTimeEn: string;
  publishDateFa: string;
  publishDateEn: string;
  coverImage: string;
  relatedProductIds?: string[];
  metaTitleFa?: string;
  metaDescFa?: string;
  isFeatured?: boolean;
}

export interface ProductSpec {
  label: string;
  labelEn: string;
  value: string;
  valueEn: string;
}

export interface Product {
  id: string;
  titleFa: string;
  titleEn: string;
  category: 'plc' | 'valves' | 'sensors' | 'network' | 'motion';
  categoryLabelFa: string;
  categoryLabelEn: string;
  tagFa: string;
  tagEn: string;
  descriptionFa: string;
  descriptionEn: string;
  detailedOverviewFa?: string;
  detailedOverviewEn?: string;
  image: string;
  specs: ProductSpec[];
  featuresFa: string[];
  featuresEn: string[];
  inStock: boolean;
  firmwareVersion?: string;
  isFeatured?: boolean;
}

export interface CapabilityItem {
  id: string;
  number: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  iconName: string;
}

export interface StandardCert {
  id: string;
  title: string;
  subtitleFa: string;
  subtitleEn: string;
  icon: string;
}

export interface ContactInfo {
  companyNameFa: string;
  companyNameEn: string;
  sloganFa: string;
  sloganEn: string;
  addressFa: string;
  addressEn: string;
  postalCode: string;
  phoneEngineering: string;
  phoneSales: string;
  phoneSupport: string;
  emailHq: string;
  emailSales: string;
  emailSupport: string;
  whatsappNumber: string;
  instagramHandle?: string;
  instagramUrl?: string;
  baleChannel?: string;
  baleUrl?: string;
  workingHoursFa: string;
  workingHoursEn: string;
  tehranLocationNameFa: string;
  tehranLocationNameEn: string;
}

export interface InquiryItem {
  id: string;
  createdAt: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  inquiryType: string;
  productId?: string;
  specifications: string;
  status: 'new' | 'in-review' | 'responded';
}

export interface SiteContent {
  contactInfo: ContactInfo;
  hero: {
    badgeFa: string;
    badgeEn: string;
    titleFa: string;
    titleEn: string;
    subtitleFa: string;
    subtitleEn: string;
    stat1Value: string;
    stat1LabelFa: string;
    stat1LabelEn: string;
    stat2Value: string;
    stat2LabelFa: string;
    stat2LabelEn: string;
  };
  about: {
    heroTitleFa: string;
    heroTitleEn: string;
    heroDescFa: string;
    heroDescEn: string;
    missionTitleFa: string;
    missionTitleEn: string;
    missionTextFa: string;
    missionTextEn: string;
    activeInstallations: string;
    visionYear: string;
    visionTitleFa: string;
    visionTitleEn: string;
    visionTextFa: string;
    visionTextEn: string;
  };
  capabilities: CapabilityItem[];
  standards: StandardCert[];
  products: Product[];
  blogPosts: BlogPost[];
}
