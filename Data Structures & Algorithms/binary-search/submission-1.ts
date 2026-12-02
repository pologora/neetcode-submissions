class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let start = 0;
        let end = nums.length - 1;

        while(start <= end){
            const pivot = Math.floor((start + end) / 2);
            const num = nums[pivot];

            if(num === target){
                return pivot;
            }else if(num < target){
                start = pivot + 1;
            }else {
                end = pivot - 1;
            }
        }

        return -1;
           
    }
}
