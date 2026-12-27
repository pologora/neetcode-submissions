class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        if(!grid || !grid.length || !grid[0].length) return -1;

        const queue = [];
        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        let fresh = 0;

        for(let i = 0; i < grid.length; i++){
            const row = grid[i];
            for(let j = 0; j < row.length; j++){
                const node = grid[i][j];
                if(node === 2) queue.push([i, j]);

                const neighbours = [];
                if(node === 1){
                    fresh++;
                    for(const direction of directions){
                        const newR = i + direction[0];
                        const newC = j + direction[1];
                        if(
                        Math.min(newR, newC) < 0
                        || newR >= grid.length
                        || newC >= grid[newR].length
                        ){
                            continue;
                        } 
                        const neighbour = grid[newR][newC];
                        neighbours.push(neighbour);
                    }
                    if(neighbours.every((n) => n === 0)) return -1;
                }

            }
        }
        
        if(!fresh) return 0;
        if(!queue.length) return -1;
        let minutes = 0;

        while(queue.length && fresh){
            const { length } = queue;
            for(let i = 0; i < length; i++){
                const [r, c] = queue.pop();

                for(const direction of directions){
                    const newR = r + direction[0];
                    const newC = c + direction[1];

                    if(
                        Math.min(newR, newC) < 0
                        || newR >= grid.length
                        || newC >= grid[newR].length
                        || grid[newR][newC] === 0
                        || grid[newR][newC] === 2
                        ){
                            continue;
                        } 

                    grid[newR][newC] = 2;
                    fresh--;
                    queue.unshift([newR, newC]);
                }
            }

            minutes++;
        }

        return fresh === 0 ? minutes : -1;

    }
}
