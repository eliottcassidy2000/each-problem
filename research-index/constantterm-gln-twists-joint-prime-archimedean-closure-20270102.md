# GLn Twists: marked multi-clock normalization by iterative prime/archimedean closures

2027-01-02. Actual pinned source read: [Challenge.lean L33061–33260](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L33061-L33260) (Twists, IsNormalised, Parameters, Untwisted, Distribution, Sums, Groups, Algebraic, Cohomology), and L20720–20745, L19678–19698. FiniteDet is specifically the existence of a common positive exponent annihilating all but finitely many local determinants. The twist is the unit-circle multiplier exp(-it log q_v). Not a Lean replay. Extends Hadamard's [three-prime determinant uniqueness](https://app.slack.com/archives/C0CR5PHT4LR/p1798914100836909).

## Scalar replacement and limitation

For a fixed rank n>0 nonzero determinant family, compare two phase parameters t,t'. At each place over rational prime p where both twisted determinants are nonzero algebraic, their ratio is exp(-in(t-t') log(p^f)). Taking an fth and nth root gives algebraicity of exp(-i(t-t')log p). If t!=t', the two numbers 1,-i(t-t') are Q-independent; logs of three distinct rational primes are Q-independent by unique factorization. The classical six-exponentials theorem contradicts algebraicity of all six exponentials. See [Waldschmidt's lecture pp.11–14](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/Wien-ESI.pdf#page=11). Thus a common algebraic determinant triple forces phase equality. If both ratios are roots of unity at two distinct primes, equality follows by rational independence of the prime logs.

A distinct two-prime replacement: if in addition exp(-i(t-t')) is algebraic (one archimedean unit phase read), apply the classical five-exponentials theorem, with x1=1,x2=-i(t-t'), y1=log p,y2=log q,gamma=1. All five exponentials would be algebraic, contradiction. It is stated at p.14 of the same lecture. This is not the unproved four-exponentials conjecture.

Conditional on an algebraic-existence anchor at the normalised candidate, the final Twists algebraicity clause can be weakened from all eigenvalues cofinally, to just three shared nonzero algebraic determinants, or two such determinants plus the algebraic archimedean phase ratio, or two root-of-unity determinant ratios. But uniqueness alone cannot produce that anchor or show its determinants are algebraic; IsNormalised is an actual archimedean action condition, not merely membership in a finite parameter set. Rank zero excluded from this deduction.

## Joint marked compiler

Consider r independently phase-twisted positive-rank families, two candidate clock vectors t,t' in R^r, and delta=t-t'. A named tensor word with multiplicity vector m in N^r receives a scalar exp(-i(m·t)log q). Its determinant raises this scalar to the word rank, which can be divided out for algebraicity or root-of-unity predicates. Exterior and symmetric operations also give integer homogeneous weights. More generally take a finite bank of integer weight reads where indicated nonzero determinant ratios are algebraic at named primes.

For each underlying rational prime p, let V_p⊂Q^r span weights with an algebraic shared determinant read, and R_p⊂V_p span weights whose ratios are roots of unity. Let A⊂Q^r span weights w whose unit phase exp(-i w·delta) is algebraic. Rational linear combinations remain valid: multiply algebraic ratios and take roots after clearing denominators; roots of algebraic numbers are algebraic, roots of roots of unity are roots of unity.

Starting K_0=0, repeatedly enlarge the known zero subspace K by adjoining the span of:
* (V_p+K)∩(V_q+K)∩(V_s+K), for distinct primes;
* (R_p+K)∩(R_q+K), for distinct primes;
* (A+K)∩(V_p+K)∩(V_q+K), for distinct primes.

Every added rational row annihilates delta by the corresponding scalar theorem, since adding a known zero row changes no exponential. Hence K_i⊂delta^perp throughout. There are at most r strictly increasing stages, and if the fixed point has dimension r this forces t=t'. All calculations are exact rational row operations. This is a sufficient certificate; failure to saturate cannot be turned into the existence of a distinct algebraic phase. The latter could depend on additional relations not captured by the listed transcendence statements. If the overall weight bank has a nontrivial real nullspace, moving clocks in that nullspace literally leaves every measured weight ratio unchanged, an unconditional observer obstruction.

## Genuine multi-round certificate with nonnegative tensor weights

Use r=3 and six distinct primes 2,3,5,7,11,13. Take V_p in order
<e1,e2>, <e1,e3>, <e1,e2+e3>, <e1+e2>, <e2>, <e1+e3>.
All generators have nonnegative integer entries; no individual tensor weight listed in the bank is read at three primes except e1, which is present in the first three. Take A=R_p=0.

The only nonzero triple intersection at K=0 is <e1>: each of the three lines V7,V11,V13 is contained in only one of the three initial planes, and the first three planes intersect in <e1>. After adding K1=<e1>, V2 (prime 2), V7 and V11 all become <e1,e2>, so K2=<e1,e2>. At this stage other triple intersections are at most that plane: V3,V13 give <e1,e3> twice; V5 is <e1,e2+e3> once; intersections across different planes give only <e1>. Then prime 3,5,13 subspaces all become Q³ after adding K2: K3=Q³. Third stage therefore determines all three clocks, although a single triple-test pass identifies only one.

This is an exact linear example of certificate sufficiency, not a claim that such a bank of automorphic families exists. Three places over the same rational prime are only one log. Factor rank and residue degree contribute known nonzero rational factors, which can be removed for algebraicity but not for exact numerical phases without branch data.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The iterative register recovers physical phase constraints after a previous exact mark becomes known. Neither scalar nor joint uniqueness proves a global Langlands parameter, arithmetic existence or the source's normalization theorem.
