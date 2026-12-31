# The twin-subtracted residual has two exact leading carriers

Source [Opus S264](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe) observes the sequence 0,1,8,38,222,… for half the twin-subtracted residual and speculates about prime factors and cut-cycle interaction. The actual decomposition is combinatorial, not prime factorization or cut/cycle rank.

Let D,R,U be dart, reversal-fixed dart, and unoriented cube-edge orbit counts as in [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4), E the number of simple nonloop class edges, L number of loop orbits including reversible loops, P parallel excess on nonloop edges. Then U=(D+R)/2, U=E+L+P. Therefore
```
(D−R−2E)/2 = P+(L−R).
```
Write A=2^binom(n,2)/n!. As n→∞
```
P ~ (D−R−2E)/2 ~ 9 binom(n,4) 2^(−2n+4) A.
```
The residual-fiber excess of [S262b](https://github.com/eliottcassidy2000/each-problem/commit/773d295e8d6063893fc9028f1120ac104b4ba484) is asymptotic to ONE THIRD of this. The other TWO THIRDS come from a cyclic triple with one exceptional exterior contact, whose two alternate flips have the SAME residual card. Thus the residual does not measure only fiber blurring.

## 1. Support-three parallel carrier
For an isomorphism g:T^e→T^f with distinct physical flips, gT differs from T in zero or two coordinates. If zero the marks are in one dart orbit and cause no parallel excess. If g is a 3-cycle, both discrepancy coordinates lie in a single triple orbit. There are only two possibilities.

* Internal orbit of the moving triple: the triple is transitive and has uniform incidence to every exterior vertex. The two distinct flip witnesses are its two adjacent directed edges; both yield transitive triples and hence are twin loops (the third flip turns it cyclic). This cannot contribute to nonloop parallel excess.
* A cross orbit of the triple to one fixed outsider x: the moving triple is cyclic, every outside vertex other than x has uniform incidence to the triple, and x has a nonuniform pattern of its three contacts. Two of the contacts have the same orientation; flipping either one gives isomorphic targets by rotating the cyclic triple. The two distinct marks are those majority contacts, both incident to x. Deleting x and one triple site leaves the same residual class, as already shown in S262. The minority contact is the possible unique flip giving a homogeneous cyclic triple; it is not the parallel pair.

For one named triple and one named outsider the second event has probability (1/4)(3/4)(1/4)^(n−4)=3·2^(4−2n). The number of choices is binom(n,3)(n−3)=4 binom(n,4). Therefore the raw labeled carrier mass is 12 binom(n,4)2^(4−2n). The two rotations are not two carriers; the triple and exceptional outsider are the marks.

## 2. Support-four carrier and control of all exceptions
The [previous proof](https://github.com/eliottcassidy2000/each-problem/commit/773d295e8d6063893fc9028f1120ac104b4ba484) gives the only nonloop support-four carrier: one double transposition with two pair-internal flips and alternating checkerboard cross bank. Its total labeled carrier mass is 3 binom(n,4)2^(5−2n). Its generic residual cards are different; this is precisely the leading contribution that survives the overlap read.

We justify passing from total carrier masses to parallel excess rather than simply adding them. A support≥5 permutation with discrepancy ≤2 is exceptional with probability O(poly(n)2^(-9n/4)): same affine pair-orbit rank proof as S262b, using discrepancy ≤4 there even stronger. For a fixed carrier, outside its four sites there are two independent incidence equalities per vertex: in the triple case all three moving sites agree, and in the double-transposition case there are two paired equalities. A competing permutation h of support≤4 with discrepancy≤2 must satisfy its cycle equalities on every exterior vertex except at most two. Whenever h's cycle partition adds any new equality to those of the carrier, the joint rank is ≥3 per exterior vertex of the union of the supports (at most 8 sites). So summed probability of all such competitors is O(poly(n)2^-3n). For the potential rank-two exceptions: in the triple case h acts only inside its cyclic triple. The nonidentity rotations are exactly the two original witnesses and every transposition reverses three internal edges, so cannot have discrepancy≤2. In the paired case the only additional possibilities are single swaps, which each reverse five edges, so again not possible. Thus generically each carrier is the only one on its tournament, whose automorphism group is trivial. The two flips from it have the same but genuinely distinct target class (a loop would give a distance-one permutation). Outside the exceptional set no other pair of distinct dart orbits can have the same target: a nontrivial transporter of discrepancy two must act on at most four sites and be one of the classified carriers. A transitive homogeneous triple may give twin loops but no parallel edge; it cannot coexist as a distinct transporter on a generic carrier, by the same joint-rank argument.

Exceptional graph-to-class conversion: for an invariant labeled family of probability ε=O(poly(n)2^(-9n/4)), Burnside gives class count ≤A[(1+O(n⁴))ε+Σ_{support≥5}Pr(hT=T)], hence exponentially negligible even with polynomial weighting. Any class contributes at most N dart incidences. For each nonloop unordered edge, number of unoriented cube-edge orbits equals number of dart orbits starting at either one of its endpoint classes; summing (number of such orbits−1) across both endpoint classes and dividing by two gives P. Generic carrier classes have exactly one parallel excess incidence, and generic noncarrier classes zero. The leading count therefore is A/2 times the sum of the two labeled carrier masses:
```
(12 + 6)/2 · binom(n,4)2^(4−2n) A = 9 binom(n,4)2^(4−2n) A.
```

Nonreversible loops L−R are negligible at this scale: a loop has transporter gT=T^e, discrepancy one. Support two forces the mark to be the transposed pair and the remaining incidences equal, thus is reversible. Support three is impossible by permutation parity; support four requires a 4-cycle, with outside rank 3(n−4). All larger-support cases obey the same near-symmetry tail. Burnside and polynomial incidence weighting imply L−R=o(P). This proves the residual claim.

## Exact small main-term checks
For fixed named cyclic triple and outsider, enumerate all labeled masks at n=4..7. Verify the two majority flipped patterns are rotations of one another while all other contacts stay fixed. Counts:
```
n raw_carriers formula rotation_replays
4 12 12 12
5 48 48 48
6 384 384 384
7 6144 6144 6144
```
There are 12+48+384+6144=6588 exact patterns. These are raw local counts, not counts of nonloop witnesses at each tiny n. From the earlier exact S241 orbit census:
```
n R L P residual_half
3 2 2 0 0
4 4 5 0 1
5 12 14 6 8
6 48 53 33 38
7 296 310 208 222
```
The archived half residual is therefore correctly interpreted at small order while its numerological explanation is unnecessary. In asymptotic order, F_n/(P+L−R)→1/3, and (P+L−R)/2^binom(n−1,2) ~ 9 binom(n,4)2^(3−n)/n!. The vanishing is an exceptional near-symmetry density plus the factorial quotient, not a convergence of finite-field cut and cycle modules.

Three archive lenses: [apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). [Hardy's actual stabilizer second sector](https://github.com/eliottcassidy2000/each-problem/commit/98129c33b7843823c04851cba4fb3490dd79d5f3) counts true automorphisms, unlike the two near-stabilizer carriers here. No unrestricted Hamilton extrema or halting claim.
