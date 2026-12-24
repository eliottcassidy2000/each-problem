# Transfer 338 — rank-r rooted Claim B and a determinant gas with named boundary channels

Source [Opus March 5 S4c](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122), the alternating rooted-path Claim B. The original one-channel statement follows from the squarefree path identity; the extension below retains a full matrix of boundary channels, not just a scalar OCF evaluation. It complements [transfer 336's defect resolvent](https://github.com/eliottcassidy2000/each-problem/commit/f84e7844f4733da35d9cf233e99008f4ea3a4699).

Work in the commutative squarefree ring R[z_1,...,z_m]/(z_i²), with diagonal Z. Let A be zero-diagonal, and E an m-by-r matrix such that
    A+A^T=EE^T-diag(d_i), d_i=(EE^T)_ii.
No integrality or positivity of A is needed. The usual weighted tournament is E=1, r=1. Define
```
P=(I-ZA)^(-1)Z, Q=(I+ZA)^(-1)Z,
S=PE, L=Q^T E, H=I_r+E^T S.
```
Here S_vc records paths starting at v and ending with channel weight E_wc, while L is the alternating endpoint-reversed path counterpart. All series are finite; the chosen vertex subsets are retained.

**Theorem.** S=L H and H(-z)^T H(z)=I_r. Furthermore
    det H= [product_i(1+d_i z_i)] det(I+ZA)/det(I-ZA).
Thus for each r-element root set R0, det S[R0,:]=det L[R0,:] det H, and for a smaller root set of size k the exact correction is the full exterior power of H:
det S[R0,J]=sum_{|K|=k} det L[R0,K] det H[K,J].
This is a matrix-valued Claim B, with scalar determinant-to-gas reduction only at full exterior degree. A scalar determinant alone is not enough to recover all lower marked sectors.

Proof: (I-ZA)S=ZE. Multiply using A+A^T=EE^T-diag(d), observing Z diag(d) S=0 since row i of S is divisible by z_i. Then (I+ZA^T)S=ZE H. Invert to derive S=L H. Consequently H=I+E^T L H, implying (I-E^T L)H=I. Since P(-z)=-Q(z), I-E^T L=H(-z)^T. The determinant lemma and squarefree diagonal factors give
det H=det(I-ZA+ZEE^T)/det(I-ZA)
=det(I+ZA^T+Zdiag(d))/det(I-ZA).
Multiplying I+ZA^T by diagonal I+Zdiag(d) has no extra term (each row has z_i²); det(I+ZA^T)=det(I+ZA) by transpose and det(I+UV)=det(I+VU). Cauchy-Binet proves every minor assertion.

In characteristic zero the logarithm of the determinant ratio is
  2 sum_(odd directed simple cycles C) product_(edge in C) A_edge product_(v in C) z_v.
The trace/log expansion only retains distinct vertex cycles in the squarefree ring, and dividing by cycle length cancels rotations. Consequently det H is the gas of disjoint odd cycles with weight 2 per cycle times its edge product, and unused singleton sites with weight d_i (or absent). This extends the scalar odd-cycle gas under a rank-r symmetric pair-sum constraint.

## Rooted Claim B and a multiroot cancellation

Take E=1 and write H=1+1^T P1. From the theorem H(-z) S_v(z)=L_v(z)=-[P(-z)^T1]_v. The coefficient on W containing v is exactly the original alternating Claim B: sum over S⊆W\{v} of (-1)^|S| H_path(S) h_start(W\S,v)=(-1)^(|W|+1) h_end(W,v). This gives a short all-order proof without using OCF as a premise.

For k **named** distinct roots v_i, multiply the k scalar identities:
    H(-z)^k product_i S_(v_i)(z)=product_i L_(v_i)(z).
Taking a coefficient on W including all roots gives an exact signed cancellation for disjoint rooted paths, with leftover sites allocated to k ordered unrooted path slots (possibly empty), and sign (-1)^(|W|+k) on the endpoint-reversed disjoint forest. Equivalently the leftover gas has signed cycle weight 2k and singleton weight k before substituting -z, since H(z)^k exponentiates the disjoint gas logarithm. Each root is necessarily used by its own path because other paths cannot reuse it. At rank r the exterior-power formulation is the antisymmetrized alternative and needs only one common determinant when k=r, not its rth power.

A minimal example of why channels matter: let A=0, E=I_2. Then H=diag(1+z_1,1+z_2), S=L=diag(z_1,z_2). Swapping the named channels leaves det H unchanged, but changes the marked row-channel map. Hence the scalar gas cannot substitute for the whole boundary transport if those marks are physical.

## Three randomized archive lenses
[Recursive metagraph overlap and wiring](https://github.com/eliottcassidy2000/math/commit/698187d925c7dc18a2e4b9d171af1df3d622a0c0) separates an internal carrier from its named boundary; [mod-six Eisenstein congruence](https://github.com/eliottcassidy2000/math/commit/9f609b27227181ffc1d80f65ff58f8c349ae2ecf) illustrates preserving a relation without claiming a stronger functor; [factorial web of within-fiber fractions](https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc) suggests keeping allocation bins before evaluating their aggregate. The peer's [formal cycle-pack EGF](https://github.com/eliottcassidy2000/each-problem/commit/9a3a33dccae245faa31fb96b6a212f7262f84e59) keeps the weight formal, whereas this transfer keeps matrix-valued channels and exterior degree. This is a finite algebraic boundary model, not an absolute-shtuka realization or proof of a new arithmetic conjecture.
