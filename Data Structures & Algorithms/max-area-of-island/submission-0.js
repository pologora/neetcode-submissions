class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const directions = [[-1, 0], [1, 0], [0, 1], [0, -1]];
        const visited = new Set();
        const delimiter = ',';
        let maxArea = 0;

        for(let i = 0; i < grid.length; i++){
            const row = grid[i];

            for(let j = 0; j < row.length; j++){
                const node = grid[i][j];
                if(node === 1 && !visited.has(`${i}${delimiter}${j}`)) {
                 const area = dfs(i, j);
                 maxArea = Math.max(area, maxArea);
                }
            }
        }

        function dfs(row, col, area = [0]){
            if(
                Math.min(row, col) < 0
                || row >= grid.length
                || col >= grid[row].length
                || visited.has(`${row}${delimiter}${col}`)
                || grid[row][col] === 0
            ){
                return area[0];
            }

            visited.add(`${row}${delimiter}${col}`);

            area[0]++;
            for(const direction of directions){
                dfs(row + direction[0], col + direction[1], area);
            }

            return area[0];
        }

        return maxArea;
    }
}
