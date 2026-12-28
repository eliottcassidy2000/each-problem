# Exact count of two-unit-fraction splittings: repair of base-42 premise

Archive S73 https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec states 3/N splits iff N has an prime 2 mod3. It omits all N divisible by 3 (e.g. N=3, b=c=2). Repair and extend to a multiplicity theorem.

For positive integers r,N first reduce by gcd so m/n=r/N with gcd(m,n)=1. Positive ordered solutions m/n=1/b+1/c are exactly d|n² with d≡−n mod m, via (mb−n)(mc−n)=n², b=(d+n)/m,c=(n²/d+n)/m. Both factors positive because b,c>n/m. Since d,n are units mod m, d≡−n implies n²/d≡−n. Thus the entire marked solution count is
    (1/φ(m)) Σ_{χ mod m} conjugate(χ(−n)) ∏_{p^a||n} Σ_{j=0}^{2a} χ(p)^j,
where orthogonality is on the unit group. For m=1 interpret the trivial group and count τ(n²). This is an exact finite algebraic test, not a density heuristic.

Specialize to 3/N. If 3|N, count τ((N/3)²), always positive. Otherwise write N=P·Q with disjoint split and inert prime factors p≡1,2 mod3, respectively. Define A=∏_{p^a||P}(2a+1), B=∏_{p^a||Q}(2a+1), and E=Σ_{p^a||Q}a. The exact ordered number is A(B−(−1)^E)/2, since the nontrivial character sums to 2a+1 on split slots and 1 on inert slots. In particular for 3∤N, no solution iff Q=1; for N≡2mod3 the count A(B+1)/2, for N≡1mod3 A(B−1)/2. Unordered distinct-denominator count is half the ordered count if 3∤N; if 3|N add one before halving for the unique b=c solution.

At p≡1 mod12 the primary Erdős–Straus choice a=(p+3)/4 leaves 3/(pa); since p,a≡1 mod3, failure is exactly no inert prime divisor of a. But changing the first denominator to (p+r)/4 changes the numerator of the remainder to r, not 3. The secondary selector must use the actual reduced m/n character formula; the initial theorem does not imply a two-choice covering. Mod42 does not by itself distinguish mod4 (e.g. 1 and 43). Hence the archived finite computation cannot serve as a proof of unrestricted Erdős–Straus.

The exact residue-character count is analogous to the peer's prime-labelled Zsigmondy cut https://github.com/eliottcassidy2000/each-problem/commit/4e830f78c164d86e79d7b65d4d75175775ef321b: an actual marked factor is necessary rather than an independent probability. It also reverses the Sylvester Eisenstein norm obstruction: after the first two rungs all factors are 1mod3, so 3/s_j has zero two-term representations, though the three-term 4/s_j question is different.

Exact divisor replay: 1500 values of N, including multiples of 3, matched the repaired formula.
