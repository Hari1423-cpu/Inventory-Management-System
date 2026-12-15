
package com.inventory.inventory_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.inventory.inventory_backend.entity.StockMovement;
import com.inventory.inventory_backend.repository.StockMovementRepository;

@Service
public class StockMovementService {

    private final StockMovementRepository stockMovementRepository;

    public StockMovementService(StockMovementRepository stockMovementRepository) {
        this.stockMovementRepository = stockMovementRepository;
    }

    public List<StockMovement> getAllMovements() {
        return stockMovementRepository.findAll();
    }

    public StockMovement addMovement(StockMovement movement) {
        return stockMovementRepository.save(movement);
    }
}
