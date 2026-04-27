package com.dietbalance.config;

import com.dietbalance.model.AppUser;
import com.dietbalance.model.FoodItem;
import com.dietbalance.model.Recommendation;
import com.dietbalance.model.Role;
import com.dietbalance.repository.FoodItemRepository;
import com.dietbalance.repository.RecommendationRepository;
import com.dietbalance.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedData(UserRepository users, FoodItemRepository foods, RecommendationRepository recommendations, PasswordEncoder encoder) {
        return args -> {
            if (users.count() == 0) {
                users.save(user("Admin", "admin@example.com", "admin123", 35, "other", Role.ADMIN, encoder));
                users.save(user("Asha Student", "user@example.com", "user123", 13, "female", Role.USER, encoder));
            }
            if (foods.count() == 0) {
                foods.save(food("Rice bowl", 205, 4.3, 1.9, 16, 0, 0));
                foods.save(food("Dal", 180, 12, 3.3, 38, 5, 2));
                foods.save(food("Milk", 122, 8, 0, 300, 150, 0));
                foods.save(food("Egg", 78, 6, 0.9, 28, 75, 0));
                foods.save(food("Spinach", 41, 5.3, 6.4, 245, 9400, 28));
                foods.save(food("Orange", 62, 1.2, 0.1, 52, 14, 70));
                foods.save(food("Chicken curry", 240, 24, 1.5, 25, 30, 2));
                foods.save(food("Peanuts", 166, 7, 1.3, 28, 0, 0));
            }
            if (recommendations.count() == 0) {
                recommendations.save(recommendation("protein", "Add protein-rich foods such as dal, eggs, milk, yogurt, paneer, sprouts, beans, fish, or chicken.", "medium"));
                recommendations.save(recommendation("iron", "Include iron-rich foods like spinach, beans, lentils, eggs, meat, and pair them with vitamin C foods for better absorption.", "high"));
                recommendations.save(recommendation("calcium", "Increase milk, curd, paneer, ragi, tofu, leafy greens, and safe sunlight exposure for bone health.", "medium"));
                recommendations.save(recommendation("vitaminA", "Add carrots, spinach, pumpkin, sweet potato, eggs, or fortified dairy for eye and immune health.", "medium"));
                recommendations.save(recommendation("vitaminC", "Add citrus fruits, guava, amla, tomatoes, bell peppers, and fresh vegetables.", "medium"));
                recommendations.save(recommendation("calories", "Add balanced meals and healthy snacks such as nuts, milk, banana, eggs, dal, rice, and vegetables.", "medium"));
            }
        };
    }

    private AppUser user(String name, String email, String password, int age, String gender, Role role, PasswordEncoder encoder) {
        AppUser user = new AppUser();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(encoder.encode(password));
        user.setAge(age);
        user.setGender(gender);
        user.setRole(role);
        return user;
    }

    private FoodItem food(String name, double calories, double protein, double iron, double calcium, double vitaminA, double vitaminC) {
        FoodItem food = new FoodItem();
        food.setName(name);
        food.setCalories(calories);
        food.setProtein(protein);
        food.setIron(iron);
        food.setCalcium(calcium);
        food.setVitaminA(vitaminA);
        food.setVitaminC(vitaminC);
        return food;
    }

    private Recommendation recommendation(String nutrient, String message, String severity) {
        Recommendation recommendation = new Recommendation();
        recommendation.setNutrient(nutrient);
        recommendation.setMessage(message);
        recommendation.setSeverity(severity);
        return recommendation;
    }
}

