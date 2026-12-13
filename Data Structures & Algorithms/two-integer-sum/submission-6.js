class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = {};
    for(let i = 0; i < nums.length; i++){
        let findPair = target - nums[i];
        if(map[findPair] != undefined){
            return [map[findPair], i]
        }

        map[nums[i]] = i;
    }
    }
}
