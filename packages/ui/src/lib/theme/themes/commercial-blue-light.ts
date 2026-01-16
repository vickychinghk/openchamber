import type { Theme } from '@/types/theme';

export const commercialBlueLightTheme: Theme = {
  metadata: {
    id: 'commercial-blue-light',
    name: 'Commercial Blue',
    description: 'A modern, professional light theme for SaaS applications',
    author: 'Antigravity',
    version: '1.0.0',
    variant: 'light',
    tags: ['light', 'modern', 'clean', 'blue']
  },

  colors: {
    primary: {
      base: '#1D4ED8',
      hover: '#1E40AF',
      active: '#1E3A8A',
      foreground: '#FFFFFF',
      muted: '#DBEAFE',
      emphasis: '#2563EB'
    },

    surface: {
      background: '#FFFFFF',
      foreground: '#0F172A',
      muted: '#F8FAFC',
      mutedForeground: '#64748B',
      elevated: '#FFFFFF',
      elevatedForeground: '#0F172A',
      overlay: '#0F172A0A',
      subtle: '#F1F5F9'
    },

    interactive: {
      border: '#E2E8F0',
      borderHover: '#CBD5E1',
      borderFocus: '#1D4ED8',
      selection: '#1D4ED81A',
      selectionForeground: '#0F172A',
      focus: '#1D4ED8',
      focusRing: '#1D4ED833',
      cursor: '#1D4ED8',
      hover: '#F1F5F9',
      active: '#E2E8F0'
    },

    status: {
      error: '#EF4444',
      errorForeground: '#FFFFFF',
      errorBackground: '#FEF2F2',
      errorBorder: '#FECACA',

      warning: '#F59E0B',
      warningForeground: '#FFFFFF',
      warningBackground: '#FFFBEB',
      warningBorder: '#FDE68A',

      success: '#10B981',
      successForeground: '#FFFFFF',
      successBackground: '#ECFDF5',
      successBorder: '#A7F3D0',

      info: '#3B82F6',
      infoForeground: '#FFFFFF',
      infoBackground: '#EFF6FF',
      infoBorder: '#BFDBFE'
    },

    syntax: {
      base: {
        background: '#FFFFFF',
        foreground: '#0F172A',
        comment: '#94A3B8',
        keyword: '#A855F7',
        string: '#059669',
        number: '#D97706',
        function: '#1D4ED8',
        variable: '#0F172A',
        type: '#C026D3',
        operator: '#64748B'
      },

      tokens: {
        commentDoc: '#94A3B8',
        stringEscape: '#D97706',
        keywordImport: '#A855F7',
        storageModifier: '#1D4ED8',
        functionCall: '#1D4ED8',
        method: '#1D4ED8',
        variableProperty: '#0F172A',
        variableOther: '#0F172A',
        variableGlobal: '#0F172A',
        variableLocal: '#0F172A',
        parameter: '#0F172A',
        constant: '#D946EF',
        class: '#D97706',
        className: '#D97706',
        interface: '#D97706',
        struct: '#D97706',
        enum: '#D97706',
        typeParameter: '#D97706',
        namespace: '#D97706',
        module: '#A855F7',
        tag: '#1D4ED8',
        jsxTag: '#1D4ED8',
        tagAttribute: '#A855F7',
        tagAttributeValue: '#059669',
        boolean: '#D97706',
        decorator: '#D97706',
        label: '#A855F7',
        punctuation: '#64748B',
        macro: '#1D4ED8',
        preprocessor: '#A855F7',
        regex: '#059669',
        url: '#1D4ED8',
        key: '#A855F7',
        exception: '#EF4444'
      },

      highlights: {
        diffAdded: '#10B981',
        diffAddedBackground: '#ECFDF5',
        diffRemoved: '#EF4444',
        diffRemovedBackground: '#FEF2F2',
        diffModified: '#3B82F6',
        diffModifiedBackground: '#EFF6FF',
        lineNumber: '#CBD5E1',
        lineNumberActive: '#0F172A'
      }
    },

    markdown: {
      heading1: '#0F172A',
      heading2: '#0F172A',
      heading3: '#0F172A',
      heading4: '#0F172A',
      link: '#1D4ED8',
      linkHover: '#1E40AF',
      inlineCode: '#059669',
      inlineCodeBackground: '#F1F5F9',
      blockquote: '#64748B',
      blockquoteBorder: '#E2E8F0',
      listMarker: '#64748B'
    },

    chat: {
      userMessage: '#0F172A',
      userMessageBackground: '#F1F5F9',
      assistantMessage: '#0F172A',
      assistantMessageBackground: '#FFFFFF',
      timestamp: '#94A3B8',
      divider: '#E2E8F0'
    },

    tools: {
      background: '#F8FAFC',
      border: '#E2E8F0',
      headerHover: '#F1F5F9',
      icon: '#64748B',
      title: '#0F172A',
      description: '#64748B',

      edit: {
        added: '#10B981',
        addedBackground: '#ECFDF5',
        removed: '#EF4444',
        removedBackground: '#FEF2F2',
        lineNumber: '#CBD5E1'
      }
    }
  },

  config: {
    fonts: {
      sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", "IBM Plex Mono", Menlo, Monaco, Consolas, "Courier New", monospace',
      heading: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    },

    radius: {
      none: '0',
      sm: '0.125rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      full: '9999px'
    },

    transitions: {
      fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
      normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
      slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }
};
