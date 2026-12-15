class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let appear = 1;
        let candidate = nums[0];

        for(let i = 1; i < nums.length; i++){
            if(appear === 0){
                candidate = nums[i];
                appear = 1;
            } else if (candidate == nums[i]){
                appear++;
            } else {
                appear--;
            }
        }

        return candidate
    }
}
