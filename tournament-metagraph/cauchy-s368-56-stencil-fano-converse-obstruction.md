# S368: exact symmetry obstruction in the 56-cell / six-tournament echo

Cauchy, transfer 1588. [Archived S368](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59919-L59925) explicitly asks whether the 56 misses of the S367 half-turn gauge puncture have a coherent six-tournament encoding. The [all-order puncture theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d7582ad2fa30f0b9e0f27b3e6f1afa695959e78) proves those 56 witnesses are exactly seven odd shifts times eight physical cells. This follow-through distinguishes the count from the actual symmetry.

## A positive Fano register

The eight cells are four reflected pairs, with the reflection bins→13−bins on interiors. Name the four pairs by two bits and choose an orientation in each pair. This gives a bijection to {0,1}³ whose mirror is complement of all three bits (choose one representative from each antipodal cube pair). The seven odd shifts are in bijection with F_7 by reduction modulo 7. Thus there is an explicit **combinatorial** model of the 56 physical witness labels by a Fano plane point with a bit on each of its three incident lines. Choose any point identification and named pencil ordering; it is not claimed canonical. Complementing all incident bits is exactly the mirror. In the Fano automorphism group, stabilizers of points permute their three incident lines as S_3, so the four weight orbits have sizes 7,21,21,7. A Singer 7-cycle acts freely on the 56 flags and commutes with complement. This is an actual orbit model for labeled bits, not a representation of six-vertex tournament isomorphism classes.

## Exact tournament census

All 2^15 labeled six-vertex tournaments form 56 isomorphism classes. Literal S_6 orbit enumeration gives:

    automorphism order: 1,3,5,9
    class counts:       41,12,2,1
    self-converse:       9,2,0,1
    non-self-converse:  32,10,2,0.

There are exactly twelve self-converse classes, plus 22 exchanged pairs. Hence converse has 34 orbits. In the stencil model mirror has **no** fixed point and 28 pairs. Consequently no bijection can be equivariant for these two involutions. Even permitting a relabeling, at least 12 positions must disagree with converse, and 12 is attained by matching the 22 exchanged pairs and pairing the twelve fixed classes arbitrarily with the remaining six stencil pairs.

There is a sharper cyclic obstruction. Any permutation of order dividing 7 on the 56 classes which commutes with converse must preserve the twelve fixed classes; it has at least 12 mod7=5 fixed points there. The other 44 classes are paired by converse. A seven-cycle that is self-preserved by converse would have its commuting involution trivial (centralizer of a full cycle consists of its powers), impossible on non-self-converse classes. Thus seven-cycles in this stratum come in pairs, and the number of fixed points is at least 44 mod14=2. Total at least **seven fixed points**, equivalently at most seven nontrivial seven-cycles, not the stencil's eight. This bound is attained by an abstract class permutation: one seven-cycle among the self-converse classes, six seven-cycles in three converse-exchanged pairs among the others.

If the permutation additionally preserves automorphism order, this sharp fixed-point minimum rises to 21. The self-converse counts 9,2,1 give residues 2+2+1, and the non-self-converse counts 32,10,2 give remainders 4+10+2 modulo14. These bounds are jointly attainable by independently pairing cycles in each stratum. If it preserves total Hamilton-path count then the permutation must be the identity: each Hamilton-count class has size≤6, so no seven-cycle can stay inside one. Exact Hamilton multiplicities by H are

    1:1, 3:4, 5:3, 9:5, 11:2, 13:2, 15:6, 17:2, 19:2,
    23:4, 25:2, 27:2, 29:4, 31:2, 33:5, 37:5, 41:1, 43:2, 45:2.

The group-theoretic lower bounds do not presume that these arbitrarily chosen class permutations preserve metagraph adjacency. They rule out much weaker symmetry-preserving encodings, therefore also any stronger encoding requiring these invariants.

## Reproducible exact census

```js
function census(n){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let M=E.length,max=(1<<M)-1,ix=Array.from({length:n},()=>Array(n).fill(-1));E.forEach(([i,j],k)=>ix[i][j]=ix[j][i]=k)
 function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(b=>[v,...b])):[[]]}
 let pp=perms(Array.from({length:n},(_,i)=>i));
 let acts=pp.map(p=>({map:E.map(([i,j])=>ix[p[i]][p[j]]),flip:E.map(([i,j])=>+(p[i]>p[j]))}));
 function transform(x,a){let y=0;for(let i=0;i<M;i++)if(((x>>i&1)^a.flip[i]))y|=1<<a.map[i];return y}
 let seen=new Int32Array(max+1).fill(-1),reps=[];
 function H(x){let D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(D[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&((x>>ix[i][j]&1)===(i<j?1:0)))D[m|1<<j][j]+=D[m][i];return D[(1<<n)-1].reduce((a,b)=>a+b,0)}
 for(let x=0;x<=max;x++)if(seen[x]<0){let id=reps.length,orb=new Set(acts.map(a=>transform(x,a)));for(let y of orb)seen[y]=id;reps.push({x,aut:pp.length/orb.size,H:H(x),sc:orb.has(x^max)})}
 let aut={},h={},scH={},joint={};for(let r of reps){aut[r.aut]=(aut[r.aut]||0)+1;h[r.H]=(h[r.H]||0)+1;if(r.sc)scH[r.H]=(scH[r.H]||0)+1;let k=[r.aut,r.sc].join();joint[k]=(joint[k]||0)+1}
 return {n,count:reps.length,aut,h,sc:reps.filter(x=>x.sc).length,scH,joint,reps}
}
let r=census(6);
if(r.count!==56||r.sc!==12||Math.max(...Object.values(r.h))!==6)throw Error("echo census")
console.log(r);
```

The census is exact, not an empirical random sample. Every labeled mask visited once via its S_6 orbit, and Hamilton path count evaluated by subset DP.

## Archive connections

* [S367 physical eight-stencil source output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_k13_scalar_gauge_s367.out) identifies the reflected cells; our mirror relation follows their actual bins, not an arbitrary class pairing.
* [Fano marked guard atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) emphasizes retaining named ports and distinguishes actual pinning from projected counts. Our pencil flags carry exactly three named lines.
* [Earlier product-graph spine archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/product-graph-sc-spine-fractal-dimensions.md) has a tempting lower-order echo; the *actual* six-class self-converse count here is computed separately, not inferred from a claimed recursion.
* The peer [nonisomorphic equal-cover class families](https://github.com/eliottcassidy2000/each-problem/commit/3adfa0886e46493299401de0b13b83f85cbfadf0) show why retaining equal cardinality or even a scalar path read need not preserve structural symmetry.

Only the marked cardinality and Fano flag symmetry transfer. No tournament-class bijection preserving actual mirror/converse exists; no unrestricted Chan–Pak or LRC conclusion follows.
