package com.klef.service;

import com.klef.entity.FoodItemEntity;
import com.klef.entity.UserEntity;
import com.klef.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FoodItemServiceImpl implements FoodItemService {

    @Autowired
    private FoodItemRepository foodItemRepository;

    private static final String UPLOAD_DIR = "D:/uploads/"; // adjust to your env

    @Override
    public List<FoodItemEntity> getAllFoodItems() {
        return foodItemRepository.findAll();
    }

    @Override
    public FoodItemEntity getFoodItemById(Long id) {
        Optional<FoodItemEntity> opt = foodItemRepository.findById(id);
        return opt.orElse(null);
    }

    @Override
    public List<FoodItemEntity> getFoodItemsByDonor(Long donorId) {
        if (donorId == null) return List.of();
        return foodItemRepository.findByDonor_Id(donorId);
    }

    @Override
    public FoodItemEntity addFoodItem(FoodItemEntity foodItem, MultipartFile file) {
        if (file != null && !file.isEmpty()) {
            try {
                Files.createDirectories(Paths.get(UPLOAD_DIR));
                String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                Path filePath = Paths.get(UPLOAD_DIR + fileName);
                Files.write(filePath, file.getBytes());
                foodItem.setImagePath("/uploads/" + fileName);
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
        if (foodItem.getAvailableQuantity() == null) {
            foodItem.setAvailableQuantity(foodItem.getQuantity());
        }
        if (foodItem.getDonatedDate() == null) {
            foodItem.setDonatedDate(new Date());
        }
        return foodItemRepository.save(foodItem);
    }

    @Override
    public FoodItemEntity updateFoodItem(Long id, FoodItemEntity foodItem, MultipartFile file) {
        FoodItemEntity existing = getFoodItemById(id);
        if (existing == null) return null;

        existing.setFoodType(foodItem.getFoodType());
        existing.setDescription(foodItem.getDescription());
        existing.setQuantity(foodItem.getQuantity());
        existing.setExpiryDate(foodItem.getExpiryDate());
        // keep availableQuantity if provided, else keep existing
        if (foodItem.getAvailableQuantity() != null) {
            existing.setAvailableQuantity(foodItem.getAvailableQuantity());
        }

        if (foodItem.getDonor() != null) {
            UserEntity donor = new UserEntity();
            donor.setId(foodItem.getDonor().getId());
            existing.setDonor(donor);
        }

        if (file != null && !file.isEmpty()) {
            try {
                Files.createDirectories(Paths.get(UPLOAD_DIR));
                String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                Path filePath = Paths.get(UPLOAD_DIR + fileName);
                Files.write(filePath, file.getBytes());
                existing.setImagePath("/uploads/" + fileName);
            } catch (IOException e) {
                e.printStackTrace();
            }
        }

        return foodItemRepository.save(existing);
    }

    @Override
    public FoodItemEntity updateFoodItem(FoodItemEntity foodItem) {
        return foodItemRepository.save(foodItem);
    }

    @Override
    public void updateFoodItemStatus(Long id, String status) {
        // FoodItemEntity currently has no 'status' field in your model.
        // We'll keep this method available for future schema changes.
        FoodItemEntity existing = getFoodItemById(id);
        if (existing != null) {
            // if you later add a status field to FoodItemEntity, set it here:
            // existing.setStatus(status);
            foodItemRepository.save(existing);
        }
    }

    @Override
    public List<FoodItemEntity> getFoodItemsByStatus(String status) {
        // If FoodItemEntity has a status property & repository supports it, use that.
        // Otherwise return all items (safe fallback).
        try {
            // try to call repository method if exists (compile-time safe because repository doesn't declare findByStatus)
            // but since repository doesn't declare findByStatus, fallback:
            return foodItemRepository.findAll();
        } catch (Throwable t) {
            return foodItemRepository.findAll();
        }
    }

    @Override
    public List<Object[]> getReports(Date startDate, Date endDate) {
        List<FoodItemEntity> list = foodItemRepository.findByDonatedDateBetween(startDate, endDate);
        List<Object[]> rows = new ArrayList<>();
        for (FoodItemEntity f : list) {
            String donorName = (f.getDonor() != null) ? f.getDonor().getName() : null;
            rows.add(new Object[]{ f.getId(), f.getFoodType(), donorName, f.getDonatedDate(), f.getQuantity() });
        }
        return rows;
    }
}
