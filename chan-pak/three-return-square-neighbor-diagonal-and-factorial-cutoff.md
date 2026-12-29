# Three-return square neighbors: an infinite diagonal and sharp short-gap pruning

**Proved:** an unconditional infinite family in the three-return strong apex class, complete b=0 and b=1 slices, strict reductions for c=0,1, and the characteristic-p truncation of the centered two-anchor transfer. This is a narrow physical construction result, not the full Chan–Pak spectrum theorem.

## 1. Exact three-contact formula; read the upper neighbor, not the height

Use the increasing spine word 0^a 1 0^b 1 0^c 1, a≥1, b,c≥0, with 1 denoting an arc from spine to apex. This is a strong tournament because the first 0, last 1 and forward spine close a directed Hamilton cycle. As in [the two-return proof](https://github.com/eliottcassidy2000/each-problem/commit/8ec074d66af24979bdc9bf7155fa424ed5cd631b), the odd-cycle contribution is a sum over each 0 before a 1 with weight 2^(j−i−1), plus one additional unit for each adjacent 01. Summing geometric series, let A=2^a, B=2^b, C=2^c. The upper neighbor N=H+1 is

**N=A(1+2B+4BC) − B(1+2C) − C + [b>0]+[c>0].**

This agrees with [Euler's expanded formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798504275134129), but the square test must use N itself, not N+1. For example (2,0,0) has H=23,N=24, not a square. Every H is odd. If a,b,c≥2, N≡2 mod4, so all squares occur in the union of a=1, b=0,1, c=0,1.

## 2. Complete b=0 slice

For b=c=0, N=7A−4. At a=1,2,3,4 these are 10,24,52,108; for a≥5, N/4=7·2^(a−2)−1≡7 mod8. No squares.

For b=0,c>0, **N=4AC+3(A−C)**. Hence a=c gives exactly N=4A², i.e. H=2^(2a+2)−1 at every a≥1. These are an infinite family of realized upper-neighbor squares.

To exclude all other pairs, put d=|a−c|>0 and k=min(a,c). If N is a square, its exact 2-adic valuation k is even (the remaining factor is odd). For a<c, its odd quotient is (4A−3)2^d+3, congruent to 5,7,3 modulo 8 for d=1,2,≥3 respectively. All impossible. For a>c, quotient (4C+3)2^d−3 has residues 3,1,5. Only d=2 remains, giving y²=16C+9. But k=c is even≥2, so 16C is the square of an integer at least eight; the next square is more than 9 away. Impossible. Thus b=0 is solved exactly by positive diagonal a=c.

The physical triangle is (odd leg H, even leg 2^(a+2), hypotenuse H+2). This supplies a genuine infinite meeting of the tournament count and the gap-two Pythagorean ladder. All these H are composite, since H=(2^(a+1)−1)(2^(a+1)+1). More generally for **any prime** H, if H+1 is square then necessarily H=3; this arithmetic fact alone explains the prior prime obstruction without any restriction on the generating family.

## 3. Complete b=1 slice

For b=1,c>0, N=8AC+5(A−C). The diagonal gives valuation 2a+3 odd and is impossible. Off diagonal, k=min(a,c) again must be even. For a<c, quotient (8A−5)2^d+5 has residues 3,1,5 at d=1,2,≥3. For a>c, quotient (8C+5)2^d−5 has residues 5,7,3. Only c=a+2 survives, giving y²=32A−15. Since a even, 2^(a+5)−15≡2 mod3; contradiction. The c=0 case is excluded by the next lemma. Thus no square in the whole b=1 slice.

## 4. Remaining c=0 and c=1 slices

For c=0,b>0, N=6AB+A−3B. On the diagonal a=b, N=2A(3A−1) cannot be square: the odd factor is 5 at a=1, 11 at a=2, and 7 mod8 thereafter. For a≠b the valuation is min(a,b), required even. If a>b, the odd quotient modulo8 is 7,1,5 for d=1,2,≥3, so only a−b=2 remains. There y²=24B+1. The consecutive factors (y−1)/2,(y+1)/2 have product 3·2^(b+1); the odd member must be 1 or 3, giving no solution with b even≥2. For a<b, the residues are 3,5,1, hence necessarily **a even, b≥a+3**, reducing to y²=3(2^(a+1)−1)2^(b−a)+1.

At a=2 the odd part in the consecutive-factor product is 21. Its odd divisors 1,3,7,21 may be tested against their adjacent even factor of complementary odd part. Only 7 adjacent to 6 works, giving b−a=3, b=5, N=676,H=675.

For c=1,b≥1, N=10AB+A−5B. If a=b, N=2A(5A−2), not square for a=1,3 or a≥4 (at a≥4 the odd factor is 7 mod8); a=b=2 gives N=144,H=143. Off diagonal min(a,b) even. For a>b the odd quotient residues are 5,7,3, excluding every case. For a<b they are 7,5,1, so d=b−a≥3. The equation y²=5(2^(a+1)−1)2^d+1 gives y²≡2 mod3 for odd d (a even), excluding odd d. Hence **a even, b−a even≥4**. At a=2 the odd part of the consecutive-factor product is 35; odd candidates 1,5,7,35 have no neighboring even factor with complementary odd part. No off-diagonal solution there.

What remains: a=1,b,c≥2 (necessarily c even by mod3), c=0 with a even≥4,b≥a+3, c=1 with a even≥4,b−a even≥4. The reductions do not assert that these remaining slices have no squares. Exact scanning all 49,801 triples in 1≤a≤100,0≤b,c≤100 satisfying a=1 or b≤1 or c≤1 gives only the diagonal b=0,a=c and the two exceptional triples (2,5,0),(2,2,1).

## 5. S22's even-r-powers gap and exact characteristic cutoff

The previous centered forest coefficient theorem ([S19b closure](https://github.com/eliottcassidy2000/each-problem/commit/c5150a67a9474228e24360bbd2a0f0123282b78b)) applies without the factor 2 by writing the actual weighted adjacency A_ij=r+s_ij, s_ji=−s_ij. The unselected edge factors are now r, so for a surviving spanning marked linear forest with q free components, its coefficient is exactly ±2^h q! r^q, h nontrivial free components. All q are even. This closes the last general even-r-powers gap in [S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62613), not just the earlier finite checks.

Over F_p the exact individual coefficient valuation over Z before reduction is v_p(q!)+h v_p(2). Therefore for odd p, the entire transfer has r-degree at most min(2 floor((n−2)/2), p−1). This is sharp as a formal polynomial: pick q isolated free sites and put the other n−2−q sites in one path terminating at a, leaving b isolated. Its coefficient is ±q!, nonzero whenever q<p. In characteristic 2 only q=0 survives, so the polynomial is independent of r and consists entirely of the two anchored spanning path-components. This sharp finite-characteristic baseline truncation is distinct from a scalar eigenvalue cutoff. It also supplies the exact factorial observer demanded by the archived even-power experiment.

## 6. Fresh archive lenses

* [S22 even-r gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62613): actual proof and sharp mod-p tariff above.
* [Golden quintic integral colors](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md): preserving five abstract labels need not preserve the integral order, whose index changes by F_(2k)^2. Likewise baseline parity survives abstractly but coefficients can disappear mod p, with explicit factorial valuations.
* [Five-site Hamiltonian-pair encoding](https://github.com/eliottcassidy2000/math/commit/88168a356c8ebca1b4198143ca254e8d6c79ee15): split-preserving converse requires named repairs rather than only a scalar cardinality. Here the diagonal a=c is a literal marked family; the off-diagonal exclusion uses signed differences, not the coincidence of square and odd-count sizes.
