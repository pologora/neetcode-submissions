class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1: number[], m: number, nums2: number[], n: number): void {
        let p1 = nums1.length - n - 1;
        let p2 = n - 1;

        for(let i = nums1.length - 1; i >= 0; i--){
            const num1 = nums1[p1];
            const num2 = nums2[p2];

            if(p1 >= 0 && num1 > num2){
                nums1[i] = num1;
                p1--;
            }else if(p2 >= 0){
                nums1[i] = num2;
                p2--;
            }
        }
    }
}
