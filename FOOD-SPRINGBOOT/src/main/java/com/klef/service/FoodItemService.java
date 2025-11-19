package com.klef.service;

import com.klef.entity.FoodItemEntity;
import org.springframework.web.multipart.MultipartFile;
import java.util.Date;
import java.util.List;

public interface FoodItemService {
    List<FoodItemEntity> getAllFoodItems();
    FoodItemEntity getFoodItemById(Long id);
    List<FoodItemEntity> getFoodItemsByDonor(Long donorId);

    FoodItemEntity addFoodItem(FoodItemEntity foodItem, MultipartFile file);

    // full update including optional file
    FoodItemEntity updateFoodItem(Long id, FoodItemEntity foodItem, MultipartFile file);

    // simple save/update
    FoodItemEntity updateFoodItem(FoodItemEntity foodItem);

    // optional status update (no-op if entity has no status field)
    void updateFoodItemStatus(Long id, String status);

    // get items by status - if FoodItemEntity does not have a status property this returns all
    List<FoodItemEntity> getFoodItemsByStatus(String status);

    // reporting: return array rows (id, foodType, donorName, donatedDate)
    List<Object[]> getReports(Date startDate, Date endDate);
}
