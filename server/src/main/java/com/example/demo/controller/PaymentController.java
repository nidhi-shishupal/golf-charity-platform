package com.example.demo.controller;

import com.razorpay.*;

import com.example.demo.service.PaymentService;
import org.json.JSONObject;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin
public class PaymentController {

    @Value("${razorpay.key}")
    private String key;

    @Value("${razorpay.secret}")
    private String secret;

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/verify")
    public String verifyPayment(
            @RequestParam String email,
            @RequestParam String orderId,
            @RequestParam String paymentId,
            @RequestParam int amount) {

        // (for now skip signature verification)
        paymentService.savePayment(email, orderId, paymentId, amount);

        return "Payment saved!";
    }

    @PostMapping("/create-order")
    public Map<String, Object> createOrder(@RequestParam int amount) throws Exception {

        RazorpayClient client = new RazorpayClient(key, secret);

        JSONObject options = new JSONObject();
        options.put("amount", amount * 100); // ₹ → paise
        options.put("currency", "INR");

        Order order = client.orders.create(options);

        Map<String, Object> response = new HashMap<>();
        response.put("orderId", order.get("id"));
        response.put("amount", order.get("amount"));

        return response;
    }
}