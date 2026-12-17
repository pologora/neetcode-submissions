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
     * @return {number[][]}
     */
    levelOrder(root) {
        const que = [];
        const result = [];

        if(root) que.unshift(root);

        while(que.length){
            const level = [];
            const length = que.length;

            for(let i = 0; i < length; i++){
                const node = que.pop();
                level.push(node.val);
                if(node.left) que.unshift(node.left);
                if(node.right) que.unshift(node.right);
            }
            result.push(level);
        }

        return result;
    }
}
