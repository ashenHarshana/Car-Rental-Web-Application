package com.example.cars.repository;



import com.example.cars.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Integer> {


    //JPQL for search car by brand
    @Query("select c from Car c where c.brand =?1")
    public List<Car> searchCarByBrand(String brand);

    //JPQL for search car by model
    @Query("select c from Car c where c.model =?1")
    public List<Car> searchCarByModel(String model);

    //JPQL for search car by availability
    @Query("select c from Car c where c.availability =?1")
    public List<Car> searchCarByAvailability(boolean availability);

    //JPQL for search car by price
    @Query("select c from Car c where c.price =?1")
    public List<Car> searchCarByPrice(double price);

    //JPQL query to search car by brand, model, price, availability
    @Query("select c from Car c where c.brand =?1 and c.model =?2 and c.availability =?3 and c.price=?4 ")
    public List<Car> searchCarByBrandModelAvailabilityPrice(String brand,String model,boolean availability, double price);


}
