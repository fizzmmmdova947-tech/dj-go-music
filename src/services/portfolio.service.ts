import * as portfolioApi from '../api/portfolio';

// Thin wrapper around src/api/portfolio.ts. Components must go through this
// service layer rather than importing src/api directly.
export const portfolioService = {
  getVideos: portfolioApi.getVideos,
  getVideo: portfolioApi.getVideo,
  createVideo: portfolioApi.createVideo,
  updateVideo: portfolioApi.updateVideo,
  deleteVideo: portfolioApi.deleteVideo,
};
