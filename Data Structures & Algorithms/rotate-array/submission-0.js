class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums, k) {
        let n = nums.length-1;
        k = k%nums.length;
        this.reverse(0, n, nums);
        this.reverse(0, k-1, nums);
        this.reverse(k, n, nums)
    }
    reverse(start, end, nums){
        while(start <= end){
            let temp = nums[end];
            nums[end] = nums[start];
            nums[start] = temp;

            start++;
            end--;
        }
    }
}
