import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DiningForm from './pages/DiningForm';
import RewardResult from './pages/RewardResult';
import AccountForm from './pages/AccountForm';
import AccountList from './pages/AccountList';           // 👈 nouveau
import AccountDetail from './pages/AccountDetail';       // 👈 nouveau
import BeneficiaryForm from './pages/BeneficiaryForm';
import RestaurantForm from './pages/RestaurantForm';
import RestaurantList from './pages/RestaurantList';     // 👈 nouveau

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Dining & Rewards */}
          <Route path="dining" element={<DiningForm />} />
          <Route path="rewards/:id" element={<RewardResult />} />

          {/* Accounts */}
          <Route path="accounts" element={<AccountList />} />          {/* 👈 nouveau */}
          <Route path="accounts/new" element={<AccountForm />} />
          <Route path="accounts/:accountNumber" element={<AccountDetail />} /> {/* 👈 nouveau */}

          {/* Beneficiaries */}
          <Route path="beneficiaries" element={<BeneficiaryForm />} />

          {/* Restaurants */}
          <Route path="restaurants" element={<RestaurantList />} />    {/* 👈 nouveau */}
          <Route path="restaurants/new" element={<RestaurantForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;