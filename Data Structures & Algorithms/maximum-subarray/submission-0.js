class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let max = -Infinity;
        let total = 0;

        for(let i = 0; i < nums.length; i++){
            total = Math.max(nums[i], nums[i] + total);
            if(max < total){
                max = total;
            }
        }
        return max;
    }
}
