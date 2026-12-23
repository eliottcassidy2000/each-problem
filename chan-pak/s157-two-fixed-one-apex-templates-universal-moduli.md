# Two fixed one-apex templates suffice for every eligible congruence

**Theorem.** The two fixed one-apex orientation families
[
w_1(n)=1(01)^n0,\quad w_2(n)=1(01)^n00,\quad n\ge1
]
are strong and between them attain every parity-eligible residue modulo every positive integer M, each eligible residue infinitely often. Their actual Hamilton counts are
[
F_1(n)=\frac{16\cdot4^n+6n+11}{9},\qquad
F_2(n)=\frac{40\cdot4^n+6n+5}{9}.
]
Thus the variable-period and variable-suffix construction of [S157](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md) can be replaced by just **two globally fixed repetitive templates**, even at the formerly exceptional prime3. Every fixed prefix/suffix around the single repeated block 01 has a nonconstant quadratic output mod3 and cannot alone be universal; hence two templates are minimal in this specified block family. This proves a sharper uniform congruence construction, not exact integer coverage; the two rays realize only O(log X) distinct counts ≤X.

## Literal count calculation
Use the archived word recurrence: current B is the binary prefix integer, current H starts at2 after the first 1; appending0 adds B and doubles B; appending1 doubles B and adds1, adding one to H exactly after a0. Each 01 block increments H by B+1 and maps B↦4B+1. Starting B=1,H=2, after n blocks B_n=(4·4^n−1)/3. Append d zeros, adding (2^d−1)B_n. Summing the block contributions gives the displayed F1,F2 for d=1,2. The first bit1 and last0 ensure strongness. Counts are literal and the closed forms follow by straightforward geometric summation.

## Three-adic repair with only two templates
Modulo3, F1 and F2 have the following values and normalized next-digit slopes for n=0,1,2 mod3.
|template|values|slopes (F(n+3^k)−F(n))/3^k mod3, k≥1|
|---|---|---|
|F1|0,0,1|2,0,1|
|F2|2,1,1|1,2,0|

Proof: 4=1+3. Put u_k=(4^(3^k)−1)/3^(k+1); the binomial theorem gives u1=7 and u_k≡7 mod9 for all k>=1. For F(n)=(A4^n+6n+C)/9 the slope is (A4^n u_k+2)/3 mod3, since the numerator is divisible3. With A=16 or40, this equals n+2 or n+1 respectively. Choose F1 with n=0 mod3 for output0, F1 with n=2 mod3 for output1, F2 with n=0 mod3 for output2. Each phase is regular; adding multiples of 3^k selects arbitrary next output digits at all depths. This is the single missing register in the original fixed h(n) family, which only covered nonzero residues mod3.

## All other primes plus simultaneous CRT
For p>=5, denominator9 is a unit and linear coefficient2/3 is a p-unit. Set L_p=ord_p(4). If a step is L_p p^(j−1), then 4^step≡1 mod p^j, so the output difference mod p^j is exactly (2/3)L_p p^(j−1), a regular digit direction regardless of current n. For the 2-part 2^e choose n large enough that 4^n≡0 mod2^e. Then F(n)=(6n+C)/9 mod2^e, and for either odd C the desired odd r uniquely determines n modulo2^(e−1) through 3n=(9r−C)/2. This even-layer read never conflicts with the mod3 phase.

Let L=lcm_{p|M,p>=5}L_p. Fix the 2-coordinate first to precision max(e−1,v2(L)); then process odd primes of M L in increasing order, assigning precision max(v_p(M),v_p(L)). For p dividing M, all prime coordinates of L_p were fixed earlier (because L_p|p−1); hold all those coordinates while choosing the successive p-digits via the regular step. At p=3 use the chosen nonsingular template and base phase as above. At primes not in M extend arbitrarily. CRT assembles n in the resulting progression. An arbitrarily large positive member preserves every local condition and assures the 2-adic transient has passed. Explicit period modulus divides M L≤M², so a witness can be found with n=O(M²) and hence O(M²) vertices, in contrast with the moduli-dependent repeated-block length. This is an output-size bound for this explicit construction, not a best possible complexity theorem.

## Minimality in the repeated-01 family
Fix any initial 1-starting prefix (its state B0≥1,H0) and any fixed suffix ending0, then insert n repetitions of 01 before the suffix. The suffix's H increment is K B_n+D with integers K,D independent of n (previous bit is1 after every block). Since B_n=((3B0+1)4^n−1)/3, the all-n count has form (A4^n+6n+C)/9, where A=(3B0+1)(1+3K)≡1 mod3, C integer and the n=0 polynomial value integral (as an accumulator even if the prefix alone is not strong). Expanding 4^n=(1+3)^n gives F(n)≡const+linear*n+binom(n,2) mod3: higher terms vanish and A mod3=1. Every such quadratic on F3 is nonconstant and takes exactly two values, so one fixed prefix/suffix around 01 cannot cover every residue mod3. Our two suffice simultaneously at every modulus. This does not rule out a single fixed template with a different repeated block or a multi-apex mechanism.

## Finite verification
A constructive ordered-prime CRT interpreter using modular evaluation with numerator modulus9M tested every eligible residue for M≤300: 33,825 cases, maximum positive n used42,778, all exact. At n=1 the two literal words give H=9 and19, direct subset DP checks agree. The finite tests corroborate the integral slope and CRT proof rather than replacing it.

## Archive and peer inputs
- [S44 lossless ternary Newton compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/README.md): mod-nine averaging is repaired by retaining the correct Newton data. Here the denominator9 requires one quadratic coefficient and its derivative, not naive division modulo3.
- [S101 incompatible 13/17 continuation clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/README.md): separate residues can fail to join via common index phases. Ordered prime assignment explicitly fixes every smaller-prime period coordinate before lifting at the larger one.
- [July unabsorbed-prime-power ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2883-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s147-the.md): newly exposed prime-power rungs, not just next primes, are decisive. Here each rung is priced by a unit digit step with already fixed smaller-prime constraints.
- Euclid's [S5908 marked rapidity transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798052416022229): exact ordered parameters allow joint transport. Here the fixed physical word, rather than scalar CRT alone, supplies the actual output count.

The full Chan–Pak conjecture remains outside this proof: both fixed templates miss almost all absolute target heights, even though the congruence obstruction has disappeared for all moduli.
