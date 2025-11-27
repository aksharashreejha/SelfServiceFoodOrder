package com.example.order.controller;
import com.example.order.model.FoodItem;
import com.example.order.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;
@RestController
@RequestMapping("/api/food-items")
public class FoodItemController {
    private static final String UPLOAD_DIR = "D:\\uploads";
    @Autowired
    private FoodItemService foodItemService;
    @PostMapping("/upload")
    public ResponseEntity<String> uploadImage(@RequestParam("file") MultipartFile file) {
        try {
            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) {
                dir.mkdirs();
            }
            String fileName = System.currentTimeMillis() + "-" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR, fileName);
            file.transferTo(filePath);
            return ResponseEntity.ok("/uploads/" + fileName); 
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to upload file");
        }
    }
    @PostMapping
    public ResponseEntity<FoodItem> createFoodItem(@RequestBody FoodItem foodItem) {
        FoodItem savedFoodItem = foodItemService.save(foodItem);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedFoodItem);
    }
    @PutMapping("/{id}")
    public ResponseEntity<FoodItem> updateFoodItem(@PathVariable Long id, @RequestBody FoodItem foodItem) {
        return foodItemService.getFoodItemById(id)
                .map(existingFoodItem -> {
                    existingFoodItem.setName(foodItem.getName());
                    existingFoodItem.setDescription(foodItem.getDescription());
                    existingFoodItem.setImagePath(foodItem.getImagePath()); 
                    existingFoodItem.setPrice(foodItem.getPrice());
                    FoodItem updatedFoodItem = foodItemService.save(existingFoodItem);
                    return ResponseEntity.ok(updatedFoodItem);
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
    @GetMapping
    public ResponseEntity<Iterable<FoodItem>> getAllFoodItems() {
        Iterable<FoodItem> foodItems = foodItemService.getAllFoodItems();
        return ResponseEntity.ok(foodItems);
    }
    @GetMapping("/{id}")
    public ResponseEntity<FoodItem> getFoodItemById(@PathVariable Long id) {
        return foodItemService.getFoodItemById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFoodItem(@PathVariable Long id) {
        foodItemService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
