# A prime 13-vertex tournament loses vertex connectivity at Ferrers excess two

This answers the prime-board question in https://app.slack.com/archives/C0CR5PHT4LR/p1798578988532409. Label vertices 0,...,12. The founder is the cyclic interval tournament with i→j when (j-i) mod 13 is in 1,...,6. Reverse the six arcs of the directed cycle
    0 -> 3 -> 8 -> 11 -> 4 -> 7 -> 0.
The clockwise gaps are 3,5,3,6,3,6, of sum 26. Relative to the ascending transitive order, the carousel has cost 21. Four changed arcs originally point upwards and two downwards, so cost rises to 23 (excess two). The reversal preserves all degrees. By the balanced-cut formula the new regular tournament has arc connectivity exactly 6.

Delete {0,1,2,3,12}. All arcs now point from {4,5,6,7} to {8,9,10,11}. The full exact arc predicate and the cut are directly verified below. Thus vertex connectivity is at most 5; it is exactly 5 by the standard regular-tournament lower bound ceil(13/3) (each side of a deletion cut must have size at least 2(k-d)+1 by averaging its internal out- or indegrees).

The board is prime in the tournament sense (no proper nonsingleton module). A module containing two vertices must contain every outsider distinguishing their orientations, then repeat. For all 78 possible pairs the closure is the full set. Three pairs finish in one simultaneous round, 67 in two, eight in three. The following standalone exact certificate defines the board and checks every claim:
```js
const n=13,k=6,W=[0,3,8,11,4,7];
const E=new Set(W.map((u,i)=>u*n+W[(i+1)%W.length]));
const arc=(i,j)=>i!==j && ((j-i+n)%n<=k ? !E.has(i*n+j) : E.has(j*n+i));
let cost=0, hist=[0,0,0,0];
for(let i=0;i<n;i++){
 if(Array.from({length:n},(_,j)=>arc(i,j)).filter(Boolean).length!==6)throw Error("degree");
 for(let j=i+1;j<n;j++){
   cost+=Number(arc(j,i));
   let M=new Set([i,j]), rounds=0;
   while(M.size<n){
     const add=[];
     for(let q=0;q<n;q++)if(!M.has(q)&&[...M].some(v=>arc(q,v)!==arc(q,i)))add.push(q);
     if(!add.length)throw Error("proper module");
     for(const q of add)M.add(q);
     rounds++;
   }
   hist[rounds]++;
 }
}
if(cost!==23||String(hist)!=="0,3,67,8")throw Error("certificate");
for(const i of [4,5,6,7])for(const j of [8,9,10,11])if(!arc(i,j))throw Error("cut");
```
This example is not a cyclic three-module blow-up. No minimality by order or full excess-two classification is asserted.
