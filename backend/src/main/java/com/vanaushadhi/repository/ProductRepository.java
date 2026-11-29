package com.vanaushadhi.repository;

import com.vanaushadhi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrueOrderByNameAsc();
    List<Product> findByCategoryIgnoreCaseAndActiveTrueOrderByNameAsc(String category);
    Optional<Product> findBySlug(String slug);
    Optional<Product> findBySlugAndActiveTrue(String slug);
    long countByCategory(String category);
    long countByShowInHerbGuideIsNotNull();

    /** [category, total, active] har category ke liye */
    @Query("select p.category, count(p), sum(case when p.active = true then 1 else 0 end) from Product p group by p.category")
    List<Object[]> countPerCategory();

    @Query("select distinct p.category from Product p where p.category is not null and p.category <> ''")
    List<String> distinctCategories();

    @Modifying
    @Query("update Product p set p.category = :to where p.category = :from")
    int renameCategory(@Param("from") String from, @Param("to") String to);
}
