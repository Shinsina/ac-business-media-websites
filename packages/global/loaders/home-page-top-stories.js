const { websiteScheduledContent } = require('@mindful-web/web-common/block-loaders');
const defaultFragment = require('../graphql/fragments/home-page-top-stories');

const loadTopStoryContent = async (apolloClient, params = {}) => {
  const defaults = {
    limit: 1,
    sectionAlias: 'home/top-story',
    requiresImage: true,
    queryFragment: defaultFragment,
  };

  return websiteScheduledContent(apolloClient, {
    ...defaults,
    ...params,
  });
};

const loadFeaturedContent = async (apolloClient, params = {}) => {
  const defaults = {
    limit: 2,
    sectionAlias: 'home/featured',
    requiresImage: true,
    queryFragment: defaultFragment,
  };
  return websiteScheduledContent(apolloClient, {
    ...defaults,
    ...params,
  });
};

const loadRecommendedContent = async (apolloClient, params = {}) => {
  const defaults = {
    limit: 4,
    requiresImage: true,
    queryFragment: defaultFragment,
  };
  if (!params.sectionAlias) return { nodes: [] };
  return websiteScheduledContent(apolloClient, {
    ...defaults,
    ...params,
  });
};

const loadLatestContent = async (apolloClient, params = {}) => {
  const defaults = {
    limit: 8,
    queryFragment: defaultFragment,
  };
  return websiteScheduledContent(apolloClient, {
    ...defaults,
    ...params,
  });
};

module.exports = async (apolloClient, {
  topStoryParams,
  featuredParams,
  recommendedParams,
  latestParams,
} = {}) => {
  let topStory = await loadTopStoryContent(apolloClient);
  let topStoryIds = topStory.nodes.map((node) => node.id);
  // If no content is found for home/top-story repull for
  // a single featured story with the featued alias
  if (topStoryIds.length === 0) {
    topStory = await loadFeaturedContent(apolloClient, {
      ...topStoryParams,
    });
    topStoryIds = topStory.nodes.map((node) => node.id);
  }

  const featured = await loadFeaturedContent(apolloClient, {
    ...featuredParams,
    excludeContentIds: topStoryIds,
  });
  const featuredIds = featured.nodes.map((node) => node.id);

  const recommended = await loadRecommendedContent(apolloClient, {
    ...recommendedParams,
    excludeContentIds: [...topStoryIds, ...featuredIds],
  });

  const recommendedIds = recommended.nodes.map((node) => node.id);

  const latest = await loadLatestContent(apolloClient, {
    ...latestParams,
    excludeContentIds: [...topStoryIds, ...featuredIds, ...recommendedIds],
  });
  const latestIds = featured.nodes.map((node) => node.id);

  const ids = [...topStoryIds, ...featuredIds, ...recommendedIds, ...latestIds,];
  return {
    topStory,
    featured,
    recommended,
    latest,
    ids,
  };
};
