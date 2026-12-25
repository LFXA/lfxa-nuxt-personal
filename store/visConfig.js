// store/visConfigStore.js
import { reactive } from 'vue';

export const useVisConfigStore = () => {
  const colorMode = useColorMode();

  const state = reactive({
    getThemeColors() {
      const isDark = colorMode.value === 'dark';
      return isDark
        ? {
            background: '#334155',
            border: '#94a3b8',
            font: '#f8fafc',
            highlight: '#0e7490',
            hover: '#1d4ed8',
            page: '#0d2438',
            dot: '#38bdf8',
            dotHighlight: '#fbbf24',
            edge: '#8296b0',
            edgeHighlight: '#fbbf24',
          }
        : {
            background: '#e5e7eb',
            border: '#9ca3af',
            font: '#1f2937',
            highlight: '#007acc',
            hover: '#93c5fd',
            page: '#f1f5f9',
            dot: '#e5e7eb',
            dotHighlight: '#007acc',
            edge: '#9ca3af',
            edgeHighlight: '#007acc',
          };
    },

    // Dots have no text inside, so they can use brighter colors than boxes
    getNodeColor(node, highlighted = false) {
      const theme = this.getThemeColors();
      const isDot = node.shape === 'dot';
      const highlight = {
        background: isDot ? theme.dotHighlight : theme.highlight,
        border: '#3b82f6',
      };
      if (highlighted) return { ...highlight, highlight, hover: highlight };
      return {
        background: isDot ? theme.dot : theme.background,
        border: theme.border,
        highlight,
        hover: {
          background: isDot ? theme.dotHighlight : theme.hover,
          border: '#3b82f6',
        },
      };
    },

    // Dot labels sit on the page, so an outline keeps lines from crossing them
    getNodeFont(node) {
      const { page } = this.getThemeColors();
      return { strokeWidth: node.shape === 'dot' ? 6 : 0, strokeColor: page };
    },

    getEdgeColor(highlighted = false) {
      const { edge, edgeHighlight } = this.getThemeColors();
      return {
        color: highlighted ? edgeHighlight : edge,
        highlight: edgeHighlight,
        hover: edgeHighlight,
      };
    },

    getOptions() {
      const theme = this.getThemeColors();
      return {
        nodes: {
          shape: 'box',
          shapeProperties: {
            borderRadius: 48,
          },
          size: 15,
          margin: 10,
          font: {
            size: 22,
            color: theme.font,
          },
        },
        edges: {
          width: 2,
          color: this.getEdgeColor(),
        },
        interaction: {
          hover: true,
          navigationButtons: true,
          keyboard: true,
          multiselect: true,
        },
        physics: {
          enabled: true,
          stabilization: true,
        },
      };
    },
  });

  return state;
};
