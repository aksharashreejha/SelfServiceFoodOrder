package com.example.order.repository;
import com.example.order.model.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
}
