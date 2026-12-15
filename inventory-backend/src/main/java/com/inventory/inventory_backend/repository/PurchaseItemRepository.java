
package com.inventory.inventory_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.inventory.inventory_backend.entity.PurchaseItem;

public interface PurchaseItemRepository extends JpaRepository<PurchaseItem, Long> {

}
