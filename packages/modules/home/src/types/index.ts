export interface JobListing {
  id: string;
  title: string;
  category: string;
  location: string;
  type: string;
  urgent: boolean;
  description: string;
  requirements: string[];
  startDate: string;
}

export interface TrustBadge {
  icon: string;
  titleKey: string;
  descKey: string;
}

export interface ServiceItem {
  icon: string;
  titleKey: string;
  descKey: string;
}

export interface StatItem {
  numKey: string;
  labelKey: string;
}
