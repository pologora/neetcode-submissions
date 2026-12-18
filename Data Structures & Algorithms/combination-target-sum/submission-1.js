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

            const num = nums[i];
            combination.push(num);
            const sum = total + num;

            if(sum === target) result.push([...combination]);
            dfs(i, sum);

            combination.pop();
            dfs(i + 1, total);
        }

        dfs();
        return result;

    }
}
