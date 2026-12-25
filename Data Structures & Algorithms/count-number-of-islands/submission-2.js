class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        const visited = new Set();
        let count = 0;
        const delimiter = '-';

        for(let i = 0; i < grid.length; i++){
            const row = grid[i];
            for(let j = 0; j < row.length; j++){
                const node = grid[i][j];
                if(node === '1' && !visited.has(`${i}${delimiter}${j}`)) {
                    dfs(i, j);
                    count++;
                }
            }
        }

        function dfs(row, col){
            if(
               Math.min(row, col) < 0
               || row >= grid.length
               || col >= grid[row].length
               || grid[row][col] === '0'
               || visited.has(`${row}${delimiter}${col}`)  
               )
               {
                 return;
               }

               visited.add(`${row}${delimiter}${col}`);
               for(const direction of directions){
                dfs(row + direction[0], col + direction[1]);
               } 
        }

        return count;
    }
}
