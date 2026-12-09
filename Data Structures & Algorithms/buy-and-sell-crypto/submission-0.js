class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let minPrice = prices[0];
        for(let i = 0; i < prices.length; i++){
            minPrice = Math.min(prices[i], minPrice);
            let currProfit = prices[i] - minPrice;
            maxProfit = Math.max(currProfit, maxProfit)
        }
        return maxProfit
    }
}
