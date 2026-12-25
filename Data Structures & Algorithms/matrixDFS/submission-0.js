class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid) {
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        const visited = new Set();
        

        function dfs(row = 0, col = 0){
            const node = `${row}${col}`;
            if(
                Math.min(row, col) < 0
                || row >= grid.length
                || col >= grid[row].length
                || visited.has(node)
                || grid[row][col] === 1
            ) {
              return 0;
            }

            if(row === grid.length - 1 && col === grid[grid.length - 1].length - 1) return 1;

            visited.add(node);
            let count = 0;
            for(const direction of directions){
                count += dfs(row + direction[0], col + direction[1]);
            }

            visited.delete(node);
            return count;
        }

        return dfs();
    }
}
