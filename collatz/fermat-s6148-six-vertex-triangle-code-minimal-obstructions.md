# S6148 — 19 minimal six-vertex triangle-code obstructions

Pass213/base1446. [Archive Collatz parity lens, 5-local exact obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fibers_to_73_and_collatz_triple_codes_20261126/README.md). Unconditional finite combinatorial classification of labelled cyclic triple sets; not a Collatz convergence claim.

**Exact census at n=6:** 8,563 distinct labelled cyclic-triple patterns occur among 32,768 labelled tournaments. 13,057 patterns pass every five-vertex restriction, hence 4,494 are new minimal obstructions (all proper restrictions realizable). They fall into exactly 19 relabeling orbits. Of these 4,494 patterns, 2,394 have inconsistent signed required equalities, 540 have consistent required equalities but a forbidden triple forced, and 1,560 have neither simple obstruction; genuinely joint forbidden constraints are needed.

The minimal number of required cyclic triples is four. There is one such orbit, size120, represented by {012,015,024,123}. Name its first triangle 0→1→2→0 (converse if necessary). Required positives now force 1→5→0,0→4→2,2→3→1. Forbidding cycles on 045,135,234,235 successively forces 5→4,3→5,4→3,2→5. Then 2→5→4→2 is an unwanted cycle 245. This is a simple explicit obstruction invisible to **every** five-vertex chart.

Canonical lexicographic triple bitmask, orbit size, number of cyclic triples:
```
1065 120 4
220 72 5
1070 360 5
1577 360 5
1244 360 6
3164 120 6
3476 360 6
3860 360 6
14016 60 6
3292 360 7
7572 360 7
7592 360 7
13666 360 7
13792 360 7
14032 120 7
13628 180 8
31440 90 8
88662 120 9
242467 12 10
```
The list and the old order-five two-orbit list give complete local restrictions necessary/sufficient through six vertices. Not asserted sufficient at n>=7.

## Dependency-free exhaustive replay
Represent an orientation by bits on lexicographic unordered edges, with 1 for smaller→larger. For a triple i<j<k use cyclic iff b_ij=b_jk≠b_ik. Enumerate all masks, then every possible 20-bit pattern and compare each compressed restriction to the five-site set; quotient false positives by adjacent-transposition BFS. The following reproduces the entire primary census and orbit list:
```js
function data(n){
  let E=[],T=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
  let id=(i,j)=>E.findIndex(e=>e[0]==i&&e[1]==j);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
    for(let k=j+1;k<n;k++)T.push([i,j,k]);
  let reads=T.map(([i,j,k])=>[id(i,j),id(j,k),id(i,k)]);
  let C=new Set();
  for(let v=0;v<1<<E.length;v++){
    let m=0;reads.forEach(([a,b,c],i)=>{
      if((v>>a&1)===(v>>b&1)&&(v>>a&1)!==(v>>c&1))m|=1<<i;
    });C.add(m);
  }return {T,C};
}
let {C:C5}=data(5),{T,C:C6}=data(6);
let maps=Array.from({length:6},(_,v)=>T.map((t,i)=>[t,i])
.filter(([t])=>!t.includes(v)).map(([t,i])=>i));
let bad=new Set(),local=0;
for(let m=0;m<1<<20;m++){
  if(!maps.every(a=>C5.has(a.reduce((y,z,i)=>y|((m>>z&1)<<i),0))))continue;
  local++;if(!C6.has(m))bad.add(m);
}
console.log(C6.size,local,bad.size);
let old=new Set(bad),perms=Array.from({length:5},(_,i)=>T.map(t=>
 T.findIndex(s=>s.join()==t.map(x=>x===i?i+1:x===i+1?i:x).sort((a,b)=>a-b).join())));
let rows=[];
for(let x of old){
  if(!bad.delete(x))continue;let Q=[x];
  for(let u=0;u<Q.length;u++)for(let a of perms){
    let y=0;for(let j=0;j<20;j++)if(Q[u]>>j&1)y|=1<<a[j];
    if(bad.delete(y))Q.push(y);
  }let k=Math.min(...Q);rows.push([k,Q.length,k.toString(2).replace(/0/g,"").length]);
}
console.log(rows.sort((a,b)=>a[2]-b[2]||a[0]-b[0]));
```
The secondary breakdown uses signed graph union-find on edge variables; required ijk enforces parity0 between ij,jk and parity1 between ij,ik. Compare propagated potentials on each forbidden triple; it is forced precisely when all three are in the same component with the required cyclic relative signs. If consistent and none forced, classify as hostile joint. The actual realizability check is independent exhaustive tournament enumeration.

## Structural roots
- Archive five-vertex bowtie: each proper restriction passes, while forbidden comparisons jointly force an unwanted triangle.
- S6141 named common-neighbor tensor: consistency uses the actual shared contact rather than route count.
- S6143 mod2 point-plane parity: local linear readback sometimes detects obstructions, but the hostile joint count here shows linear tests alone miss 1,560 patterns.
- [Cauchy S2 terminal permutation parity](https://github.com/eliottcassidy2000/each-problem/commit/2a8f075dc2485f5bcaf8fdfd47eceeab567a55cf) and [Parmenides XOR hull](https://github.com/eliottcassidy2000/each-problem/blob/2849042582f9a68a6c660235bef38207f3e2b98c/research-index/math-transfer-0110-0112-tournament-orbit-xor-hull.md): both separate literal labelled bits from coarse score coordinates. Collatz parity cylinders pick actual labelled bits, but the 19 obstruction types prevent arbitrary locally admissible cyclic refinements.

No claim about Collatz trajectories beyond the parity-coding bijection.
