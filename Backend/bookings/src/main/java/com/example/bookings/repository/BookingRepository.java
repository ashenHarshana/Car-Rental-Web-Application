package com.example.bookings.repository;

import com.example.bookings.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {

    //JPQL for get list of bookings for a car id
    @Query("select b from Booking b where b.car_id =?1")
    public List<Booking> findBookingByCarId(int car_id);

    //JPQL for get list of bookings by number of dates
    @Query("select b from Booking b where b.no_of_days =?1")
    public List<Booking> findBookingByDays(int no_of_days);

    //JPQL for get list of bookings by status
    @Query("select b from Booking b where b.status =?1")
    public List<Booking> findBookingByStatus(String status);

    //JPQL for get list of bookings by starting_date
    @Query("select b from Booking b where b.starting_date =?1")
    public List<Booking> findBookingByDate(LocalDate starting_date);

}
