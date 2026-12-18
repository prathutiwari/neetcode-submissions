class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums) {
        let pivot = 0;
        let total = 0;

        for(let i = 0; i < nums.length; i++){
            total = total + nums[i]
        }

        let rightSum = 0;
        let leftSum = 0;

        while(pivot < nums.length){
            rightSum = total - leftSum - nums[pivot];

            if(leftSum === rightSum){
                return pivot;
            } else {
                leftSum = leftSum + nums[pivot];
                pivot++;
            }
        }

        return pivot >= nums.length ? -1 : pivot;
    }
}
