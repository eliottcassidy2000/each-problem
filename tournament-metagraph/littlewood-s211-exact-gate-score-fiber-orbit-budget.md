# S211: exact score-fiber gate count and asymptotic inverse-square rarity

**New theorem.** A complete labelled score-fiber census around the two added gate vertices admits an exact `n+1 + shifted-score ratios` formula. For odd n>=3 and a regular n-core score, the fraction of gated tournaments in the entire enlarged labelled score fiber is asymptotic to **1/n²**, with unconditional relative error O(log n/n). This needs no random-tournament asymptotic enumeration theorem. A local binomial identity gives the exact tournament-score coefficient ratio and a deterministic neighborhood-distance bound gives its limit. It extends the S211 fact that gate status is not determined by the score point.

Source: [S211 score permutohedron and gate boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/score-permutohedron/PROOF.md), [S210 closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/graded-spectrum-gates/PROOF.md), S211 square-sum named ports. The earlier packet classifies and counts representative gate-erasing switches, not all score-fiber realizations at every order. No claim that score data determines Hamilton counts.

## 1. Complete two-port census, not just triangles and squares

For any integer score vector y on n **labelled** core names put F_n(y)=#tournament realizers, zero if impossible. Add marked names a,b with scores (1,n) and core scores y+1. Write F_big for the number of realizers on these n+2 names. Then

    F_big = (n+1) F_n(y) + Σ_(u≠v in core) F_n(y+e_u−e_v).        (1)

This identity holds even if F_n(y)=0. Case a→b: a's only exit is b, and b's only incoming arc is a. All core arcs may be exactly any realization of y. These are precisely the realizations with the **specified** gate a→b. Case b→a: there is a unique core out-neighbor u of a, and unique core in-neighbor v of b. For u=v=w, the marked core retains scores y, producing n F_n(y) triangle-erasure realizations. For u≠v, each core vertex i's total score is its core score plus 1−[i=u]+[i=v]. Thus the core vector is y+e_u−e_v. Conversely every such core with those cross arcs is a unique realization, regardless of the direction of the uv core arc. The ports are recoverable from the physical tournament, so no overlap of cases occurs. This proves (1).

If y is a regular n-tournament score, n odd>=3, then every core vertex in the enlarged fiber has score (n+1)/2 strictly between 1 and n. Thus a is the only outdegree-one vertex and b the only indegree-one vertex. No other gate can exist, so exactly the a→b branch counts *all* recognizable gates. By S211's Landau slack computation every such enlarged score point is strong, with minimum unnormalized slack1. Hence for this score the proportion gated is

    P_n = 1 / [ n+1 + n(n−1) R_n ],
    R_n = F_n(y+e_0−e_1)/F_n(y).                               (2)

Symmetry of labels makes the ratio independent of the chosen distinct pair. Regular tournaments exist for every odd n (cyclic regular orientation), so the denominator is positive.

## 2. An exact binomial coefficient ratio along a root direction

This works for any feasible y with y_u>=y_v. Freeze all arcs among the remaining n−2 vertices. Each outside vertex w then has a fixed number of required wins against {u,v}, since its total score is unchanged in the two fibers. If it needs zero or two wins, both cross arcs are forced; if it needs one win, there are two choices, giving u versus v one separating win. Let m be the number of these split outside names. The pair uv itself contributes one more binary choice. Set l=m+1, d=y_u−y_v>=0. The forced both/neither cross wins make equal contributions to u and v. For y, the l binary choices must give difference d; for y+e_u−e_v, difference d+2. The total scores of u and v are unchanged, so no other constraint remains.

For each fixed outside board with a nonempty fiber, its two sub-fiber sizes are

    binom(l,(l+d)/2),    binom(l,(l+d+2)/2),

interpreted as zero when necessary. Every outside board feasible for the more unequal vector is feasible for the less unequal one: l>=d+2 implies l>=d and the parity condition is identical. Therefore summing the exact ratio gives

    F_n(y+e_u−e_v)/F_n(y)
      = E_{T uniform in F_n(y)} [(l−d)/(l+d+2)].                 (3)

Here l is read from the actual board, not an independent random bit model. The ratio formula also holds when the shifted fiber is empty (all relevant numerator ratios zero). As a consequence score coefficients are Schur-concave along each integer Robin-Hood move: whenever two coordinates differ by at least2, moving one unit from the larger to the smaller weakly increases the count, strictly when the more unequal score was feasible. Thus the maximum over feasible score vectors occurs at the balanced score (regular if n odd, near-regular if n even), with strict increase until balanced. This exact local conditional ratio is the useful part; no literature priority is claimed for the qualitative Schur-concavity.

For the regular y, d=0 and the split number m is exactly the number of outside names at which u and v have different outgoing incidences. Thus

    R_n = 1−2 E[1/(m+3)].                                    (4)

This also gives 1/2<=R_n<1 as m is odd and >=1 (l even). The lower ratio would by itself only show P_n=Theta(n^-2); the next deterministic argument obtains the sharp leading coefficient.

## 3. Universal bound on near-twin density

For any tournament T and any fixed u, let m(u,v) count outside names with opposite incidence in the rows of u and v, excluding the pair itself. Let A_k be those out-neighbors v of u with m(u,v)<=k, B_k the analogous in-neighbors. For distinct v,w in A_k, u beats w. If v loses to w, that coordinate differs, so every v has at most k losses within A_k. The average loss in that induced tournament is (|A_k|−1)/2, giving |A_k|<=2k+1. Likewise each v in B_k has at most k wins within B_k, giving |B_k|<=2k+1. Therefore

    # {v≠u : m(u,v)<=k} <=4k+2                              (5)

for every board and k, not just typical regular boards.

Sort m(u,v) nondecreasing. Its j-th value m_j satisfies j<=4m_j+2, so 1/(m_j+3)<=4/(j+10). Summing gives at most 4 H_(n+9)=O(log n). Uniform regular-board distribution is invariant under every relabelling, hence the expected value of 1/(m(0,1)+3) equals the expected mean over v≠0. By (5) it is O(log n/n). Inserting into (4) proves R_n=1−O(log n/n).

Finally (2) yields

    P_n = n^(-2) (1+O(log n/n)).

Thus at the exact same regular core score point and with the macro strong component known, a uniformly sampled realization almost surely has no gate. The probability of a=b-port replacement error is not an opaque global entropy: there are n ordered repeated ports (triangle responses), n(n−1) distinct ordered ports (quad/seam responses), and one original gate; the pair-shifted score fibers are asymptotically the same size as the regular original. The repeated-port proportion is nP_n~1/n, the distinct-port proportion 1−(n+1)P_n→1. This is a quantitative micro/macro obstruction that survives exact full score information.

## 4. Independent finite controls and explicit totals

Enumerated every labelled core through odd n=7 and verified (3) at the regular score with u=0,v=1. Counts F_n(y), F_n(y+e0−e1), split histogram, and the predicted full gate-fiber order census:

| core n | regular | shifted | split histogram m:count | enlarged fiber total | gate proportion |
|---:|---:|---:|---|---:|---:|
|3|2|1|1:2|14|1/7|
|5|24|14|1:12,3:12|424|3/53|
|7|2640|1720|1:480,3:1680,5:480|93360|11/389|

The ratios (3) from the histograms agree exactly: 1/2,7/12,43/66. The enlarged order9 figure is an exact **deduction via the case split**, not a 2^36 labelled enumeration. At core n=3 the 14-tournament fiber matches S211's independent order5 census. Replay:

```js
for(let n of [3,5,7]){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let k=(n-1)/2,fr=0,fs=0,dist={},s=new Uint8Array(n);
 for(let t=0;t<2**E.length;t++){
  s.fill(0);let a0=0,a1=0;
  for(let r=0;r<E.length;r++){let [i,j]=E[r],z=(t>>r&1)?i:j;s[z]++;
   if(z===0)a0|=1<<(z===i?j:i);if(z===1)a1|=1<<(z===i?j:i)}
  if(s.every(x=>x===k)){fr++;let m=0;
   for(let i=2;i<n;i++)m+=((a0>>i&1)!==(a1>>i&1));
   dist[m]=(dist[m]||0)+1}
  if(s[0]===k+1&&s[1]===k-1&&s.slice(2).every(x=>x===k))fs++;
 }
 let ratio=Object.entries(dist).reduce((a,[m,c])=>a+c*(+m+1)/(+m+3),0)/fr;
 if(Math.abs(ratio-fs/fr)>1e-12)throw Error('ratio');
 console.log(n,fr,fs,dist,(n+1)*fr+n*(n-1)*fs);
}
```

The counts are integer exact. For n7, the final proportion reduces to 2640/93360=11/389, not a claim about unconditioned tournaments.

Three archival roots: S211 gate-erasing triangle and directed four-cycle, S210 full-cover polynomial, S209 label-vs-class ensemble Bayes. Heraclitus's [S20au score posterior](https://github.com/eliottcassidy2000/each-problem/commit/07e33a738c21427db6e2f53d184dcd2a0e84611c) and Descartes's [two-endpoint triangle divergence](https://github.com/eliottcassidy2000/each-problem/commit/74f384953665bf2250b90d12d286cb7b4ad82e7a) are directly analogous named sidecars: the split incidence count m restores the score coefficient ratio but not the underlying arcs. The old S211 square-sum ports likewise need both marked endpoints. Next ask whether an even smaller structural query set can distinguish the rare canonical gate from the dominant two-port realizers. No unrestricted Hamilton spectrum theorem.
