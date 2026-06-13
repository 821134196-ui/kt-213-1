import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import LoginPage from "@/pages/LoginPage";

// 客户端布局和页面
import CustomerLayout from "@/components/layout/CustomerLayout";
import CustomerHome from "@/pages/customer/Home";
import StyleDetail from "@/pages/customer/StyleDetail";
import NewOrder from "@/pages/customer/NewOrder";
import OrderList from "@/pages/customer/OrderList";
import OrderDetail from "@/pages/customer/OrderDetail";
import FittingBooking from "@/pages/customer/FittingBooking";
import AftersalePage from "@/pages/customer/AftersalePage";

// 量体师端布局和页面
import TailorLayout from "@/components/layout/TailorLayout";
import TailorDashboard from "@/pages/tailor/Dashboard";
import MeasurementForm from "@/pages/tailor/MeasurementForm";
import HistoryCompare from "@/pages/tailor/HistoryCompare";
import PatternList from "@/pages/tailor/PatternList";
import PatternDetail from "@/pages/tailor/PatternDetail";

// 工厂端布局和页面
import FactoryLayout from "@/components/layout/FactoryLayout";
import KanbanBoard from "@/pages/factory/KanbanBoard";
import WorkOrderDetail from "@/pages/factory/WorkOrderDetail";
import FabricList from "@/pages/factory/FabricList";
import FabricDetail from "@/pages/factory/FabricDetail";
import DeliveryList from "@/pages/factory/DeliveryList";
import DeliveryDetail from "@/pages/factory/DeliveryDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />

        {/* 客户下单端路由 */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<CustomerHome />} />
          <Route path="style/:id" element={<StyleDetail />} />
          <Route path="order/new" element={<NewOrder />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="order/:id" element={<OrderDetail />} />
          <Route path="fitting/:id" element={<FittingBooking />} />
          <Route path="aftersale/:id" element={<AftersalePage />} />
        </Route>

        {/* 量体师端路由 */}
        <Route path="/tailor" element={<TailorLayout />}>
          <Route index element={<TailorDashboard />} />
          <Route path="measurement" element={<MeasurementForm />} />
          <Route path="measurement/:orderId" element={<MeasurementForm />} />
          <Route path="history" element={<HistoryCompare />} />
          <Route path="history/:customerId" element={<HistoryCompare />} />
          <Route path="patterns" element={<PatternList />} />
          <Route path="patterns/:id" element={<PatternDetail />} />
        </Route>

        {/* 工厂工单端路由 */}
        <Route path="/factory" element={<FactoryLayout />}>
          <Route index element={<KanbanBoard />} />
          <Route path="kanban" element={<KanbanBoard />} />
          <Route path="workorder/:id" element={<WorkOrderDetail />} />
          <Route path="fabrics" element={<FabricList />} />
          <Route path="fabric/:id" element={<FabricDetail />} />
          <Route path="delivery" element={<DeliveryList />} />
          <Route path="delivery/:orderId" element={<DeliveryDetail />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
