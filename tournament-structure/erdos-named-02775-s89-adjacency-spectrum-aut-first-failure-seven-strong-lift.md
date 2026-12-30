# S89: adjacency spectrum first loses automorphism order at seven, and strong collisions persist

Source [mac-mini July 1 S89](https://github.com/eliottcassidy2000/math/blob/29df8ab3cd0ad42cbe0dc0d0064dda75370e4449/00-navigation/SESSION-LOG.md). The archived conjecture was that U-spectrum (ordinary tournament adjacency spectrum) might determine automorphism order and hence read the covering-needle symmetry that the skew spectrum misses. It held through n=6.

## Exact n=7 counterexample and census

Use the backward-edge mask on lexicographically ordered pairs (i,j), 0<=i<j<n, with all unmarked arcs forward. The first adjacency-cospectral Aut-order collision occurs at n=7:

    mask 646783: |Aut|=3, scores (0,3,3,3,4,4,4)
    mask 716606: |Aut|=1, scores (1,2,2,3,4,4,5)
    mask 1793785: |Aut|=3, scores (2,2,2,3,3,3,6).

All three have trace vector (0,0,24,36,60,216,504) and characteristic polynomial z^7-8z^4-9z^3-12z²-4z. The first has a sink; the second is asymmetric. Thus even ordinary adjacency spectrum cannot always read symmetry, and its collision mixes different score vectors. The exact n≤7 census gives

[
  {
    "n": 2,
    "classes": 1,
    "adjacencySpectra": 1,
    "mixedAutBuckets": 0
  },
  {
    "n": 3,
    "classes": 2,
    "adjacencySpectra": 2,
    "mixedAutBuckets": 0
  },
  {
    "n": 4,
    "classes": 4,
    "adjacencySpectra": 3,
    "mixedAutBuckets": 0
  },
  {
    "n": 5,
    "classes": 12,
    "adjacencySpectra": 9,
    "mixedAutBuckets": 0
  },
  {
    "n": 6,
    "classes": 56,
    "adjacencySpectra": 28,
    "mixedAutBuckets": 0
  },
  {
    "n": 7,
    "classes": 456,
    "adjacencySpectra": 168,
    "mixedAutBuckets": 1
  }
]

The order-seven mixed bucket is unique, and contains the three named classes. Enumerate unlabeled classes by adjoining one new vertex in every possible orientation to every preceding class and canonicalizing by sorted score order followed by all within-score permutations. This covers every tournament by deleting a vertex, and the number of permutations producing the least mask is exactly its automorphism order. Trace powers through n determine the characteristic polynomial by Newton identities. The replay uses exact integers.

## Infinite persistence, including strong tournaments

For any square adjacency matrix A of a tournament, let P(z)=det(zI−A), R(z)=1^t adj(zI−A)1. Since A+A^t=J−I, the matrix determinant lemma gives the polynomial identity

    (-1)^n P(-z-1)=det(zI−A^t+J)=P(z)+R(z).

Hence R is determined by P, not an extra spectral mark. This is a useful explicit coronal version of the [peer's Sigma redundancy](https://github.com/eliottcassidy2000/each-problem/commit/550b4952bbbfa74452588c90182b632f5cf8d83a).

Appending transitive singleton SCCs in an ordered sum multiplies P by powers of z and preserves |Aut|, since every automorphism preserves the SCC order and each singleton is fixed. Thus mixed Aut adjacency spectra occur at every n>=7.

For the strong version, put A→x→L→A, where x is singleton and L is a transitive block of r sites. Its characteristic polynomial is determined entirely by P and R (block Schur complement): after eliminating A, the remaining (r+1)-block has determinant built from z, the transitive L adjacency, and the rank-one parameter R/P. In particular for r=1, the polynomial is z²P−R. It follows that this operation preserves adjacency cospectrality. It is strongly connected when A is nonempty and r>=1.

Take the first two named boards at order seven and wrap with r=1 or r=2. The L vertices are exactly the unique highest-degree vertex (r=1), or two vertices of degrees 7,8 (r=2); all original vertices have degree <7. The singleton x is fixed as the unique external vertex that beats every L vertex. Hence both wrapped automorphism orders remain 3 and 1 respectively. This gives strong pairs at n=9 and n=10. To extend at increments of two, use r=1: in a strong core of n vertices, original outdegrees lie in [1,n−2], so wrapped original degrees lie in [2,n−1], and x and L are uniquely identified by degrees 1 and n. Both are fixed and |Aut| is preserved. Thus strong cospectral pairs with different automorphism orders exist at every n>=9. No claim is made about strong minimality at eight, nor that these enlarged pairs are prime/module-free.

## Replay

```js
function edges(n){const e=[],ix=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=e.length;e.push([i,j]);}return{e,ix};}
function mat(n,b){let {e}=edges(n),A=Array.from({length:n},()=>Array(n).fill(0));for(let k=0;k<e.length;k++){let[i,j]=e[k];if(b>>k&1)A[j][i]=1;else A[i][j]=1;}return A;}
function canon(A){let n=A.length,{e}=edges(n),d=A.map(r=>r.reduce((a,b)=>a+b,0)),order=d.slice().sort((a,b)=>a-b),key=Infinity,aut=0;function rec(p,u){let k=p.length;if(k===n){let m=0;for(let i=0;i<e.length;i++){let [v,w]=e[i];if(A[p[w]][p[v]])m|=1<<i;}if(m<key){key=m;aut=1}else if(m===key)aut++;return;}for(let j=0;j<n;j++)if(!(u>>j&1)&&d[j]===order[k])rec([...p,j],u|1<<j)}rec([],0);return{key,aut};}
function trace(A){let P=A.map(r=>r.slice()),tr=[];for(let k=1;k<=A.length;k++){tr.push(P.reduce((s,r,i)=>s+r[i],0));P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0)));}return tr;}
function gen(prev,n){let seen=new Map();for(let b of prev){let A=mat(n-1,b);for(let t=0;t<1<<(n-1);t++){let M=A.map((r,i)=>[...r,(t>>i&1)]);M.push(Array.from({length:n},(_,i)=>i===n-1?0:1-(t>>i&1)));let a=canon(M);seen.set(a.key,a.aut)}}return seen;}
function run(maxn){let prev=[0],out=[];for(let n=2;n<=maxn;n++){let M=gen(prev,n);prev=[...M.keys()];let G=new Map;for(let [mask,aut] of M){let A=mat(n,mask),tr=trace(A),key=tr.join(",");if(!G.has(key))G.set(key,[]);G.get(key).push({mask,aut,tr,score:A.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b)});}let mixed=[...G.values()].filter(g=>new Set(g.map(a=>a.aut)).size>1);let res={n,classes:M.size,spectra:G.size,mixed:mixed.length,first:mixed[0]??null};out.push(res);if(mixed.length)break;}return out}
console.log(JSON.stringify(run(7),null,2));
```

The n=6 archived discriminating observation is exact but cannot extrapolate to a general automorphism or cover-needle classifier. A rank-one spectral statistic is not a substitute for the actual named automorphism action. Contrast [S86's first full SC cospectral grid-H-score twins](https://github.com/eliottcassidy2000/each-problem/commit/1b904331e0a0cf762fd54998b16be224f05421a0): the present collision already breaks at seven if the target is |Aut| itself.
