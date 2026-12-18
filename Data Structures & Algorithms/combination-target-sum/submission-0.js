class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        const result = [];
        const combination = [];

        function dfs(i = 0, total = 0){
            if(i >= nums.length) return;
            if(total > target) return;

            combination.push(nums[i]);


            if(total + nums[i] === target) result.push([...combination]);
            dfs(i, total + nums[i]);

            combination.pop();
            dfs(i + 1, total);
        }

        dfs();
        return result;

    }
}
