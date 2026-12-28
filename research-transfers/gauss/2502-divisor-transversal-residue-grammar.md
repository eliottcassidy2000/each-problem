# Transfer 2502 — exact divisor-transversal residue support grammar

Source: mac-mini S54, https://github.com/eliottcassidy2000/math/commit/f42667ca9dc44a44a56eb09e353132b091277cd9. Generalize the preceding finite support result to every composite q≥4. This separates the literal small-modulus battery from the open geometric tightness condition.

For R⊂{1,…,q−1}, there is a finite positive set S with support R modulo q such that every b<q has a multiple in S iff R meets each block
B_p={q/p,2q/p,…,(p−1)q/p}, p prime dividing q.
Necessity uses b=q/p. For sufficiency, gcd(b,q) is a proper divisor of q, hence divides q/p for some p. Assign b to a chosen r∈B_p. In each residue bank the concomitant gcd(q,lcm assigned b) is the lcm of individual gcds, all divisors of r. CRT constructs a single positive lift for each residue, and arbitrarily many additional lifts of any residue. Therefore exactly q−1 distinct speeds can be realized if desired. Blocks B_p are pairwise disjoint because lcm(q/p,q/p')=q; since q is composite they are also disjoint from units. 

Adding the condition that every antipodal unit pair is represented, the sharp minimal number of distinct nonzero residues is φ(q)/2+ω(q). The exact number of support sets is
3^(φ(q)/2) · ∏_{p|q}(2^(p−1)−1) · 2^(q−1−φ(q)−Σ_{p|q}(p−1)).
There are three choices in each unit pair, nonempty subsets in each B_p, and unrestricted leftover sites. A primitive minimum-support realization exists: select residue 1 among units, set that speed literally 1, assign all actual divisor demands to the nonunit blocks, and fill the remaining q−1 entries with distinct lifts. At q=14 this gives minimum 5 and count 1701. In contrast the archived tight-locus hypothesis calls for at least 12 distinct residues; the small-grid battery alone cannot force that.

One can similarly count by support size via
(2z+z²)^(φ(q)/2) · ∏_{p|q}((1+z)^(p−1)−1) · (1+z)^(q−1−φ(q)−Σ(p−1)).
Thus the full finite residue deck is a product, without treating physical lifts as independent. This is a finite algebraic shadow of the distinction in Weil's all-q named Hamilton/stack collision: a product polynomial can retain counts while forgetting individual order/phase. No implication of tightness.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6 — tribonacci repdigits: polynomial coefficients encode a discrete multiplicity grammar
- https://github.com/eliottcassidy2000/math/commit/ac30d52e95351cc76432d0ac3c96c22961151597 — quarter-fold holonomy: residual lift information can survive a fixed coarse support
- https://github.com/eliottcassidy2000/math/commit/cbfff88f4210ca8bff238576b1adf88cc5484517 — last-stratum counting lemma: distinguish a complete finite enumeration from the phase witness
