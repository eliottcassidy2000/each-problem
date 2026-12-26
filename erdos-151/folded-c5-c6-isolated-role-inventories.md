# Two more folded-near inventories: C5+4I and C6+3I

This is the restricted Erdős #151 nine-matching/three-tree chart with max folded near degree two and distinct named balanced six-cuts on twelve physical sites. It extends [the C7/C8 carrier closure](https://app.slack.com/archives/C0CR5PHT4LR/p1798283014994319) and [the C9 swap carriers](https://github.com/eliottcassidy2000/each-problem/commit/961ad22b0b7d2f00474af5dd7f4d97e4c77ba9e8). The folded near graph is not the expensive-pair graph.

Use the existing harmonic price reduction H=9I−A+C, where A denotes near (folded distance 1) and C positive (folded distance 2). The cycle's distance-two contacts are forced positive, and there are two per role in both C5 and C6. The isolated rows have none. At this minimal matrix every row sums to 9, giving price r=1. Any optional positive contact makes the price strict: derivative at the minimum is −2/81 per optional symmetric entry and price is nonincreasing throughout the non-universal interpolation. Universal cases are already separately excluded. Thus it suffices to examine equality: all non-near, non-forced contacts are folded distance three. The raw harmonic repeat debt at this equality is zero; no repeat is allowed except on named cuts or off-name cuts meeting every name at 2 or 4.

Orient successive cycle names to differ by one in/out swap. The resulting cyclic swap labels are periodic even if the final oriented cut is the complement of the first. Two consecutive swaps are disjoint, since their endpoint names have folded distance two. Folded distance d means a literal symmetric difference of size 2d or 12−2d.

## C5+4 isolated roles: impossible geometry

Over three consecutive swaps the two outer swaps must meet exactly once: the endpoint folded distance is two so the symmetric difference must have size four (eight is too large). Each swap has two distance-two neighbors. Their shared sites are different because those two neighbors are themselves consecutive and disjoint. So the physical swaps form a five-cycle on five sites. An isolated cut can be oriented to meet every oriented cycle name in exactly three sites: the two orientations both give the same count three. Its intersection is preserved across each swap, hence it includes either the entire five-site swap component or none. Up to complement it therefore consists of this component and one of the seven unused sites. Two distinct such isolates meet in five sites, and hence are near, a contradiction.

## C6+3 isolated roles: one surviving name chart, no physical bank

Any three consecutive swaps are disjoint, since their endpoint names have folded distance three. In four successive swaps only the first and fourth can intersect. Their endpoint names have folded distance two, so opposite swaps must either be identical (XOR size four) or disjoint (size eight), not intersect in one site. Distinct opposite pairs are completely disjoint. If j of the three opposite pairs coincide then precisely 12−4j sites occur an odd number of times. Closure of the folded cycle requires XOR size zero or twelve. Thus j=0 (six disjoint swaps, twisted return) or j=3 (three disjoint swaps, repeated, untwisted return).

In the twisted case, every isolate chooses three whole two-site swap blocks; any two such names intersect in even size and cannot be isolated from one another. In the untwisted case let R be the three unused sites inside the initial name, and R' the three unused sites outside. These memberships never change. An isolate selecting zero or three whole swap blocks has a fixed name whose intersection with every other possible isolate has folded distance two. Otherwise orient each isolate to select exactly one whole swap block. It then includes four unused sites: two from R and two from R', so omits one site from each. For two isolates to intersect in three, they must choose different swap blocks and their omission pairs must share exactly one coordinate. Three pairwise intersecting edges of the bipartite omission board all use a common endpoint. This gives a single chart after swapping R with R' by complement and permuting unused sites. The three distinct selected swap blocks and the three opposite omission sites can be aligned by the same unused-site permutation, without altering the cycle.

Representative oriented masks are `469,470,474,490,489,485,3459,2956,1968`. The only off-name balanced cuts on which repeats may be free have representative masks `399,435,3651`. Test the 30 literal matching menus per role, removing repeated failures outside the free bank and physical edge collisions. The root has 30 options; **each root option leaves an empty candidate list at some other role**. Thus the forward-filtered recursion has depth vector (1,0). It does not assert that the root has no isolated legal matching.

~~~js
function c6(){
let names=[],sw=[3,12,48,3,12,48],s=(1<<0)|(1<<2)|(1<<4)|(1<<6)|(1<<7)|(1<<8);for(let x of sw){names.push(s);s^=x}
for(let i=0;i<3;i++)names.push(sw[i]|(4032^(1<<6)^(1<<(9+i))));
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;}, cuts=[];for(let z=1;z<4096;z+=2)if(pc(z)===6)cuts.push(z);
const folded=z=>z&1?z:4095^z;
let wanted=names.map(folded),free=cuts.filter(z=>names.every(v=>[2,4].includes(pc(v&z)))),A=new Set(wanted.concat(free)), dis=cuts.filter(z=>!A.has(z)), N=Array(10).fill(0);
const opts=names.map(v=>{const vv=[];for(const mask of [v,v^4095]){const L=Array.from({length:12},(_,i)=>i).filter(i=>mask>>i&1);function rec(L,P){if(!L.length){let E=0n,F=0n;for(let [i,j] of P)E|=1n<<BigInt(i*12+j);for(let i=0;i<dis.length;i++)if(P.every(([a,b])=>((dis[i]>>a^dis[i]>>b)&1)===0))F|=1n<<BigInt(i);vv.push({E,F,P});return}let [a,...T]=L;for(let j=0;j<T.length;j++)rec(T.filter((_,i)=>i!==j),P.concat([[a,T[j]]]));}rec(L,[]);}return vv});
function go(P,E,F,k){N[k]++;if(!P.length)return;let j=0;for(let i=1;i<P.length;i++)if(P[i].length<P[j].length)j=i;for(let o of P[j]){let U=E|o.E,V=F|o.F,Q=P.filter((_,i)=>i!==j).map(v=>v.filter(p=>!(p.E&U)&&!(p.F&V)));if(Q.every(row=>row.length))go(Q,U,V,k+1);}}
go(opts,0n,0n,0);return {names,wanted,free,N,fold:names.map(a=>names.map(b=>Math.min(pc(a&b),6-pc(a&b))))};}
console.log(c6());
~~~

These are two complete folded-near inventories in the stated chart. They do not close other mixed near inventories or unrestricted #151.
