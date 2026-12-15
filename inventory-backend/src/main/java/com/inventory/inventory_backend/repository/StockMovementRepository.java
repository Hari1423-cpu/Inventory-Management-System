
package com.inventory.inventory_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.inventory.inventory_backend.entity.StockMovement;

public interface StockMovementRepository
        extends JpaRepository<StockMovement, Long> {

}
