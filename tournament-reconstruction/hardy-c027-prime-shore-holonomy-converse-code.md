# Prime-state tournament shores: holonomy, converse count, and sharp marked read distance

Corpus C027 (lines 13001–13500), read in full. Extends the two-shore prime-state matching toggle in the supplied conversation to an intrinsically recoverable many-shore family. It uses the same finite transport idea as the archived [two-scale tournament/Moore atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md), not a Moore construction.

**Construction.** Let p be an odd prime, and use r ordered shores indexed i=0,…,r−1, each carrying the cyclic interval tournament on F_p: x→x+d for d=1,…,(p−1)/2. For each i<j orient all cross-arcs i→j except the return perfect matching j_(x+s_ij)→i_x, with independent s_ij in F_p. All shores are internally strong and both inter-shore directions occur, so the tournament is strong.

**Theorem.** The number of actual unlabeled classes in this family is exactly p^((r−1)(r−2)/2). Each has automorphism group C_p, diagonal translation of all shores. Two phase vectors are isomorphic iff their difference is a coboundary s'ij−sij=a_j−a_i. The intrinsically defined ordered score shores make the classification unmarked; the names of individual phase labels remain chart coordinates.

Proof: the outdegree in shore i is (p−1)/2+(r−1−i)(p−1)+i, decreasing by p−2, so every isomorphism must map every shore to itself. The cyclic interval shore is rigid up to translation: common out-neighbor count on the arc x→x+d is (p−1)/2−d. The unique successor arc at each vertex maximizes that count, and this intrinsic directed p-cycle forces automorphisms to be translations. The matching condition between shores under translations a_i is exactly s'ij=sij+a_j−a_i. The phase vector space has dimension M=binom(r,2), and the translation map has kernel diagonal and rank r−1. The quotient dimension is M−r+1, and the same diagonal kernel is precisely the automorphism group. Gauge fixing s_0j=0 gives one representative of every class. In particular the four-shore p=3 and p=5 systems have exactly 27 and 125 genuine strong tournament classes, not just an equal-size register.

**Converse theorem.** The number of self-converse classes is p^((M−floor(r/2))/2); the remaining classes form unordered converse pairs. Converse reverses shore order and negates every within-shore coordinate, so the phase involution is R(s)_ij=s_(r−1−j,r−1−i). The edge space is permuted, with floor(r/2) fixed edges. Its + eigenspace has dimension (M+floor(r/2))/2. On the coboundary subspace the induced map corresponds to negative reversal of site potentials modulo constants; its + dimension is floor(r/2). Since p is odd both eigenspaces split and dimensions subtract. This gives the stated formula. Thus at r=4 the 27 classes split into 9 self-converse plus 9 paired-converse pairs; at p=5 the 125 split into 25 self-converse plus 50 pairs. At r=5 the self-converse counts are p⁴ of p⁶.

**Marked triangle phase code.** Read h_ijk=s_ij+s_jk−s_ik for every i<j<k, a well-defined gauge invariant. The root triangles give the complete gauge-normalized vector, hence the read has dimension M−r+1 and is injective on classes. The minimum Hamming distance of the full triangle bank is exactly r−2 for r≥3. For any nonzero triangle, append each external site. The tetrahedron alternating relation forces a second nonzero triangle in that tetrahedron, different for each external site. This gives one plus r−3 nonzero reads; a single edge phase change gives exactly r−2. Thus the mark bank corrects floor((r−3)/2) arbitrary erroneous phase reports, and r−3 erasures. A single edge phase edit corresponds to changing 2p actual arcs, not one tournament arc.

With arbitrary exterior vertices fixed pointwise and each shore still marked, a nonconstant incidence column on a shore kills its translation (p prime). If a shores have such guards, the allowed potential dimension is r−a, while diagonal translations remain a kernel only when a=0. The class quotient dimension for the full inter-shore graph is therefore M−r+max(1,a). The actual values of guarded phase paths, not just their triangle sums, must then be retained; fix an anchored site and use paths to other anchors. This is why a single guarded shore does not destroy the two-shore phase orbit when the other shore can rotate.

Exact replay p=3,5,7 and r=3,4,5 enumerated 134,513 normalized phase arrays, 1,342,025 triangle checks. Each of nine banks attained the predicted minimum r−2 and exact self-converse count. Replay:
```javascript
for(let p of [3,5,7])for(let r of [3,4,5]){
 let es=[],ts=[];
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){es.push([i,j]);for(let k=j+1;k<r;k++)ts.push([i,j,k])}
 let e=new Map(es.map((x,k)=>[x.join(","),k])),free=es.filter(([i])=>i>0),min=Infinity,sc=0;
 for(let x=0;x<p**free.length;x++){
  let z=x,s=es.map(([i])=>i===0?0:(()=>{let a=z%p;z=Math.floor(z/p);return a})()),w=0;
  for(let [i,j,k] of ts)if((s[e.get(`${i},${j}`)]+s[e.get(`${j},${k}`)]-s[e.get(`${i},${k}`)]+p)%p)w++;
  if(x)min=Math.min(min,w);
  let t=es.map(([i,j])=>s[e.get(`${r-1-j},${r-1-i}`)]),v=[0,...Array.from({length:r-1},(_,j)=>-t[e.get(`0,${j+1}`)])];
  if(es.every(([i,j],k)=>(t[k]+v[j]-v[i]+2*p)%p===s[k]))sc++;
 }
 console.log(p,r,p**free.length,sc,min);
}
```

Three archive links: [two-staircases line algebra](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/simplex_tournament_mod18_20261205/TWO-STAIRCASES-LINE-ALGEBRA.md), [binary cut/cycle intersection](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [local monodromy with hidden sheets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/local_monodromy/NOTE.md). Parmenides's [exact spaced-anchor triangle distance](https://github.com/eliottcassidy2000/each-problem/blob/9812b4ba69cd84a073a54e62a5263aca17eea403/tournament-reconstruction/exact-spaced-anchor-triangle-distance.md) concerns pinned binary spine deletion; this is arithmetic holonomy on complete shore-pair contacts. Next ask which cycle-phase invariants survive Hamilton counts or score-preserving triangle reversals, not whether the count 125 alone solves Chan–Pak.
