export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  startingPrice: number;
  durationHours?: number;
  popular?: boolean;
  category?: string;
  features: string[];
  gifts?: string[];
  notIncluded?: string[];
  idealFor: string;
  sortOrder?: number;
}

export type CreatePackagePayload = Omit<PackageItem, 'id'>;
export type UpdatePackagePayload = Partial<CreatePackagePayload>;
