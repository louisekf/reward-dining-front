import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DiningForm from './pages/DiningForm';
import RewardResult from './pages/RewardResult';
import AccountForm from './pages/AccountForm';
import BeneficiaryForm from './pages/BeneficiaryForm';
import RestaurantForm from './pages/RestaurantForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dining" element={<DiningForm />} />
          <Route path="rewards/:id" element={<RewardResult />} />
          <Route path="accounts/new" element={<AccountForm />} />
          <Route path="beneficiaries" element={<BeneficiaryForm />} />
          <Route path="restaurants/new" element={<RestaurantForm />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
