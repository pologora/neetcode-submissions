class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image, sr, sc, color) {
       if(!image.length || !image[0].length) return image;
       const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

       function dfs(row, col, startColor){
            if(Math.min(row,col) < 0 || row >= image.length || col >= image[row].length) return; 

            const element = image[row][col];
            if(element === color || element !== startColor) return;
            image[row][col] = color;

            for(const direction of directions){
                dfs(row + direction[0], col + direction[1], startColor);
            }
       }

       dfs(sr, sc, image[sr][sc]);

       return image;
    }
}
