class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let start = 0;
        let end = matrix.length - 1;
        let targetRow = null;

        while(start <= end){
            const pivot = Math.floor((start + end) / 2);
            const row = matrix[pivot];
            const min = row[0];
            const max = row.at(-1);

            if(target < min){
                end = pivot - 1;
            }else if(target > max){
                start = pivot + 1;
            }else {
                targetRow = row;
                break;
            }
        }

        if(!targetRow) return false;

        start = 0;
        end = targetRow.length - 1;

        while(start <= end){
            const pivot = Math.floor((start + end) / 2);
            const num = targetRow[pivot];

            if(num === target){
                return true;
            }else if(num > target){
                end = pivot - 1;
            }else {
                start = pivot + 1;
            }
        }

        return false;
    }
}
