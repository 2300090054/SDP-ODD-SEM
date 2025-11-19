package com.klef.controller;

import com.klef.entity.FoodRequestEntity;
import com.klef.service.FoodItemService;
import com.klef.service.FoodRequestService;
import com.klef.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserService userService;
    @Autowired
    private FoodItemService foodItemService;
    @Autowired
    private FoodRequestService foodRequestService;

    @GetMapping("/dashboard")
    public Map<String, Long> getDashboard() {
        return userService.getDashboardCounts();
    }

    @GetMapping("/reports/donated-food")
    public List<Object[]> getDonatedFoodReport(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date start,
                                               @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Date end) {
        return foodItemService.getReports(start, end);
    }

    @GetMapping("/reports/registered-donors")
    public List getRegisteredDonors() {
        return userService.getDonors();
    }

    // Return single object for a request number lookup
    @GetMapping("/search-food-request")
    public FoodRequestEntity searchFoodRequest(@RequestParam Long requestNumber) {
        return foodRequestService.searchByRequestNumber(requestNumber);
    }
}
