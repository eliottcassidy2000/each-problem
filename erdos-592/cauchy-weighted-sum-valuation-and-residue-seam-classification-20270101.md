# The valuation seam depends on the whole weighted sum, not the diagonal arity

Actual [kind-pasteur June 16 S3 on the three Erdős-592 axes](https://github.com/eliottcassidy2000/math/commit/6d98da8e6f05c7e251d969e03e842274141cedbe) emphasizes the binary valuation seam and the tree-grid/ordinal tower distinction. The preceding [T778 proposal](https://github.com/eliottcassidy2000/math/commit/b71ba89dafe3a11fa363f36dcefc9c5d1f7760db) predicts that a three-term sum analogue moves the uniform seam from p=2 to p=3, based on the diagonal d+d+d=3d. That diagonal test is insufficient. The following all-weight classification isolates precisely what survives, including the minimal precision of a residue-refined grading.

Let a_1,...,a_r be positive integer weights, r≥2, and consider y=Σ_i a_i x_i with all x_i positive. For a prime p and k≥0 let L_k={x:v_p(x)=k}. Call the unrefined level grading sum-free for these weights when no x_1,...,x_r,y∈L_k satisfy the equation. Allow repeated or require distinct x_i: the result is the same.

## 1. Exact valuation criterion

Divide every x_i by p^k and reduce modulo p, obtaining nonzero residues u_i. The sum remains in L_k precisely when Σ_i a_i u_i≠0 mod p. Thus the grading is sum-free iff that linear form vanishes identically on (F_p^*)^r.

- At p=2 the only nonzero residue is 1. Hence exactly when Σ_i a_i is even.
- At any odd prime p, if all a_i are divisible by p, the linear form certainly vanishes. Otherwise choose an index with a_i≠0 mod p and vary u_i between two distinct nonzero residues, holding every other u_j fixed. The two outputs differ, so at least one is nonzero. Hence the exact condition is **p divides every a_i**, not that p divides their sum.

Particularly for unweighted r-term addition, only p=2 works, and only for even r. At r=3 no prime's unrefined valuation levels are sum-free. At p=3 the diagonal 1+1+1 leaves valuation zero, but 1+1+2=4 stays inside the unit level. Therefore a hypergraph-arity analogy cannot move the seam to p=3 on the basis of diagonal tests alone. Distinct integer witnesses can always be chosen by lifting residues with different sufficiently large multiples of p; positivity of all weights keeps y above each x_i.

## 2. Exact rescue by a finite residue register

For any depth s≥1, refine each valuation level by the residue of its unit part modulo p^s: a feature is (k,u mod p^s), p∤u. More generally allow arbitrary merging/coloring of these unit residues at the given precision s. We ask whether some such coloring forbids a monochromatic weighted-sum configuration with all points still in the same valuation level.

Put A=Σ_i a_i. Then:
  **a valuation-preserving monochromatic sum-free refinement exists at precision s iff p^s does NOT divide A−1.**
Necessity: if p^s|(A−1), take all x_i/p^k congruent to any fixed unit u modulo p^s (with distinct lifts if desired). Then y/p^k≡Au≡u mod p^s, and y still has valuation k. All feature colors agree even if each residue is its own color. No merging can fix it.
Sufficiency: take singleton unit-residue colors. If x_i all have color u, the resulting output has unit part Au mod p^s if it stays in L_k. It cannot equal u since u invertible and A−1 is nonzero mod p^s. If it leaves L_k there is no monochromatic configuration anyway.

The least precision that can possibly work is therefore s=1+v_p(A−1). This does not say that every successful coloring needs all φ(p^s) singleton colors, only that coarser precision is impossible and a finite explicit bank works at the stated depth.

Examples for three unweighted summands: p=3 has s=1, and two residue channels {1,2} suffice (one channel fails by the mixed witness above). At p=2 the minimum is s=2 (two odd residues mod4); the diagonal failure modulo2 cannot be repaired at that depth, but mod4 separates the sum of three equal unit residues from them. For four unweighted summands p=2 works even unrefined; p=3 needs precision2 because 4−1=3; odd p≥5 can already use singleton residues mod p.

## 3. Simultaneous prime registers

For a finite set P of primes with a separate exact valuation coordinate at each p, the unrefined multi-valuation grading is sum-free for the weighted sum iff at least one constituent prime meets the criterion in section 1. Sufficiency follows from that one coordinate. For necessity, when every prime admits a nonzero output choose its unit residues independently and combine by CRT (apply CRT to x_i after scaling out the common valuations; choose local congruences x_i≡p^{k_p}u_{i,p} mod p^{k_p+1}). Thus local witnesses can be realized by the same distinct positive integers, and no new obstruction comes merely from grouping the valuations.

This is a rigorous algebraic replacement for the diagonal seam prediction. It complements the source's genuine two-summand binary grading, but makes no assertion that a finite residue refinement produces an actual triangle-free ordinal witness, proves R(n,2)=2n+1, or resolves Erdős #592. Geometry and the required full ordered subgrid remain separate conditions.
