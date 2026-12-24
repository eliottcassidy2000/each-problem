# Erdős #142: each finite ranked-gap packing slope is eventually beaten

This combines the [rank-62 separated packing](https://github.com/eliottcassidy2000/each-problem/commit/931b7f5991f759e71c8c6a92b297e45e895e25d0) with the independently found [affine-strip obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46). It turns two necessary tests into a gain for actual ranked-gap minima. It does not resolve the two signed power means.

## Exact gain from a finite block

Let L_m be the minimum span over nondecreasing integer lists with m gaps and no equality at equally spaced indices. Fix a rank a≥1, and set s=L_a/a and

    K=max_(0≤j<a)(s j−L_j).

Then for every N≥1,

    L_N ≥ sN + (N+1)/(2r_3(N+1)) − 1/2 − 2K.                 (1)

The constant K is exactly the global one-sided budget sup_j(s j−L_j), not just an upper bound. Superadditivity gives L_(qa+r)≥qL_a+L_r, so residues below a suffice and attain the supremum. The same proof works with lower-certified L_r and an upper-certified K.

**Proof.** In a minimizing list x_0,…,x_N, put y_i=x_i−si and D=y_N−y_0=L_N−sN. For i<j the lower bound for the consecutive sublist gives y_j−y_i≥−K. Applying the same lower bound to the two endpoint pieces gives y_j−y_i≤D+2K, since D=(y_i−y_0)+(y_j−y_i)+(y_N−y_j). Also D≥−K. Hence the full range of all y_i is at most D+2K.

On the other hand a half-unit residual bin contains at most r_3(N+1) indices. A three-term arithmetic progression of indices within one half-open bin has nonzero integer second difference of absolute value strictly less than one, impossible. Cover all the residuals with half-unit bins spanning a half-open interval of length range+ε. The necessary count (N+1)/r_3(N+1)≤2(range+ε)+1 and ε↓0 give (1). ∎

Since r_3(N)/N→0 by Roth's theorem, for this fixed s there is a strict gain L_N>sN at every sufficiently large N. In particular the supremum of L_m/m is never attained at a finite rank, even if it is finite. This does **not** imply the supremum is infinite: record slopes can accumulate.

## Specialization and strengthened square window

At a=62 the proved table gives s=73/62 and K=381/62, attained at residue 29; recompute K by evaluating the 62 integer numerators 73j−62L_j. Set N=n−1 in (1) and use the rank packing inequality r_3(Nn+L_N)≤N r_3(n). With C=73/62+1/2+762/62, we get

    r_3(n²+ceil((11/62)n + n/(2r_3(n)) − C)) ≤ (n−1)r_3(n)     (n≥2).

Thus there is an additional diverging r_3-dependent window term beyond the earlier 11n/62 slope, but it is not a mechanism for cancellation of the signed-power errors. This is a position-sensitive self-comparison for the actual extremal function.

## Archive transfer, entries 5374–5376

- [S311 selective-port detection](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session311_recursive_symmetry_20261113/README.md): one controlled extra read distinguishes a family invisible to a uniform observer. Here the strip read adds spatial index information not retained by scalar superadditivity.
- [S312 mixed Berggren–Price memory](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/README.md): the exact remainder budget is a read-specific precision loss. Our K is determined by the retained short-rank residues, rather than by applying the full a-gap cost at each endpoint.
- [S313 weighted Zeckendorf prefix selection](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session313_zeckendorf_target_selection_20261113/README.md): an exact symbolic prefix decoder does not give physical target selection by itself. The obstruction here forces a record slope to fail eventually, but it does not supply an unbounded sequence of record *gaps* or settle double-3-AP.
