export const mockData = {
  stats: [
    { title: "Critical Severity", count: 86, change: "+2%", trend: "increase than yesterday" },
    { title: "High Severity", count: 16, change: "+0.9%", trend: "increase than yesterday" },
    { title: "Medium Severity", count: 26, change: "-0.9%", trend: "decrease than yesterday" },
    { title: "Low Severity", count: 16, change: "+0.9%", trend: "increase than yesterday" },
  ],
  consoleLogs: [
  "[09:00:00] Starting reconnaissance phase...",
  "[09:01:12] Target is online. Scanning open ports.",
  "[09:02:35] Port 80 detected - Apache httpd 2.4.65",
  "[09:03:50] Login page discovered.",
  "[09:05:10] IDOR vulnerability suspected via X-UserId header."
],

  scans: [
    {
      id: 1,
      name: "Web App Servers",
      type: "Greybox",
      target: "helpdesk.democorp.com",
      status: "Completed",
      progress: 100,

      startedAt: "Nov 22, 09:00 AM",
      credentials: "2 Active",
      files: "Control.pdf",
      checklists: "40/350",

      consoleLogs: [
        "[09:00:00] Starting reconnaissance phase...",
        "[09:01:12] Target is online. Scanning open ports.",
        "[09:02:35] Port 80 detected - Apache httpd 2.4.65",
        "[09:03:50] Login page discovered.",
        "[09:05:10] IDOR vulnerability suspected via X-UserId header."
      ],

      vulnerabilities: {
        critical: 12,
        high: 23,
        medium: 18,
        low: 4,
      },

      lastScan: "4d ago",
    },

    {
      id: 2,
      name: "IoT Devices",
      type: "Blackbox",
      target: "iot.network.local",
      status: "Failed",
      progress: 10,

      startedAt: "Nov 20, 02:30 PM",
      credentials: "1 Active",
      files: "iot-scope.pdf",
      checklists: "12/120",

      consoleLogs: [
        "[09:00:00] Starting reconnaissance phase...",
        "[09:01:12] Target is online. Scanning open ports.",
        "[09:02:35] Port 80 detected - Apache httpd 2.4.65",
      ],

      vulnerabilities: {
        critical: 5,
        high: 8,
        medium: 3,
        low: 1,
      },

      lastScan: "3d ago",
    },

    {
      id: 3,
      name: "Internal APIs",
      type: "Greybox",
      target: "api.internal.app",
      status: "Scheduled",
      progress: 0,

      startedAt: "Nov 25, 10:00 AM",
      credentials: "0 Active",
      files: "api-docs.pdf",
      checklists: "0/200",

      consoleLogs: [
        "[09:02:35] Port 80 detected - Apache httpd 2.4.65",
        "[09:03:50] Login page discovered.",
      ],

      vulnerabilities: {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
      },

      lastScan: "Scheduled",
    },
  ],
};