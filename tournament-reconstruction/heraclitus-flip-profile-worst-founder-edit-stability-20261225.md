# Gaussian flip profile: worst-founder classification by edit distance

25 Dec 2026. Extends [Parmenides's full cutoff profile](https://github.com/eliottcassidy2000/each-problem/commit/d252e239c350f9be1c5e1a919794a7f1dd6beeb2), [Lagrange's independent proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798220218076199) and the [exact score Bayes observer](https://github.com/eliottcassidy2000/each-problem/commit/3f7afebd032b6f81b93f5b33a08089ec592329d7). Given their proved full profile, the asymptotically worst founders have a precise structural characterization: they are exactly the sequences at o(n²) arc-flip distance from a transitive tournament. This class includes nontransitive and strongly connected examples. No new cutoff theorem or claim for its earlier regular-founder window is made here.

Let d_1≥…≥d_n be the outdegrees in named sorted order. Set t_i=n−i and let B be the number of backward arcs in this order, L their total length, and c_3 the number of directed triangles. Write B_min for minimum number of flips to a transitive board (over all orders). Then for every n≥2,
    B_min ≤ B,
    B²+nB ≤ 4 n c_3,
    c_3 ≤ (n−2) B_min.
Hence B≤(sqrt(n²+16nc_3)−n)/2, a finite bound valid for arbitrary ties in the score sort. This is an edit certificate, not a Hamiltonian count estimate.

## Proof

The prefix deficit g_k=Σ_(i≤k)(t_i−d_i) is exactly the number of backward arcs crossing the kth cut. Indeed all internal arcs of the prefix contribute binom(k,2) to its degrees; its remaining possible k(n−k) outgoing contacts lose precisely the backwards edges. So g_k≥0 and Σ_(k=1)^(n−1)g_k=L. Also g_n=0. Summation by parts, using t_i−t_(i+1)=1 and d_i≥d_(i+1), gives
    2c_3=Σ_i (t_i²−d_i²)
         =Σ_(k<n) g_k [(t_k+d_k)−(t_(k+1)+d_(k+1))]
         ≥Σ_(k<n)g_k=L.
The first identity follows by counting transitive triples as Σ binom(d_i,2). In fact 2L=2c_3+Σ_i(t_i−d_i)², by expanding squares; this is an exact additional score correction.

In a fixed order at most n edges have any given positive length. To minimize the sum of B distinct backward-edge lengths under this relaxation, fill the shortest lengths first. If B=nq+r, 0≤r<n, then L≥nq(q+1)/2+r(q+1)≥B²/(2n)+B/2. Combine with the previous inequality. For the reverse bound, fix an optimal transitive order: every cyclic triangle contains a backward edge, and each backward edge lies in at most n−2 triangles. This proves all assertions.

## Consequence in the cutoff window

The full TV limit at fixed offset c is determined by E=lim n^(-3)Σs_i², where s_i=2d_i−n+1; maximal E is 1/3 and
    E_n=(1−1/n²)/3−8c_3/n³.
Therefore the profile reaches the transitive limiting maximum iff c_3=o(n³), iff B_min=o(n²), iff sorting by score alone gives o(n²) backward arcs. This equivalence is not a statement that the finite worst-case founder is unique. Moreover for fixed c, the profile function P_c(E)=2Φ(E e^(-4c)/(2sqrt2))−1 has derivative bounded above and bounded away from zero on [0,1/3]. The deterministic profile deficit is thus Θ_c(c_3/n³), bracketed between constants times B_min²/n⁴ and B_min/n². The existing profile theorem adds only its uniform o(1) remainder; a relative rate for vanishing deficits is not inferred.

Both powers are necessary as deterministic structural bounds. Reverse the edge from first to last of a transitive order: B_min=1 and c_3=n−2. Conversely take k transitive-in-order blocks, each an equal q,q,q cyclic blowup with transitive interiors. Then n=3kq, c_3=kq³, B_min=kq². Inside each block all q³ triples meeting the three shores are cyclic and one changed edge destroys at most q of them, so ≥q² edits are necessary; reversing a whole shore-contact realizes equality. This gives c_3=3B_min²/n even when q=o(n), hence the square-root exponent cannot be improved uniformly.

## Replay

All 33,866 labeled tournaments through order six check the finite score-sort bound without numerical tolerance.

```js
let checks=0;for(let n=2;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
for(let x=0;x<2**E.length;x++){let A=Array.from({length:n},()=>Array(n).fill(0));
for(let [k,[i,j]] of E.entries())A[(x>>k)&1?i:j][(x>>k)&1?j:i]=1;
let d=A.map(r=>r.reduce((a,b)=>a+b,0)),p=Array.from({length:n},(_,i)=>i).sort((i,j)=>d[j]-d[i]),B=0,L=0,c=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(A[p[j]][p[i]]){B++;L+=j-i}for(let k=j+1;k<n;k++)if(A[i][j]+A[j][k]+A[k][i]===3||A[i][j]+A[j][k]+A[k][i]===0)c++}
if(B*B+n*B>4*n*c||L>2*c||2*n*L<B*B+n*B)throw Error([n,x]);checks++}}
if(checks!==33866)throw Error("count");
```

Three archive lenses: [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [charged score-prefix majorization](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/hardy-crypto-note-088-edge-strong-tournament-score-majorization-triangle-minimum.md) and [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). The physical backward-edge lengths are a different named observer from the limiting scalar energy, and convert the profile extremizers into an actual structural edit condition.
