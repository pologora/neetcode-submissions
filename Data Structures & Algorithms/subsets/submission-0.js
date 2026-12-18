class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const result = [];
        const subset = [];

        function dfs(i = 0){
            if(i >= nums.length){
                result.push([...subset]);
                return;
            }

            subset.push(nums[i]);
            dfs(i + 1);

            subset.pop();
            dfs(i + 1);
        }

        dfs();
        return result;
    }
}
