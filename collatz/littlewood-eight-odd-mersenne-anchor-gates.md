# Eighth anchor gate: d=27 (3^3), exact parity and carry deficit

Extends the [seven-anchor theorem](https://github.com/eliottcassidy2000/each-problem/commit/1029792f9e4eed5aac7bc5d0247dc31b92b9dd99) and [reviewed five-anchor result](https://github.com/eliottcassidy2000/proven-conjectures/commit/19fefc9f7bd561b93c748e72ce103908cde7c1a4).

**For odd e>27, every smaller positive odd seed x<2^e−1 reaching an original uncooled ascent checkpoint y_k=3^k2^(e−k)−1, k<e, in g accelerated odd steps must satisfy**

    g−k > 1+max_{d∈{1,3,7,15,19,21,25,27}} v_3(e−d).

For d=27, complete ordinary trajectories of all odd seeds below 2^27−1 are verified using the finite-memory certificate of the previous proof, now with 2^26 byte memo cells. Maximum visited state is 3,277,901,576,118,580, below the safe integer bound. Distinct certified low states 55,924,053; 595,798,501 processed states (including repeated high states). No early uncooled checkpoint is reached. Six broad-band hits remain:

| r | q | visited state z | D=2^q3^r−z | parity |
|---|---|---|---|---|
|27|3|61004779879894|2|even|
|27|2|30502389939947|1|odd|
|28|2|91507169819842|2|even|
|28|1|45753584909921|1|odd|
|29|1|137260754729764|2|even|
|29|0|68630377364882|1|even|

Every one is excluded by a simpler exact crossing rule than needed for d=19.

Write j for the first index at which the dyadic denominator disappears in the rational comparison, r=k−j≥d, q=E_j−(k−d)≥0. The true crossing is X_j(Y) = 2^q3^r−D, with
`D=1+Σ_(i=1)^j (2^(a_i)−2)2^(E_j−E_i)/3^(j−i+1)`.
This is the shifted inverse identity; all summands are nonnegative. Hence D=1 iff all a_i=1 (or j=0), implying E_j−j=q+r−d=0. None of the three D=1 hits has zero excess. For D=2, all three candidates have q>0. On the other hand the first-integral formula is
`3^j X_j(Y)=2^q3^k−2^E_j−C_j`
with C_j odd if j≥1, from the last reverse step. q>0 forces j≥1 and E_j≥1, so X_j(Y) is odd (left and right have the same parity because 3^j is odd). All three D=2 candidates are even. Thus all six are impossible, independently of the deeper inverse-word counts.

The general anchor comparison then excludes every lag ≤1+v3(e−27), including noncontracting words and k arbitrarily far into the original ascent.

## Reproducible replay
Use the exact loop from the seven-anchor proof with `d=27,N=2**26`. Replace the final zero-hits assertion with the six named records above, and test the two algebraic exclusions. The loop verifies safe integer arithmetic and eventual arrival at a previously certified state; full high states are checked before discarding. Powers 3^r for r≤33 are exactly representable, all tested band endpoints are below 2^53 (the upper endpoint differs from the lower by a factor ≤2), and the observed maximum requires no r≥34. Thus no floating rounding or bounded trajectory substitution enters the finite certificate.

This additional d=27 gate uses all-word rational-anchor positivity plus a finite ordinary-state bank and the literal parity of the first denominator crossing. It does not prove an arbitrary later cooled meeting or bound unbounded lag.
