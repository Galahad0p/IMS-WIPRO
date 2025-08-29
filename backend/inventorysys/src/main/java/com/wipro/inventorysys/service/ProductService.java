package com.wipro.inventorysys.service;

import com.wipro.inventorysys.dto.ProductDTO;
import com.wipro.inventorysys.entity.Category;
import com.wipro.inventorysys.entity.Product;
import com.wipro.inventorysys.entity.Supplier;
import com.wipro.inventorysys.repository.CategoryRepository;
import com.wipro.inventorysys.repository.ProductRepository;
import com.wipro.inventorysys.repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;
    private final SupplierRepository supplierRepo;

    public ProductService(ProductRepository productRepo, CategoryRepository categoryRepo, SupplierRepository supplierRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
        this.supplierRepo = supplierRepo;
    }

    public List<ProductDTO> getAllProducts() {
        return productRepo.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public ProductDTO getProductById(Long id) {
        return productRepo.findById(id).map(this::convertToDTO).orElse(null);
    }

    public ProductDTO createProduct(ProductDTO dto) {
        Product product = new Product();
        product.setName(dto.getName());
        product.setQuantity(dto.getQuantity());
        product.setPrice(dto.getPrice());

        Category category = categoryRepo.findById(dto.getCategoryId()).orElse(null);
        Supplier supplier = supplierRepo.findById(dto.getSupplierId()).orElse(null);

        product.setCategory(category);
        product.setSupplier(supplier);

        return convertToDTO(productRepo.save(product));
    }

    public void deleteProduct(Long id) {
        productRepo.deleteById(id);
    }

    private ProductDTO convertToDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setQuantity(product.getQuantity());
        dto.setPrice(product.getPrice());
        dto.setCategoryId(product.getCategory() != null ? product.getCategory().getId() : null);
        dto.setSupplierId(product.getSupplier() != null ? product.getSupplier().getId() : null);
        return dto;
    }
}
