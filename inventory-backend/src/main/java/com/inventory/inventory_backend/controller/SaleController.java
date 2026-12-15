
package com.inventory.inventory_backend.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.inventory.inventory_backend.entity.Sale;
import com.inventory.inventory_backend.entity.SaleItem;
import com.inventory.inventory_backend.service.SaleService;

@RestController
@RequestMapping("/api/sales")
@CrossOrigin(origins = "http://localhost:5173")
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    @GetMapping
    public List<Sale> getAllSales() {
        return saleService.getAllSales();
    }

    @PostMapping
    public ResponseEntity<?> addSale(@RequestBody SaleRequest request) {

        try {
            Sale sale = new Sale();
            sale.setSaleDate(request.getSaleDate());

            List<SaleItem> items = new ArrayList<>();

            for (SaleItemRequest itemRequest : request.getItems()) {
                SaleItem item = new SaleItem();
                item.setProductId(itemRequest.getProductId());
                item.setQuantity(itemRequest.getQuantity());
                items.add(item);
            }

            Sale savedSale = saleService.addSale(sale, items);

            return ResponseEntity.ok(savedSale);

        } catch (RuntimeException e) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    public static class SaleRequest {

        private java.time.LocalDate saleDate;
        private List<SaleItemRequest> items;

        public java.time.LocalDate getSaleDate() {
            return saleDate;
        }

        public void setSaleDate(java.time.LocalDate saleDate) {
            this.saleDate = saleDate;
        }

        public List<SaleItemRequest> getItems() {
            return items;
        }

        public void setItems(List<SaleItemRequest> items) {
            this.items = items;
        }
    }

    public static class SaleItemRequest {

        private Long productId;
        private Integer quantity;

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
    }
}
