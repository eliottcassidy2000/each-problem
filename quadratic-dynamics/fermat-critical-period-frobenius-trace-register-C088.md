# Exact critical-period Frobenius register (C088)

**Status.** All-order local theorem, not a proof of the global irreducibility of critical-period polynomials, the Fermat-prime cutoff, Collatz, Chan–Pak, Legendre, Pollock, or Moore-57. The owner-supplied conversation C088 (UTF-16 [872764,877659), corpus 1147554 code units, checksum d581282c) was personally read in full. Its binary linearized shadow, 27/63 critical parameter counts, period-six Zsigmondy exception, six-label divisor lattice of 12, 13 seam, 63–16–65 triangle, and six-problem marked-realizability program are the starting points. The exact new mark is the relative trace, not just the subfield degree.

## Theorem

Let q=p^a, p prime, and P_n(C)=f_C^n(0) with f_C(X)=X^q+C over Z. Let D_n be the monic exact-period factor: P_n=product_{d|n} D_d. Write

```
N_q(d)=sum_{k|d} mu(k) q^(d/k),
B_q(d)=(q-1)/q * sum_{k|d, p∤k} mu(k) q^(d/k),
A_q(d)=N_q(d)-B_q(d).
```

Modulo p, over F_q, D_n has exactly A_q(n)/n distinct monic irreducible factors of degree n, and, if p divides n, B_q(n/p)/(n/p) factors of degree n/p. These are all factors. The distribution is also the exact factor-degree distribution over the unramified extension of Q_p of degree a. For q=p this is Q_p itself. In particular all nonconstant rational factors of D_n have degrees divisible by n if p does not divide n, and by n/p otherwise. The splitting field over the indicated local field is unramified, and the arithmetic Frobenius cycles have precisely these lengths and multiplicities. No claim about irreducibility over Q follows except where the local factor count is one.

### Proof

Modulo p, P_m(C)=C+C^q+...+C^(q^(m-1)), derivative 1. As P_m is monic, the reduction being squarefree proves P_m is squarefree over Q (the discriminant is a p-adic unit). For a root of P_m the orbit of 0 has exact period d|m. In characteristic zero P_d divides P_m for d|m: iteration modulo P_d returns the starting zero every d steps. Thus the mutually disjoint exact-period factors exist and are integral monic, inductively dividing by the product of the previously constructed monic factors. Their reductions partition the roots of the reduced P_m as well, since the same period criterion and disjointness hold in characteristic p. (Equivalently repeat the inductive quotient over F_q.)

For c in an algebraic closure of F_q of exact field degree d, f_c^j(0)=L_j(c)=sum_{i=0}^{j-1}c^(q^i). Then L_j(c)^q-L_j(c)=c^(q^j)-c. Any return therefore has d|j. For j=kd, the sum is k times T=Tr_{F_{q^d}/F_q}(c), so its first return is d when T=0, and pd when T≠0. This is the complete two-period law, independent of multiplicative order. In particular no other field degree can occur on the exact-n root set.

The trace is a surjective F_q-linear map: its defining polynomial has degree q^(d-1)<q^d and is not identically zero. For any subfield F_{q^e}, e|d, the trace from degree d is (d/e) times the trace from degree e. Therefore it is identically zero if p|d/e, and otherwise the subfield contains exactly (q-1)q^(e-1) elements with nonzero ambient trace. Möbius inversion on subfields counts elements of exact degree d with nonzero ambient trace, giving B_q(d). The same inversion without trace yields N_q(d); subtraction yields A_q(d). Trace is Frobenius invariant, so each exact degree-d orbit contains d elements of the same type. This establishes the factor counts. The reduced exact-period polynomial is squarefree. Hensel factorization lifts each irreducible factor uniquely to an irreducible factor over the local field (a monic integral rational factor would reduce to a proper factor); its roots lift uniquely in the unramified extension whose residue degree is that factor's degree. The reductions still have that exact degree, hence the lifted roots have exact local degree and matching Frobenius cycles. Any monic rational factor is integral and, in that local field, a product of those factors. QED.

## Six, seven, twelve and the Monster seam

* q=2,n=6: 24 elements of degree 6 and 3 of degree 3, giving four sextics and one cubic (27 roots). Exact period six survives without a fresh Zsigmondy prime.
* n=7: 63 parameters, nine degree-seven factors.
* n=12: 1980 degree-12 and 30 degree-6 elements, giving 165 degree-12 factors and five sextics (2010 roots). This is strictly more detailed than the six subfield labels h-1|12 = 1,2,3,4,6,12.

**Primitive-prime boundary.** If r is a prime different from p with ord_r(q)=r-1, every primitive rth root c has field degree r-1. Its conjugates are all nontrivial rth roots, hence T=-1≠0. Its actual additive critical return is p(r-1), never r-1. Thus the binary 13 seam has order-twelve field Frobenius but **critical period 24**, not 12. Similarly binary 3 and 5 give periods 4 and 8. For 7, two degree-three Frobenius orbits have total trace 1, so one returns at 3, one at 6. More generally if ord_r(2)=(r-1)/2, exactly one of two primitive-root orbits has trace 1. For example at prime 23 these returns are 11 and 22. In the characteristic-three 7-site augmentation of [Lagrange's 63-sheet extension](https://github.com/eliottcassidy2000/each-problem/commit/b1a8fb823e86f0e178744d17c2c82d22c9164a11), the irreducible degree-six cyclotomic module corresponds to additive critical period 18, not six. This is a concrete comparison of local operators, not an identification of the group action with a polynomial parameter.

For provenance, [Monster/Baby six-label and Leech 13 seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) distinguishes ratio normalization, missing novelty, multiplicative field period, Golay obstruction and actual Leech action. The new test adds an additive translation trace. The two field periods are not interchangeable.

## Exact independent replay
For each binary field degree 1..16, choose the first monic irreducible polynomial with constant coefficient 1, test every element's Frobenius orbit, literal iteration of x→x²+c, and relative trace. Compare the exact-degree counts with both Möbius sums. All 131070 literal element/ambient field tests passed. Rows [degree, binary modulus as integer, [trace-zero,trace-one]]:
```json
[{"d":1,"P":3,"t":[1,1]},{"d":2,"P":7,"t":[0,2]},{"d":3,"P":11,"t":[3,3]},{"d":4,"P":19,"t":[4,8]},{"d":5,"P":37,"t":[15,15]},{"d":6,"P":67,"t":[24,30]},{"d":7,"P":131,"t":[63,63]},{"d":8,"P":283,"t":[112,128]},{"d":9,"P":515,"t":[252,252]},{"d":10,"P":1033,"t":[480,510]},{"d":11,"P":2053,"t":[1023,1023]},{"d":12,"P":4105,"t":[1980,2040]},{"d":13,"P":8219,"t":[4095,4095]},{"d":14,"P":16417,"t":[8064,8190]},{"d":15,"P":32771,"t":[16365,16365]},{"d":16,"P":65579,"t":[32512,32768]}]
```
The following additionally enumerates multiplicative order on the exact-6 and exact-12 populations in F_64 and F_4096; keys are field degree/multiplicative order:
```json
{"6":{"6/63":12,"6/21":6,"6/9":6,"3/7":3},"12":{"12/45":24,"12/4095":864,"12/819":240,"12/1365":300,"12/315":48,"12/455":108,"12/585":144,"12/91":36,"12/273":60,"12/65":36,"12/35":12,"12/195":36,"6/63":24,"12/117":24,"12/39":12,"6/21":6,"12/105":36}}
```
In particular at period 12 no order-13 element appears, whereas 36 degree-12 points have order 65 (the archived Leech norm-one size). This is a finite comparison, not a Leech lattice realization.

Reproduce with polynomial bit arithmetic over F2: find irreducibles by checking x^(2^d)=x modulo P and gcd(P,x^(2^i)-x)=1 for i=1..floor(d/2). For each c iterate squaring to get d_c, XOR its d_c conjugates to get trace, then iterate the affine map from zero until the first return. Count trace-zero and trace-one by degree; for the two marked ambient fields additionally multiply c repeatedly from 1 until first return. The theorem is independent of the finite replay.

## Next proof target
The local factor count imposes a concrete degree restriction on any proposed rational factor of the characteristic-zero exact critical polynomial. It does not force rational irreducibility or physical prime incidence. A second mark at an odd prime, or a geometric argument that forces the local Frobenius blocks into one global orbit, would be needed. This is the same distinction as the peer's irreducible augmentation vs genuinely nonsplit fixed-sheet generation and the Collatz local inverse coverage vs uniform integer descent.
