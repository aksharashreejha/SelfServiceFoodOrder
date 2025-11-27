package com.example.order.controller;
import com.example.order.model.Order;
import com.example.order.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")  
public class OrderController {
    @Autowired
    private OrderRepository orderRepository;
    @PostMapping("/place-order")
    public Order placeOrder(@RequestBody Order order) {
        return orderRepository.save(order);
    }
    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {
        if (orderRepository.existsById(id)) {
            orderRepository.deleteById(id);
            return "Order with ID " + id + " has been deleted.";
        } else {
            return "Order with ID " + id + " not found.";
        }
    }
}