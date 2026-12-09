class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let appear = 0;
        let max = 0;
        for(let i = 0; i < nums.length; i++){
            if(nums[i]%2 == 1){
                appear++;
                max = Math.max(appear, max);
            } else {
                appear = 0;
            }
        }
        return max
    }
}
