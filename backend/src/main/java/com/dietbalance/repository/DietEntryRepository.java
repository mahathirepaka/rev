package com.dietbalance.repository;

import com.dietbalance.model.AppUser;
import com.dietbalance.model.DietEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface DietEntryRepository extends JpaRepository<DietEntry, Long> {
    List<DietEntry> findByUserOrderByEntryDateDesc(AppUser user);
    List<DietEntry> findByUserAndEntryDateBetween(AppUser user, LocalDate start, LocalDate end);
}

