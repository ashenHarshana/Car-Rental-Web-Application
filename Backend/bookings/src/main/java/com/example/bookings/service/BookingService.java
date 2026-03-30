package com.example.bookings.service;


import com.example.bookings.entity.Booking;
import com.example.bookings.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.time.LocalDate;
import java.util.List;
import java.util.Optional;


@Service
public class BookingService {

    @Autowired
    public BookingRepository bookingRepository;
    //create a new booking
    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    //get booking details
    public List<Booking> getBookingList() {
        return bookingRepository.findAll();
    }


    public Booking updateBookingStatusById(int id, Booking booking) {
        Optional<Booking> existingBooking = bookingRepository.findById(id);

        if (existingBooking.isPresent()) {
            Booking updatedBooking = existingBooking.get();
            updatedBooking.setStatus(booking.getStatus()); // Only update the status
            bookingRepository.save(updatedBooking);
            return updatedBooking;
        }
        return booking; // Return the input booking if not found
    }


    //Delete booking by ID
    public void deleteBookingById(int id) {
        bookingRepository.deleteById(id);
    }

    //Get booking by car id
    public List<Booking> getBookingsByCarId(int car_id) {
        return bookingRepository.findBookingByCarId(car_id);
    }

    //get booking by number of days
    public List<Booking> getBookingByDays(int no_of_days){
        return bookingRepository.findBookingByDays(no_of_days);
    }
    //get booking by starting date
    public List<Booking> getBookingByDate(LocalDate starting_date){
        return bookingRepository.findBookingByDate(starting_date);
    }

    //get booking by status
    public List<Booking> getBookingByStatus(String status){
        return bookingRepository.findBookingByStatus(status);
    }



}