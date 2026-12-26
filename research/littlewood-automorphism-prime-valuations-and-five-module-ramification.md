# Independent automorphism and orbit valuations, with the exact five-module ramification tariff

Transfer 732/5413, Kind-Pasteur March 16 S116n5 ([source](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be)). The Eisenstein splitting classification of rational primes is correct (the field discriminant is −3, not +3), but the proposed allocation of inert primes to automorphisms and split primes to Hamilton-path orbits is not a theorem. The [earlier strong counterfamilies](https://github.com/eliottcassidy2000/each-problem/commit/e252247933c87fd57d765bc3fcca5caa6cf2e155) reverse the roles infinitely often. The new result is simultaneous prescribed *exact valuations* with a genuine modular obstruction at the five-vertex symmetric module.

**Theorem.** Given arbitrary nonnegative integers a,b,c and d3,d5,d7 with d3≥b, there exists a strongly connected tournament T with

    Aut(T) ≅ C3^a × C5^b × C7^c,
    (v3(H(T)/|Aut T|), v5(H(T)/|Aut T|), v7(H(T)/|Aut T|))
        = (d3,d5,d7).

The arithmetic conditions at the three primes are independent apart from the displayed d3 floor. The floor is necessary even if the three- and five-carousels are placed inside arbitrary nonordinal ambient tournaments as disjoint modules with exactly this automorphism group order. This is a valuation prescription, not a prescription of the whole Hamilton count and not an assertion that other constructions cannot evade the floor.

## 1. An asymmetric unit reagent basis

Use H and ordered two-path cover count Q allowing empty slots, both multiplicative under ordinal join. The established [prime-power reagent theorem](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/chanpak_fork_curvature_20261123/ORDINAL-REAGENTS.md) permits general small tournaments and certifies shell lifting; here we need the stronger restriction that every reagent have trivial automorphism group. The following six concrete boards suffice (lexicographic pair bit 1 means i→j):

- size 1, mask 0: H=1, Q=2
- size 5, mask 41: H=13, Q=104
- size 6, mask 20: H=19, Q=256
- size 6, mask 81: H=23, Q=272
- size 6, mask 24: H=23, Q=296
- size 6, mask 144: H=37, Q=352

Each is rigid because its automorphism group acts freely on full Hamilton paths: its order divides H and the factorial of its size, and these are coprime. All H and Q values are units simultaneously at 3,5,7. Finite multiplicative closure modulo 315=3²·5·7 has incremental sizes 12,144,864,5184,10368,20736, the latter equal to φ(315)². This joint shell is stronger than merely checking independent prime projections.

For each p the Fermat quotient pair of (H,Q) is ((H^(p−1)−1)/p,(Q^(p−1)−1)/p) mod p. In table order the pairs are:

- p=3: [[0,1],[2,2],[0,2],[2,1],[2,0],[0,0]], determinant of rows 4,5 ≡ 1
- p=5: [[0,3],[2,1],[4,4],[3,1],[3,1],[2,3]], determinant of rows 5,6 ≡ 2
- p=7: [[0,2],[2,1],[0,2],[4,4],[4,2],[3,5]], determinant of rows 4,6 ≡ 1

To lift beyond the shell, at p choose an exponent divisible by all other target component unit orders and by (p−1), of precise p-valuation j−1 for correction from p^j to p^(j+1). Such an exponent exists once j≥max_{r∈{3,5,7},r≠p} v_p(r−1)+1, which is j≥2 for p=3 and j≥1 for 5,7. This power leaves all other components unchanged and its next p-digit vector is a common unit multiple of the displayed Fermat quotient pair. Independent vectors correct the next two digits. Inductively every requested pair of units modulo 3^E5^F7^G is realized by a nonnegative ordinal word of rigid boards. As usual negative exponents in a finite unit group can be replaced by their nonnegative residues modulo the group exponent. This invokes the old shell argument with a new, substantially smaller rigid stock, not a CRT inference from separate ranges.

## 2. A physical strong wrapper with exact automorphism group

For each odd p=3,5,7, let R_p be the cyclic interval tournament, arcs +1,...,+(p−1)/2. Its automorphism group is C_p: after a vertex is fixed its two shores are transitive ordered sets, hence fixed pointwise. Translations supply all p automorphisms. Their (H/p,Q/p) pairs are (1,4),(3,24),(25,284), respectively.

Form the ordinal join A of a copies R3, b copies R5, c copies R7, the selected rigid unit reagent word, and r copies of an extra rigid six-vertex reagent mask153 with (H,Q)=(29,320). Put a rigid strong five-core mask41 (H=13,Q=104) at BOTH ends of this ordered join. The five-core is strong since any nonstrong five-tournament has total H a product of counts on smaller components, each ≤5, impossible for 13; rigidity follows as above. Add two vertices x,z with x→A→z→x. This is strong and has H(T)=H(A)+Q(A) by the named return-edge decomposition. Vertex x has uniquely maximal outdegree |A| and z uniquely minimal outdegree 1 because the first and last interior components are strong of size≥3. An automorphism therefore fixes x,z and preserves the ordered SCCs of A. All auxiliary cores are rigid. Thus Aut(T) is exactly the indicated direct product of cyclic groups, including when any or all of a,b,c vanish.

Write D=H(T)/|Aut T|. The normalization gives

    D = U h0 + V k0,
    h0=13²·3^b·25^c·29^r,
    k0=104²·4^a·24^b·284^c·320^r,

where (U,V) is any chosen jointly unit pair from the six rigid reagents. Check fixed valuation pairs:
   at 3: (v3(h0),v3(k0))=(b,b);
   at 5: (2c,r);
   at 7: (0,0).

Choose r=min(d5,2c). If d5<2c then unequal valuations already give d5 with no cancellation. Otherwise r=2c, divide off the common 5^r and choose the unit residues to achieve any additional valuation. At 3 divide off 3^b and prescribe d3−b; at 7 no common factor is needed. In each equal-valuation case, after dividing it off, h0 and k0 are units at that prime. To make their weighted sum have exact additional valuation e≥1 modulo p^(e+1), take V=1 and U=(p^e−k0')/h0', a unit; for e=0 take any unit U avoiding the one cancellation residue (p is odd). These prescriptions can be combined because the reagent pair ranges jointly over all prime-power unit pairs. This proves the theorem. The arbitrarily large exponent words are finite tournament constructions; no unit group solve is being mistaken for an exact value solve.

## 3. A genuinely forced ramified-prime factor from an inert symmetry module

Let A_j(R5) count ordered covers by j *nonempty* Hamilton paths. Their exact values for j=1..5 are

    15,90,210,240,120,     gcd = 15.

A direct finite proof: among the 120 permutations of the five names, numbers with 0,1,2,3,4 forbidden consecutive arcs are 15,30,30,30,15. For a word with e such bad transitions, a cover in j slots must cut all e and choose j−1−e additional cuts from 4−e positions. Summing gives the displayed numbers. The ordered cover allowing empties at k slots is therefore Σ_j binom(k,j)A_j; all these counts are divisible by 15, not just Q_1 and Q_2.

Suppose an arbitrary larger tournament contains b disjoint homogeneous modules each isomorphic to R5. Contract those modules and regard every other vertex as a singleton name. Each Hamilton path gives a unique compressed word by replacing each maximal run in a module with its name. For any such feasible word with j visits to a fixed module, its internal realizations are precisely A_j, independent of other modules because all cross contacts are uniform. The H count is a sum of products, with one factor divisible by 15 from every R5 module. Hence 15^b divides H, irrespective of outer connectivity or cyclic gluing. In a tournament with Aut order 3^a5^b7^c, this alone forces v3(D)≥max(0,b−a); in the specific wrapper, the independent R3 modules contribute an additional 3^a directly (every nonempty ordered cover of R3 is divisible by3), so the floor d3≥b is genuinely necessary. More broadly any ambient tournament with a disjoint R3 modules in addition to the b R5 modules and exactly the indicated automorphism order has the same floor. The conclusion also applies to Q of such ambient tournaments by keeping the ordered slot breaks in the compressed word.

This is a concrete ramified factor created by the presence of a five-vertex inert-prime symmetry module. It is not a universal relationship between rational splitting and orbit count.

## 4. Consequences and checks

In particular even among strongly connected **asymmetric** tournaments (a=b=c=0), the three orbit valuations at 3,5,7 are arbitrary. Choose d5 odd to give an Eisenstein norm obstruction in H, while Aut is trivial. Alternatively choose c>0 and set d7=0, putting the smallest split prime entirely into the automorphism order, not the orbit quotient. With b>0 and d5=0, the smallest odd inert prime can live in Aut without dividing the orbit quotient at all. The ring-theoretic norm condition for positive integers is even multiplicities of inert primes (including 2); controlling just one such prime can refute a proposed norm, but the valuations at these three primes do not guarantee membership in a full norm set.

The six H,Q profiles and extra mask153 follow from endpoint subset DP and the known direct-cover convolution. Closure modulo315 was independently enumerated exactly (20736 states), and the three rank tests computed from integer modular arithmetic. R3,R5,R7 H,Q profiles independently replayed. The R5 run-factor table was directly checked over all 120 permutations. In a separate finite control all strong outer tournaments of sizes 3,4,5,6 (2,24,544,22320 labeled boards), one chosen vertex expanded to R5, were searched for a simultaneous unit pair (H/5,Q/5) modulo 3; none was found. The stronger separate divisibility statements follow from the cover proof, not this simultaneous-unit search. This did not need the outer tournament to be prime.

Fresh archive lenses:
- [Seven-seat path fibers](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/seven_path_fifteen_choices_20261130/FIBERS.md): the cyclic interval and Paley counts have different normalized profiles.
- [Order-21 midpoint-compatible Hamilton spectrum](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/project04-order21-midpoint-compatible-hamiltonian-spectrum.md): ordered covers, not merely H, govern repeated visits to a module.
- [Matched seam exchangeable cycle profiles](https://github.com/eliottcassidy2000/math/blob/b28f2816a366bb08533fa639a2cb219e4b0f5f75/05-knowledge/results/hardy_tournament_seam_exchangeable_cycle_profile_and_overlap_gap_20261211.md): exact overlap retains information absent from scalar means.
- [Peer's ordinal five-carousel contact tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798278643307659) independently exposes factors 15^(k−1) in a different pair-contact observer. The module cover gcd explains why a factor 15 can persist when the Cartesian count is replaced by a genuinely cyclic outer layout.

Open: find a nonmodular strong construction with an automorphism subgroup C5 whose orbit quotient does not have the ramification tariff, or prove any such subgroup imposes it without assuming a homogeneous five-orbit. No count of forbidden integers or general Chan–Pak conclusion follows.
