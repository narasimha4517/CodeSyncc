package com.narasimha.codesync_backend.repository;

import com.narasimha.codesync_backend.entity.CodeHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodeHistoryRepository extends JpaRepository<CodeHistory, Long> {

    List<CodeHistory> findByFileId(Long fileId);
}