package com.example.bookings.controller;


import com.example.bookings.entity.Booking;
import com.example.bookings.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@CrossOrigin

public class BookingController {

    @Autowired
    public BookingService bookingService;

    @PostMapping(path = "bookings")
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }
    //get all the bookings as a list
    @GetMapping(path = "bookings")
    public List<Booking> getBookingList(){
        return bookingService.getBookingList();
    }
    @PatchMapping(path = "bookings/{id}")
    public Booking updateBookingStatusById(@PathVariable int id, @RequestBody Booking booking) {
        return bookingService.updateBookingStatusById(id, booking);
    }
    //Delete method to delete booking by their id
    @DeleteMapping(path = "bookings/{id}")
    public void deleteBookingById(@PathVariable int id){
        bookingService.deleteBookingById(id);
    }

    // Get all Bookings by car ID
    @GetMapping(path = "bookings", params = "car_id")
    public List<Booking> getBookingsByCarId(@RequestParam int car_id) {
        return bookingService.getBookingsByCarId(car_id);
    }

    //Get all bookings by Number of days
    @GetMapping(path ="bookings", params = "no_of_days")
    public List<Booking> getBookingByDays(@RequestParam int no_of_days){
        return bookingService.getBookingByDays(no_of_days);
    }

    //Get all bookings by booking status
    @GetMapping(path = "bookings", params = "status")
    public List<Booking> getBookingByStatus(@RequestParam String status){
        return bookingService.getBookingByStatus(status);
    }

    //Get all bookings by starting date
    @GetMapping(path = "bookings", params = "starting_date")
    public List<Booking> getBookingByDate(@RequestParam LocalDate starting_date){
        return bookingService.getBookingByDate(starting_date);
    }
}
