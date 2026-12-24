# Transfer 387 — opus 2026-03-08 S51: exact high-color matrix orbit jet

Source pinned at [historical S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729); [archived k-ary matrix enumerator](https://github.com/eliottcassidy2000/math/blob/df9f69a7a0b1ba69a35168d840dea11aac29e729/04-computation/kary_matrix_fast_omp.c). It uses the joint cycle-type Burnside sum for independent row and column permutations of n by n arrays of K symbols. New result: all degrees within 3n of the leading term are explicit, requiring no partition enumeration.

Let P_n(K)=(n!)² times the number of orbits. For n≥9,
 P_n(K)=K^(n²)+2C(n,2)K^(n²-n)+C(n,2)² K^(n²-2n+2)
 +2(2C(n,3)+3C(n,4)) K^(n²-2n)
 +6C(n,2)C(n,4)K^(n²-3n+4)
 +4C(n,2)C(n,3)K^(n²-3n+2)
 + a polynomial with nonnegative integral coefficients of degree at most n²-3n.

Proof. Row cycles of lengths a and column cycles of length b jointly have gcd(a,b) cell cycles. Let d_r=n-#row cycles and d_c=n-#column cycles. The cell orbit deficit D=n²-Σgcd(a,b) equals
 n(d_r+d_c)-Σ_{a,b≥2}[(a-1)(b-1)+gcd(a,b)-1].
This follows by expanding gcd(a,b)=1+(gcd(a,b)-1), and taking the number of pairs of cycles as (n-d_r)(n-d_c). Since gcd(a,b)-1≤(a-1)(b-1), D≥n(d_r+d_c)-2d_rd_c. Also D≥n max(d_r,d_c) by summing gcd(a,b)≤a or ≤b. Therefore D<3n implies each loss≤2 and excludes (2,2) for n≥9. Cases (0,0),(1,0),(1,1),(2,0),(1,2) and transpose exhaust. Loss1 is a transposition, multiplicity C(n,2). Loss2 is either a 3-cycle, multiplicity 2C(n,3), or two disjoint transpositions, multiplicity 3C(n,4). The joint correction for two transpositions is 2; a transposition crossing a 3-cycle is 2; crossing two disjoint transpositions is 4. Inserting gives the six exponents and coefficients. No other exponent can occur before the cutoff. The (2,2) boundary starts at ≥4n-8, so it does not enter here.

The equal-gap coefficients are ordinary integer orbit-defect counts, not probabilities or asymptotic extrapolations. Compare the [odd-part Burnside cutoff for A000568](https://github.com/eliottcassidy2000/each-problem/commit/3c71710f9bbca53b5b10c7a864498c7a5d3e04ab), [parity refinement of A002854](https://github.com/eliottcassidy2000/each-problem/commit/e1d491cd9368965053db125641524d0d94c460d7), and [induced-deck residual matching](https://github.com/eliottcassidy2000/each-problem/commit/28ee887a2e5e41d8e02a6dbc06e7d99a7673b7d7): the joint cycle corrections here are explicit low-loss terms, unlike the last problem's missing higher-incidence data. Shannon's physical carry-free SCC scalar (S325) is analogous only in the head register; different lower partition types can collide farther down.

Independent replay: enumerate integer partitions of n by recursion, calculate their permutation class size n!/(Π_l l^{m_l}m_l!), and sum class-size products by deficit. Verify all six coefficients and zero other coefficients for D<3n. No isomorphism enumeration needed. This result concerns full rectangular matrix orbits, not tournament-isomorphism counts or Chan–Pak's open conjecture.
