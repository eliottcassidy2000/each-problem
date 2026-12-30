# S591 independent audit: circular local tournament converse classes and marked repair

The [S591 proof](./circular-converse-necklace-stabilizer-and-repair-littlewood.md) passes independent audit. Primary attribution checked directly: [Brouwer (1980), pp. 4–5](https://ir.cwi.nl/pub/6805/6805D.pdf) establishes the antiperiodic binary necklace correspondence; [Babai–Cameron (2000)](https://doi.org/10.37236/1516) identifies the local-order switching class. No new total-enumeration claim is made.

The Pfaffian criterion correctly detects the two forbidden four-cards by absolute Pfaffian3, preserved by diagonal sign switching. Switching the root into a source forces the rest to a transitive order, unique with named root. Changing root rotates the projective circular order with chart-crossing bits complemented; all tournament isomorphisms preserve that order. The local regular carousel and all-prime Paley exclusion arguments follow directly.

For T^k the coordinate orbit returns with complement parity k/gcd(n,k), hence 2^g words if even, 0 otherwise. For RT^k, 0≤k<n, the reversed first block of length k has complement, second block length n−k ordinary; if complemented block is odd no fixed word, otherwise 2^ceil(n/2). RT^(k+n) interchanges the complemented block. Exactly n admissible reflections and twisted Burnside give A(n)=2^(ceil(n/2)−1). A subgroup of odd order r fixes exactly the antiperiodic repetitions of length n/r; correspondence on rotation and converse classes holds because reversal changes blocks by at most global complement. Divisor inversion gives refined SC count. Anti-automorphisms reverse the intrinsic oriented cyclic order, so are involutions; odd n reflections fix one site, even n fix none since two fixed vertices would reverse their shared arc. The argument applies to the small degenerate n=1,2 cases directly as well.

Independent labeled enumeration: generate actual tournament adjacency masks from all sign words, partition using generic permutations of vertices (not necklace rotations), and compare to exhaustive labeled masks via four-card Pfaffian tests. Converse and automorphism counts computed by the generic permutations.

| n | local labeled count | isomorphism classes | SC classes | SC order histogram |
|--:|--:|--:|--:|--|
|1|1|1|1|1:1|
|2|2|1|1|1:1|
|3|8|2|2|1:1,3:1|
|4|48|2|2|1:2|
|5|384|4|4|1:3,5:1|
|6|3840|6|4|1:3,3:1|
|7|46080|10|8|1:7,7:1|

All 2,097,152 labeled order-seven tournaments examined. No Pfaffian membership or isomorphism mismatch. The stabilizer counts agree with the Möbius formula, including n=15 {1:123,3:3,5:1,15:1} by direct arithmetic.

Marked repair: moving either endpoint of a backward edge in a minimum-backward-arc ordering cannot reduce that number. Each gives at least ceil((j−i)/2) candidates among the j−i−1 intermediate vertices, so the two sets intersect in an intermediate vertex on a directed triangle. Each such triangle has a unique long backward edge, so distinct backward edges are assigned distinct triangles. Root-switched triangle count equals B_r by forbidden-four-card switching invariance. Thus repair without root-incident flips costs at most B_r, and averaging gives floor(4B/n). Every flip affects at most binom(n−2,2) cards, proving lower bound. Independently verified all 201,984 labeled tournament/root combinations n=4,5,6 by minimum feedback-arc-set dynamic programming over subsets of the root-deletion tournament. All satisfy d≤B_r; this does not assert regularity preservation.

Independent executable census (generic actual permutations, not necklace constructions for the classification):
```js
for(let n=1;n<=7;n++){let pairs=[],id=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=pairs.length;pairs.push([i,j])}
const edge=(m,i,j)=>i<j?(m>>id[i][j])&1:1-((m>>id[i][j])&1),perm=[];
function gen(p,u){if(p.length===n){perm.push(p);return}for(let i=0;i<n;i++)if(!(u>>i&1))gen([...p,i],u|1<<i)}gen([],0);
function isoMask(m,p){let x=0;for(let k=0;k<pairs.length;k++){let [i,j]=pairs[k];x|=edge(m,p[i],p[j])<<k}return x}
let N=1<<pairs.length,known=new Uint8Array(N),classes=0,sc=0,hist={},totalHist={},localCount=0;
for(let w=0;w<1<<n;w++){let m=0;pairs.forEach(([i,j],k)=>{if((w>>i&1)===(w>>j&1))m|=1<<k});if(known[m])continue;classes++;let orb=new Set(),a=0;for(let p of perm){let x=isoMask(m,p);orb.add(x);if(x===m)a++}for(let x of orb)known[x]=1;let self=orb.has((N-1)^m);sc+=+self;hist[a]=(hist[a]||0)+Number(self);totalHist[a]=(totalHist[a]||0)+1;}
let cards=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)cards.push([id[i][j],id[i][k],id[i][l],id[j][k],id[j][l],id[k][l]]);
for(let m=0;m<N;m++){let local=true;for(let [a,b,c,d,e,f]of cards){let pf=((m>>a&1)*2-1)*((m>>f&1)*2-1)-((m>>b&1)*2-1)*((m>>e&1)*2-1)+((m>>c&1)*2-1)*((m>>d&1)*2-1);if(Math.abs(pf)===3){local=false;break}}if(local!==Boolean(known[m]))throw Error("wrong");if(local)localCount++}
console.log({n,N,localCount,classes,sc,hist,totalHist});}
```
