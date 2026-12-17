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
    rightSideView(root) {
        const que = [];
        const result = [];
        if(root) que.unshift(root);
        let print = 0;
        while(que.length){
            const {length} = que;
            const level = [];
            console.log(++print);
            for(let i = 0; i < length; i++){
                const node = que.pop();
                level.push(node.val);
                if(node.right) que.unshift(node.right);
                if(node.left) que.unshift(node.left);
            }
            result.push(level[0]);
        }

        return result;
    }
}
