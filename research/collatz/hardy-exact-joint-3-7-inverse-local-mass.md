# Exact joint 3/7 local mass of a physical inverse Collatz branch

## Scope

This addresses the uniform local mass question following the Agreement.bump source pass at https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13241-L13440. It does not assume membership in the component of 1. The cited source still has `sorry` in the bump lemmas; this is an independent finite modular statement, not a Lean verification of that source or an ordinary Collatz convergence theorem.

For positive odd y with 3∤y let B_e(y)=(2^e y−1)/3 when the result is integral and not divisible by 3. There are exactly two e0 in {1,...,6} with this property: 2 generates the units modulo 9, and 2^e y must equal 4 or 7 modulo 9. Fix either e0. Every e=e0+6j, j≥0, is a legitimate positive odd inverse with exact forward even valuation e. Put x_j=B_e(y), v=v_7(y).

## Theorem (rectangular joint distribution)

For integers a,b≥1 set c=min(b,v+1) and L=3^(a−1)7^(b−c). Exactly one j in [0,L) realizes each pair of residues
- x mod 3^a with x≡x_0 mod 3;
- x mod 7^b with x≡x_0 mod 7^c.

The joint period is exactly L. Thus uniform counting over one period assigns each allowed marked pair mass 1/L, and selecting the two fertile e0 uniformly assigns each marked bank mass 1/(2L). This holds at every eligible y, not only the rooted basin, but does not assign positive mass to impossible target classes.

Proof: x_j=(2^e0 y·64^j−1)/3, with x_{j+1}=64x_j+21. For j>k, the difference is 2^e0 y·64^k(64^(j−k)−1)/3. Since 64−1=63=3²·7, elementary lifting the exponent gives
v_3(x_j−x_k)=1+v_3(j−k),
v_7(x_j−x_k)=v+1+v_7(j−k).
Consequently equality at both precisions is equivalent to divisibility of j−k by L; the allowed rectangular pair space has exactly L members. Injection is therefore bijection. No bound on y is necessary.

A prescribed compatible local cylinder admits an exponent e≤6L. The largest least such exponent for fixed e0 is e0+6(L−1), exactly, rather than just a sufficient budget. Its inverse height is (2^(e0+6(L−1))y−1)/3. This local exact bound is exponential in the *number of joint cells*, so it does not supply a uniformly bounded debt controller at arbitrarily fine precision. It is likewise not a statement about density of starting integers.

## Geometric rather than counting mass

If the raw inverse-exponent budget uses weights proportional to 2^(−e), conditional on this e0 bank the normalized weights of j≥0 are (1−2^(−6))2^(−6j). For the cylinder whose least representative is r in [0,L), sum its geometric series:
P(r)=(1−2^(−6))2^(−6r)/(1−2^(−6L)).
The minimum is attained at r=L−1 and tends to zero exponentially in L. Thus exact uniform counting mass is not uniform geometric mass. This is the precise distinction between the finite Haar-like register and the physical height cost. Choosing a positive constant lower bound across arbitrarily fine disjoint cylinders is impossible even abstractly.

## Exact replay

For each odd y≤121 not divisible by 3, each fertile e0=1,...,6, and 1≤a,b≤4, iterate x↦64x+21 modulo 3^a7^b, check both residue constraints, no repeats before L, and exact return at L. Result: 1,144,000 residue checks in 1,312 fibers; maximum L=9,261. The proof above, not the finite bank, certifies the all-height law.

Connections: the archived [marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) is analogous to preserving the two coordinates, [Pisano phase lifts](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) to retaining separate clocks, and [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) to pricing the last compatible exponent. Euclid's bounded-debt approach concerns multi-step physical trees; the single marked bank here supplies a precise local input, not a global descent or a claim that every positive integer lies in the root component.
