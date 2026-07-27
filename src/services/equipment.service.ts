import * as equipmentApi from '../api/equipment';

// Thin wrapper around src/api/equipment.ts. Components must go through this
// service layer rather than importing src/api directly.
export const equipmentService = {
  getEquipment: equipmentApi.getEquipment,
  getEquipmentItem: equipmentApi.getEquipmentItem,
  createEquipment: equipmentApi.createEquipment,
  updateEquipment: equipmentApi.updateEquipment,
  deleteEquipment: equipmentApi.deleteEquipment,
};
