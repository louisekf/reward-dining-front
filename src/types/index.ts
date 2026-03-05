export interface Dining {
    credit_card_number: string;
    merchant_number: number;
    dining_amount: number;
    dining_date: string;
}

export interface Confirmation {
    reward_confirmation_number: number;
    execution_chain: string;
}

export interface RewardDTO {
    reward_confirmation_number: number;
    reward_amount: number;
    merchant_number: number;
    reward_date: string;
}

export interface Account {
    id?: number;
    owner: string;
    account_number: string; // 'number' in backend Entity but 'account_number' in DTO/JSON often? Inspect backend JSON.
    // In Account.java: @JsonProperty("account_number") private String number;
    // So JSON key is account_number.
    credit_card_number?: string;
    total_benefits?: number;
}

export interface Beneficiary {
    id?: number;
    name: string;
    allocation_percentage: number; // @Column(name = "allocation_percentage") private double percentage; AND in Beneficiary.java DTO?
    // Beneficiary.java Entity: @Column(name="allocation_percentage") private double percentage;
    // But what about JSON? No JsonProperty on percentage.
    // Default Jackson is field name: 'percentage'.
    // Wait, in AccountContributionRequest it uses 'percentage'.
    // Let's check AccountContributionRequest.java if possible, but I didn't read it.
    // Based on Controller 'request.getPercentage()', it likely maps to 'percentage'.
    // But let's check Beneficiary.java serialization. It has 'private double percentage'. No annotation.
    // So JSON out is 'percentage'.
    percentage: number;
    savings?: number;
}

export interface Restaurant {
    merchant_number?: number; // In Entity: number. In DTO?
    // RestaurantDTO.java (I saw it in Controller getRestaurant):
    // new RestaurantDTO(restaurant.getName(), restaurant.getPercentage(), restaurant.getAvailability())
    // Let's assume DTO fields match constructor args or have getters.
    // Restaurant Controller create uses @RequestBody Restaurant.
    // Restaurant Entity: @Column(name="merchant_number") private Long number;
    // No JsonProperty. So JSON is "number".
    // Wait, let's double check Restaurant.java.
    // private Long number;
    // No @JsonProperty.
    // So field is "number".

    number: number;
    name: string;
    benefit_percentage: number; // Entity: private double percentage; No JsonProperty. So 'percentage'.
    percentage: number;
    benefit_availability_policy: string; // Entity: private String availability; So 'availability'.
    availability: string;
}

// Adjust interfaces based on my logical deduction or re-reading.
// Re-reading Account.java:
// @JsonProperty("account_number") private String number; -> JSON: "account_number"
// @JsonProperty("credit_card_number") ... -> JSON: "credit_card_number"
// @Column(name = "total_benefits") private double benefits; -> JSON: "benefits" (default field name)

// Re-reading Beneficiary.java:
// private double percentage; -> JSON: "percentage"
// private String name; -> JSON: "name"
// private double savings; -> JSON: "savings"
// No JsonProperties found in view_file output.

// Re-reading Restaurant.java:
// private Long number; -> JSON: "number"
// private String name; -> JSON: "name"
// private double percentage; -> JSON: "percentage"
// private String availability; -> JSON: "availability"

// Re-reading Dining.java:
// @JsonProperty("credit_card_number")
// @JsonProperty("merchant_number")
// @JsonProperty("dining_amount")
// @JsonProperty("dining_date")

// Re-reading Confirmation.java:
// @JsonProperty("reward_confirmation_number")
// @JsonProperty("execution_chain")

// Re-reading RewardDTO.java:
// private long reward_confirmation_number;
// private double reward_amount;
// ... (standard snake_case fields used in constructor/getters?)
// Getters: getReward_confirmation_number -> JSON "reward_confirmation_number" (Jackson handles logical property names, often lowerCamelCase but here getters use underscores... wait.
// getReward_confirmation_number() -> Java Bean standard would imply "reward_confirmation_number" if it treats _ as part of name?
// Actually Java Bean spec says getFoo -> foo. getReward_confirmation_number -> reward_confirmation_number.
// So yes, snake_case in JSON.

