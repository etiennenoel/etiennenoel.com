export interface FlagshipAppCard {
  id: 'cartoweather' | 'phare' | 'lisette' | 'webai' | 'noel';
  group: 'public' | 'private';
  name: string;
  route: string;
  statusLabel: string;
  statusTone: 'emerald' | 'amber';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageSurfaceBg?: string;
  imageObjectTop?: boolean;
  domainLabel: string;
  externalUrl?: string;
  externalLabel?: string;
  metaLeftLabel: string;
  metaLeftValue: string;
  metaRightLabel: string;
  metaRightValue: string;
  ctaLabel: string;
}
