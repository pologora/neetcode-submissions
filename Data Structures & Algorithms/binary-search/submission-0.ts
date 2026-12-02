class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {

            function run(nums: number[],target:number, start: number = 0, end:number = nums.length-1){
                if(start > end) return -1;

                const pivot = Math.floor((start + end ) / 2);
                const num = nums[pivot];

                if(num === target){
                    return pivot;
                }else if(num < target){
                    return run(nums, target, pivot + 1, end);
                }else {
                    return run(nums, target, start, pivot - 1);
            }
        }

       return run(nums, target);
    }
}
