package com.example.productmanagement.repository;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.example.productmanagement.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    List<Product> findByPriceGreaterThanEqual(BigDecimal minPrice);

    List<Product> findByCategoryIgnoreCase(String category);

    // Pageable makes the requested top-N quantity dynamic.
    List<Product> findByOrderByQuantityDesc(Pageable pageable);
}
