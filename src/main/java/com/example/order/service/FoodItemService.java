package com.example.order.service;
import com.example.order.model.FoodItem;
import com.example.order.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
@Service
public class FoodItemService {
    @Autowired
    private FoodItemRepository foodItemRepository;
    public FoodItem save(FoodItem foodItem) {
        return foodItemRepository.save(foodItem);
    }
    public List<FoodItem> getAllFoodItems() {
        return foodItemRepository.findAll();
    }
    public Optional<FoodItem> getFoodItemById(Long id) {
        return foodItemRepository.findById(id);
    }
    public void delete(Long id) {
        foodItemRepository.deleteById(id);
    }
}
