/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    extend: {
      colors: {
        // Surfaces
        page: "var(--surface-page)",
        card: "var(--surface-primary)",
        subtle: "var(--surface-secondary)",
        muted: "var(--surface-muted)",
        neutral: "var(--surface-neutral)",
        disabled: "var(--surface-disabled)",

        status: {
          success: "var(--surface-status-success)",
          warning: "var(--surface-status-warning)",
          error: "var(--surface-status-error)",
          info: "var(--surface-status-info)",
          neutral: "var(--surface-status-neutral)",
        },

        alert: {
          success: "var(--surface-alert-success)",
          warning: "var(--surface-alert-warning)",
          error: "var(--surface-alert-error)",
          info: "var(--surface-alert-info)",
        },

        input: {
          DEFAULT: "var(--surface-input-field)", // bg-input
          disabled: "var(--surface-input-disabled)", // bg-input-disabled
        },

        table: {
          header: "var(--surface-table-header)",
          zebra: "var(--surface-table-alt-rows)",
        },

        // Buttons
        button: {
          DEFAULT: "var(--surface-button-primary)",
          hover: "var(--surface-button-primary-hover)",
          disabled: "var(--surface-button-disabled)",

          secondary: "var(--surface-button-secondary)",
          "secondary-hover": "var(--surface-button-secondary-hover)",

          success: "var(--surface-button-success)",
          "success-hover": "var(--surface-button-success-hover)",

          destructive: "var(--surface-button-destructive)",
          "destructive-hover": "var(--surface-button-destructive-hover)",
        },

        // Text
        heading: "var(--text-headings)",
        body: "var(--text-body)",
        secondary: "var(--text-secondary)",
        placeholder: "var(--text-placeholder)",

        action: "var(--text-action)",
        "action-hover": "var(--text-action-hover)",

        "on-button": "var(--text-on-button)",
        "on-button-secondary": "var(--text-on-button-secondary)",
        "on-button-disabled": "var(--text-on-button-disabled)",

        "on-status": {
          success: "var(--text-on-status-success)",
          warning: "var(--text-on-status-warning)",
          error: "var(--text-on-status-error)",
          info: "var(--text-on-status-info)",
          neutral: "var(--text-on-status-neutral)",
        },

        // Icons (use with fill-*)
        icon: {
          DEFAULT: "var(--icon-primary)",
          secondary: "var(--icon-secondary)",
          muted: "var(--icon-muted)",
          disabled: "var(--icon-disabled)",
          action: "var(--icon-action)",
          success: "var(--icon-success)",
          warning: "var(--icon-warning)",
          error: "var(--icon-error)",
          info: "var(--icon-info)",
        },

        // Borders (avoid "border-border-*" by using flat names)
        "border-default": "var(--border-primary)",
        "border-divider": "var(--border-divider)",
        "border-input": "var(--border-input)",
        "border-disabled": "var(--border-disabled)",
        "border-action": "var(--border-action)",
        "border-action-hover": "var(--border-action-hover)",
        "border-action-focus": "var(--border-action-focus)",
        "border-danger": "var(--border-action-error)",

        "border-status": {
          success: "var(--border-status-success)",
          warning: "var(--border-status-warning)",
          error: "var(--border-status-error)",
          info: "var(--border-status-info)",
          neutral: "var(--border-status-neutral)",
        },
        brand: {
          gray: {
            50: "#F6F6F6",
            100: "#E7E7E7",
            200: "#D1D1D1",
            300: "#B0B0B0",
            400: "#888888",
            500: "#6D6D6D",
            600: "#5D5D5D",
            700: "#4D4D4D",
            800: "#454545",
            900: "#3D3D3D",
            950: "#262626",
          },
          blue: {
            50: "#F2F8FD",
            100: "#E3EFFB",
            200: "#C1E0F6",
            300: "#8AC6EF",
            400: "#62B4E7",
            500: "258FD2",
            600: "#1771B2",
            700: "#145B90",
            800: "#144D78",
            900: "#164164",
            950: "#0F2A42",
            1000: "#0B1D2D",
          },
          teal: {
            50: "#ECFEFF",
            100: "#D0F8FD",
            200: "#A7EFFA",
            300: "#6BE2F5",
            400: "#27CBE9",
            500: "#0BAECF",
            600: "#0C8BAE",
            700: "#11708D",
            800: "#175B73",
            900: "#184C61",
            950: "#0B394D",
            1000: "#082835",
          },
          purple: {
            50: "#F3F2FE",
            100: "#E6E4FD",
            200: "#CDC8FB",
            300: "#B4ADF8",
            400: "#9B92F6",
            500: "#8276F4",
            600: "#685FC3",
            700: "#4E4792",
            800: "#342F62",
            900: "#1A1831",
          },
          yellow: {
            50: "#FFFFE7",
            100: "#FEFFC1",
            200: "#FFFC86",
            300: "#FFF241",
            400: "#FFE30D",
            500: "#FFD400",
            600: "#D19C00",
            700: "#A66F02",
            800: "#89560A",
            900: "#74470F",
            950: "#442504",
          },
          green: {
            50: "#E8F8F3",
            100: "#CFF1E6",
            200: "#9FE3CD",
            300: "#70D5B3",
            400: "#40C79A",
            500: "#10B981",
            600: "#0D9467",
            700: "#0A6F4D",
            800: "#064A34",
            900: "#03251A",
          },
          red: {
            50: "#FCEAEA",
            100: "#F8D4D4",
            200: "#F1A8A8",
            300: "#EA7D7D",
            400: "#E35151",
            500: "#DC2626",
            600: "#B01E1E",
            700: "#841717",
            800: "#580F0F",
            900: "#2C0808",
          },
        },
      },
    },
  },
  plugins: [],
};
