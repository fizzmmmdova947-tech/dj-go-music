import * as packagesApi from '../api/packages';

// Thin wrapper around src/api/packages.ts. Components must go through this
// service layer rather than importing src/api directly.
export const packageService = {
  getPackages: packagesApi.getPackages,
  getPackage: packagesApi.getPackage,
  createPackage: packagesApi.createPackage,
  updatePackage: packagesApi.updatePackage,
  deletePackage: packagesApi.deletePackage,
};
