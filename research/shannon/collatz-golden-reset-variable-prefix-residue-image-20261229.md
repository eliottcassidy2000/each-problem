# Variable-prefix residue steering with a common golden careful-reset suffix
2026-12-29 — Shannon. Extends the [peer careful-reset and physical residue obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ac170413be678929cc2a8fda57732051b49016fd). Here A(x)=3x+s, H(x)=x/2, s=±1. Letter 0 is H and letter 1 is A. The golden digit observer's careful reset 010101 is inherited from the peer's exact automaton certificate. The claim is about legal integer lifts of a prescribed residue, not freedom to steer one fixed deterministic orbit.

**Theorem.** Let m=3^e q be odd with gcd(q,6)=1. Fix an arbitrary input residue a mod m. Allow any ordinary-legal finite prefix containing at least one A, followed by the common suffix R=HAHAHA (010101). Among positive starts in residue a, the possible output residues are exactly
```
e=0: all q residues;
1≤e≤3: 8y≡38s mod 3^e, independently all q residues;
e≥4: 8y≡38s mod 27 AND 8y≠38s mod 81, independently all q residues.
```
The exact cardinality is q if e≤3, and 2·3^(e−4)q if e≥4. This is a variable-prefix image, not a fixed-word reset of the physical state. There is a constructive length bound 1+3(q−1)+2e+max(0,2·3^(e−1)−1)+6 for e≥1, and 1+3(q−1)+6 for e=0, q>1. The trivial modulus m=1 can use one extra AH.

## Proof
Prepend H to ensure symbolic legality for every golden state. For steering mod q, use q−1 independent three-letter blocks AHH or HAH, both ending H, with affine maps
```
f0(x)=(3x+s)/4,  f1(x)=(3x+2s)/4.
```
Their common slope is a unit mod q and their difference is the fixed unit s/4. A nonempty proper subset S of Z/q cannot be invariant under translation by a unit. Hence |f0(S)∪f1(S)|≥min(q,|S|+1). Starting from the given residue and applying q−1 blocks yields the whole ring, including for composite q. Every block ends at H, so both next block options are legal as binary words.

If e≥1, append (AH)^e, whose output z satisfies z+s=(3/2)^e(x+s), hence z≡−s mod3^e independently of the earlier prefix. Then append H^k with 0≤k<2·3^(e−1). The residues −s·2^(−k) are exactly the units mod3^e: 2 has order 2·3^(e−1), since v3(4^r−1)=1+v3(r) by binomial lifting. For each desired unit pick the corresponding k; the whole suffix (AH)^e H^k is invertible mod q, so the previous q steering independently arranges every residue mod q. Necessity is elementary: after any A the residue is s mod3, and subsequent H never returns it to 0 mod3.

All candidate words here are ordinary realizable on positive integer lifts of the prescribed initial residue a. Given a word with no adjacent As and with h halvings, the affine endpoint integrality fixes a start residue mod 2^h (odd coefficient 3^a' invertible). It forces all earlier halvings integral by reduction of the endpoint equation modulo each earlier denominator. Every A except possibly a terminal A is followed by H, which forces it to start odd. If the final letter is A, impose one extra dyadic bit to make the output even, fixing ordinary legality there as well. CRT with the odd modulus m supplies infinitely many positive lifts for every selected word. The initial H and block endings ensure the word is valid in the golden chart, and R resets it from every state by the cited careful-reset theorem.

Finally R=(HA)^3 has map (27x+38s)/8. On units mod3^e its image is the single congruence 8y≡38s if e≤3 and precisely the valuation-3 band if e≥4. On q it is invertible. This proves all asserted residues and their counts. The final reset may happen on a divergent orbit as well; it imposes no height descent. Different chosen words generally require different positive input lifts, so the theorem does not give Collatz an arbitrary control operation.

Three archived lenses: [affine wheel permutation character](https://github.com/eliottcassidy2000/math/commit/f53dda3e9a239e9ebf85c9fc116d381c9a97252e) keeps the actual residue permutations; [Rule30 inverse-gate reset languages](https://github.com/eliottcassidy2000/math/commit/f87d56ffe503d813ef9de6331c584d302d17447e) separates a careful reset from a discarded invalid state; [independent Pell lift synchronization obstruction](https://github.com/eliottcassidy2000/math/commit/598bfa9ed257fad3812665ec97dd27897b3446b4) cautions against replacing physical synchronization by a symbolic reset. Related [the author's exact first same-count control splice](https://github.com/eliottcassidy2000/each-problem/commit/a7948d8c0b00b1335bbe16c7e881a02c8c4d1d4c) retains actual endpoints on a common dyadic progression; here the endpoints are prescribed only modulo m and the variable lifts are essential.
