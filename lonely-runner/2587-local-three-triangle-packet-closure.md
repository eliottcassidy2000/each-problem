# Transfer 2587 — Three intersecting triangles cannot be a closed H=7 packet

S135 [actual broad mechanism atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_broad_concept_atlas_codex_s135.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_broad_concept_atlas_codex_s135.out), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48175). The source proposes a forbidden-H7 state-lift after the C27/K33 split; its heuristic carrier ranking does not itself construct a tournament. The following is a precise local closure test for the proposed three-owner packet.

## Local overlap closure theorem

Let C_1,…,C_r be any directed triangles in a tournament whose physical intersection graph is connected. Write U for their union, of size n≥3. The induced tournament on U is strongly connected: each directed triangle is strong, and a connected union of strong subgraphs sharing vertices is strong. Consequently the number c3(U) of directed triangles is at least n−2.

Here is a direct score proof of the latter inequality. In any strongly connected tournament of size n, sort outdegrees increasingly. For every proper prefix of size j there is at least one outward arc, so its score sum is at least binom(j,2)+1. The sorted vector
    (1,1,2,3,…,n−3,n−2,n−2)
(with n=3 all entries 1) has these prefix sums exactly and the same total binom(n,2). It majorizes all such strong score vectors. Convexity of binom(d,2) gives an upper bound on sum_i binom(d_i,2) by its value on this vector. Relative to transitive scores 0,…,n−1, only the two endpoints change to 1 and n−2, losing n−2 in that sum. Since c3=binom(n,3)−Σ binom(d_i,2), the bound follows. In particular if the r marked triangles form a physical attachment tree with each new triangle contributing two new vertices, then n=2r+1 and there are at least 2r−1 triangles, so at least r−1 unmarked triangles are forced inside the union. The abstract tree overlap inventory cannot be a closed triangle list.

Now take **three distinct pairwise intersecting directed triangles**. Their union has at most seven vertices. It cannot have only four vertices (a four-vertex tournament has at most two cyclic triples). At size 6 or7 the above theorem forces at least a fourth directed triangle. At size5, the induced tournament is strong, hence has a Hamiltonian directed 5-cycle by Camion's theorem. If there are exactly three triangles, that 5-cycle supplies the fourth odd cycle. Therefore in every case the union of the three triangles itself contains at least **four distinct odd cycles**. The additional witness has length 3 or5, never needs an unbounded search or an extra physical vertex.

Activity-two OCF value 7 would require exactly three odd-cycle vertices and no disjoint pair, since I(Ω,2)=1+2|V(Ω)|+4 times the number of independent pairs plus nonnegative higher terms. If any marked cycle has length≥5, its support is strong, and contains either a strong 5-site induced tournament (by directed pancyclicity, which is classical) or itself has n=5. A strong 5-site tournament has at least three cyclic triples and a directed 5-cycle, hence four odd cycles. Otherwise all three marked odd cycles are triangles, and the local closure theorem above applies. Thus a proposed 3-owner packet listing precisely three pairwise-conflicting odd cycles cannot be support-complete. No reliance on a truncated OCF formula is needed; the full identity together with this local witness suffices. This establishes a *necessary realization audit*, not that an LRC atom supplies such a packet.

## Exact Venn-type replay

Independently enumerated all ordered Venn-membership types of three distinct pairwise intersecting triangle supports of union order≤7. Bits 1,2,4 indicate membership of the three named triangle supports. For each type, enumerate both cyclic orientations on each triangle, require consistent common arcs, fill all remaining arcs, and count cyclic triples. If exactly three, search a directed cycle of length five. There are 13 ordered Venn types (one unrealizable on four sites) and 34,928 completions. Every completion either has a fourth triangle or a directed 5-cycle. Counts in the table are total / fourth triangle / exactly 3 triangles plus 5-cycle / failure.

- n=4, membership 3,5,6,7: 0/0/0/0
- n=5, membership 1,2,4,7,7: 16/4/12/0
- n=5, membership 2,3,4,5,7: 16/14/2/0
- n=5, membership 1,3,4,6,7: 16/14/2/0
- n=5, membership 3,3,4,5,6: 16/16/0/0
- n=5, membership 2,3,5,5,6: 16/16/0/0
- n=5, membership 1,3,5,6,6: 16/16/0/0
- n=5, membership 1,2,5,6,7: 16/14/2/0
- n=6, membership 1,2,3,4,4,7: 512/512/0/0
- n=6, membership 1,1,2,4,6,7: 512/512/0/0
- n=6, membership 1,2,3,4,5,6: 512/512/0/0
- n=6, membership 1,2,2,4,5,7: 512/512/0/0
- n=7, membership 1,1,2,2,4,4,7: 32768/32768/0/0

The 5-vertex common-edge type produces 12 completions requiring the longer witness; other 5-vertex types supply six further such completions. Thus a triangle-only repair is not sufficient. All 6- and 7-vertex cases have an extra triangle. This computation verifies the local witness without needing a pancyclicity theorem for general inputs.

```js
const triples=(n)=>{let t=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)t.push([a,b,c]);return t}
let patterns=new Map;
for(let n=3;n<=7;n++){let T=triples(n),ms=T.map(t=>t.reduce((s,x)=>s|1<<x,0));for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)for(let k=j+1;k<T.length;k++){let M=[ms[i],ms[j],ms[k]];if((M[0]|M[1]|M[2])!==(1<<n)-1||!(M[0]&M[1])||!(M[0]&M[2])||!(M[1]&M[2]))continue;let C=[];for(let x=0;x<n;x++)C.push((M[0]>>x&1)+2*(M[1]>>x&1)+4*(M[2]>>x&1));C.sort((a,b)=>a-b);let key=C.join(",");if(!patterns.has(key))patterns.set(key,{n,T:[T[i],T[j],T[k]],C})}}
let out=[],checks=0;
function tri(A,[i,j,k]){return A[i][j]&&A[j][k]&&A[k][i]||A[i][k]&&A[k][j]&&A[j][i]}
function c5(A){let n=A.length;for(let root=0;root<n;root++){function dfs(v,used,len){if(len===5)return !!A[v][root];for(let u=root+1;u<n;u++)if(!(used>>u&1)&&A[v][u]&&dfs(u,used|1<<u,len+1))return true;return false}if(dfs(root,1<<root,1))return true}return false}
for(let {n,T,C} of patterns.values()){let A=Array.from({length:n},()=>Array(n).fill(-1)),stats=[0,0,0,0],all=triples(n);for(let mask=0;mask<8;mask++){
 A.forEach(r=>r.fill(-1));let good=true;const put=(i,j)=>{if(A[i][j]===0){good=false;return}A[i][j]=1;A[j][i]=0};for(let i=0;i<3;i++){let [a,b,c]=T[i];if(mask>>i&1)[b,c]=[c,b];put(a,b);put(b,c);put(c,a)}if(!good)continue;let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j]<0)E.push([i,j]);for(let m=0;m<1<<E.length;m++){for(let e=0;e<E.length;e++){let [i,j]=E[e];A[i][j]=m>>e&1;A[j][i]=1-A[i][j]}
 let nt=all.filter(t=>tri(A,t)).length;stats[0]++;checks++;if(nt>3)stats[1]++;else if(c5(A))stats[2]++;else stats[3]++;
 }}out.push({n,C,stats})}
if(checks!==34928||JSON.stringify(out)!==JSON.stringify([{"n":4,"C":[3,5,6,7],"stats":[0,0,0,0]},{"n":5,"C":[1,2,4,7,7],"stats":[16,4,12,0]},{"n":5,"C":[2,3,4,5,7],"stats":[16,14,2,0]},{"n":5,"C":[1,3,4,6,7],"stats":[16,14,2,0]},{"n":5,"C":[3,3,4,5,6],"stats":[16,16,0,0]},{"n":5,"C":[2,3,5,5,6],"stats":[16,16,0,0]},{"n":5,"C":[1,3,5,6,6],"stats":[16,16,0,0]},{"n":5,"C":[1,2,5,6,7],"stats":[16,14,2,0]},{"n":6,"C":[1,2,3,4,4,7],"stats":[512,512,0,0]},{"n":6,"C":[1,1,2,4,6,7],"stats":[512,512,0,0]},{"n":6,"C":[1,2,3,4,5,6],"stats":[512,512,0,0]},{"n":6,"C":[1,2,2,4,5,7],"stats":[512,512,0,0]},{"n":7,"C":[1,1,2,2,4,4,7],"stats":[32768,32768,0,0]}]))throw Error("audit");
console.log({checks,out})
```

Archive lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [odd-cycle overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The physical overlap graph's connectivity forces a strong induced carrier; score majorization then forces extra directed triangles. This complements the peer fixed-rank triangle-packing and complete-conflict obstruction. Neither the local packet theorem nor the scoring atlas proves the missing LRC-to-tournament realization.
