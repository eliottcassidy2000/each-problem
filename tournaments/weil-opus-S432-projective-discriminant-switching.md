# S432: exact projective binary-form dictionary, and four-face cross-ratio census

Source [opus S432](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723). A discriminant's square-root character is not a canonical orientation of a complete graph and cycle-maximality does not imply Hamilton-path maximality. Here is an exact geometric version retaining the necessary switching gauge.

Over F_q, q≡3 mod4 an odd prime power, take every point of P¹(F_q), choose a nonzero vector v_i for each line and put σ_ij=χ(det(v_i,v_j)). Then σ_ji=−σ_ij. Rescaling vectors acts by vertex switching; g∈GL₂ acts through vertex switching and possible overall converse χ(det g). Thus projective space gives a natural switching class with orientation anti-line, not a canonical labelled tournament. Ordered triple T_ijk=σ_ij σ_jk σ_ki is invariant under rescaling, changes by χ(det g) under projective transform. PGL₂ sharply 3-transitive; PSL₂ splits ordered triples into the two determinant-character classes. This is an actual sign line.

For distinct ordered four points, map first three to ∞,0,1 and denote the fourth λ. With v_x=(x,1),v_∞=(1,0), the four ordered-triple products in increasing label order are
    (1, χ(λ), χ(λ−1), χ(λ)χ(λ−1)).
Without normalizing chirality all pick up one common sign. Thus the exact four-face receiver is two bits. Counts over λ≠0,1 are
    N(ε,η)=(q−2−ε+η−εη)/4.
Indeed Σ χλ=−1, Σ χ(λ−1)=+1 after excluding 0,1, and Σ χ(λ(λ−1))=−1. The final identity follows counting solutions y²=x(x−1): complete square, (2x−1−2y)(2x−1+2y)=1, giving q−1 solutions and so sum−1. In particular (−,+) has (q+1)/4 points, other three (q−3)/4. Replayed at 14 primes 3…103.

The anomaly (−,+) is the exact four-face Pfaffian weight-three class. In normalized ∞-source gauge, the remaining three vertices form a directed cycle precisely for these signs (edge 1→0 fixed, require 0→λ→1). An alternating 4×4 sign matrix Pfaffian then has abs3, versus abs1 for a transitive remaining triple. Switching and overall converse leave its magnitude unchanged. By projective triple transitivity every ordered quadruple has probability (q+1)/(4(q−2)) of weight-three, so in the extended (q+1)-point object the number of marked four-sets is exactly
    binom(q+1,4) (q+1)/(4(q−2)) = (q+1)^2 q(q−1)/96.
Examples q=3,7,11 give 1,28,165. This is a global four-face spectrum tied to cross-ratios rather than to arbitrary binary form covariants. For the elliptic Legendre family y²=x(x−1)(x−λ), this two-bit classifier is only branch-parameter information, not a full Frobenius trace or BSD rank.

Archive connections S407 skew Gram defect, S408 four-set parity, S406 sign sheet; peer S139 first two Pfaffian shells and S240 actual odd row matching. The discriminant of an irreducible cubic over a field of characteristic ≠2 has square iff Galois group ⊂A₃, hence C₃ for irreducible cubic, but reducible cubics can also have trivial Galois group; no canonical tournament assignment follows just from this.  
