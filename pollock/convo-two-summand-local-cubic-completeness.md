# Two-summand local completeness for tetrahedral and octahedral numbers

Corpus pass C110, lines 43601–44000, coverage 20/120. The source's Pollock argument proves a four-coordinate p-adic representation using a cubic value-set lower bound and a final contracting correction. The cubic has a much larger *exact* image, so two coordinates, even of different figurate types, suffice locally. This moves the obstruction to a genuinely global height condition.

## 1. Exact image and simple fibers of every nondegenerate odd cubic

Let p>=5 prime and f(x)=a x³+b x over F_p, with ab!=0. Then
[
|f(\mathbb F_p)|=(2p+\chi_p(-3))/3,
]
where chi_p is the quadratic character. Every attained value has at least one simple preimage, even if it also has a double one.

Proof. Let n_i count values having exactly i distinct preimages, i=1,2,3. A two-preimage value occurs precisely when it contains a repeated root of f(x)-v: there are exactly 1+chi_p(-b/(3a)) critical points, each with distinct critical value, and each remaining root is simple. Indeed at critical root x, b=-3ax² and the cubic factors as a(X-x)²(X+2x), with x nonzero and p!=3. There is no triple root because b!=0. Thus n_2=1+chi_p(-b/(3a)).

An ordered collision x!=y has x²+xy+y²=-b/a. This affine conic contains p-chi_p(-3) points, including its diagonal points (exactly n_2). To see the count, multiply the equation by four and substitute u=2x+y,v=y. For each v the number of u is 1+chi_p(-4b/a-3v²). Use sum_v chi_p(v²-d)=-1 for d!=0, obtained by counting (v-w)(v+w)=d, which has p-1 solutions. The collision count is therefore
[
C=p-\chi_p(-3)-n_2=2n_2+6n_3.
]
Since p=n_1+2n_2+3n_3, the value count is p-n_2-2n_3=(2p+chi_p(-3))/3. All one- and three-preimage values have simple roots, and the double case was covered explicitly.

It follows by Hensel lifting (or successive digit correction with unit derivative) that the image of f on Z_p is exactly the union of these residue balls, of Haar measure (2p+chi_p(-3))/(3p). Multiplying the polynomial by any unit does not change the count or smoothness. In particular this image is not all Z_p.

## 2. Every pair of figurate cubic types suffices

Write the normalized tetrahedral and octahedral coordinates as
[
T(x)=(x³-x)/6=\mathrm{Tet}_{x-1},\quad O(y)=(2y³+y)/3.
]
For p>=5, both have the image size above. For any choices F,G in {T,O}, targets N in F_p have at least
[
|\mathrm{im}F\cap (N-\mathrm{im}G)|\ge 2(2p+\chi_p(-3))/3-p=(p+2\chi_p(-3))/3
]
distinct splits into their **values**. This quantity is positive for every p>=5, and every split has simple coordinates. In particular every N in Z_p is an exact sum F(x)+G(y). At precision p^h, each split yields at least p^(h-1) ordered coordinate pairs: freely lift x in its residue and uniquely lift the chosen y by its unit derivative. This is a lower bound, not a claim that all representations are smooth or that pair counts are equal.

The marked split bank has a robustness margin: if one forbids a total of s input residues across the two coordinates, surjectivity still holds provided s<(p+2chi_p(-3))/3. Removing s residues loses at most s simple-root values, so all remaining splits still lift. This avoids treating all residue multiplicities as independent.

## 3. Small primes and simultaneous positive representatives

At p=2 or 3, T(pz)=(p³ z³-pz)/6 is a polynomial over Z_p: its linear coefficient is a unit and its cubic coefficient is divisible by p. Thus it induces a bijection of Z_p, by unique successive-digit lifting. For O at p=2 use O(z), also a unit linear coefficient and even cubic coefficient; at p=3 use O(3z)=18z³+z. Consequently either type alone is onto at these two primes (with the specified parameter restriction). Setting the other coordinate zero gives the two-term claim there.

For every positive integer modulus M and integer N, there consequently exist *positive* indices of either pair of types giving N mod M. Choose local solutions at each p|M, then choose ordinary positive integer coordinates in their congruence classes modulo p^(v_p(M)+v_p(6)) by CRT. Dividing the polynomial numerators by 6 or 3 preserves the required normalized congruence. We can make the positive indices as large and as distinct as desired; this does not control their actual sum.

Thus T+T, T+O and O+O are each surjective modulo **every** modulus; there is no missing local residue. Two is the exact uniform local cardinality for the two pure figurate families, since one fails at every p>=5.

## 4. The global Pollock barrier is stricter than a local obstruction

For nonnegative indices, each figurate family has only O(X^(1/3)) values <=X. Any two-type pair consequently represents at most O(X^(2/3)) integers <=X, density zero, even though it hits every residue modulo every modulus. Local two-term completeness cannot be promoted to global completeness merely by combining more finite congruence tests. The additional positive-height geometry for five tetrahedral or seven octahedral summands remains the central issue.

## 5. Exact computational replay and archive lenses

Checked every a,b!=0 for all 33 primes from 5 through 149: 211,764 cubic value-set and simple-image checks. Also checked 6,813 target/pair-type value-split lower bounds. All agree with the formulas. The proof does not depend on this finite bank.

- [Modulus-sieve frontier representations](https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25) distinguishes residue coverage from the physical existence wall.
- [Triple lonely-point obstruction](https://github.com/eliottcassidy2000/math/commit/112b3e0faeb0a85191ac64bdc377a67c1086184e) motivates retaining named value splits, not merely saying the sumset is full.
- [Grid-restricted Ramanujan second moment](https://github.com/eliottcassidy2000/math/commit/02b5a08d82714d29ff96fa7e00d3160eef04cbb5) is a parallel for why conditioning on actual height may change the count, even with an exact full-grid statistic.

This complements [the earlier positive-height Pollock symmetry work](https://github.com/eliottcassidy2000/each-problem) without claiming a global proof. The next concrete question is whether enough actual mixed-pair height lifts can be constructed at a uniform scale to combine with the older FCC/Berggren certificates; the new local count gives many candidate residue splits, but not small representative pairs.
