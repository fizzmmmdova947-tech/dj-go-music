// The Laravel API stores the equipment image as an uploaded file. The admin
// UI only collects a name + image; category/description/specs/iconName are
// populated with server-side defaults and are not editable from the panel.
export interface CreateEquipmentPayload {
  name: string;
  image: File;
}

export type UpdateEquipmentPayload = Partial<Omit<CreateEquipmentPayload, 'image'>> & { image?: File };
