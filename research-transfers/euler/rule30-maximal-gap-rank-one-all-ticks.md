# A rank-one maximal-gap test at every Rule 30 depth

Write F_t for the binary local rule after t≥1 iterations, on its 2t+1-site light cone. Define A_t and B_t as the signed sums of (-1)^F_t over the 2t−1 interior input bits with the left endpoint fixed at zero and the right endpoint fixed at zero or one, respectively. Put D_t=A_t−B_t.

For a uniform input on a ring of n≥3 sites, any nonempty output mask with a circular gap greater than 2t has zero Walsh coefficient after t steps. Indeed F_t is left-permutive in its extreme left bit by induction, and such a gap makes that bit private to one marked cone. Hence the first nonzero order is at least ceil(n/(2t)).

If n=2tk≥3, mark exactly every 2t-th site. Its unnormalized Walsh coefficient is **D_t^k**. In particular whenever D_t≠0, the exact first detection order on every ring whose length is divisible by 2t is n/(2t), and these equally spaced masks are the only first-order masks. If D_t=0, all masks at the raw lower order vanish on those rings. No claim about the next possible order in the zero case is implied.

**Proof.** The equally spaced cones share only their endpoints. Conditional on those bits, summation over the disjoint interiors gives the matrix K=[[A_t,B_t],[-A_t,-B_t]], whose second row is the negative of the first by left permutivity. The cyclic coefficient is tr(K^k)=(A_t−B_t)^k. For k=1, the two ends of the same cone are identified, giving the same trace. The two eigenvalues are 0 and D_t. At the minimum number of marks, the total length of the circular gaps forces all gaps to equal 2t whenever none exceeds 2t.

Equivalently D_t is the unnormalized bias of a *single* bit after t steps on the 2t-ring, so one small ring tests the raw threshold on all its multiples. The matrix is square-zero exactly when that bias vanishes. Thus a square-zero maximal-gap matrix is not peculiar to the third tick, even though its consequences for mixed gaps require additional identities.

Exact enumeration gives:
```
t     2    3    4    5    6    7    8     9     10
D_t   4    0    8    0    4   -8    0   -20    -40
```
The replay summed over all interior bits, evolved the cone literally, and took the difference of the two endpoint sums. An independent full-ring check at 15 pairs (t,k), 2≤t≤8 and 2tk≤20, verified the power formula. This extends the [two- and three-tick threshold study](https://github.com/eliottcassidy2000/each-problem/commit/e8dbbace39a5a4ea00350cc9f56f08149f1f68e8), but does not classify all ring lengths or address the temporal central column from one seed.
