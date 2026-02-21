import { GRID_COLS, GRID_ROWS } from "./grid.js";
import { booths } from "./boothManager.js";

export function findPath(start, end){

    let queue = [start];
    let visited = {};
    let parent = {};

    visited[`${start.i},${start.j}`] = true;

    let blocked = {};

    booths.forEach(b=>{
        blocked[`${b.gridI},${b.gridJ}`] = true;
    });

    while(queue.length){

        let current = queue.shift();

        if(current.i === end.i && current.j === end.j)
            break;

        let dirs = [
            {i:1,j:0},
            {i:-1,j:0},
            {i:0,j:1},
            {i:0,j:-1}
        ];

        dirs.forEach(d=>{

            let ni = current.i + d.i;
            let nj = current.j + d.j;

            let key = `${ni},${nj}`;

            if(
                ni>=0 && nj>=0 &&
                ni<GRID_COLS && nj<GRID_ROWS &&
                !visited[key] &&
                !blocked[key]
            ){

                visited[key] = true;
                parent[key] = current;
                queue.push({i:ni,j:nj});
            }

        });
    }

    let path = [];
    let curr = end;

    while(curr){

        path.unshift(curr);
        curr = parent[`${curr.i},${curr.j}`];
    }

    return path;
}