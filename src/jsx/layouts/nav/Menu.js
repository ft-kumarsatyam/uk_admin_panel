// (DSO)
export const SubAdminMenuList = [
  //Dashboard
  // {
  //   title: "Dashboard",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-home"></i>,
  // },

  {
    title: "Manage Registration",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-users" />,
    content: [
      {
        title: "Institution List",
        to: "Organization",
      },
      {
        title: "Individual  List",
        to: "Individual",
      },
    ],
  },

  {
    title: "Manage Verification",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-suitcase" />,
    content: [
      {
        title: "Institution  Verification List",
        to: "verified-insitute-user",
      },
      {
        title: "Individual Verification List",
        to: "verified-individual-user",
      },
    ],
  },
  {
    title: "Scheme Management",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-map-marker" />,
    content: [
      {
        title: "Applications List",
        to: process.env.REACT_APP_SCHEME_MANAGEMENT_URL,
      },
    ],
  },
];

export const AdminMenuList = [
  ...SubAdminMenuList,
  {
    title: "Notification Management",
    to: "communication",
    iconStyle: <i class="bi bi-bell-fill"></i>,
    content: [
      {
        title: "Communication",
        to: "communication/communication-list",
      },
      {
        title: "Website Notification",
        to: "communication/website-notification-list",
      },
    ],
  },
  {
    title: "Event Management",
    to: "event/event-calendar",
    iconStyle: <i class="bi bi-calendar-event-fill"></i>,
    content: [
      {
        title: "Event",
        to: "event/event-calendar",
      },
    ],
  },
  {
    title: "Grievance Management",
    to: "communication",
    iconStyle: <i class="bi bi-chat-fill"></i>,
    content: [
      {
        title: "Grievance Management",
        to: "grievance-management",
      },
    ],
  },
  {
    title: "Manage DSO",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-users" />,
    content: [
      {
        title: "Create DSO",
        to: "manage-dso",
      },
      // {
      //   title: "Individual  List",
      //   to: "Individual",
      // },
    ],
  },
  {
    title: "Venue Infra",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-building" />,
    content: [
      {
        title: "Venue List",
        to:
          process.env.REACT_APP_VENUE_INFRA_URL || "https://venue.khelouk.in/",
      },
      // {
      //   title: "Individual  List",
      //   to: "Individual",
      // },
    ],
  },
  {
    title: "Inventory Management",
    classsChange: "mm-collapse",
    iconStyle: <i className="fas fa-building" />,
    content: [
      {
        title: "Inventory List",
        to:
          process.env.REACT_APP_INVENTORY_MANAGEMENT_URL ||
          "https://staging-inventory.khelouk.in/",
      },
    ],
  },
];

export const UserMenuList = [
  //Dashboard
  // {
  //   title: "Dashboard",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-home"></i>,
  // },
  {
    title: "Grievance Management",
    classsChange: "mm-collapse",
    iconStyle: <i class="bi bi-ticket-perforated-fill"></i>,
    content: [
      {
        title: "Tickets",
        to: "user-grievance-management",
      },
      {
        title: "Notifications",
        to: "user-grievance-management",
      },
    ],
  },
  {
    title: "Schemes & Scholarship",
    to: "grant-scheme",
    classsChange: "mm-collapse",
    // iconStyle: <i class="fas fa-star"></i>,
  },
  {
    title: "Inventory Management",
    classsChange: "mm-collapse",
    iconStyle: <i className="fas fa-building" />,
    content: [
      {
        title: "Inventory List",
        to:
          process.env.REACT_APP_INVENTORY_MANAGEMENT_URL ||
          "https://staging-inventory.khelouk.in/",
      },
    ],
  },
  
];

export const VenueManagerList = [
  //Dashboard
  // {
  //   title: "Dashboard",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-home"></i>,
  // },

  {
    title: "Dashboard",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-users" />,
    content: [
      {
        title: "Venue Manager",
        to: "venue-manager",
      },
    ],
  },
  {
    title: "Booking",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-suitcase" />,
    content: [
      {
        title: "Booking List",
        to: "booking-list",
      },
    ],
  },
];

export const SubAdminMenuListWithInv = [
  //Dashboard
  // {
  //   title: "Dashboard",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-home"></i>,
  // },

  {
    title: "Manage Registration",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-users" />,
    content: [
      {
        title: "Institution List",
        to: "Organization",
      },
      {
        title: "Individual  List",
        to: "Individual",
      },
    ],
  },

  {
    title: "Manage Verification",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-suitcase" />,
    content: [
      {
        title: "Institution  Verification List",
        to: "verified-insitute-user",
      },
      {
        title: "Individual Verification List",
        to: "verified-individual-user",
      },
    ],
  },
  // {
  //   title: "Scheme Management", 
  //   classsChange: "mm-collapse",
  //   // update:"New",
  //   iconStyle: <i className="fas fa-map-marker" />,
  //   content: [
  //     {
  //       title: "Applications List",
  //       to: process.env.REACT_APP_SCHEME_MANAGEMENT_URL,
  //     },
  //   ],
  // },
  {
    title: "Inventory Management",
    classsChange: "mm-collapse",
    iconStyle: <i className="fas fa-building" />,
    content: [
      {
        title: "Inventory List",
        to:
          process.env.REACT_APP_INVENTORY_MANAGEMENT_URL ||
          "https://staging-inventory.khelouk.in/",
      },
    ],
  },
  {
    title: "Notification Management",
    to: "communication",
    iconStyle: <i class="bi bi-bell-fill"></i>,
    content: [
      {
        title: "Communication",
        to: "communication/communication-list",
      },
      {
        title: "Website Notification",
        to: "communication/website-notification-list",
      },
    ],
  },
];


export const CommunityMenuList = [
  //Dashboard
  // {
  //   title: "Dashboard",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-home"></i>,
  // },

  {
    title: "Manage Registration",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-users" />,
    content: [
      {
        title: "Institution List",
        to: "Organization",
      },
      {
        title: "Individual  List",
        to: "Individual",
      },
    ],
  },

  {
    title: "Manage Verification",
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-suitcase" />,
    content: [
      {
        title: "Institution  Verification List",
        to: "verified-insitute-user",
      },
      {
        title: "Individual Verification List",
        to: "verified-individual-user",
      },
    ],
  },
  {
    title: "Scheme Management", 
    classsChange: "mm-collapse",
    // update:"New",
    iconStyle: <i className="fas fa-map-marker" />,
    content: [
      {
        title: "Applications List",
        to: process.env.REACT_APP_SCHEME_MANAGEMENT_URL,
      },
    ],
  },
  // {
  //   title: "Inventory Management",
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fas fa-building" />,
  //   content: [
  //     {
  //       title: "Inventory List",
  //       to:
  //         process.env.REACT_APP_INVENTORY_MANAGEMENT_URL ||
  //         "https://staging-inventory.khelouk.in/",
  //     },
  //   ],
  // },
];
