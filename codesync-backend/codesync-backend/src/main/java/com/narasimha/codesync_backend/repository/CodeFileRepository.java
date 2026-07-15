package com.narasimha.codesync_backend.repository;

import com.narasimha.codesync_backend.entity.CodeFile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodeFileRepository extends JpaRepository<CodeFile, Long> {

    List<CodeFile> findByRoomId(Long roomId);
}