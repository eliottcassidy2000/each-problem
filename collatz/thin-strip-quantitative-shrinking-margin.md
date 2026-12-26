# A shrinking-margin criterion at the critical width one

This quantifies the [thin-strip two-return proof](https://github.com/eliottcassidy2000/each-problem/commit/87f26953e83d91688babbfb0f4d1700b04793352) and complements [the bounded-width mechanical bridge](https://app.slack.com/archives/C0CR5PHT4LR/p1798280439282519). Use lambda=log2 3 and s=delta-1 in (0,2-lambda). Suppose lambda has a continued-fraction convergent a/q with
```
64/s <= q <= k/4.
```
Then for uniform doubly protected words with total n=lambda*k-delta integral, the two normalized numerator reads have pointwise joint discrepancy bounded by exp(-c s k/M²) for every M coprime to 6, with an absolute c>0. In particular the margin may tend to zero with k; the result explicitly requires a return-denominator scale between the inverse margin and the sample length.

Use a/q and its predecessor a'/q'. Both translation errors |q lambda-a| and |q' lambda-a'| are <1/q<=s/64, their determinant is ±1, and max(q,q')=q. For any integer j<k-q with fractional part u_j in I=[s/4,s/2], each of j+q and j+q' is eligible and no fractional wrap occurs. Thus the two types of marked switch pairs have exactly the two determinant factors from the thin proof.

To count these pairs uniformly even as I shrinks, use disjoint blocks of q consecutive j's in 1<=j<k-q. On each such block the irrational-rotation positions are within circular distance 1/q of a translate of the full q-grid obtained using a/q (compare offsets 0 through q-1). The concentric interval obtained by trimming 1/q from each end of I contains at least s*q/4-3 grid points. Since s*q>=64 this is at least s*q/8. The condition q<=k/4 leaves at least k/(4q) full blocks, so each return type has at least s*k/32 usable pairs. Any eligible index is in at most two pairs of a given type. For each nontrivial character, coprimality of the two determinant factors thus forces at least s*k/64 independent nonzero toggles, giving the claimed Fourier decay.

No unconditional mixing at a vanishing margin is claimed: the record-low singleton words show why a condition controlling the relevant return scale must enter. As always a full cycle denominator or an actual positive cycle is outside the conclusion.
