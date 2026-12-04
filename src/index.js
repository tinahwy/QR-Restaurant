import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import QRCodeGenerator from "./QRCodeGenerator";
import KitchenPage from "./kitchen/KitchenPage";
import OrderSuccess from "./orders/OrderSuccess";
import Management from "./management/managementPage";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);


const isQRPage = window.location.pathname === "/qr";

//Kitchen page
const isKitchenPage = window.location.pathname === "/kitchen";

//OrderSuccess page
const isOrderSuccess = window.location.pathname === "/OrderSuccess";


//Management page
const isManagement = window.location.pathname === "/Management";

root.render(
  <StrictMode>
    {isQRPage ? (<QRCodeGenerator />) : 
    isKitchenPage? (<KitchenPage />) :
    isOrderSuccess? (<OrderSuccess />) :
    isManagement? (<Management/>) :
    
    
    
    
    (<App />)}

  </StrictMode>
);
