# S20cd: the archived G5 simple meta-graph is perfect
Full historical source https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 is read. It asks whether G5 is perfect because clique and chromatic numbers are 4; equality on the whole graph alone does not suffice. The full named source matrix does certify perfectness independently via the strong perfect graph theorem.

Use exactly the 12 rows of adjacency from source (0-based class IDs):
```
const adj=[[1,2,3,4,5,6],[0,4,7],[0,4,5,10],[0,5,7],[0,1,2,6,7,8,9],[0,2,3,6,7,8,9],[0,4,5,7,8,10],[1,3,4,5,6,8,9],[4,5,6,7,9,11],[4,5,7,8,10,11],[2,6,9],[8,9]];
let holes=0;
for(let c=0;c<2;c++)for(let s=0;s<4096;s++){
 let I=Array.from({length:12},(_,i)=>i).filter(i=>s>>i&1);
 if(I.length<5||I.length%2===0)continue;
 const A=(i,j)=>i!==j&&(adj[i].includes(j)!==Boolean(c));
 if(!I.every(i=>I.filter(j=>A(i,j)).length===2))continue;
 let seen=new Set([I[0]]),Q=[I[0]];
 while(Q.length){let i=Q.pop();for(let j of I)if(A(i,j)&&!seen.has(j)){seen.add(j);Q.push(j)}}
 if(seen.size===I.length)holes++;
}
if(holes)throw Error(holes);
```
Every selected odd induced subgraph was tested for connected degree two, equivalently an induced odd cycle of length >=5. The replay yields zero in both the graph and its complement. Hence by the strong perfect graph theorem G5 is perfect. The finite result is about the simple quotient class graph, not the tournament's triangle conflict graph, and says nothing about perfectness at all orders.

The historical score-distance bound <=2 is valid because a single reversal changes only two scores by ±1 and sorting is L1 nonexpansive (uncrossed matching optimal). The source's contradictory printed line 37=66 merely uses a stale n_edges variable; its actual 30+36=66. Also the variable both_sc tests automorphism order>1, which is not self-converseness. These do not affect the explicit matrix replay.
