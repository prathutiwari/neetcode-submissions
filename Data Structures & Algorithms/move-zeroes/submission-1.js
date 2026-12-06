class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes(nums) {
        let x = 0;
        for(let i = 0; i <nums.length; i++){
            if(nums[i] !== 0){
                if(x !== i){
                    nums[x] = nums[i]; 
                    nums[i] = 0;
                }
                x++;
            }
        }
    }
}
