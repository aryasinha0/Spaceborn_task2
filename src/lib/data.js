export const departments = [
  {
    id: "kernel",
    name: "Kernel",
    code: "ENG",
    color: "purple",
    description:
      "Core engineering systems, architecture and platform specifications.",
    documentCount: 34,
    updated: "Aug 10, 2026",
    lead: "Robert Anderson"
  },
  {
    id: "control-logic",
    name: "Control Logic",
    code: "SYS",
    color: "green",
    description:
      "Control systems, automation and spacecraft logic documentation.",
    documentCount: 19,
    updated: "Aug 9, 2026",
    lead: "Sarah Williams"
  },
  {
    id: "fsm",
    name: "FSM",
    code: "ENG",
    color: "orange",
    description:
      "Finite state machines, transitions and system behavior.",
    documentCount: 28,
    updated: "Aug 9, 2026",
    lead: "Michael Brown"
  },
  {
    id: "sensor-stack",
    name: "Sensor & Stack",
    code: "ADS",
    color: "violet",
    description:
      "Sensors, telemetry, data acquisition and hardware stack.",
    documentCount: 42,
    updated: "Aug 10, 2026",
    lead: "Emily Davis"
  },
  {
    id: "robotics",
    name: "Robotics & Simulation",
    code: "ADS",
    color: "yellow",
    description:
      "Robotics, simulations and autonomous mission systems.",
    documentCount: 31,
    updated: "Aug 8, 2026",
    lead: "Daniel Wilson"
  }
];

export const documents = [
  {
    id: "DOC-001",
    title: "MIO Calibration Specification",
    department: "Sensor & Stack",
    departmentId: "sensor-stack",
    type: "Specification",
    status: "Approved",
    version: "v2.4",
    updated: "Aug 10, 2026",
    author: "Emily Davis",
    size: "2.4 MB",
    description:
      "Technical specification describing MIO sensor calibration procedures and validation requirements."
  },
  {
    id: "DOC-002",
    title: "Kernel Architecture Overview",
    department: "Kernel",
    departmentId: "kernel",
    type: "Architecture",
    status: "Approved",
    version: "v3.1",
    updated: "Aug 9, 2026",
    author: "Robert Anderson",
    size: "4.1 MB",
    description:
      "Overview of the Spaceborn Kernel architecture, modules and communication boundaries."
  },
  {
    id: "DOC-003",
    title: "FSM State Transition Rules",
    department: "FSM",
    departmentId: "fsm",
    type: "Specification",
    status: "Review",
    version: "v1.8",
    updated: "Aug 9, 2026",
    author: "Michael Brown",
    size: "1.8 MB",
    description:
      "Rules governing state transitions for spacecraft operational modes."
  },
  {
    id: "DOC-004",
    title: "Control Logic Interface",
    department: "Control Logic",
    departmentId: "control-logic",
    type: "Interface",
    status: "Approved",
    version: "v2.0",
    updated: "Aug 8, 2026",
    author: "Sarah Williams",
    size: "3.2 MB",
    description:
      "Interface contract between control logic services and mission hardware."
  },
  {
    id: "DOC-005",
    title: "Robotics Simulation Protocol",
    department: "Robotics & Simulation",
    departmentId: "robotics",
    type: "Protocol",
    status: "Draft",
    version: "v0.9",
    updated: "Aug 8, 2026",
    author: "Daniel Wilson",
    size: "5.6 MB",
    description:
      "Simulation protocol for autonomous robotic operations."
  },
  {
    id: "DOC-006",
    title: "Telemetry Data Standard",
    department: "Sensor & Stack",
    departmentId: "sensor-stack",
    type: "Standard",
    status: "Approved",
    version: "v4.2",
    updated: "Aug 7, 2026",
    author: "Emily Davis",
    size: "2.9 MB",
    description:
      "Standard format for spacecraft telemetry and sensor data."
  },
  {
    id: "DOC-007",
    title: "Kernel Error Handling",
    department: "Kernel",
    departmentId: "kernel",
    type: "Technical",
    status: "Review",
    version: "v1.5",
    updated: "Aug 6, 2026",
    author: "Robert Anderson",
    size: "1.3 MB",
    description:
      "Error handling and recovery procedures for core kernel components."
  }
];

export const users = [
  {
    id: 1,
    name: "John Smith",
    email: "admin@spaceborn.com",
    role: "Administrator",
    department: "Core Systems",
    status: "Active",
    lastLogin: "Today, 10:42 AM"
  },
  {
    id: 2,
    name: "Robert Anderson",
    email: "robert@spaceborn.com",
    role: "Department Lead",
    department: "Kernel",
    status: "Active",
    lastLogin: "Today, 09:15 AM"
  },
  {
    id: 3,
    name: "Sarah Williams",
    email: "sarah@spaceborn.com",
    role: "Department Lead",
    department: "Control Logic",
    status: "Active",
    lastLogin: "Yesterday"
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@spaceborn.com",
    role: "Engineer",
    department: "Sensor & Stack",
    status: "Active",
    lastLogin: "Today, 08:52 AM"
  },
  {
    id: 5,
    name: "Michael Brown",
    email: "michael@spaceborn.com",
    role: "Engineer",
    department: "FSM",
    status: "Inactive",
    lastLogin: "Aug 4, 2026"
  }
];

export const dashboardStats = [
  {
    label: "Total Documents",
    value: "154",
    change: "+12 this month",
    icon: "▤"
  },
  {
    label: "Departments",
    value: "5",
    change: "All systems active",
    icon: "▥"
  },
  {
    label: "Pending Review",
    value: "8",
    change: "3 require attention",
    icon: "◷"
  },
  {
    label: "Active Users",
    value: "42",
    change: "+4 this month",
    icon: "♙"
  }
];

export const activity = [
  {
    title: "MIO Calibration Specification",
    department: "Sensor & Stack",
    action: "Updated",
    date: "Aug 10, 2026",
    status: "approved"
  },
  {
    title: "Kernel Architecture Overview",
    department: "Kernel",
    action: "Updated",
    date: "Aug 9, 2026",
    status: "approved"
  },
  {
    title: "FSM State Transition Rules",
    department: "FSM",
    action: "Updated",
    date: "Aug 9, 2026",
    status: "review"
  },
  {
    title: "Control Logic Interface",
    department: "Control Logic",
    action: "Updated",
    date: "Aug 8, 2026",
    status: "approved"
  },
  {
    title: "Robotics Simulation Protocol",
    department: "Robotics & Simulation",
    action: "Created",
    date: "Aug 8, 2026",
    status: "draft"
  }
];