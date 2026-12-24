# Alternating repunit: heterogeneous binary lane spectrum and exact position decoder

Source [Dec22 even alternating-repunit threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md) gives the complete uniform binary-radix distribution by group algebra. Extend this to variable lane multiplicities, including a closed two-level law and exact lane-pattern reconstruction for the nearest heterogeneous sector.

Let B=2^r, M=B+1, r≥1. At lane i of weight 2^i choose a count k_i from m_i independently distinguishable bits, so the residue fiber F(t) counts all bit placements whose weighted sum is t modM. Let m=min_i m_i and n_i=m_i−m. Write R(t) for the residual distribution built from the n_i bits. Let K=Σ n_i. Then the exact identity is
```
F(t) = 2^K (B^m−(−1)^m)/(B+1) + (−1)^m R(t−mB modM).
```
Proof: choose m complete rows of r bits, leaving n_i extra bits in each lane. Each complete row has all B equally weighted words 0,...,B−1 and misses only residue B. Thus F=(J−δ_B)^m * R in the group algebra, where convolution with J is multiplication by the total mass of R times J. Insert the uniform formula from the source (which holds also for m=0). This proves the variable-lane statement without a finite search. All nonconstant contrasts are exactly a signed translated residual distribution, so an arbitrarily large common floor cannot amplify the absolute spread of fiber masses. For even m maximizing F is equivalent to maximizing R; odd m exchanges minima and maxima.

## Closed nearest-heterogeneous law

Suppose each m_i∈{m,m+1}. Let S be the active extra-bit positions, k=|S|<r (since m is minimum). Then R is the indicator of
```
A_S={∑_(i∈S) ε_i 2^i : ε_i∈{0,1}}
```
on Z/M: binary positional uniqueness and the support subset [0,B−1] give no collisions or modular wraps. Therefore F has exactly two consecutive integer levels, with one of them on precisely 2^k residues and the other on M−2^k residues. For m even the former are larger by one; for m odd smaller by one. At k=0 this recovers the uniform one-exception law. This also includes m=0 (ordinary partial binary word).

Let total raw bit count L=Σm_i=rm+k. The normalization mean is μ=2^L/M. The total variation distance of the residue law from uniform is exactly
```
TV = 2^k (M−2^k) / (M·2^L)
   = (M−2^k)/(M B^m).
```
Indeed the 2^k exceptional rows differ from mean by (M−2^k)/M in absolute count units, and the others by 2^k/M; divide total absolute deviation by twice the total number of placements. For m=0 the formula gives the expected distance of a uniform subset from the entire residue ring.

### Labelled versus unlabelled recovery

Given r and the entire LABELLED fiber function F in this sector, one recovers m,k from its total mass 2^L by Euclidean division by r. Recover the exceptional set by selecting the high rows for even m or low rows for odd m, and shift it backward by mB modM. This is A_S. Then exactly the pure powers 2^i belonging to A_S give the original active lane set S. Conversely the UNLABELLED multiset of all fiber sizes depends only on m,k, forgetting all binom(r,k) possible named placements. This is an exact structural information loss, analogous to the difference between marked tournament port data and an unmarked score inventory. The decoded set requires the known cyclic labels; unknown global phase is a different inverse.

### Exact small controls
For r=1,...,7, each m=0,...,4 and every non-full mask S, compare the formula with direct cyclic convolution of each lane’s binomial vector. Check normalized TV via integer deviations and reconstruct S by the shifted exceptional support. This is independent of the group-algebra derivation. E.g. r=4, m=3, active {0,2}: M=17, k=2; exactly four low rows and thirteen high, with the four low rows at 3B+A_S modulo M. The histogram alone cannot distinguish any of the six two-position patterns.

Three archive roots: S332 hidden 3+5 digits and odometer carry, S330 full polynomial delayed observer, the source's C5 group-algebra character bridge. Fermat’s active matching-cycle correlation and Nemenyi’s unlabelled skew-matching fiber law are complementary examples where named positions are lost in a scalar histogram. This result is an exact finite convolution identity, not a proof of π irrational-digit recurrence.

Literal exact replay: 1235 heterogeneous vectors passed full convolution comparison (all residue fibers).
