class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums) {
        let n = nums.length;
        let sum = n*(n+1)/2;
        let total = 0;

        for(let i = 0; i < nums.length; i++){
            total = total + nums[i];
        }
        return sum - total
    }
}
