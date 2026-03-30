import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import User from './User';
import Cars from './Car'; // Make sure CarList component is named correctly
import CarForm from './CarForm';
import Signup from './Signup';
import ForgotPassword from './forgot-password';
import Booking from './Booking';
import CreateBooking from './CreateBooking';
import Payment from './Payment';
import BookingList from './BookingList';
import SearchBar from './SearchBar';
import UserProfile from './UserProfile';
import PaymentHistory from './PaymentHistory';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<User />} />  {/* ✅ Login page should be at "/" */}
        <Route path="/Signup" element={<Signup />} />  {/* ✅ Signup page */}
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path="/CarList" element={<Cars />} /> {/* ✅ Fix incorrect route path */}
        <Route path='/CarForm' element={<CarForm/>}/>
        <Route path="/CarForm/:id" element={<CarForm />} />  {/* For updating existing cars */}
        <Route path='/Booking' element={<Booking/>}/>
        <Route path='/CreateBooking' element={<CreateBooking/>}/>
        <Route path='/BookingList' element={<BookingList/>}/>
        <Route path='/Payment' element={<Payment/>}/>
        <Route path='/SearchBar' element={<SearchBar/>}/>
        <Route path='/UserProfile' element={<UserProfile/>}/>
        <Route path='/PaymentHistory' element={<PaymentHistory/>}/>

      </Routes>
    </Router>
  );
}

export default App;
