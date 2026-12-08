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
     * @return {number[]}
     */
    inorderTraversal(root) {
        const result = [];

        function run(root){
            if(!root) return;
        
            run(root.left);
            result.push(root.val);
            run(root.right);
        }

        run(root);
        return result;
    }
}
