# S100 transfer: the Fano orientation cube is a perfect Hamming repair code

Source [kind-pasteur S100](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb). Its striking Fano obstacle/optimizer analogy needs a literal carrier: the order-seven Paley tournament has FOURTEEN cyclic triples, not seven. The following fixed-incidence result makes the optimizer repair geometry exact without claiming to prove a forbidden Hamilton count.

## Literal Fano bank and two Hamilton values

On Z/7 let A_i={i,i+1,i+3}, i=0,...,6. Each unordered pair belongs to exactly one A_i, because the six oriented differences in {0,1,3} are distinct and nonzero. Orient the lines cyclically in the order (i,i+1,i+3) or the reverse, with sign bits m_i. Each of the 128 boards is a regular tournament (each vertex belongs to three lines, with one outgoing and one incoming arc per line). The zero mask is Paley, with steps 1,2,4.

The following identities hold for every mask m (bits ordered by i=0,...,6):
- H=189 precisely when m is in the kernel of the binary parity check rows 23,46,75 (rows encoded as low-bit-first natural masks).
- Otherwise H=171.
- The same kernel is precisely the boards in which every arc is contained in exactly two directed triangles, i.e. the doubly regular boards on seven sites. The three rows are independent; their seven column vectors are distinct and nonzero. Thus the good masks constitute the perfect [7,4,3] binary Hamming code. Every nonoptimal orientation has a UNIQUE one-line reversal reaching an optimal orientation, preserving all seven named scores.

Here is a complete finite proof, using the elementary subset recurrence for Hamilton paths and literal directed-edge triangle counts. It requires only 128*7*2^7 DP registers and no isomorphism classification.

```js
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
const rows=[23,46,75], cols=Array.from({length:7},(_,i)=>rows.reduce((z,r,j)=>z|((r>>i&1)<<j),0));
if(new Set(cols).size!==7||cols.includes(0))throw Error("columns");
let hist={};
for(let m=0;m<128;m++){
 const a=Array.from({length:7},()=>Array(7).fill(0));
 for(let i=0;i<7;i++){let v=[i,(i+1)%7,(i+3)%7];for(let j=0;j<3;j++){let x=v[j],y=v[(j+1)%3];if(m>>i&1)[x,y]=[y,x];a[x][y]=1;}}
 for(let i=0;i<7;i++)if(a[i].reduce((s,x)=>s+x,0)!==3)throw Error("score");
 const d=Array.from({length:128},()=>Array(7).fill(0));for(let i=0;i<7;i++)d[1<<i][i]=1;
 for(let s=1;s<128;s++)for(let i=0;i<7;i++)if(s>>i&1)for(let j=0;j<7;j++)if(!(s>>j&1)&&a[i][j])d[s|1<<j][j]+=d[s][i];
 let H=d[127].reduce((x,y)=>x+y,0),good=rows.every(r=>pc(r&m)%2===0),reg=true;
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(a[i][j]){
  let c=0;for(let k=0;k<7;k++)c+=a[j][k]*a[k][i];if(c!==2)reg=false;
 }
 if(H!==(good?189:171)||reg!==good)throw Error("check");
 hist[H]=(hist[H]||0)+1;
}
if(hist[171]!==112||hist[189]!==16)throw Error("histogram");
```

The unique repair follows algebraically, not from a nearest-neighbor search: a nonzero syndrome is precisely one of the seven distinct columns. Flipping that coordinate kills the syndrome, and no other single coordinate does. Thus the syndrome is an exact 3-bit repair observer for a 7-bit protected-score chart.

## Two Fano planes, not one

The Paley directed triples comprise A_i and B_i={i,i+2,i+3}, each seven-element translation orbit a Steiner triple system. They are cyclic since the step words are permutations of (1,2,4). The only positive three-step sums from {1,2,4} congruent to zero modulo 7 are 1+2+4, giving these two cyclic orbits. Their edge-sharing bipartite graph is itself a Heawood incidence graph: A_0 meets B_0,B_1,B_5 in an edge and translation generates the remaining rows. The differences of {0,1,5} run through the six nonzero residues once. Consequently the conflict graph is connected, and its only two proper bipartition choices are the two Fano systems. More generally a doubly regular order 4k+3 tournament has each directed edge in k+1 directed triangles, so the literal cycle-block design is 2-(4k+3,3,k+1), not a Steiner system except k=0.

## Baer decomposition all q

The archived partition of PG(2,4) into three PG(2,2) generalizes exactly. Regard F_(q^6) as a three-dimensional F_(q²)-space. The embedded F_(q³) maps its nonzero elements to PG(2,q²); two give the same point precisely when their ratio lies in F_q^*=F_(q³)^*∩F_(q²)^*. A basis of F_(q³) over F_q remains independent over F_(q²) (coprime extension degrees), so these projective points are a standard Baer subplane PG(2,q). Multiplication by F_(q^6)^* is a projective Singer action after quotienting by F_(q²)^*. The subgroup image of F_(q³)^* has order q²+q+1 and its cosets partition the full point set into q²−q+1 Baer subplanes. This is a geometric decomposition, not a theorem about arithmetic realizability of Hamilton path counts.

Archive connections: [binary cut/cycle chart parity](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md); [Fano-compatible hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05); [two-score-root switch](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d). The peer's [two-endpoint SCC repair](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24) works in a different score chart: full regularity already ensures strong connectivity, while the Hamming line reversal improves the Hamilton statistic within the full fixed-score register.
