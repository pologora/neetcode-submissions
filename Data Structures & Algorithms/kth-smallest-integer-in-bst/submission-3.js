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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const result = [];
        function bfs(node){
            if(!node) return;

            bfs(node.left);
            result.push(node.val);
            if(result.length === k) return;
            bfs(node.right);
        }

        bfs(root);
        return result[k - 1];
    }
}
