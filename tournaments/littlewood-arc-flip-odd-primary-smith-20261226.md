# The actual local arithmetic of the edit quotient: odd-primary Smith and dyadic torsion order

Transfer 848, index 584, raw ordinal 585. [S90dr](https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281) proposed a quadratic-field interpretation of the odd part of the flip denominator (15=3·5 at n6). The denominator corrections in transfers 843–844 still apply. The discriminant association of odd primes to quadratic fields is a numerical lens; the rational spectrum neither requires adjoining those fields nor gives a field-theoretic product decomposition of the physical transition matrix. This note gives an operator-compatible local arithmetic theorem instead.

First the literal CRT formula in Q/Z for k/15 is
    k/15 ≡ (2k mod3)/3 + (2k mod5)/5 (mod1),
using inverse cofactors 5^(-1) mod3=2 and 3^(-1) mod5=2. For 11/15, the two summands are 1/3 and 2/5, rather than 2/3 and 1/5. The archived list of numerators also repeats 1 while omitting 15 for the eigenvalue 1. These slips do not affect the original n6 multiplicity census.

## 1. The integral operator (all orders, ordinary or converse-merged)

Let M=binom(n,2), and put B_ij equal to the number of arcs of a literal representative tournament in class i whose reversal goes to class j. Row sum M, loops kept. This integer operator acts on the lattice of integer-valued class functions; P=B/M is the probability matrix. Let m_j be the signed support orbit multiplicities, equivalently the invariant Walsh grading dimensions. In the converse merged case use only even degrees. Our Laplacian is L=M I−B, not the symmetric total labeled flow matrix and not a simple unweighted Laplacian.

The exact integral Fourier lattice is already developed in [THM-4721's decorated extension](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session90_even_graphs_odd_descent_20261029/even/FOURIER_LATTICE.md). We apply it to the edit operator rather than assert a new lattice correspondence. Here is the needed argument. The Walsh transform, numerator integer and inverse denominator 2^M, gives an isomorphism over R=Z[1/2] of the labeled function and labeled character coefficient modules. It intertwines the literal affine action on orientations with the signed action on edge-support monomials. Invariant submodules correspond exactly: signed orbit lines have one free coefficient on each orbit with trivial stabilizer orientation sign; otherwise the coefficient is zero (2 invertible). For converse-merging discard odd degrees. No Reynolds division by n! is used. On each surviving degree-j line B multiplies by M−2j.

Consequently for *every polynomial f with integer coefficients*, f(B) is conjugate over Z[1/2] to the diagonal list f(M−2j) repeated m_j times. For any odd prime p and exponent a≥1 the equivalence also holds modulo p^a and over Z_p, even if p divides n!. In particular
    coker f(B)⊗Z_p = ⊕_j (Z_p/(f(M−2j)))^{m_j},
where zero factors mean free Z_p and units contribute zero. Rank and primary elementary divisors are thus read from actual multiplicities, not just the set of eigenvalues. This is a literal simultaneous local splitting of the unnormalized edit operator. The normalized P must not be reduced at primes dividing M; its denominator is not a unit there.

For the edit Laplacian L, the corresponding p-primary torsion consists of cyclic factors of order p^v_p(2j), repeated m_j for j≥1 with positive valuation. The remaining zero eigenvalue (degree0) contributes one free direction. The result is not a claim that the full integral Smith spectrum is given by the rational eigenvalues; characteristic two is exceptional.

At n6, this yields odd-primary torsion
    (Z/3)^12 ⊕ (Z/9)^6 ⊕ (Z/5)^9 ⊕ (Z/7)^8 ⊕ (Z/11)^2.
Primes 7 and 11 occur despite not dividing M=15. On the other hand B over F_3 and F_5 is diagonalizable even though its eigenvalues collide in those reductions. There is no ramification of a new quadratic eigenvalue field: its eigenvalues already belong to Q. CRT combines the primary torsion factors, not independent physical arcs at primes 3 and 5.

## 2. The exact total torsion order, including 2

Let d be the number of classes in the chosen quotient and o_i the number of labeled tournaments in class i (for the merged case combine the paired ordinary orbits). Detailed balance gives o^T L=0; L1=0. The kernel is exactly one-dimensional from the degree formula. Set g=gcd_i o_i and h=o/g primitive. The adjugate of L is rank one and equals c 1 h^T, with c positive up to the common orientation sign. The gcd of the (d−1)-rowed minors is |c| because 1 and h are primitive; by Smith theory this is exactly the order of the torsion subgroup of coker L. Conversely the trace of the adjugate equals the product of the nonzero eigenvalues. Thus
    |tors coker L| = [∏_(j≥1)(2j)^{m_j}] / [Σ o_i/g].
The denominator is not d (uniform class weighting is wrong).

All tournament automorphism groups have odd order: an involution would transpose the endpoints of some edge. Hence every ordinary o_i has 2-adic valuation v_2(n!). In the merged case the orbit size is the ordinary size or twice it, and the transitive class is self-converse, so the minimum valuation remains v_2(n!). Since the sizes sum to 2^M, their gcd has no odd factors. Therefore g=2^v_2(n!) in both quotients and
    |tors coker L| = 2^(v_2(n!)−M) ∏_(j≥1)(2j)^{m_j}.
For d=1 the same formula gives trivial torsion (empty eigenproduct and Σo_i/g=1). For n≥3 this provides the exact dyadic valuation
    v_2|tors| = Σ_(j≥1) m_j(1+v_2 j) − M + v_2(n!).
This sum does not recover the individual dyadic invariant factors.

By the Fourier inverse denominator bound, torsion exponent at 2 is at most 2^(M+1+floor(log2 Rmax)), where Rmax=M−floor(n/2) is the highest Walsh degree. Indeed for any integral vector whose weighted sum is zero, apply inverse Fourier, with denominators dividing 2^M; solve in the nonzero degree lines by division by 2j, and conjugate back by the integer eigenbasis matrix over the rationals. Over Z_2 the claimed power clears every denominator. This is an upper bound, not sharp Smith classification.

## 3. Dyadic computation and its remaining obstruction

On the labeled binary cube, write the commuting flips as τ_e. L=Σ(1−τ_e) satisfies L²=0 mod2, because τ_e²=1 and the cross terms have coefficient 2. This survives taking class-invariant functions, so rank mod2≤floor(d/2). Exact rank equals d/2 at orders 3 through 8, as independently checked below. All-order equality remains open here; the full cube's elementary contracting homotopy uses a named coordinate and is not automatically invariant under relabeling.

Construct literal outgoing rows B from each representative by M reversals, using adjacent-transposition orbit BFS through n7, then check |o_i|B_ij=|o_j|B_ji for every pair. At n8 use the full lexicographic color-refined canonical census from [transfer 847](https://github.com/eliottcassidy2000/each-problem/commit/8be6db7afe141ae0eacf2e4632af4beed9bcced4). The literal flip matrix includes its diagonal. Local Smith replay: choose a pivot of smallest p-adic valuation in the remaining matrix modulo p^K; swap it to the corner; divide its unit part modulo p^(K−v), use exact row subtraction on every other row, and remove the cleared row and column. Because pivot valuation is minimal it divides every entry in the local ring. The returned valuations are the Smith elementary divisors (a final zero can represent a genuine zero or an unresolved valuation ≥K; rank over Q and torsion-order formula resolve that ambiguity in this bank).

```
n d    2-primary exponent multiplicities for L (0 means unit, inf free)
3 2 0:1 infty:1
4 4 0:2 3:1 infty:1
5 12 0:6 1:2 4:1 6:1 7:1 infty:1
6 56 0:28 1:12 2:4 6:2 7:5 9:2 11:2 infty:1
7 456 0:228 1:113 2:30 4:9 5:8 6:11 7:2 8:6 9:8 10:10 11:22 12:2 13:1 15:2 16:2 18:1 infty:1
```
K=21 sufficed through n7: exactly one residual zero and all other exponents <21. Independent recomputation of the dyadic cofactor-order formula gives the following valuation totals, matching the sums of the local Smith exponents: 3:0, 4:3, 5:19, 6:107, 7:908. At n7 in particular there is a 2^18 factor, whereas the largest rational Laplacian eigenvalue is at most 36. This is concrete integral gluing, not explained by eigenvalue denominators.

Odd p=3,5,7,11,13 through n6 checked by reduction modulo p^5 and exactly matched the multiplicity formula. Across n3..7 the orbit BFS used 12,751,056 adjacent-transposition steps. The eight-site mod2 row echelon replay gives rank 3440 on 6880 rows, using 6,583,484 bitset XOR eliminations. Thus the half-rank phenomenon is a finite result through8, not a conjecture dressed as Smith proof. For B itself at odd M it is invertible mod2, since B=I+L mod2. At even M it has the same mod2 rank as L.

## 4. Connections

- [Decorated Fourier lattice](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session90_even_graphs_odd_descent_20261029/even/FOURIER_LATTICE.md) supplies the exact dyadic-only coordinate index, with no odd denominators introduced by orbit averaging.
- [Guarded flip leakage](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md) cautions against applying the free-coordinate diagonalization to restricted moves.
- [Square-sum fifteen/eight/nine torsion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/square-sum-fifteen-eight-nine-torsion.md) keeps the actual integral quotient and marked converse; here 15 is a clock denominator but the Smith factors live in a different lattice.
- Heraclitus's [nonunit CRT filtration](https://github.com/eliottcassidy2000/math/commit/46708012720617c67770b537a560982aef09b5cb) similarly works with actual local cosets before aggregating; our odd local modules are diagonal by a genuine invertible basis.

Next: prove or refute half-rank in characteristic two, and determine the largest dyadic factor more sharply. No implication for the native Hamilton metagraph Laplacian, absolute shtukas, or a global conjecture.
