// composables/useGraph.js
import { ref } from 'vue';
import { DataSet, Network } from 'vis-network/standalone';

export const useGraph = (networkContainer, visConfig) => {
  const nodes = new DataSet();
  const edges = new DataSet();
  const network = ref(null);

  // Colors every node and edge, highlighting the given ones
  const paint = (nodeIds = [], edgeIds = []) => {
    nodes.update(
      nodes.map((node) => ({
        id: node.id,
        color: visConfig.getNodeColor(node, nodeIds.includes(node.id)),
        font: visConfig.getNodeFont(node),
      })),
    );
    edges.update(
      edges.map((edge) => ({
        id: edge.id,
        color: visConfig.getEdgeColor(edgeIds.includes(edge.id)),
      })),
    );
  };

  const createGraph = (data, options) => {
    if (!networkContainer.value) return;

    network.value?.destroy();
    paint();
    network.value = new Network(networkContainer.value, data, options);
  };

  const clearHighlights = () => paint();

  const manageHighlight = (locale) => {
    network.value.on("click", function (params) {
      const [id] = params.nodes;
      if (id === undefined) return clearHighlights();
      paint(
        network.value.getConnectedNodes(id),
        network.value.getConnectedEdges(id),
      );
    });

    network.value.on("dragStart", function () {
      clearHighlights();
    });

    network.value.on('doubleClick', function (params) {
      if (params.nodes.length > 0) {
        const clickedNodeId = params.nodes[0];
        const node = nodes.get(clickedNodeId);
        let link = '';
        const origin = window.location.origin;
        if (node.type === 'tag') {
          const lang = locale.value.split('-')[0];
          const tagValue = lang === 'pt'
            ? (node.tagPt || node.tag || node.tagEn)
            : (node.tagEn || node.tag || node.tagPt);

          if (tagValue) {
            link = `${origin}/${locale.value}/blog?tag=${tagValue}`;
          }
        } else if (node.type === 'blog') {
          link = `${origin}/${locale.value}/blog`;
        } else if (node.path) {
          link = `${origin}${node.path}`;
        }

        if (link) {
          window.open(link, '_target');
        }
      }
    });
  };

  return {
    nodes,
    edges,
    network,
    createGraph,
    clearHighlights,
    manageHighlight,
  };
};
