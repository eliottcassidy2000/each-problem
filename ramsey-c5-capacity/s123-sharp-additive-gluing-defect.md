# Sharp additive gluing defect and complete minimum-seam classification

Chronological sweep 13, [S123](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031). The archive proves the uniform all-budget formula (superseding S122's finite row table), and the irreducible-generator interval. We extend the latter to exact equality and sharp quantitative failure for arbitrary splits. This is the C5-substitution class, not unrestricted Ramsey numbers.

Let F(A,B)=Σ_{0≤i<A,0≤j<B}2^popcount(i&j), L=2^ceil(log₂ A), d=L/2 for A≥2, and u=A−d. Define E_A(x,y)=F(A,x+y)−F(A,x)−F(A,y).

**Theorem.** For all nonnegative x,y, E=0 iff at least one of x,y is 0 modulo L. Otherwise E≥u, and u is attained. More precisely, sort the two nonzero residues as r≤s<L. Then E=u iff one of the following holds:

1. r=1, s is a power of two ≤d, and s≥L−A;
2. u=1 and (r,s)=(d,L−1);
3. A=3 and (r,s)=(3,3).

Overlaps in the list count once. At A=1 every defect is zero.

## Proof

Inherit the exact Boolean feature decomposition from [TENSOR_AND_GENERATORS.md](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/tensor/TENSOR_AND_GENERATORS.md):
N_m(n)=#{0≤i<n : m⊆bits i}, F(A,B)=Σ_m N_m(A) N_m(B). Each N_m is superadditive by the source theorem. Hence E=Σ_{m<A}N_m(A)δ_m, where δ_m=N_m(x+y)−N_m(x)−N_m(y)≥0. For m<L, N_m increments periodically with period L. Thus E depends only on residues x,y mod L, and is zero if one residue is zero.

**Dyadic detection lemma.** For any two positive residues below L, some power-of-two mask t<L has δ_t>0. Proof by induction on L, using d=L/2. The top mask is N_d(n)=d floor(n/L)+max(0,(n mod L)−d). Direct subtraction shows δ_d=0 only if both residues are strictly below d and their sum≤d, or both strictly above d and their sum≥3d. In the first case recurse on the two lower residues (positive); in the second subtract d from both then recurse, since lower mask defects are invariant under d-translations. At L=2 the only pair is (1,1) with δ_1=1. This proves detection.

For every power t<L, exactly d of the L positions have bit t=1. Removing the tail of length L−A leaves N_t(A)≥d−(L−A)=u. Thus E≥u whenever both residues nonzero. At (1,d), the only positive mask defect is δ_d=1 (the interval [d,d+1) replaces [0,1)), so E=u.

Equality forces exactly one mask m<A with δ_m>0: detection provides a power t, which alone already contributes at least u. It must have δ_t=1 and N_t(A)=u. The latter is equivalent to L−A≤t, because the terminal run of ones in bit t has length t.

**Single-mask lemma.** On the complete Boolean bank of length 2^h, two nonzero residues have exactly one positive mask defect, equal to 1, iff the pair is (1,t) for a power t below the bank length (up to swapping). To prove this, induct using the top bit d. If δ_d=1 and all lower defects vanish, the detection lemma forces one residue to be d. The other must be 1 or L−1, because δ_d(d,s)=min(s,L−s). The former has only mask d; the latter gives δ_m=1 for every m containing top bit d, as follows by subtracting N_m at d and L and their predecessors. The latter therefore fails unless d=1, when the pairs coincide. If δ_d=0 and both residues are in the lower half with sum≤d, invoke induction. If both are in the upper half with sum≥3d, write residues d+r',d+s' where r'+s'≥d. Every lower-mask defect δ_m(r',s') is duplicated at mask d+m: indeed N_(d+m)(d+r')=N_m(r'), and at the sum the complete period adds N_m(d) and the residue adds N_m(r'+s'−d). Detection guarantees some nonzero lower defect, contradicting uniqueness on the full bank. This proves the lemma.

Now return to the truncated bank A=d+u. If selected t=d, all masks below d vanish, hence one residue is d. The other is 1 or L−1 as above. The first is always a minimizer; the latter survives precisely when u=1. If t<d, δ_d=0. In the lower-half case the complete lower bank has exactly one nonzero defect, equal to 1; its single-mask lemma gives (1,t). The coefficient condition is exactly t≥L−A. In the upper-half case the same lemma on r',s' gives (1,t), but r'+s'≥d is possible only when d=2 and t=1. It yields (3,3) in the original bank; the additional mask 3 has positive defect, so it is allowed only at A=3. All asserted cases directly give E=u. QED.

## Multi-union consequence: no free hidden rebracketing

For any positive summands b_1,…,b_k, let q be the number not divisible by L, and ε=1 if their sum is not divisible by L, 0 otherwise. Then

F(A,Σ b_i)−Σ F(A,b_i) ≥ u ceil((q−ε)/2).

Indeed a merge pays at least u whenever its two children have nonzero residues, and reduces their nonzero count by at most two. Other merges preserve that count. Telescoping through ANY binary merge tree proves the bound. Consequently an optimal disjoint-union decomposition in this composition class has at most one non-full-period budget. No bracketing (Mac Lane coherence) can remove an actual positive seam. The bound is sharp at A=2 for every q, where u=1 and each pair of odd budgets produces one paid merge. This classifies numerical budget equality, not every graph optimizer or decomposition.

## Audit

Exhaustive direct integer kernel comparisons, A=2…256: 4,815,335 unordered pairs including zero residues, 4,771,645 nonzero pairs, 538 exact minimum pairs, all matching the classification. 25,500 deterministic multi-summand checks passed. No finite extrapolation is used in the proof.

## Archive transfer

* S123's protected forest cone repair: a retained matching blocks that specific rewrite. Here every non-full-period port is a protected phase carrying an unavoidable positive charge. This is a different exact invariant, not a circuit lower bound.
* The common-time LRC realizer distinguishes compatible endpoint predicates from separate existential witnesses. Here a full period is precisely the zero-price unit, and the complete mask bank detects incompatible merge phases.
* The closed-profile residual collapse loses internal realization. The positive Boolean mask certificate retains an explicit witness of strictness, not just the scalar optimum; aligns with the marked overlap/coherence versus cost atlas.
