
package com.inventory.inventory_backend.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.inventory.inventory_backend.entity.Purchase;
import com.inventory.inventory_backend.entity.PurchaseItem;
import com.inventory.inventory_backend.service.PurchaseService;

@RestController
@RequestMapping("/api/purchases")
@CrossOrigin(origins = "http://localhost:5173")
public class PurchaseController {

    private final PurchaseService purchaseService;

    public PurchaseController(PurchaseService purchaseService) {
        this.purchaseService = purchaseService;
    }

    // Get all purchases
    @GetMapping
    public List<Purchase> getAllPurchases() {
        return purchaseService.getAllPurchases();
    }

    // Add a new purchase
    @PostMapping
    public Purchase addPurchase(@RequestBody PurchaseRequest request) {

        Purchase purchase = new Purchase();
        purchase.setSupplierId(request.getSupplierId());
        purchase.setPurchaseDate(request.getPurchaseDate());

        List<PurchaseItem> items = new ArrayList<>();

        for (PurchaseItemRequest itemRequest : request.getItems()) {

            PurchaseItem item = new PurchaseItem();
            item.setProductId(itemRequest.getProductId());
            item.setQuantity(itemRequest.getQuantity());
            item.setUnitPrice(itemRequest.getUnitPrice());

            items.add(item);
        }

        return purchaseService.addPurchase(purchase, items);
    }

    // Purchase request details
    public static class PurchaseRequest {

        private Long supplierId;
        private java.time.LocalDate purchaseDate;
        private List<PurchaseItemRequest> items;

        public Long getSupplierId() {
            return supplierId;
        }

        public void setSupplierId(Long supplierId) {
            this.supplierId = supplierId;
        }

        public java.time.LocalDate getPurchaseDate() {
            return purchaseDate;
        }

        public void setPurchaseDate(java.time.LocalDate purchaseDate) {
            this.purchaseDate = purchaseDate;
        }

        public List<PurchaseItemRequest> getItems() {
            return items;
        }

        public void setItems(List<PurchaseItemRequest> items) {
            this.items = items;
        }
    }

    // Individual product details
    public static class PurchaseItemRequest {

        private Long productId;
        private Integer quantity;
        private java.math.BigDecimal unitPrice;

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }

        public java.math.BigDecimal getUnitPrice() {
            return unitPrice;
        }

        public void setUnitPrice(java.math.BigDecimal unitPrice) {
            this.unitPrice = unitPrice;
        }
    }
}
