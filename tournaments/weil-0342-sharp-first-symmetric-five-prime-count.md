# Sharp first symmetric 5p Hamilton-path count: p=3079

Transfer 342/5415, extending [S142's first symmetric 7p threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session142_tournament_odd_spectrum_20261102/minimal_gap/PROOF.md). Unlike q=7, the q=5 case requires a **pair of nonuniform interacting rotation orbits**: a single homogeneous five-orbit forces a factor3. The global odd Hamilton spectrum remains open.

**Theorem.** Let p>=5 be an odd prime. Every tournament with H=5p for p<3079 is asymmetric. The first nontrivially symmetric such count is H=15395=5*3079, with a strong ten-vertex tournament having automorphism group exactly C5. No assertion that every larger 5p has a symmetric witness. The excluded p=3 case H=15 has symmetric witnesses.

## Reduction to physical rotation orbits

Use the inherited free action on Hamilton words (|Aut| divides H), SCC product, and disjoint induced path-product lower bound from S142. If T has two nontrivial SCCs at H=5p, their counts are 5,p, and both asymmetric by the source's prime-core result for primes>3. Singleton SCCs are fixed; thus any counterexample reduces to a single strong core.

For p>=11 an automorphism of order p is impossible: its p-orbit is a regular circulant and strong. [Busch's lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), even the weaker 5^((p-1)/3), is already >5p at p11 and thereafter (the exponential/log-linear ratio increases). For p7 the inherited exact orbit table minimum175>35 excludes order7. For p5 any nontrivial automorphism group dividing25 has an element of order5. Therefore a nontrivial group always supplies a cyclic order5 action, and its nontrivial orbits have five vertices.

Every induced 5-orbit is a 5-circulant. All four presentations are isomorphic (multiplication by a unit sends one connection set to all four), with H=15 and colored path-cover polynomial F(x)=x^5+10x^3+4x. The ordered nonempty path-cover counts c!p_c, c=1..5, are 15,90,210,240,120, all divisible15. These follow by explicit DP or the Newton differences of evaluations 15,120,525,1680,4395.

If an orbit M is homogeneous relative to the rest, partition a Hamilton word into its maximal M-runs. Collapse each run to a marked port. For any fixed ordered quotient run word with c M-runs, all ordered covers of M by c nonempty paths fit equally well, because every exterior vertex sees M uniformly. The number of lifts is c!p_c. Hence H(T) is divisible15 and cannot equal5p with p>=5. This uses actual homogeneous substitution, not a guess from H(M).

Every fixed vertex sees each 5-orbit uniformly. If every pair of distinct 5-orbits has uniform cross direction, each orbit is a module, impossible. Thus at least two 5-orbits have a nonconstant cross mask. Label both by Z/5 with the same rotation; cross adjacency depends only on their relative difference. The two-orbit induced D is strongly connected, since both shores internally strong and cross arcs exist in both directions.

## Complete ten- and eleven-vertex tables

There are 4*4*30=480 ordered two-orbit presentations: choose the two circulants and a nonempty proper five-bit cross mask. Exact endpoint DP gives the entire H histogram:
```json
{"8175":80,"8245":40,"8265":40,"15395":80,"15465":120,"15505":40,"15565":40,"15745":40}
```
In particular min H(D)=8175. The smallest multiple5 in this table whose quotient is prime is 15395. The earlier quotients are 1635,1649=17*97,1653, all composite.

If there is a third 5-orbit, the disjoint product injection gives H(T)>=8175*15=122625>15395. If there are just the two orbits and a fixed vertex that sees the shores differently, D plus that vertex is strong. For every ten-vertex presentation there are two mixed fixed contacts, comprising 960 labelled boards. Their table:
```json
{"30035":80,"30215":40,"30435":40,"68505":40,"68745":80,"69485":40,"71005":40,"71095":80,"71315":80,"71465":40,"72045":40,"72305":40,"92295":40,"92995":80,"93275":40,"93295":80,"93955":40,"95095":40}
```
Its minimum is 30035>15395, so any such mixed fixed vertex is impossible below the threshold by induced monotonicity.

Finally suppose all remaining fixed vertices see D uniformly. D is a homogeneous module; if T is strong and has any exterior vertex, the quotient obtained by contracting D is strong and contains a directed triangle through the marked module. Indeed any root in a strong tournament lies in a directed triangle, by the out/in cut argument. The induced union of D with the two triangle sites has at least 3H(D) Hamilton words, by using any D path in each of the three cyclic orders of the blocks. This is >15395. This proves the all-order exclusion, reducing exactly to the finite ten-board table, not just a bounded-order search.

## Threshold witness and exact group

Use the adjacency rows (bit j in row i means i->j):
```
[838,684,376,721,419,649,306,581,170,340]
```
Rotation (0 1 2 3 4)(5 6 7 8 9) preserves this board and acts nontrivially. The two opposite cross-directions make it strong; the exact endpoint DP gives H=15395. Trial division by all primes <=55 proves3079 prime. By free action the automorphism group order divides5*3079, and no permutation of ten sites can have order3079, so the group is exactly C5.

## Replay

Two independent subset-endpoint recurrences (forward append and converse/start recursion) give identical whole histograms for 480+960=1440 actual presentations. The exact integer quantities fit safely in JS's exact integer range (<=11!); no numerical tolerance.

```js
function H(a){let n=a.length,M=1<<n,dp=new Float64Array(M*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++){let v=dp[s*n+i];if(!v)continue;
  for(let r=a[i]&~s;r;r&=r-1){let j=31-Math.clz32(r&-r);dp[(s|1<<j)*n+j]+=v}}
 let v=0;for(let i=0;i<n;i++)v+=dp[(M-1)*n+i];return v;
}
function circ(m){return Array.from({length:5},(_,i)=>[1,2].reduce((s,d)=>s|(1<<((i+(m>>(d-1)&1?d:5-d))%5)),0))}
let h10={},h11={};for(let z=0;z<4;z++)for(let w=0;w<4;w++)for(let m=1;m<31;m++){
 let a=circ(z).concat(circ(w).map(x=>x<<5));
 for(let i=0;i<5;i++)for(let d=0;d<5;d++){let j=5+(i+d)%5;if(m>>d&1)a[i]|=1<<j;else a[j]|=1<<i}
 let h=H(a);h10[h]=(h10[h]??0)+1;
 for(let s=0;s<2;s++){let b=a.slice();b.push(s?31:992);
  for(let i=s?5:0;i<(s?10:5);i++)b[i]|=1<<10;
  h=H(b);h11[h]=(h11[h]??0)+1;
 }
}
console.log(h10,h11);
```

Archive connections: [component factorization](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6), [primitive Frobenius checksum](https://github.com/eliottcassidy2000/math/commit/3c5ed5393612ee480efa34c406628b61abbe613b), [signed bipartite repair](https://github.com/eliottcassidy2000/math/commit/a469dcf96596a806f1e1b24e1233e531f996eae0). The peer's [Platonic rotation/converse classification](https://github.com/eliottcassidy2000/each-problem/commit/ff02fe108eb18afadc1f3702a6499927382eccb5) likewise distinguishes the literal cell/vertex action; in this count theorem, a single orbit is insufficient and two interacting orbits are forced. This is a sharp symmetry threshold, not a spectrum-surjectivity theorem.
