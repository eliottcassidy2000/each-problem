# S116n11 transfer: exact Eisenstein three-clock trace–norm ambiguity

[Archived S116n11](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b) proposes an inert/ramified/split correspondence with three computational phases at 2·3·7=42. A literal arithmetic version separates reversible CRT from a genuinely lossy observer. Prime splitting alone does not prove computational irreducibility, and 42 is the smallest positive integer having these three types of prime factors, not the only one.

Let R_m=(Z/mZ)[ω]/(ω²+ω+1). Write z=a+bω. Conjugation sends ω to −1−ω, so T=2a−b and N=a²−ab+b². Define F(z)=(T,N), with both values taken modulo m. The following formula counts every fiber exactly, including nonreduced prime-power rings.

## Local theorem

For h≥0 and s≥0 put
  G_p(h,s)=p^floor(h/2) if 2s≥h,
             2p^s if 2s<h.
Use v_p(0)=∞ and truncate valuations as needed. Then for m=p^h, h≥1,
  |F^(-1)(F(a+bω))| =
     G_p(h,v_p(b)) for p≠3,
     3G_3(h−1,v_3(b)) for p=3.

Proof of the elementary root-count lemma: for c with valuation s, count δ(δ+c)=0 mod p^h. If 2s≥h, a δ of valuation below ceil(h/2) has valuation below s and the product has valuation twice that of δ, too small; every multiple of p^ceil(h/2) works. If 2s<h, valuation below s is impossible, and δ must be divisible by p^s. Dividing by p^(2s), the two factors differ by a unit. Exactly one must vanish mod p^(h−2s). Each of the two disjoint congruence classes of δ mod p^(h−s) has p^s lifts. This proves G, including h=0.

For odd p, trace fixes a=(T+b)/2 and 4N=T²+3b². Thus the other b' must satisfy (b'−b)(b'+b)=0 mod p^h if p≠3, or mod 3^(h−1) at p=3. Apply the lemma to δ=b'−b and c=2b; at 3 there are three unrestricted last-digit lifts. For p=2, use b=2a−T, giving N=3a²−3Ta+T². For a'=a+δ the norm difference is 3δ(δ+b), and trace then fixes b'. The same lemma applies with c=b. No division by 2 takes place at 2.

CRT is bijective on the actual pair (a,b) for coprime prime-power factors. The trace–norm map commutes with this decomposition, so global fiber sizes are products of the local formula. In particular arbitrarily deep inert clocks are not a lossless observer: for b=0 there are p^floor(h/2) ambiguous inputs even at an inert unramified prime.

## The actual 42 triple point

At 2 (inert) there are 2 singleton fibers and 1 two-element fiber; at 3 (ramified) there are 3 three-element fibers, because ω=1+ε and ε²=0; at 7 (split) the ring is F7×F7, and the seven diagonal pairs are singletons while the 21 unordered distinct pairs have two choices. These commute as independent CRT factors, yielding exactly:

| fiber size | number of trace–norm values |
|---:|---:|
|3|42|
|6|147|
|12|63|

Total 252 distinct keys and 1764 inputs. The minimal worst-case fixed binary supplement to the trace/norm key is four bits. It can be realized by two unramified conjugacy bits, plus a two-bit encoding of a ternary nilpotent coordinate. Under the uniform input distribution, conditional entropy in bits is log₂3+1/2+6/7. The three marks cannot be replaced by a single global conjugation bit, whose orbits have size at most two. At h≥2 the valuation is also essential.

In terms of the user's Fano 42 cuboid: this is a distinct 42²-point arithmetic carrier, not the 42 ordered pairs of the Fano plane. The count 42 arises here as the precise number of smallest fibers; 147=3·7² and 63=3²·7 retain the joint inert/split ambiguity. The split versus inert residue rings at 7 and 2 have exactly the same unramified fiber-size *formula*; their difference is the scalar/split geometry, not a universal reversibility dichotomy.

## Verification and lenses

Counted every (a,b) in all prime powers p^h≤300 with h≤5, p in {2,3,5,7,11,13}; all 130,010 individual predictions agreed with exact hash-table fibers. Modulus 42: all 1,764 inputs checked, the above histogram recovered exactly. Finite checks are validation, not the basis of the general proof.

- [S116n7 Fano cube](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2): independent sheet marks versus a single global reflection.
- [Signed 2,3,11 contact](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/henriksson-root18-wall-exact-2-3-11-supported-contacts.md): distinguish a physical lifting obstruction from its residue projection.
- [Level 11 Frobenius and the 55 tower](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md): the discriminant and the marked eigenline are different data.

[Euclid's level-11 signed hinge](https://github.com/eliottcassidy2000/each-problem/commit/1ea3161c2d085564e1ee175228b8a74ffd15b108) gives a centered commuting reflection on a different phase register. Here local conjugations commute independently, while at a ramified prime the trace–norm fiber has an additional nilpotent degree of freedom. [Hadamard's arithmetic Frobenius observer](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798659806958779) uses rational algebraic degree to recover powered spectra; this theorem quantifies an exact obstruction for reductions over finite local rings, not over characteristic zero. Can a marked power probe recover the missing ramified digit? Trace and norm of every power alone cannot: Newton's recurrence uses only T,N, even in these rings.

No implication for Collatz convergence, Turing completeness or the original unrestricted computational irreducibility conjecture is asserted.
