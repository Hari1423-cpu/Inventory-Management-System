
package com.inventory.inventory_backend.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.inventory_backend.entity.Purchase;
import com.inventory.inventory_backend.entity.PurchaseItem;
import com.inventory.inventory_backend.entity.Product;
import com.inventory.inventory_backend.entity.StockMovement;

import com.inventory.inventory_backend.repository.PurchaseRepository;
import com.inventory.inventory_backend.repository.PurchaseItemRepository;
import com.inventory.inventory_backend.repository.ProductRepository;
import com.inventory.inventory_backend.repository.SupplierRepository;
import com.inventory.inventory_backend.repository.StockMovementRepository;

@Service
public class PurchaseService {

    private final PurchaseRepository purchaseRepository;
    private final PurchaseItemRepository purchaseItemRepository;
    private final ProductRepository productRepository;
    private final SupplierRepository supplierRepository;
    private final StockMovementRepository stockMovementRepository;

    public PurchaseService(
            PurchaseRepository purchaseRepository,
            PurchaseItemRepository purchaseItemRepository,
            ProductRepository productRepository,
            SupplierRepository supplierRepository,
            StockMovementRepository stockMovementRepository) {

        this.purchaseRepository = purchaseRepository;
        this.purchaseItemRepository = purchaseItemRepository;
        this.productRepository = productRepository;
        this.supplierRepository = supplierRepository;
        this.stockMovementRepository = stockMovementRepository;
    }

    public List<Purchase> getAllPurchases() {
        return purchaseRepository.findAll();
    }

    @Transactional
    public Purchase addPurchase(Purchase purchase, List<PurchaseItem> items) {

        supplierRepository.findById(purchase.getSupplierId())
                .orElseThrow(() -> new RuntimeException("Supplier not found"));

        purchase.setUserId(1L);

        if (purchase.getPurchaseDate() == null) {
            purchase.setPurchaseDate(LocalDate.now());
        }

        BigDecimal total = BigDecimal.ZERO;

        for (PurchaseItem item : items) {

            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new RuntimeException("Quantity must be greater than zero");
            }

            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            if (item.getUnitPrice() == null ||
                    item.getUnitPrice().compareTo(BigDecimal.ZERO) < 0) {
                throw new RuntimeException("Invalid purchase price");
            }

            BigDecimal subtotal = item.getUnitPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            item.setSubtotal(subtotal);
            total = total.add(subtotal);

            product.setQuantity(product.getQuantity() + item.getQuantity());
            product.setPurchasePrice(item.getUnitPrice());

            productRepository.save(product);
        }

        purchase.setTotalAmount(total);

        Purchase savedPurchase = purchaseRepository.save(purchase);

        for (PurchaseItem item : items) {

            item.setPurchaseId(savedPurchase.getId());
            purchaseItemRepository.save(item);

            StockMovement movement = new StockMovement();

            movement.setProductId(item.getProductId());
            movement.setUserId(1L);
            movement.setMovementType("PURCHASE");
            movement.setQuantity(item.getQuantity());
            movement.setReferenceId(savedPurchase.getId());
            movement.setRemarks("Stock added through purchase");

            stockMovementRepository.save(movement);
        }

        return savedPurchase;
    }
}
