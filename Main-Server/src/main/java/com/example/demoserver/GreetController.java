package com.example.demoserver;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class GreetController {

    @GetMapping("/greet")
    public String greet(@RequestParam String name) {
        return "Hi " + name + ", Welcome to this Demo Server";
    }
}
