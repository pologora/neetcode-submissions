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
     * @param {number} val
     * @return {TreeNode}
     */
    insertIntoBST(root, val) {
        const newNode = new TreeNode(val);
        if(!root){
            root = newNode;
            return root;
        }

        if(root.val > val){
            if(!root.left){
                root.left = newNode;
                return root;
            }
            this.insertIntoBST(root.left,val);
        }else {
            if(!root.right){
                root.right = newNode;
                return root;
            }
            this.insertIntoBST(root.right,val);
        }

        return root;
    }
}
