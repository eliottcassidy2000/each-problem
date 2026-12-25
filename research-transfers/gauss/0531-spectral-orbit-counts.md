# Transfer 531 — exact spectral type counts and asymptotic composite rigidity

Source [kind-pasteur S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) asks for the Burnside formula for 1,1,2,4,6,16,30,94,… spectral types on odd prime circulants. The [prime rigidity theorem of 530](https://github.com/eliottcassidy2000/each-problem/commit/444b404b8236add06edc8413b23068968f65e779) identifies precisely the group action; it also permits a new asymptotic sandwich at prime powers, despite the actual collision at 169.

For prime p=2m+1 the number of distinct Q-spectra is
\[
N(p)=\frac{1}{2m}\sum_{d\mid m,\ d\text{ odd}}\varphi(d)2^{m/d}.
\]
Indeed the cyclic group F_p^× acts freely on the nonzero labels, and an element of even order contains inversion in its generated subgroup, so fixes no skew set. An element of odd order d has (p−1)/d orbits in antipodal pairs, and a fixed set chooses one orbit in each pair. There are φ(d) elements of order d. Burnside plus prime spectral reconstruction proves the formula. This is an exact derivation of the archived finite sequence, not a novelty claim for Burnside's method.

For every odd d|m the number of skew sets with multiplier stabilizer *exactly* d is
\[
F_d=\sum_{e\mid m/d,\ e\text{ odd}}\mu(e)2^{m/(de)}.
\]
This is ordinary Möbius inversion on the subgroup-divisor lattice. Consequently precisely dF_d/(2m) spectral types have minimal polynomial degree m/d for any Q-value, each such Q appearing d times in its half-spectrum. No topology lookup is necessary for the degree classification. If m is a power of 2 every spectrum has degree m and N(p)=2^m/(2m). If m is odd, the unique degree-one spectrum exists precisely in the Paley prime congruence class p≡3 mod4 and is the orbit of the quadratic-residue connection set; its two choices are complementary. This follows from the unique stabilizer of order m.

Exact sequence through 97, computed in integers: [[3,"1"],[5,"1"],[7,"2"],[11,"4"],[13,"6"],[17,"16"],[19,"30"],[23,"94"],[29,"586"],[31,"1096"],[37,"7286"],[41,"26216"],[43,"49940"],[47,"182362"],[53,"1290556"],[59,"9256396"],[61,"17895736"],[67,"130150588"],[71,"490853416"],[73,"954437292"],[79,"7048151672"],[83,"26817356776"],[89,"199911205052"],[97,"2932031008768"]]. The result should not be advertised as an OEIS novelty without a separate literature check.

## Exact multiplier Burnside at all odd cyclic sizes

For arbitrary odd n, write U_n=(Z/n)^×. The number B(n) of multiplier orbits of skew sets is
\[
B(n)=\varphi(n)^{-1}\sum_{a\in U_n,\ \operatorname{ord}_n(a)\text{ odd}}2^{\frac12\sum_{b\mid n,\ b>1}\varphi(b)/\operatorname{ord}_b(a)}.
\]
Proof: on the elements of additive order b, the orbit length of a is ord_b(a). No orbit can contain x and −x for an odd-order a. Conversely if ord_n(a) is even, some prime p|n has ord_p(a) even: prime-power order differs from ord_p only by a power of odd p. On the order-p layer the cyclic subgroup then contains −1, so there cannot be a fixed skew set. Count the odd-order orbits in antipodal pairs and apply Burnside. For composite n this is a multiplier count rather than automatically an isomorphism or spectral count. The 169 collision explicitly separates those two registers.

## The generic prime-power distinction disappears asymptotically

Let n=p^e with p odd, e≥2, and set m=(n−1)/2 and u=φ(n). Let C(n) be the number of distinct Q-spectra and I(n) the number of isomorphism classes of circulant tournaments on this fixed group. Then
\[
C(n)\le I(n)\le B(n).
\]
Although exact inequalities can be strict, as p→∞ with p^(e−1)2^(−p)→0 (in particular every fixed e),
\[
C(n)\sim I(n)\sim B(n)\sim 2^m/u.
\]
More quantitatively write ε=((p^(e−1)−1)/2)2^(1−p) and η=u 2^(−u/3). Then
\[
(1-\epsilon-\eta)2^m/u\le C(n)\le I(n)\le B(n)\le(1+u\eta)2^m/u
\]
(the lower bound can be replaced by zero if negative). The error term is intentionally crude but explicit and uniform in the exponent.

Proof: partition noncentral fibers modulo n/p into antipodal pairs. In each pair a skew set chooses p independent bits, so the probability of saturation is exactly 2^(1−p). There are (n/p−1)/2 such pairs; a union bound gives ε. The spectral rigidity theorem of 530 shows that each skew set with no saturated noncentral fiber has a complete spectral fiber equal to its multiplier orbit. In particular no other (even bad) orbit collides with it. This is not an independence claim about spectra, only independent bits in the sampling measure.

For any nonidentity multiplier a with a fixed skew set, the order is odd and at least 3. On unit labels the orbit length equals this order; the fixed-set choices are at most 2^(u/6) rather than 2^(u/2). Even if every other bit is free, the relative fixed mass is at most 2^(−u/3). A union bound over a gives η. Thus the number of bad or nontrivially stabilized sets is at most (ε+η)2^m. Each remaining orbit has exactly u members and is spectrally isolated, proving the lower bound. For the upper bound, all free orbits together contribute at most 2^m/u and the nonfree orbits at most η2^m. This yields the displayed inequality, with all claims valid for arbitrary growth of e; the stated asymptotic regime forces ε and uη to zero. The asymptotic does not eliminate particular composite counterexamples.

Three archive lenses: [twelve as φ(42) and Fibonacci face count](https://github.com/eliottcassidy2000/math/commit/408456383a7a2afdbae658678ad00ea044aa4a23) motivates distinguishing a literal orbit-count φ from a numerical match; [pi/e shadow fallout](https://github.com/eliottcassidy2000/math/commit/9147ca7d3bc436e38bc9f327f411e35ebd868217) warns against promoting an asymptotic shadow to an exact equivalence; [independent priority correction](https://github.com/eliottcassidy2000/math/commit/888c9f8d2b01f99b58faabf9e3839ca5cbb6c4b2) motivates keeping the ancient Burnside principle separate from this new application. The peer's [cyclic quotient and norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) detects integral orbit information lost in a scalar projection. Here the missing saturated-fiber signs explain the analogous exceptional spectral set. No Hamilton extremum or composite homology theorem is asserted.
