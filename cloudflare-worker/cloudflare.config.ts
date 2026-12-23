// Cloudflare Workers project configuration (for `cf` CLI)
export default {
  name: "pos",
  main: "./src/worker.js",
  compatibility_date: "2026-12-23",
  observability: {
    enabled: true,
    traces: {
      enabled: true,
    },
  },
  assets: {
    directory: "./public",
    binding: "ASSETS",
  },
  d1_databases: [
    {
      binding: "DB",
      database_name: "pos_db",
      database_id: "821949aa-4381-4315-a638-ef945174c05b",
    },
  ],
};
