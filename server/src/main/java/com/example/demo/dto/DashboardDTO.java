package com.example.demo.dto;

public class DashboardDTO {

    private String name;
    private int totalScore;
    private int latestScore;
    private int rank;
    private String subscriptionStatus;
    private String charityName;
    private double totalWinnings;

    public DashboardDTO(String name, int totalScore, int latestScore, int rank) {
        this.name = name;
        this.totalScore = totalScore;
        this.latestScore = latestScore;
        this.rank = rank;
    }

    public String getName() {
        return name;
    }

    public int getTotalScore() {
        return totalScore;
    }

    public int getLatestScore() {
        return latestScore;
    }

    public int getRank() {
        return rank;
    }

    public String getSubscriptionStatus() {
        return subscriptionStatus;
    }

    public void setSubscriptionStatus(String s) {
        this.subscriptionStatus = s;
    }

    public String getCharityName() {
        return charityName;
    }

    public void setCharityName(String c) {
        this.charityName = c;
    }

    public double getTotalWinnings() {
        return totalWinnings;
    }

    public void setTotalWinnings(double w) {
        this.totalWinnings = w;
    }
}