class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums: number[]): void {
        const arr = Array(3).fill(0);

        for(const num of nums){
            arr[num]++;
        }

        let idx = 0;
        for(let i = 0; i < arr.length; i++){
            for(let j = 0; j < arr[i]; j++){
                nums[idx] = i;
                idx++;
            }
        }
    }
}
