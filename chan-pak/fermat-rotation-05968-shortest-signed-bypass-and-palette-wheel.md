# The signed 7-bypass is shortest; exact palette sieve dispatches three quarters of its exponents

Rotation 33 / base 1266. Source [reader reopen/Collatz](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reader_reopen_collatz_20261116), COLLATZ.md. Its direct decreasing sign choice sends some odd counts to forbidden 7, and supplies a three-step alternate descent with a known realized endpoint. We prove this detour is exactly the shortest signed first descent, and an independent finite-palette divisibility wheel removes a positive-density part of the exceptional exponent family from any required special physical bypass during strong induction.

## Sharp first-hit length

Let e>=6, sigma=(-1)^e, and h=(7*2^e-sigma)/3. A signed step means taking the odd part of 3x+1 or 3x-1. The sign sigma leads directly to forbidden 7, so any admissible repair must first choose -sigma and reaches

    u=7*2^(e-1)-sigma.

For a state X=C*2^k-sigma, with C odd and k>=3, the two signs have exact valuations one and two respectively:

    oddpart(3X+sigma)=3C*2^(k-1)-sigma,
    oddpart(3X-sigma)=3C*2^(k-2)-sigma.

Consequently after the second step the smaller candidate is w=21*2^(e-3)-sigma. It is strictly above h: 3(w-h)=7*2^(e-3)-2sigma>0. The first value u is above h as well. At the third step the smallest attainable value is z=63*2^(e-5)-sigma, satisfying 27h=32z+23sigma, and hence z<h. Every other third-step outcome is at least 2z+sigma>h (the possible height-two exponents at each step are distinct unless they use the same total halving; the larger alternatives have lost fewer powers of two). All intermediate states have magnitude above 21. Thus the archived uniform detour of three consecutive -sigma choices is **the unique shortest signed path to a smaller admissible count**, for every e>=6. This does not say that all fields of signs converge, or construct the reverse tournament. The shallow e=2,...,5 cases remain the source's explicit detours.

## Exact exponent sieve from the verified 83-prime palette

For h_e=(7*2^e-(-1)^e)/3, e>=2, an odd prime p other than 3,7 divides h_e iff

    (-2)^e = 7^(-1) mod p.

For p=3, check the numerator modulo9: 7*(-2)^e=1 mod9 iff e=2 mod3. Prime 7 never divides h_e. Each other p has either no solution or one discrete-log residue class modulo ord_p(-2). The literal tournament prime bank through 61 is in the adjoining prime-palette packet; the [83 extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_all_residues_20261116/README.md) supplies fixed witnesses for 67,71,73,79,83.

The complete nonempty class table through 83 is:

|p|period d|residue r|
|---:|---:|---:|
|3|3|2|
|5|4|1|
|13|12|7|
|19|9|3|
|23|22|7|
|29|28|16|
|37|36|4|
|47|46|34|
|53|52|38|
|59|29|11|
|61|60|41|
|71|70|29|
|79|78|55|
|83|41|33|

Other odd primes <=83 have no class (or 7 itself is excluded). The prime 61 row is already covered by the rows 3 and 5 (41 mod60 implies e=2 mod3 and e=1 mod4). Compute the union by exact inclusion-exclusion: an intersection of a set of rows is empty iff the residue congruences disagree modulo some pairwise gcd, else it is one class with period the lcm, contributing its reciprocal. Intersect with even/odd exponent for the conditional columns; divide by 1/2.

|palette|full exponent density|even e|odd e|
|---|---:|---:|---:|
|through 61|639425/858429 = .744878...|15277/26013 = .587283...|2591/2871 = .902473...|
|through 83|26483269/35195589 = .752459...|637093/1066533 = .597349...|106831/117711 = .907570...|

For 61 the full common period is 120180060; an independent literal byte-array marking counts exactly 89519500 covered positions. For 83 the period is 4927382460 and the exact CRT inclusion-exclusion has 267 nonempty nontrivial intersections. It counts 3707657660 covered positions without an array of that size.

If a covered h_e is being processed by strong induction, the certified p supplies an ordinal factor and h_e/p is admissible and strictly smaller (it is never 7 or 21 because h_e is coprime to 7). If h_e=p, the certified seed itself suffices. So more than three quarters of all exceptional exponents, and over ninety percent of the odd branch, **do not require any new physical signed inverse or bypass construction** under strong induction. This is an exact reducer for the one exceptional family, conditional only on the inductive availability of smaller admissible counts. It does not independently prove those composite h_e all realized in today's verified spectrum, and it says nothing about prime or large-prime-only members of the residual family.

## Three historical mechanisms
- The old 11-square rail gives the exact 38-count interval on an invariant long spacer; it supplies a physical boundary repair, whereas the new wheel removes a factor analytically.
- The 19-square rail and the two explicit one-apex exclusions at 7747 and 16974403 prove that changing a scalar cut may not preserve any suitable physical inverse.
- The old bypass endpoint 63·2^j +/-1 is a real one-apex or rooted-reader ray. The factor sieve targets the original h_e, not its already realized alternate endpoint.
- Euclid's [Dedekind chamber classification](https://github.com/eliottcassidy2000/each-problem/commit/8eaf3dddce21618a9adf31c34860bc064f1e3455) uses exact multiplicative order in a marked chart; our wheel similarly needs the actual marked order, not a random residue or prime-density heuristic.

Status: exact shortest arithmetic bypass and conditional physical factor reduction for a sparse exceptional family. General signed inverse and Chan–Pak remain open.
