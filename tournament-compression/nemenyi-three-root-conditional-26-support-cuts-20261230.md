# Three marked roots: 26 integral support cuts conditional on the shared champion inventory

We sharpen the two-root interval theorem ([proof](https://github.com/eliottcassidy2000/each-problem/commit/07f6f864ea9d8079523bad362192f14846ca04dc), [independent proof](https://github.com/eliottcassidy2000/each-problem/commit/c6d7e7dcd34cef6140b7335c75d7746b6dc15a5c)). The new result eliminates all auxiliary integer slot counts for each outsider after specifying the shared root-order/champion inventory. The proof is uniform in the number of ballots and outsiders.

## Chain-sum lemma

Let a row's allowed vectors be a chain of binary vectors formed by starting at zero and adding distinct coordinate units in a specified order. In dimension three, use chains of length two or three (two or three added units). For any multiset of these chains C_i and any integer vector x, the following are equivalent:

1. x is the sum of one actual vertex from each chain.
2. For every nonzero v in {-1,0,1}^3 (26 choices), v dot x <= sum_i max_{a in C_i} v dot a.

First let P be the Minkowski sum of the convex hulls of the chains. Every edge direction of a summand is, up to sign, a nonzero binary vector. Each two-dimensional face of the full-dimensional P is a sum of exposed summand faces; its tangent plane contains two independent such edge directions. Their cross product is a nonzero normal in {-1,0,1}^3. Every facet is therefore among the 26 support directions. For lower dimensional P add a cube of arbitrarily small positive width: its edges have the same direction property. The 26 inequalities for P imply those for every thickening, hence membership in P by closedness.

It remains to show there are no integer holes. Represent x by nonnegative barycentric weights on each chain, with the weights summing to one per row and three additional equations fixing x. At a vertex of this bounded feasible polytope there are at most r+3 positive weights for r rows (rank bound on the active variables). Every row needs at least one, hence at most three rows have multiple positive weights. Keep the other actual vertices and subtract their integer sum. The residual integral point lies in the Minkowski sum of at most three of the twelve chain types (six permutations of the three units, stopping after two or three units). The attached exact finite check exhausts the 454 unordered multisets of one, two or three chains and every possible residual integer vector in their bounding cube. All 25,498 such tests agree: every point satisfying the 26 inequalities occurs as a sum of actual vertices. This closes the bounded residual in the general proof. The finite result is a complete enumeration of the rounding obstruction, not an extrapolation in r.

The same facet argument in four dimensions uses 90 candidate primitive normals from triple cross products of binary directions. A supplementary sample of 10,000 small chain banks found no integer holes (3,604,631 unattained vectors tested); this does **not** settle the all-bank four-dimensional rounding question.

## Ballot compiler

Take N strict total-order ballots, three named root contenders A,B,C, champion counts c_i and the prescribed win counts from each root to every other contender. Comparisons between outsiders are unprescribed.

Let y_pi be the six root-order counts, g_pi the counts of those ballots with a root as champion (necessarily the first root of pi). For outsider j let t_{j,pi} be the count with champion j and root order pi. Require nonnegative integral inventories, sum y=N, the specified three root-pair counts read from y; sum_{pi first=i}g_pi=c_i; sum_pi t_{j,pi}=c_j; and g_pi+sum_j t_{j,pi}=y_pi.

Let w_j be the vector of three roots' win counts over j, and c=(c_A,c_B,c_C). A row won by j contributes 0. A row of order pi won by a root contributes the first root's unit vector and then a residual two-unit prefix chain D_pi; all other rows may choose the full prefix chain C_pi. Thus the forced sum for every j is c. Write h_C(v)=max_{a in C} v dot a.

The exact remaining conditions are, for every outsider j and every one of the 26 directions v,

    v dot (w_j-c) <= sum_pi [ g_pi h_{D_pi}(v)
                     + (y_pi-g_pi-t_{j,pi}) h_{C_pi}(v) ].

Necessity is immediate. Conversely the chain-sum lemma realizes each outsider's placements as literal choices in the four slots around the same fixed root order on each ballot; these placements are independent of one another after assigning the champion. Place the declared champion first and sort remaining outsiders arbitrarily within slots. This gives actual strict ballots.

This is an exact integer system with six t-variables per outsider, no h_{j,pi,r} slot variables. It is *not* a claim that the remaining champion-inventory integer conditions can be relaxed to real variables. An explicit polynomial-time algorithm in N for fixed three roots is to enumerate six y counts (five free), three root-champion splits, and each outsider's six-count composition; discard local compositions by the cuts, and do a vector-sum dynamic program across outsiders with target y-g. The entries are all nonnegative and bounded by N. The algorithm uses at most O(m(N+1)^18) elementary tests as a crude bound, independent of the factorial number of possible ballots. The exponent is not claimed optimal.

## Replay

```js

const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
const vectors=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)if(a||b||c)vectors.push([a,b,c]);
const types=[];for(const p of perms)for(const k of [2,3]){let s=[0,0,0],rows=[s.slice()];for(let j=0;j<k;j++){s[p[j]]=1;rows.push(s.slice())}types.push(rows)}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
let holes=[],cases=0,checks=0;function test(ts){cases++;let s=new Set(["0,0,0"]);for(let t of ts){let z=new Set();for(const x of s)for(const y of t)z.add(x.split(",").map((v,i)=>+v+y[i]).join(","));s=z;}
 const bounds=vectors.map(v=>ts.reduce((z,t)=>z+Math.max(...t.map(x=>dot(x,v))),0));
 for(let a=0;a<=ts.length;a++)for(let b=0;b<=ts.length;b++)for(let c=0;c<=ts.length;c++){let x=[a,b,c];checks++;if(vectors.every((v,i)=>dot(v,x)<=bounds[i])&&!s.has(x.join(",")))holes.push({ts,x})}}
function run(ts,min){if(ts.length)test(ts);if(ts.length===3)return;for(let i=min;i<types.length;i++)run([...ts,types[i]],i)}run([],0);console.log({holes:holes.slice(0,10),n:holes.length,cases,checks});
```

The four-dimensional supplementary screen (not proof of saturation):
```js

function* perm(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(const x of perm(a.slice(0,i).concat(a.slice(i+1))))yield [a[i],...x]}
function det(a){if(a.length===1)return a[0][0];return a[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,i)=>i!==j))),0)}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
const k=4,ds=Array.from({length:15},(_,i)=>Array.from({length:k},(_,j)=>((i+1)>>j)&1)),norms=new Map();
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let l=j+1;l<15;l++){let d=[ds[i],ds[j],ds[l]],v=Array.from({length:k},(_,h)=>(h%2?-1:1)*det(d.map(r=>r.filter((_,i)=>i!==h)))) ;let g=v.reduce(gcd,0);if(g){v=v.map(x=>x/g);norms.set(v.join(","),v);v=v.map(x=>-x);norms.set(v.join(","),v)}} const vs=[...norms.values()];
const types=[];for(const p of perm([0,1,2,3]))for(const k of [3,4]){let s=[0,0,0,0],rows=[s.slice()];for(let j=0;j<k;j++){s[p[j]]=1;rows.push(s.slice())}types.push(rows)}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),supports=types.map(t=>vs.map(v=>Math.max(...t.map(x=>dot(x,v)))));
let checks=0,cases=0;
function test(ids){cases++;let s=new Set(["0,0,0,0"]);for(let i of ids){let z=new Set();for(const x of s)for(const y of types[i])z.add(x.split(",").map((v,i)=>+v+y[i]).join(","));s=z;}
 const bounds=vs.map((_,j)=>ids.reduce((z,i)=>z+supports[i][j],0));
 let n=ids.length;
 for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=0;c<=n;c++)for(let d=0;d<=n;d++){let x=[a,b,c,d];if(s.has(x.join(",")))continue;checks++;if(vs.every((v,i)=>dot(v,x)<=bounds[i]))return {ids,types:ids.map(i=>types[i]),x}}}
let seed=123456789;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
let hole=null;for(let i=0;i<10000&&!hole;i++)hole=test(Array.from({length:3+(i%2)},()=>Math.floor(rnd()*types.length)));console.log({normals:vs.length,cases,checks,hole});
```

## Bridges

- [Oriented cyclic-deck shuffle lattices](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md): allowed positions are ordered chain choices, not independent comparison bits.
- [Exact anonymous ballot panel work](https://github.com/eliottcassidy2000/math/commit/eda1e0ac3644d5277f6f0381eaf3b6cdd79d01bb): a bounded-dimensional residual is isolated after exact rank accounting; this ballot model has a different observation map.
- [Two-read Vandermonde separation](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): retain the individual coefficients before reconstructing a physical carrier; here the three-dimensional cut directions are sufficient only with the common root inventory.

Next: characterize the integral crown-allocation bank or find a fractional hole in its relaxation. This is not a full pairwise ballot-realization theorem, Chan–Pak proof, or an unrestricted higher-dimensional result.
