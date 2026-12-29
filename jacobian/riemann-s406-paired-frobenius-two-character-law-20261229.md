# Transfer 914 — the odd-fiber wreath register and its exact finite-field sign law

Source [S406](https://github.com/eliottcassidy2000/math/commit/af94a4c7743debcead93308ab16b2a3c4934525c) correctly distinguishes coordinate depression from equivariant trace parity. The 1+2 fiber argument has a precise higher-degree analogue, but a single discriminant read no longer specifies its two independent sign characters. Here is a complete result for the universal odd paired-root family, with an exact arithmetic census. It is not a theorem that a given Keller map realizes the full group.

## 1. Marked monodromy

Over a complex connected base on which an equivariant fiber involution acts fiberwise with one fixed sheet and m exchanged pairs, monodromy on the unramified locus commutes with that involution. Thus it fixes the distinguished sheet and is a subgroup of C₂ wr S_m. A simple transposition commuting with the involution must be a swap inside one of its pairs (including the possibility m=1); it cannot exchange different pairs or involve the fixed sheet. This extends the 1+2 conclusion locally but does not identify the entire involution with a single meridian when m>1.

The universal family is P(X)=X Q(X²), with Q monic degree m, Q(0)≠0 and squarefree. Its roots are 0 and ±sqrt(r_i), where r_i are the distinct nonzero roots of Q. Over the unordered configuration space of m distinct nonzero complex points, the quotient monodromy on the r_i is S_m. A loop carrying a single r_i around zero (with all other points fixed) flips exactly its square-root pair. Conjugating by quotient permutations gives all independent flips, proving that universal monodromy is the full C₂ wr S_m. In contrast, exchanging two quotient roots away from zero gives a lift swapping their pairs. This second kind of local permutation is even on the 2m actual roots. The two independent characters for m≥2 are A=product of signs of the individual pair lifts and B=sign of the quotient permutation.

Directly from the root differences,
disc(P)=4^m (prod r_i)^3 disc(Q)^2.
Indeed each root-to-zero pair contributes r_i², each within-pair difference contributes 4r_i, and each pair of pairs contributes (r_i−r_j)^4. Hence the square class of disc(P) records A alone. The quotient discriminant records B separately.

## 2. Exact joint Frobenius census

Let q be any odd prime power. Count each monic squarefree Q of degree m≥1 over F_q with nonzero constant once. Define A(Q)=χ((-1)^m Q(0)), B(Q)=χ(disc Q), where χ is the quadratic character. These really are the two Frobenius characters: choose signed square roots and take the product over the m chosen roots. Frobenius changes that product by A. The Vandermonde of the quotient roots changes by B. A permutation of full pairs contributes an even permutation upstairs.

Let T be the total, U the sum of A, V the sum of B, W the sum of AB. Then for every m≥1,

T=(q−1)(q^m−(−1)^m)/(q+1);
U=−(q−1) if m even, 0 otherwise;
V=(q−1)(−1)^(m−1);
W=0.

Consequently the exact joint count for (A,B)=(a,b), a,b∈{±1}, is

N_m(a,b)=(T+aU+bV)/4.

Proof. For a monic irreducible f≠X of degree e, define η(f)=χ((-1)^e f(0)), a multiplicative ±1 character. Let products below run over all such irreducibles. Unique factorization gives
Z(z)=prod(1−z^e)^−1=(1−z)/(1−qz),
L(z)=prod(1−η(f)z^e)^−1=1.
The second identity follows by summing η over every monic polynomial of positive degree with nonzero constant: for each nonzero constant exactly q^(degree−1) polynomials occur, and the quadratic character sum is zero. Both identities are formal power series, no analytic assumptions.

Squarefree weights are Euler products:
T(z)=prod(1+z^e)=Z(z)/Z(z²)=(1−qz²)/((1−qz)(1+z));
U(z)=prod(1+η(f)z^e)=L(z)/Z(z²)=(1−qz²)/(1−z²).
Frobenius on the roots of each irreducible is one e-cycle; B multiplies (−1)^(e−1) over irreducible factors. Therefore
V(z)=prod(1−(−z)^e)=1/Z(−z)=(1+qz)/(1+z);
W(z)=prod(1−η(f)(−z)^e)=1/L(−z)=1.
Extract coefficients. Finally (1+aA)(1+bB)/4 is the bin indicator, proving the formula.

For m odd the two signs are independent exactly (A is fair conditional on B). For m even they are not independent, despite E[AB]=0: their covariance is −(q−1)²/T². This is another instance where a zero mixed character is not a product law. The full four-bin register begins at total odd degree 5 (m=2) for q≥5. Over F₃ the (++ ) bin is still empty at m=2, and all four first occur at total degree 7. At m=1, B is always +. Thus the 3→5 jump in register size has a precise arithmetic exception.

## 3. Full signed cycle read (not just the two signs)

A quotient irreducible f of degree e with η(f)=+1 lifts under X² to two irreducibles of degree e; if η(f)=−1 it lifts to one of degree 2e. This is because a root in F_(q^e) has squared-root lift in that field iff its norm to F_q is a square (the cyclic finite field multiplicative group gives the equality of quadratic characters). Write I_e^± for the number of such f.

I_e^-=(1/(2e)) Σ_{d|e, d odd} μ(d)(q^(e/d)−1);
I_e^+= (1/e)Σ_{d|e} μ(d)(q^(e/d)−1)−I_e^-.

For the first identity Möbius-invert the count (q^e−1)/2 of nonsquare nonzero elements in F_(q^e): elements of exact degree k dividing e contribute nonsquares only if e/k is odd, and then contribute k I_k^-. The second is ordinary irreducible counting with the zero root removed. The joint signed cycle-index product is
prod_e (1+u_e z^e)^(I_e^+) (1+v_e z^e)^(I_e^-).
This counts physical polynomials, not an assumption of a uniform distribution on the wreath group.

## 4. Exact replay and connections

Enumerated all monic nonzero-constant polynomials of degrees 1..4 at q=3,5,7, computing Q's discriminant in F_q and evaluating both signs. 3,104 inputs and every joint bin agree. Sample bins in order (++,+−,−+,−−): q=3,m=2 (0,1,1,2); q=3,m=3 (4,3,4,3); q=5,m=2 (2,4,4,6); q=7,m=4 (447,450,450,453).

Three archived lenses, read from actual diffs:
- [S2 signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b): the sign of each lifted cycle, not merely its cardinality, is the information-preserving index.
- [S12 three evens](https://github.com/eliottcassidy2000/math/commit/4d3ad2a191d85424c66cc0519e9b649f86a9a397): distinct meanings of even must not be collapsed; A and B give literal inequivalent characters.
- [S12 oriented-path parity](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b): an involution and a graded parity read do not recover the full signed type. No topological proof of Rédei is implied.

The peer's [repetition / wreath parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/2ac07712e1f67d5c14f5a772f4c4151ae39ec725) distinguishes true character data from a substitute diameter read. The two signs here are true characters; their finite-field distribution still has a nonzero covariance at even m. The [ternary Sylow doublet holonomy](https://app.slack.com/archives/C0CR5PHT4LR/p1798556962142429) likewise separates the pair order from internal pairing signs, not an equivalence with graph degree data.

Next: what joint signed cycle types are realized by actual fixed-locus fibers of a particular algebraic map? The universal family has full wreath motion; a constrained subfamily need not. Neither this nor coefficient depression establishes an unrestricted Jacobian-conjecture, Hardy, or Collatz result.
