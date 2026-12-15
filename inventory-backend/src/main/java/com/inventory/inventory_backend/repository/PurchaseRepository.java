
package com.inventory.inventory_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.inventory.inventory_backend.entity.Purchase;

public interface PurchaseRepository extends JpaRepository<Purchase, Long> {

}
