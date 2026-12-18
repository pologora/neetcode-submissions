/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} targetSum
     * @return {boolean}
     */
    hasPathSum(root, targetSum) {
       function dfs(node, sum){
        if(!node) return false;

        sum += node.val;

        if(!node.left && !node.right){
            return sum === targetSum;
        } 

        if(dfs(node.left, sum)) return true;
        if(dfs(node.right, sum)) return true;

        return false;
       }

       return dfs(root, 0);
    }
}