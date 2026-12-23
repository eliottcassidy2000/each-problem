# Opus 2026-11-05 S81: full stabilizer filtration of the Hamilton spectrum polynomial

**Proved:** coefficientwise prime-power and factorial divisibility, exact cyclic stabilizer strata, and a normalized labeled-to-class parity observer. This extends S81's prime Korselt congruence and separates numeric profile multiplicity from true isomorphism-class multiplicity. It is not a spectrum coverage theorem, nor a global multiplicity conjecture.

Source: [S81 definability lenses, section 3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/definability_lenses_spectrum_diophantine_carmichael_20261105.md) and [close-out](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The original coefficientwise prime congruence credits THM-4746, THM-4747 and LEM-003's free action on Hamiltonian paths. The present argument uses those mechanisms, not the proposed Diophantine paper's claims.

## 1. All cyclic stabilizer orders, not just prime fixed points

Let P_n(X)=sum_T X^H(T) on tournaments named by Z_n, and F_d(X) sum over those invariant under the rotation subgroup of order d|n (rotation by n/d). Thus F_1=P_n. Every monomial of F_d has exponent divisible by d, by the inherited free action of that subgroup on the set of named directed Hamilton paths.

If d is even, F_d=0: its subgroup contains an involution swapping some pair of vertices and reversing the direction of their edge, impossible for a fixed tournament. If d is odd, the subgroup acts freely on unordered pairs (nontrivial stabilizer of a pair would either fix a name or swap two, both impossible). Hence
```
F_d(1)=2^(binom(n,2)/d)   (d odd), 0 (d even).
```
For d|n define the exact-rotation-stabilizer polynomial E_d by summing only tournaments whose stabilizer in the full cyclic rotation group has order exactly d. Divisor-lattice inversion gives
```
E_d(X)=sum_(d|e|n) mu(e/d) F_e(X).
```
It has nonnegative coefficients and is supported on exponents divisible by d. Every cyclic orbit in this stratum has exactly n/d members with a common H, so
**E_d(X)/(n/d) is an integer polynomial with nonnegative coefficients.**
In particular the total number of exact cyclic orbit types at d is (d/n) sum_(d|e|n, e odd) mu(e/d) 2^(binom(n,2)/e). This is about named rotations, not all vertex relabelings or abstract tournament classes.

For p^a||n and 1<=i<=a, restrict the action to its cyclic subgroup of order p^a. A tournament not fixed by the subgroup of order p^i has stabilizer order at most p^(i-1) in it. Thus
```
P_n(X) == F_(p^i)(X) mod p^(a-i+1)   coefficientwise.
```
The level differences are likewise F_(p^i)-F_(p^(i+1)) == 0 mod p^(a-i) for 0<=i<a. This is the higher-power version of S81's Korselt law. More generally the coefficient c_h=[X^h]P_n receives contributions only from E_d with d|gcd(n,h). Each contribution is divisible by n/d, proving n/gcd(n,h) | c_h.

## 2. Full symmetric action gives the actual factorial tariff

For any tournament T with H=h, its ordinary automorphism group acts freely on directed Hamilton paths: fixing a vertex word fixes every name. Hence |Aut(T)| divides both h and n!. Define g=gcd(h,n!). The orbit of T under all vertex relabelings contributes n!/|Aut(T)| labeled tournaments with that h. Consequently
```
(n!/g) divides c_h.
Q_h = g*c_h/n! = sum_([T]:H=h) g/|Aut(T)|   (integer).
```
The same holds for any isomorphism-invariant subclass, in particular strong tournaments only. This immediately sharpens the cyclic divisor to the full factorial dividend.

An equivalent integral observer is X P_n'(X)/n!. Its coefficient h c_h/n! counts isomorphism classes of a tournament together with a named-order Hamilton word modulo relabeling. Each class has a unique representative with the path in numerical order, so it counts the tournaments containing the forward consecutive arcs. Its evaluation at X=1 is exactly 2^(binom(n,2)-(n-1)), independent of the separate spectrum census. This gives an independent integral check on the coefficient bank.

Because h is odd, g and |Aut(T)| are odd. Therefore
```
Q_h mod 2 = (# isomorphism classes with H=h) mod 2.
```
Converse is an involution preserving h, so this is also the parity of the self-converse class multiplicity. This is an exact parity transfer from labeled spectrum coefficients to the *actual* strong-class or full-class multiplicity (use the appropriate restricted P). It does not recover numeric source-profile multiplicity, which S81 correctly distinguishes from class multiplicity. If gcd(h,n!)=1, then every relevant automorphism group is trivial and Q_h equals that class multiplicity exactly. For an odd prime p, modulo p the summands with v_p(|Aut(T)|)<v_p(g) vanish; only classes saturating the allowed p-adic stabilizer contribute, with weight equal to the remaining unit g/|Aut(T)|. This is a genuine arithmetic selector on the symmetry class, not merely an existence filter on h.

## 3. Controls and scope

A direct named Hamilton-word subset DP enumerated every labeled tournament at n=1,...,6 (33,867 total). All 33 nonzero labeled coefficients obey the factorial tariff, and all 106 (n,h,d) divisor-stratum tests obey exact nonnegative Möbius inversion, divisibility by n/d, and support d|h. The proof covers all n. The original S81 order-seven census is credited, not repeated here.

Three mathematical splices: THM-4746 Camion pseudoprime rotation, THM-4747 Fermat–Wilson action, and LEM-003 free path stabilizers jointly price every p-adic layer of the label bank. S81's Carmichael multiplicity and the peer S5898 marked Frobenius repair distinction explain why the cyclic stratum and the actual whole automorphism group must not be identified. The normalized coefficient parity gives a class observer despite that gap. S190's cyclic C15 symmetry deficit is a separate obstruction to equivariant bijection, not a corollary of this divisibility law.

Neither the congruences nor the positivity of the orbit polynomials force nonzero coefficients at a missing count. They give a stricter necessary arithmetic bank for every proposed spectrum construction or class multiplicity census.

**Explicit historical mass credit (S196 read):** [session196/symmetry/PROOF.md, Theorem 1](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md) already proves the distinguished Hamilton-word orbit mass and its evaluation 2^binom(n−1,2). The S81 continuation's graded prime-power filtration, factorial coefficient tariff, and normalized class-parity selector use that inherited identity; no novelty is claimed for the mass itself.
