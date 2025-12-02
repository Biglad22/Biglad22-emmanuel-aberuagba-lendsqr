import { faBahai, faBriefcase, faBuildingColumns, faChartColumn, faCircleDollarToSlot, faClipboard, faCoins, faHandHoldingDollar, faHandshake, faLeftRight, faPiggyBank, faSackDollar, faScroll, faSliders, faUserCheck, faUserGear, faUserGroup, faUsers, faUserXmark } from "@fortawesome/free-solid-svg-icons";

export const sidebarLinksData: {
  header: string;
  links: {
    to?: string;
    title: string;
    icon?: any;
  }[];
}[] = [
  {
    header: "Customers",
    links: [
      { title: "Users", to: "/users", icon:faUserGroup},
      { title: "Guarantors", to: "/guarantors", icon:faUsers },
      { title: "Loans", to: "/loans", icon: faSackDollar },
      { title: "Decision Models", to: "/decision-models", icon:faHandshake },
      { title: "Savings", to: "/savings", icon:faPiggyBank },
      { title: "Loan Requests", to: "/loan-requests", icon: faHandHoldingDollar },
      { title: "Whitelist", to: "/whitelist", icon: faUserCheck },
      { title: "Karma", to: "/karma", icon: faUserXmark }
    ]
  },
  {
    header: "Businesses",
    links: [
      { title: "Organization", to: "/organization", icon:faBriefcase },
      { title: "Loan Products", to: "/loan-products", icon: faHandHoldingDollar },
      { title: "Savings Products", to: "/savings-products", icon:faBuildingColumns },
      { title: "Fees and Charges", to: "/fees-charges", icon:faCoins},
      { title: "Transactions", to: "/transactions", icon:faLeftRight },
      { title: "Services", to: "/services", icon:faBahai },
      { title: "Service Account", to: "/service-account", icon : faUserGear },
      { title: "Settlements", to: "/settlements", icon:faScroll },
      { title: "Reports", to: "/reports", icon:faChartColumn }
    ]
  },
  {
    header: "Settings",
    links: [
      { title: "Preferences", to: "/preferences", icon:faSliders },
      { title: "Fees and Pricing", to: "/pricing", icon:faCircleDollarToSlot },
      { title: "Audit Log", to: "/audit-log", icon:faClipboard }
    ]
  }
];
