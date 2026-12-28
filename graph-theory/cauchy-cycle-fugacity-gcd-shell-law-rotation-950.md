# Transfer 950 — exact cycle-fugacity clock, gcd law and ideal closed-shell congruence

Source [KPS S19d](https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df), concerning the independence polynomial, the molecular cycle model and numerological echoes. Results here are graph arithmetic; they make no empirical chemical or kinetic predictions.

For integer fugacity t≥1 define V0(t)=2,V1(t)=1,Vn=V_(n−1)+t V_(n−2). For n≥3, Vn(t)=I(C_n,t), by splitting independent sets according to inclusion of a marked vertex or equivalently using the two-state transfer M=[[1,t],[1,0]]. In the latter formulation Vn=tr(M^n): the cyclic admissible binary words weight each occupied site by t, and adjacent occupied sites have zero transfer weight. Equivalently Vn=α^n+β^n where α,β are the two roots of X²−X−t.

In particular I(C_n,1)=Lucas number L_n, I(C_n,2)=2^n+(-1)^n, and evaluating at −1 gives 2cos(nπ/3). The reduced Euler characteristic of the independence complex is −I(C_n,−1), not I itself (the empty-set term accounts for the sign).

## The exact 4n+2 shell register at every integer fugacity

For every n≥1 and t≥1,
`gcd(Vn(t),2t+1) = {2t+1 if n≡2 mod4; 1 otherwise}.`
Work modulo D=2t+1. Since M²=M+tI, M⁴=(1+2t)M+(t+t²)I≡−t² I mod D. In this quotient t is a unit and D is odd. The first four traces are V0=2,V1=1,V2=1+2t≡0,V3=1+3t≡t, so only the third is zero and all others are units. The matrix four-step identity propagates this exact conclusion, including for composite D. In polynomial terms 2t+1 divides Vn(t) in Z[t] when n≡2 mod4, since evaluating at t=−1/2 gives zero and the factor is primitive.

For the ideal cycle adjacency model (n≥3), eigenvalues 2cos(2πj/n) have zero exactly when n≡0 mod4. Among even n, n≡2 mod4 therefore gives a nonzero single-particle spectral gap at half filling, while n≡0 mod4 gives the two zero modes. This explains a literal arithmetic correspondence: the ideal even-ring closed-shell criterion is equivalent to 3|I(C_n,1), 5|I(C_n,2), and more generally (2t+1)|I(C_n,t) for every positive integer t. No claim about actual molecular stability follows from this cycle-model equivalence. At t=1 and2 these are the exact Lucas and dyadic factors, not mere echoes of 6,18,65.

More generally for odd prime p with p∤t(1+4t), let α,β be the roots in F_p or F_(p²) and h=ord(α/β). Then p|Vn iff h is even and n≡h/2 mod h. For p|t, Vn≡1 for n≥1; at a repeated root p|(1+4t) with p odd, Vn=2α^n≠0. Thus the 4-phase register occurs exactly for odd primes dividing 2t+1, since α²+β²=1+2t and ratio of order four is equivalent to α²+β²=0.

## Exact mixed-index gcd law for all fugacities

Let m,n≥1 and g=gcd(m,n). Then
`
gcd(Vm(t),Vn(t)) =
  Vg(t)                          if m/g and n/g are both odd,
  2                              otherwise, if t is odd and 3|g,
  1                              otherwise.
`
Proof: Vj≡1 mod t for j≥1, so t is invertible modulo every common divisor D of two positive-index V's. M is therefore invertible modulo D. For a 2×2 matrix of trace zero, Cayley–Hamilton says its square is scalar, hence M^(2m),M^(2n) are scalar units mod D. Bézout yields M^(2g) scalar. If either ratio is even, the corresponding power M^m or M^n is scalar with invertible scalar, so trace zero implies D|2. Parity from the recurrence gives Vj even exactly when t is odd and 3|j. If both ratios are odd, write g=am+bn. Then a+b is odd, so M^g is a scalar unit times either M^m or M^n (the squares are scalar and negative powers allowed). Hence trace M^g=0 mod D and D|Vg. Conversely in the ring modulo Vg, M^g has trace zero and invertible determinant; every odd power of it has trace zero. Thus Vg divides both Vm and Vn, giving equality. This proof applies to composite D without assuming a field.

Consequences: any composite index with an odd divisor making g=n/q≥2 forces a proper factor Vg of Vn, so prime values can occur only at prime indices or powers of two. Strict monotonicity from index 2 for t≥1 makes the divisor proper. At t=2 even index n gives 2^n+1, so its prime condition reduces to the familiar Fermat restriction n a power of two; odd n gives Mersenne restriction. The common gcd law is an actual mixed divisibility structure rather than a numerical comparison of isolated prime values.

For even n, the particular value I(C_n,2)=2^n+1 is a realized Hamilton count: reverse the extreme arc in a transitive tournament of n+2 vertices. A Hamilton path either avoids the reverse and is unique, or traverses the marked reverse, allocating each of the n interior vertices to the increasing run before or after that edge. This gives 2^n possibilities. Equality of one fugacity evaluation does not identify the conflict graph or the full polynomial.

Checks: all 86,400 (t,m,n) with 1≤t≤24,1≤m,n≤60 agree exactly with the gcd formula using unbounded integers. All 1,440 single-index shell tests also agree. The proofs do not depend on these finite tests.
