class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let ans = [];
        let leftMulti = 1;
        let rightMulti = 1;

        for(let i = 0; i < nums.length; i++){
            ans[i] = leftMulti;
            leftMulti = leftMulti*nums[i];
        }

        for(let i = nums.length-1; i >=0; i--){
            ans[i] = rightMulti*ans[i];
            rightMulti = rightMulti*nums[i];
        }

        return ans
    }
}
