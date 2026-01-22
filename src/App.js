import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TableList from "./pages/Tables/TableList";
import TableForm from "./pages/Tables/TableForm";
import ManageUsers from "./pages/Users/ManageUsers";
import ManageOrders from "./pages/orders/ManageOrders";
import AddUser from "./pages/Users/AddUser";
import EditUser from "./pages/Users/EditUser";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout/Layout";
import OrderItems from "./pages/orders/OrderItems";
import OrderList from "./pages/orders/OrderList";
import AddOrder from "./pages/orders/AddOrders";
import OrderItemsList from "./pages/orders/OrderItemsList";
import MenuCategoryList from "./pages/MenuCategories/MenuCategoryList";
import MenuCategoryForm from "./pages/MenuCategories/MenuCategoryForm";
import MenuItemList from "./pages/MenuItems/MenuItemList";
import MenuItemForm from "./pages/MenuItems/MenuItemForm";
import { AuthProvider } from "./context/AuthContext";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tables" element={<TableList />} />
            <Route path="/tables/new" element={<TableForm />} />
            <Route path="/tables/edit/:id" element={<TableForm />} />
            <Route path="/users" element={<ManageUsers />} />
            <Route path="/users/new" element={<AddUser />} />
            <Route path="/users/edit/:id" element={<EditUser />} />
            <Route path="/orders" element={<OrderList />} />
            <Route path="/orders/new" element={<AddOrder />} />
            <Route path="/orders/:id/items" element={<OrderItems />} />
            <Route path="/order-items" element={<OrderItemsList />} />

            {/* Menu Management Routes */}
            <Route path="/menu-categories" element={<MenuCategoryList />} />
            <Route path="/menu-categories/new" element={<MenuCategoryForm />} />
            <Route path="/menu-categories/edit/:id" element={<MenuCategoryForm />} />
            <Route path="/menu-items" element={<MenuItemList />} />
            <Route path="/menu-items/new" element={<MenuItemForm />} />
            <Route path="/menu-items/edit/:id" element={<MenuItemForm />} />


          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
