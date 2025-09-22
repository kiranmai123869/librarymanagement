package dev.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import dev.model.Book;
public interface BookRepository extends JpaRepository<Book, Long> {}