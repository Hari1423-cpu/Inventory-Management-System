
package com.inventory.inventory_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.inventory.inventory_backend.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

    boolean existsByRole(String role);
}
