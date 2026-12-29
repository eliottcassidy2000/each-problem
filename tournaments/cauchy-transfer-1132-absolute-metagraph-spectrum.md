# Both spectral ends of the tournament metagraph — transfer 1132

Source opus:2026-03-22:S167, pinned math commit aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473. This closes the archived gap question with the correct scaling and extends transfer 1131 (ordinary gap).

Let n≥3, M=binom(n,2). P is one uniformly chosen physical arc reversal, observed on isomorphism classes with stationary probability proportional to class size. The Walsh space decomposes by degree k. Its invariant subspace in degree k has multiplicity a_k; the eigenvalue there is 1−2k/M. We prove that its largest nonzero supported degree is

    k_max=M−floor(n/2),

with multiplicity one. Therefore

    λ_min=−1+2floor(n/2)/M,
    λ_second=1−4/M,
    1−max_(λ≠1)|λ| = min(4,2floor(n/2))/M.

For n=3 the single nonconstant eigenvalue is negative. The absolute gap at n=4,5 ties the two ends; for n≥6 the ordinary second eigenvalue is the dominating nonconstant magnitude. The ordinary gap 4/M is not generally 2/n. At n=5 they happen to coincide; at n=6 they are 4/15 and 1/3.

## Proof of the top degree cutoff
For any degree-k edge support F, relabelings act on its orbit of Walsh monomials by a signed permutation. The orbit has a one-dimensional invariant space iff every stabilizer of the support acts positively on its monomial, otherwise none. Write E=K_n\F, j=|E|. The product of all oriented-edge bits transforms by the sign of the vertex permutation (it is the sign of its inversion set). Thus on a stabilizer of E the sign on F equals the vertex sign times the sign on E.

If j<floor(n/2), at least two vertices are untouched by E. Swapping those two has negative vertex sign, positive E sign, hence negative F sign. No such orbit contributes. At j=floor(n/2) a maximum matching E works: its stabilizer consists of endpoint swaps (negative vertex and E signs) and pair permutations (positive signs on both). There is at most one isolated vertex. Thus all stabilizer signs on F are positive, giving an invariant.

Uniqueness at this degree: if E has two or more isolates it fails as above. For odd n, covering ≥n−1 vertices with (n−1)/2 edges forces a matching. For even n, covering n vertices with n/2 edges likewise forces a matching; covering n−1 vertices instead gives exactly one two-edge path and remaining disjoint edges, since exactly one vertex has degree two and every other covered vertex degree one. Swapping that path's leaves has negative vertex sign but positive E sign: orient both path edges toward their common center to see this. Hence that support fails. There is exactly one matching orbit, proving multiplicity one.

At degree two the only possible supporting orbit is the adjacent pair of edges, whose centered wedge can be oriented toward its center. Two disjoint edges fail by swapping the endpoints of one. Hence a₂=1, a₁=0. The positive second-eigenvalue formula follows (for n=3 the second eigenvalue itself is negative). The ordinary and absolute gaps follow exactly.

## All multiplicities, no class enumeration

For σ∈S_n let its action on unordered vertex pairs have cycles O. Write l_O for their lengths and ε_O for the sign accumulated by tracking a chosen ordered version of one pair around its cycle (−1 if the endpoints return swapped). A support stabilized by σ is precisely a union of complete pair cycles. Its Walsh sign is the product of their ε_O. Therefore the exact degree multiplicity polynomial is

    Σ a_k z^k = (1/n!) Σ_(σ∈S_n) ∏_O (1+ε_O z^l_O).

This trace average is the projection onto invariants; no numerical spectral diagonalization is needed. Exhaustive permutation-cycle replay gives:
- n=3: 1,0,1,0
- n=4: 1,0,1,1,1,0,0
- n=5: 1,0,1,1,4,1,3,0,1,0,0
- n=6: 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0
- n=7: 1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0

The sums reproduce the corresponding isomorphism-class counts. This establishes both endpoint rates and the exact marked-to-unmarked spectral compiler. It does not give an exact total variation mixing cutoff or any deterministic Hamilton extremity theorem.

Related: transfer 1131 https://github.com/eliottcassidy2000/each-problem/commit/80653aec3b0189c228b7bca772cb1da0a5b047bd ; see the period-vs-cokernel and marked local-update/global-read concepts in abstract-structures for the distinction between an actual operator and a compressed scalar.
