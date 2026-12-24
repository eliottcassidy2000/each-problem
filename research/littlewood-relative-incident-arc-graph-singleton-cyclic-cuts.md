# Relative degree-two incidence graph and exact singleton cyclic-cut census

Transfer 407/5413, pinned index 143, [Opus March S43](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228). S43 identified the increase in β1 under deletion, but its second numerical quotient reports negative Betti numbers. They are not zero certificates. This transfer replaces the first two relative differentials by an integral graph calculation; the third differential is not reduced to a graphic matrix by this argument.

## Named incident-arc graph

Let R=Ω(T)/Ω(T-v), n≥3, I={i:i→v}, O={o:v→o}. Write a=|I|, b=|O|, a+b=n−1. Use basis e_x of R1, choosing sign − on incoming arcs and + on outgoing arcs, so ∂1(e_x)=−v (relative to the deleted card). Thus ker ∂1 is the zero-sum lattice.

The relative Ω2 has a basis given by the following three disjoint lists:
1. Every transitive triple containing v. Count a(a−1)/2+b(b−1)/2+E, E=# arcs I→O.
2. For each forbidden endpoint with v as endpoint, choose one allowed mediator as anchor; one difference for every other mediator. For i∈I, paths v→o→i have k_i=#{o∈O:o→i} mediators, yielding (k_i−1)_+. For o∈O, paths o→i→v have l_o=#{i∈I:o→i} mediators, yielding (l_o−1)_+.
3. For a forbidden endpoint pair (i,o) with i∈I,o∈O,o→i, the path i→v→o is a relative basis vector iff it has an old mediator x with i→x→o. Choose one such x and take the difference. Let B count these pairs.

Proof of completeness: in full Ω2 every allowed 2-path either has an allowed shortcut, or is one coordinate in the zero-sum block of paths with the same forbidden endpoints. The v-containing coordinate projections have kernels exactly Ω2(T-v). In a forbidden block with endpoint v all mediators use v and the zero-sum constraint survives. In a forbidden block not ending at v at most one mediator uses v; its coordinate can vary exactly when an old mediator exists. Distinct blocks have disjoint supports. This is an integral basis and works in both distinct and regular path conventions (no repeated tournament 2-paths).

Therefore

    dim R2 = binom(a,2)+binom(b,2)+E+B
             + Σ_i(k_i−1)_+ + Σ_o(l_o−1)_+.

Each chosen basis vector has relative boundary ±(e_x−e_y): a transitive triple joins its two non-v sites; endpoint-v mediator difference joins its two mediators; mid-v difference joins i and o. Consequently ∂2^rel is, literally up to column signs, the graph incidence matrix of a multigraph on the n−1 labeled neighbors of v. In particular its nonzero Smith factors are all 1. The kernel has an integral fundamental-cycle basis. This is not just a rank equality over fields.

The same-shore edges already form complete graphs. The two shores join if E>0. If E=0, all cross-arcs point O→I, and B=0 because no old path i→x→o exists. Thus define ε=1 exactly when both shores are nonempty and E=0; otherwise ε=0. The graph has 1+ε components.

    rank ∂2^rel = n−2−ε,
    H1(T,T-v;Z) ≅ Z^ε,
    rank Z2(T,T-v) = dim R2 − (n−2−ε).

This reduces integral relative H2 to the cycle lattice of an explicit multigraph modulo projected Ω3 boundaries. The latter may still have nonunit pivots. No absolute H2 vanishing is assumed.

## Exact death-on-deletion law when the parent H1 is live

When ε=1, T is the cyclic composition of the two nonempty shores and singleton v: v→O→I→v. The child O→I has H1=0: all edges in O are coned through any fixed site of I; all edges in I through a fixed site of O; cross-edge differences are filled by transitive triples. Equivalently fix o∈O,i∈I and reduce the entire edge-cycle lattice via transitive triangles to a tree consisting of O→i and o→I. The relative H1 long exact sequence then gives H1(T)≅Z. 

Conversely if H1(T)≠0 and H1(T-v)=0, the connected child and parent imply H1(T)≅H1(T,T-v), so ε=1. Thus loss of a live H1 under deletion is exactly the singleton cyclic-cut property, over Z and every field; no generic rank criterion is needed.

For n≥4 there are at most two such marked vertices. Suppose v is marked and w∈O. If w is also marked, v∈I_w and I⊆O_w. Any x∈O−{w} must either be in O_w (then x→v is required, contradicting v→x) or in I_w (then I→x is required, contradicting x→I). Hence O={w}. Symmetrically w∈I implies I={w}. Conversely a singleton shore in the cyclic composition is marked. Therefore v is uniquely marked if both shores have size≥2; there are exactly two marked vertices iff the tournament is a cyclic composition of two singleton shores and an arbitrary (n−2)-site tournament. n=3 has all three marked on either directed triangle.

Exact labeled marked-pair count:
    
    M_n = n Σ_{a=1}^{n−2} binom(n−1,a) 2^{binom(a,2)+binom(n−1−a,2)}.

For n≥4 the count of boards with two marks is D2=2 binom(n,2) 2^{binom(n−2,2)}. D1=M_n−2D2, D0=2^{binom(n,2)}−D1−D2. The ε=1 probability at a fixed vertex is Σ binom(n−1,a) 2^{−a(n−1−a)−(n−1)}, because the arcs at v and all cross-arcs are specified. This is a marked physical cut count, not a claim that the parent with zero H1 has at most three live deletion cards.

## Exact replay

All labeled boards n=3..6:
|n|marked pairs total|ε=1|boards with 0,1,2,3 marks|
|---|---:|---:|---|
|3|24|6|6,0,0,2|
|4|256|48|40,0,24,0|
|5|5120|440|744,120,160,0|
|6|196608|5760|28928,1920,1920,0|

The relative Ω2 dimension and differential rank were independently checked against raw forbidden plus projected boundary matrices over GF(2) for all marked n=3..5 (5400 checks). The n5 archive's −1 Euler-characteristic bin of 440 matches precisely the singleton cyclic cuts; those negative values are Euler characteristics, not negative homology dimensions. The direct relative H2 calculation in S43 incorrectly reports negative Betti numbers and must be discarded, as in [transfer 406](https://github.com/eliottcassidy2000/each-problem/commit/29911678e71415add22395fc3171468660750409).

```js
function rank(cols,p=2){let B=new Map();for(let c of cols){while(c.size){let k=Math.min(...c.keys()),x=c.get(k);if(!B.has(k)){let inv=1;while(x*inv%p!==1)inv++;for(let [i,v] of c)c.set(i,v*inv%p);B.set(k,c);break;}for(let [i,v] of B.get(k)){let z=((c.get(i)||0)-x*v)%p;if(z<0)z+=p;if(z)c.set(i,z);else c.delete(i);}}}return B.size;}
function calc(A,p,rel=false){const n=A.length,paths=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)paths.push(paths[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));function rs(d,v=-1){const ok=new Set(paths[d-1].map(t=>t.join(','))),ids=new Map();let F=[],R=[];for(let t of paths[d]){let f=new Map(),r=new Map();for(let i=0;i<t.length;i++){let u=t.filter((_,j)=>j!==i),key=u.join(','),a=ok.has(key);if(a&&(v>=0&&!u.includes(v)))continue;if(!ids.has(key))ids.set(key,ids.size);let k=ids.get(key),sgn=i%2?p-1:1;r.set(k,sgn);if(!a)f.set(k,sgn);}F.push(f);R.push(r);}let f=rank(F,p);return [f,rank(R,p)-f];}let [f2,r2]=rs(2),h1=paths[1].length-n+1-r2,dim2=paths[2].length-f2;if(!rel)return {h1,dim2};let [f3,r3]=rs(3),h2=dim2-r2-r3;let rr=[];for(let v=0;v<n;v++){let child=A.filter((_,i)=>i!==v).map(row=>row.filter((_,i)=>i!==v));let c=calc(child,p);let d2=rs(2,v)[1],d3=rs(3,v)[1];rr.push({rel2:dim2-c.dim2-d2-d3,child:c.h1,d2,d3});}return {h1,h2,rr};}
function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)A[(mask>>k)&1?i:j][(mask>>k)&1?j:i]=1;return A;}
function mark(A,v){let n=A.length,I=[],O=[],r=0;for(let i=0;i<n;i++)if(i!==v)(A[v][i]?O:I).push(i);let tt=I.length*(I.length-1)/2+O.length*(O.length-1)/2,extra=0,cross=0;for(let i of I)for(let o of O){if(A[i][o]){tt++;cross++;}else{for(let b=0;b<n;b++)if(b!==v&&A[i][b]&&A[b][o]){extra++;break;}}}for(let i of I){let k=O.filter(o=>A[o][i]).length;extra+=Math.max(k-1,0);}for(let o of O){let k=I.filter(i=>A[o][i]).length;extra+=Math.max(k-1,0);}let exceptional=+(I.length>0&&O.length>0&&cross===0);return {dim:tt+extra,rank:n-2-exceptional,h1:exceptional};}
for(let n=3;n<=6;n++){let hist={},boards={};
 for(let mask=0;mask<2**(n*(n-1)/2);mask++){
  let A=board(n,mask),k=0,raw=n<=5?calc(A,2,true):null;
  for(let v=0;v<n;v++){let x=mark(A,v);k+=x.h1;
   if(raw){let q=raw.rr[v];if(q.d2!==x.rank||x.dim!==q.rel2+q.d2+q.d3)throw Error("formula");}
   hist[x.h1]=(hist[x.h1]||0)+1;
  }boards[k]=(boards[k]||0)+1;
 }console.log(n,hist,boards);
}
```

## Archive links and next problem

- [S51h B1 subspace analysis](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): an independence claim in the old boundary space must not conflate quotient directions. The new graph exhibits all first relative directions explicitly.
- [S51b dependence after projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e): local rank-criticality is meaningful only with the named edge kept; fundamental cycles give the exact relative register.
- [S52 relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): relative rank gap is not sufficient for an inclusion theorem in a higher degree.
- [Previous H1 binary deletion-deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/06dae59840fe410c3d98834f2b07bfba8bb70733): the explicit singleton cyclic cut explains the live-parent side of the deletion count; the zero-parent side needs a different argument.
- [Earlier endpoint incidence Ω3 theorem](https://github.com/eliottcassidy2000/each-problem/commit/c3f430f859931f6743a10dfb706db06c592cdd28): combines with this graph basis to compute projected Ω3 columns integrally. Ramanujan's [five-site cone comparison](https://github.com/eliottcassidy2000/math/blob/740910138f692bab834740fcaf8371b170abd6b8/research/ramanujan-paley-five-site-homogeneous-cone-comparison-h2.md) is a distinct sufficient condition for absolute H2.

Next: after choosing the fundamental-cycle basis of the incident-arc multigraph, are projected Ω3 columns enough to eliminate every cycle except the old-child winding charges? This is a concrete integral matrix problem, not a universal relative acyclicity conjecture.
