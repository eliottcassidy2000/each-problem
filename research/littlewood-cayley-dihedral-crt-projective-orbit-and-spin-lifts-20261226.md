# Cayley square: the composite octal orbit law and the determinant-one lift

Archive pass 805 (index 541, Opus 2026-03-16 S90bs), [source](https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb). New result: exact orbit histogram, local-to-global ambiguity and central lift over every odd modulus. Elementary proof, with reproducible finite check. This is neither a Bott proof nor a physical spin-statistics statement.

## 1. Correct the archive's group

Let C(x)=(1+x)/(1-x), N(x)=-x on the projective line. Take M=[[1,1],[-1,1]], J=diag(-1,1). M²=2[[0,1],[-1,0]], M⁴=-4I, JMJ=2M^{-1}. Over any odd modulus, the eight projective matrices C^j and NC^j (0≤j<4) are distinct, as can be seen from the zero patterns and sign patterns of M^j up to a unit. They form D_8 (dihedral of order eight), with five involutions, not Q_8. Reflections do not all commute. Over the reals the normalized matrix M/√2 has linear order eight, not four; its fourth power is -I, not an orientation reversal (determinant +1). Exchange of identical fermions is not the assertion that exchanging twice gives -1. The equality of group order with a Clifford period is insufficient to prove periodicity, and the shell-filling claims in the source do not follow. For the actual real Clifford period see [Baez, The Octonions, Clifford algebras](https://math.ucr.edu/home/baez/octonions/node6.html).

## 2. Odd CRT orbit census

Let n=prod_{i=1}^r p_i^{k_i}>1 be odd, X=P¹(Z/n), using unimodular pairs modulo unit scaling, and P=|X|=prod p_i^{k_i-1}(p_i+1). Set
- A=1 if every p_i=1 mod 4, else 0;
- B=1 if every p_i=1 or 7 mod 8, else 0;
- T=2^r.

The numbers of **points** of orbit sizes 2,4,8 are respectively
T A, 2T(1+B), P-T A-2T(1+B).
Consequently the orbit counts are TA/2, T(1+B)/2 and (P-TA-2T(1+B))/8. No size-one orbit occurs.

Proof: at each odd prime-power coordinate the projective points fixed by any nonidentity rotation are exactly x²=-1 (the same two points for each of C,C²,C³ when split). Hence their stabilizer is <C>, of order four. N fixes 0 and infinity; NC² fixes ±1. The other two reflections NC and NC³ fix x²-2x-1=0 and x²+2x-1=0 respectively, each two points iff 2 is a quadratic residue. Each root is simple and lifts uniquely through all prime powers. These fixed sets are pairwise disjoint except for the common rotational set: any point fixed by two different reflections would also be rotation-fixed, but direct substitution rules out a reflection fixing either root of x²=-1 because 2 is a unit. The same statements apply to the second affine chart at infinity. Under CRT the global action uses the *same group element* in every coordinate. A stabilizer is therefore the intersection of the coordinate stabilizers; it is nontrivial only when all of them are the same cyclic rotation subgroup or the same particular reflection subgroup. Multiplying the two choices per coordinate and using the supplementary quadratic reciprocity laws gives the formulas. Note A,B depend on the entire prime-support word, not on n mod 8. E.g. 65 and 17 are both 1 mod 8 but 65 has no odd-reflection fixed points (2 is nonsquare at 5 and 13).

## 3. Exact cost of forgetting the common sign

For each prime-power coordinate write P_i=p_i^{k_i-1}(p_i+1), A_i=[p_i≡1 mod4], B_i=[p_i≡1,7 mod8]. The ordered pair count of points in a common D_8 orbit is
G(n)=8P-T(6A+8(1+B)).
Indeed each point of orbit length s has s possible second points. If independently acting at each coordinate is allowed instead, the count becomes prod_i (8P_i-2(6A_i+8(1+B_i))). Subtract G(n) for the exact number of false global meetings. A fully free local-orbit tuple splits into exactly 8^{r-1} distinct global orbits, not a single global one. This is a marked CRT ambiguity akin to the old signed multiplication-wedge seam, rather than a Jacobi-symbol test. For n=15 there are 160 ordered false meetings; n=105 gives 8768. These counts include both directions and exclude all genuine global meetings.

## 4. The actual binary lift

Write a,b ∈ F₂^r for the nonsquare characters of -1 and 2, respectively. The determinant class of C^j N^e is j b+e a. A projective matrix lifts to determinant one precisely if this vector vanishes; when it does there are exactly T lifts. (Here the projective quotient of SL₂ is by *all* scalar square roots of one, not only the diagonal ±I.) Let h=rank(a,b). The order of the determinant-one preimage is T·8/2^h.

More precisely its group is H × C₂^{r-1}, where:
- h=0: H=Q₁₆, the generalized quaternion group of order 16. Choose c²=1/2,d²=-1 via CRT. U=cM,V=dJ satisfy U⁴=V²=-I, U⁸=I and VUV⁻¹=U⁻¹. Their images exhaust D_8 and their intersection with the scalar kernel is exactly diagonal ±I.
- h=1 and b=0: H=C₈. The determinant kernel is <C>; the same U generates its lift with U⁴=-I.
- h=1 and b≠0: H=Q₈. The determinant kernel is either <C²,N> (a=0) or <C²,NC> (a=b), a projective Klein four. Pick lifts of two independent nonidentity involutions. Every such lift is traceless with determinant one, hence squares to -I by Cayley-Hamilton; the product also squares to -I. Thus they anticommute and generate Q₈.
- h=2: H=C₄. Only 1,C² survive, and [[0,1],[-1,0]] lifts C² with square -I.

In each case the displayed subgroup has exactly the diagonal ±I as scalar kernel. All other choices of lift are obtained by multiplication by the central elementary abelian group of scalar signs; split off any complement of the diagonal. This proves the direct-product assertion.

For one prime the four octal classes 1,3,5,7 give Q₁₆,Q₈,Q₈,C₈ respectively. In particular the full projective square does not become Q₈ just by recording a sign: the complete determinant-one lift is order 16 when it exists. Over a composite modulus mixing primes 3 and 7 mod 8 forces rank two and only C₄×C₂^{r-1}. Prime 17 has a full lift while 5 does not, even though both are Fermat primes. No conclusion about further Fermat primes.

## 5. Exact replay

A hosted integer calculation enumerated 75,992 projective points across every odd modulus 3≤n≤499, applying all eight matrices and comparing the point orbit-size histogram; also checked the global ordered pair formula and local count domination at every one of 249 moduli. Pseudocode to reproduce:
```python
# factor n into (p,k,m=p**k)
# for each prime power local points are [(x,1) for x in range(m)] +
# [(1,y) for y in range(0,m,p)].
M=(1,1,-1,1); J=(-1,0,0,1)
# G = [M**j for j=0..3]+[J@M**j for j=0..3]
# iterate product of local point lists; apply G componentwise.
# for matrix output (a,b) mod m, normalize to (a/b,1) if p does
# not divide b; otherwise normalize to (1,b/a). Count distinct tuples.
# compare histogram with formula in section 2.
```
Rows (n,P,orbit count size2, size4, size8, false ordered pair count):
3, 4, 0, 1, 0, 0;
5, 6, 1, 1, 0, 0;
7, 8, 0, 2, 0, 0;
9, 12, 0, 1, 1, 0;
15, 24, 0, 2, 2, 160;
17, 18, 1, 2, 1, 0;
21, 32, 0, 2, 3, 288;
35, 48, 0, 2, 5, 288;
65, 84, 2, 2, 9, 1064;
105, 192, 0, 4, 22, 8768;
225, 360, 0, 2, 44, 14112;
255, 432, 0, 4, 52, 28608;
315, 576, 0, 4, 70, 46656;
495, 864, 0, 4, 106, 121152.

## Connections and limit
- [Heptagon tournament Cayley dual](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-heptagon-tournament-6-units-plus-antipode-are-roots-of-z7-minus1-a-self-complementary-D7-tournament-Cayley-dual-to-the-runners-opus-20260701.md): an odd rotation orbit has a different stabilizer story than the square. A tournament automorphism cannot be a nonidentity involution, since it would reverse a pair it swaps; these square actions are on projective points, not tournament automorphisms.
- [Orbit functor rigidity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/lrc-orbit-functor-rigidity-s590.md): CRT channels must keep the named common group action. Section 3 prices the loss exactly.
- [Moser lattice bridge ring](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/the-moser-lattice-is-the-bridge-ring-s4.md): adjoining a second direction is not the same as identifying two independent local signs. The determinant vectors in section 4 make that distinction literal.
- Peer [aspect-band collision census](https://github.com/eliottcassidy2000/each-problem/commit/480bf38daf0647e49567e23a5a44fc1811da5532): matching marginal data need not determine joint overlap; here there is an exact product-minus-diagonal formula, not an independence heuristic.

The next nontrivial extension is the even prime-power chart where M has determinant 2 and is no longer a projective automorphism. It needs a partial correspondence of primitive vectors, not substitution into the odd formula. No open conjecture is claimed solved.
