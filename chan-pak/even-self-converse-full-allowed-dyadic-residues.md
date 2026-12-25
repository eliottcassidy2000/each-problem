# Every allowed dyadic residue at one strong even self-converse order

Close the 5 mod 8 branch of [the parity obstruction and paired-apex construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798227627122689). Use the [shared middle G selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798227577633959) and the two-shore return law from [Fermat's tape bank](https://github.com/eliottcassidy2000/each-problem/commit/3210c5c6974c3ea3a4b81c8b2a205508051beb58).

**Theorem.** For every k≥2, a single fixed even order 8k−4 supports strong self-converse tournaments realizing exactly the possible odd residue classes 1 mod 4, modulo 2^k. In particular every class 5 mod 8 is realized at that same order for k≥3. This is modular realization, not exact attainment of a given positive integer.

## Terminal port

Take one strong unit-apex tape p=2a, so its last bit is zero, and let H=F(p). In the source's marked port convention, the last chain vertex has
```
E=H−1−a,     U=F(a)+a+1=H+1−(a mod 2).
```
The E formula is [the binary-prefix endpoint identity](https://github.com/eliottcassidy2000/each-problem/commit/9c2e9bdf26ffc8c46eaee427a98438278da150f7). For U use the two cases of the source's before-apex, after-apex and plain path split. When the apex is in the first path, the last mark must be the whole second path, so the first contributes F(a). When the apex is in the second path, its before-apex part starts at the last vertex and hence contains nothing else, and its final zero is allowed. The earlier sites in the after-apex part can be empty (one choice) or have a first 1, contributing exactly the binary prefix value a. Remaining earlier sites go to the increasing plain path. This gives 1+a and proves the identity in the same convention, which allows the empty plain part.

Join the tape to its converse by directing the cross arcs forward across the two shores except at the marked paired arc. Exchanging shores by the literal clone identification is an anti-isomorphism, including on the exceptional paired arc. Both shores are strong and the one backward cross arc makes the full join strong. Its actual height is H²+U²−E².

## One order for both branches

Set B=2^(k−1), a=B A, with A a tape address of **exactly 3(k−1) bits**. Then H=F(a)+a, and F(a)≡G(A)=F(A)−A+(A mod 2) modulo B. At the apex port U=2a+1,E=1. At the terminal port U=H+1,E=H−a−1. Reduce the corresponding joined heights modulo 2B:
```
apex:     H²+(2a+1)²−1 ≡ F(a)²;
terminal: H²+(H+1)²−(H−a−1)² ≡ (F(a)+2)²−4.
```
Indeed 2a is divisible by 2B and a² is divisible by 2B; substituting F(a)+a eliminates all remaining a terms (in the terminal expression the difference from F(a)²+4F(a) is 4aF(a)+2a²+2a). The square of an odd input modulo 2B depends only on its residue modulo B. Odd squares modulo 2^k are precisely 1 mod 8 for k≥3: start modulo 8, then when lifting from 2^j to 2^(j+1) toggle an odd root by 2^(j−1) to choose the new square bit. So the apex covers 1 mod 8 and the terminal port covers 5 mod 8. For k=2 both reduce to 1. The bit length of 2a is 4(k−1)+1, and adding an apex then doubling the order gives 8k−4.

### G-selector proof source and check

For a prefix of length 3ℓ, write A=xD²+bD+c with D=2^ℓ, x and q=Q_ℓ(c) in [D/2,D). Thus c is even. Put Y_s(v)=F(v)+sv+(v mod2)(s mod2), and reduce mod D. The binary rectangle identity gives
```
G(A) ≡ Y_(Q_ℓ(b))(x) + (Y_b(q)−Q_ℓ(q)) + F(b)−2 .
```
For each of the two families (Y_s(v), Y_s(v)−Q_ℓ(v)) on the upper half, the mean ordered collision energy over s is D−1. For differences of valuation zero, both parity equations give one allowed solution each because F and the corrected F are odd. For valuation r≥1, fix the two distinct high parts of opposite parity and vary the shared r low bits. The correction's pair difference does not depend on those shared bits. Divisibility by 2^r gives exactly two low-bit choices, one per parity of their reverse complement, by the odd high difference. For each admissible pair the slope equation has 2^r solutions modulo D. Summing diagonal D/2, odd contribution D/4, and D/2^(r+2) for 1≤r≤ℓ−2 gives D−1 for ℓ≥2. The trivial ℓ=1 case has only one odd residue. Since b and Q_ℓ(b) each run over all slopes, choose b giving the sum of the two energies at most 2(D−1). Cauchy–Schwarz makes the sum of their support sizes ≥D²/[2(D−1)]>D/2. Both supports consist of odd residues, so their sum is the entire even half by pigeonhole; adding F(b)−2 covers all odd residues. This is the cited shared-middle selector, not a claim that the uncorrected short shell is individually onto.

## Why this is sharp for the even self-converse sector

Any anti-isomorphism has an odd power that is an involution, since its square is an automorphism and a tournament automorphism group has odd order (a nontrivial involution would swap the endpoints of an arc). An anti-involution fixes at most one vertex, so at even order it fixes none. It pairs every odd directed cycle with a distinct reversed image: an invariant odd cycle under a reversal has a fixed vertex. The odd-cycle packing identity therefore gives H≡1 mod4. No order change can recover the complementary 3 mod4 sector while retaining even-order self-converse symmetry.

Exact replay: 4,095 terminal tape marks checked against the six-state scanner; the shortened selector and both mark choices replayed all allowed residues at k=2,…,10. Rows (k, selected b, attained classes):
```
2, 0, 1
3, 0, 2
4, 0, 4
5, 0, 8
6, 1, 16
7, 2, 32
8, 2, 64
9, 2, 128
10, 2, 256
```

Archive lenses: [the zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) suggests changing a literal marked arc rather than a scalar score; [per-eigenspace sector separation](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) separates the allowed symmetry subspace from full coverage; [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) keeps labeled physical witnesses separate from the total count.
