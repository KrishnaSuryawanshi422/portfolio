import SalesPerformanceDashboardImg from "../assets/Sales Performance Dashboard.jpeg";
import CustomerChurnAnalysisDashboardImg from "../assets/Customer Churn Analysis Dashboard.jpeg";


export const projects = [
  {
    id: "Sales Performance Dashboard",
    image: SalesPerformanceDashboardImg,
    title: "Sales Performance Dashboard",
    shortDesc: "A dashboard for visualizing and analyzing sales performance metrics.",
    fullDesc: "The Sales Performance Dashboard provides a comprehensive view of sales data, enabling managers to track key performance indicators and make data-driven decisions.",
    responsibilities: [
      "Collected, cleaned, and transformed sales data using Excel, SQL, and Power Query.",
      "Built an interactive Power BI dashboard with KPI cards, charts, slicers, and drill-through features.",
      "Created DAX measures to calculate Total Sales, Profit, Profit Margin, Average Sales, and Sales Growth.",
      "Analyzed regional and product-wise performance to identify sales trends and business opportunities.",
      "Designed an intuitive dashboard layout to help stakeholders monitor business performance efficiently."
    ],
    tech: ["Power BI", "SQL", "Excel", "Power Query", "DAX", "Data Visualization", "Business Intelligence"],
    live: "https://your-site.vercel.app",
    github: "https://github.com/yourname/portfolio",
  },

  {
    id: "Customer Churn Analysis Dashboard",
    image: CustomerChurnAnalysisDashboardImg,
    title: "Customer Churn Analysis Dashboard",
    shortDesc: "A dashboard for analyzing and visualizing customer churn metrics.",
    fullDesc:
      "The Customer Churn Analysis Dashboard provides insights into customer retention patterns, helping businesses identify at-risk customers and implement targeted retention strategies.",
    responsibilities: [
      "Collected, cleaned, and transformed customer data using Excel, SQL, and Power Query.",
      "Built an interactive Power BI dashboard with KPI cards, charts, slicers, and drill-through features.",
      "Created DAX measures to calculate Churn Rate, Customer Lifetime Value, and Retention Rate.",
      "Analyzed customer behavior and segmentation to identify factors contributing to churn.",
      "Designed an intuitive dashboard layout to help stakeholders monitor customer retention metrics efficiently."
    ],
    tech: ["Power BI", "SQL", "Excel", "Power Query", "DAX", "Data Visualization", "Business Intelligence"],
    live: "https://your-site.vercel.app",
    github: "https://github.com/yourname/portfolio",
  },

];
