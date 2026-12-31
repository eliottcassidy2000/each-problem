# S94: exact cyclotomic spectrum destroys the alleged cubic wall

Source: [March 14 S94](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9) proposes that tournament theory never naturally uses algebraic degrees four or greater. This is false even in the regular cyclic interval family. The prior S93 transfer also corrected its maximum-H limit (Divoux–Wang's cosh(1)/cos(1), not e).

Let n≥3 be odd and T_n the regular circulant with step set 1,...,(n−1)/2, on Z/n. For skew adjacency S=A−A^T, use ζ=e^(2πi/n). Its Fourier eigenvalue on nonzero mode j is
 λ_j=Σ_{r=1}^{(n−1)/2}(ζ^(jr)−ζ^(−jr)).
Write q=e^(πij/n) and Q=(-1)^(j+1)q. Because Σ_{r=1}^{n−1}ζ^(jr)=−1, geometric summation yields
 λ_j=(1+Q)/(1−Q).
Indeed ζ^(j((n−1)/2+1))=(-1)^j q; the sum of positive powers is (q²−(-1)^j q)/(1−q²), and λ_j=1+2 times that sum. The same formula at j=0 gives λ_0=0 with Q=−1. Across j=0,...,n−1, Q enumerates all n roots of Q^n=−1, since Q=−ζ^{j(n+1)/2} and (n+1)/2 is invertible modulo n.

Therefore for every divisor d>1 of n, the eigenvalues from Q of exact order 2d have field Q(λ)=Q(Q)=Q(ζ_{2d}), of degree φ(d). The real squared singular value −λ² generates the maximal real subfield of degree φ(d)/2: complex conjugation negates λ, and Q(λ) is exactly quadratic over Q(λ²). Moreover the positive singular value s=|λ/i| has degree φ(d), because Q(s,i)=Q(ζ_{2d},i)=Q(ζ_{4d}) and Q(s) is real. It is the maximal real subfield of Q(ζ_{4d}). In each case the full degree is attained already for a single primitive mode. For a prime p this gives degree p−1 for the actual eigenvalue and singular value, and (p−1)/2 for its square. Thus degree four occurs at order five, and degrees are unbounded even for vertex-transitive regular tournaments. The splitting fields are exactly Q(ζ_n) for the skew spectrum, Q(ζ_n)^+ for the squared spectrum, and Q(ζ_{4n})^+ for the singular spectrum.

**Integral factorization.** For each odd d>1 put
 P_d(X)=(X+1)^φ(d) Φ_{2d}((X−1)/(X+1)).
This is a monic integer polynomial (leading coefficient Φ_{2d}(1)=1) irreducible over Q by the field degree. The exact characteristic polynomial is
 χ_{S_n}(X)=X ∏_{d|n,d>1} P_d(X).
Each nonreal root occurs once; the formula retains the cyclotomic divisor labels that the real squared spectrum folds in pairs. For comparison, the transitive tournament skew matrix at odd n has the same eigenvalues: geometric vector (1,Q,...,Q^{n−1}) has eigenvalue (1+Q)/(1−Q) when Q^n=−1, by direct row summation (or the row-difference eigenvector recurrence). This cospectrality is for skew adjacency, not ordinary adjacency nor Hamilton paths. The cyclic interval is regular and strongly connected while the transitive tournament is acyclic. This proves genuine loss of geometric/tournament structure even with all algebraic conjugates retained.

**Replay:** for n=3,5,7,9,11,13,15,17,19,21, direct Fourier eigenvalues and the above fractional-linear roots agree; the exact n=5 primitive factor is X^4+10X²+5, so no approximate computation is needed for the first failure. General factorization and degree statements are exact and do not depend on numerical checking. This extends the archive's narrower Paley quadratic spectral observation, which remains true for that specific family. No restriction on possible Chan–Pak path counts follows.
