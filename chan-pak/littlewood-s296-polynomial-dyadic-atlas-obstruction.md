# S296: finite many-mode dyadic charts still cannot renew the ternary target

[Archive S296 scalar obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/cores/FINITE_ATLAS.md) excludes a finite bank of affine dyadic charts under H↦3H+2, and proposes more modes or genuinely ternary scale as different escape routes. This extends the exclusion to **every finite bank of integral polynomial charts on the dyadic clock**, with an explicit accidental-edge budget and a coefficient-by-coefficient invariant. It does not exclude arbitrary mixed-base charts or physical nonuniform constructions.

## 1. Polynomial dyadic atlas theorem

Fix B≥1 polynomials P_i∈Z[X] of positive degrees d_i and positive leading coefficients a_i (lower coefficients may be negative), with allowed chart values P_i(2^k), k≥0, optionally restricted to any physical subdomain. Set C=max_i Σ_m |[X^m]P_i|≥1, K=ceil(log2(2C)), L_ij=lcm(d_i,d_j), and V=max_i v3(a_i)−min_i v3(a_i).

Then any strictly positive orbit H_{t+1}=3H_t+2 which stays in this bank has at most

    E+(E+1)V edges, where E=2BK+4 Σ_(i,j) L_ij.

In particular an infinite orbit is impossible, even with arbitrary clock reindexing, sparse chart domains, and arbitrarily changing degrees.

**Proof.** At k,l≥K, leading terms bound actual values:
    1/2 a_i 2^(d_i k) ≤ P_i(2^k) ≤ 3/2 a_i 2^(d_i k)
and the same for j. For an exact handoff P_j(2^l)=3P_i(2^k)+2, write s=d_j l−d_i k. Comparing the bounds gives

    a_i/a_j ≤ 2^s ≤ 13 a_i/a_j.

Indeed 3P_i+2≥1.5 a_i 2^(d_i k) and ≤6.5 a_i 2^(d_i k). A factor-13 interval contains at most four powers of two, independent of both clock depths. For fixed s and g=gcd(d_i,d_j), if solutions of d_j l−d_i k=s exist with k,l≥K, they are an integer progression

    k=k0+(d_j/g)t,    l=l0+(d_i/g)t,    t≥0,

taking the first feasible pair satisfying the lower bounds. Substituting y=2^t gives the integral polynomial

    R_s(y)=P_j(2^l0 y^(d_i/g))−3P_i(2^k0 y^(d_j/g))−2.

Its degree is at most L_ij, since both leading exponents equal L_ij. If R_s is nonzero, there are at most L_ij real roots, hence at most L_ij exact nonnegative integer clock handoffs on this progression. This is an explicit exception count and does not invoke an S-unit finiteness theorem.

If R_s≡0, equating leading terms gives a_j 2^s=3a_i. Therefore v3(a_j)=v3(a_i)+1. The same argument applies to every handoff satisfying this leading-coefficient relation even if R_s is nonzero. All exceptional large-clock edges with different leading valuation are contained in at most four root lists per ordered pair, ≤4Σ L_ij distinct feasible index pairs.

For the finitely many small indices k<K, there are at most BK distinct chart values. An orbit of positive integers is strictly increasing and visits each at most once; at most 2BK edges have a small-index endpoint (choose arbitrary valid representations in the bank for each orbit vertex). Thus there are ≤E nongraded edges. Between them each remaining step raises v3(a_i) by exactly one; at most V such steps occur consecutively. This yields the claimed bound. ∎

The constants are deliberately coarse but explicit; the theorem rules out every finite pure-dyadic polynomial mode family, not merely two terms or positive-coefficient charts.

## 2. Exact all-tail spectrum of a handoff

For an infinite pairwise handoff, some s is hit infinitely often. Its R_s must be identically zero. This gives a complete scalar test for infinitely many handoffs:

* Constant terms satisfy b_j=3b_i+2.
* For every positive exponent m with nonzero source coefficient c_i,m, the target has a nonzero coefficient c_j,n with n/d_j=m/d_i; there are no other target exponents.
* For every matched pair, c_j,n 2^(n l0−m k0)=3 c_i,m, with n l0−m k0=(m/d_i)s an integer.
* The clock progression has an integral feasible pair, equivalently gcd(d_i,d_j) divides s.

Necessity is coefficient comparison; sufficiency is immediate by substituting into R_s. In particular the complete normalized support {m/d_i} is unchanged, signs of all nonconstant coefficients are preserved, and each nonconstant coefficient's signed odd part is multiplied by 3. The latter is a stronger grading than leading valuation alone. Additional pure dyadic modes cannot repair the absence of a growing ternary register; they must all carry it.

**Exact example with differing degrees.**
    P(X)=5X^2−7X+6
    Q(X)=15X^4−21X^2+20.
Then Q(2^l)=3P(2^(2l))+2 for every l≥0. Their normalized support is {1/2,1}, signed odd parts transform (−7,5)↦(−21,15). A candidate replacing −21 by −19 has the same leading slope and constant but loses exact renewal: at that aligned clock Q_bad−3P−2=2·2^(2l)>0. This illustrates why neither scale nor scalar residue is enough.

**Finite sanity replay.** Use the eight-chart bank P_{j,h}(X)=3^j(5 X^(2h)−7X^h+7)−1 for j=0..3,h∈{1,2}. C=512,K=10,V=3, sum L_ij=224, E=1056, general bound 4227 edges. The following literal sanity check of both degrees gives 162 indexed exact edges at k,l≤17, including 48 tail edges. It does not certify physical realizability of these example polynomials.

```python
from math import lcm
P=[(j,h) for j in range(4) for h in (1,2)]
C=max(5*3**j+7*3**j+(7*3**j-1) for j,h in P)
K=(2*C-1).bit_length()
assert C==512 and K==10
assert sum(lcm(2*h,2*g) for j,h in P for i,g in P)==224
rows=[(j,h,k,3**j*(5*2**(2*h*k)-7*2**(h*k)+7)-1)
      for j,h in P for k in range(18)]
edges=[(x,y) for x in rows for y in rows if y[-1]==3*x[-1]+2]
tail=[(x,y) for x,y in edges if x[2]>=K and y[2]>=K]
assert len(edges)==162 and len(tail)==48
assert all(y[0]==x[0]+1 and y[1]*y[2]==x[1]*x[2] for x,y in tail)
```

## 3. Interface to archive and current discussion

* S296's 45·2^k+7 →135·2^k+23 →405·2^k+71: the odd leading part already triples; a second pure dyadic mode would also have to triple its signed odd part. The actual nested unique-start root guard is still independent of the scalar identity.
* S295 exact arithmetic envelope/S294 context tariff: the valuation bank compresses many ordinal copies, but scalar-target continuation is a different action; here every active polynomial coefficient has a height register. It echoes the gap between the raw 10r and context 10r+4 example, without identifying their valuations.
* S293 positive cyclotomic cover: adding modes can repair a conserved-state budget, but here adding finitely many pure dyadic modes alone is provably insufficient. A mixed 2–3 clock is a different carrier, not just a second dyadic eigenvalue.
* Lagrange/Abel rational word-value clocks separate first wrong parity and positive-rail collisions; the finite accidental root budget here similarly keeps exceptional crossings distinct from recurrent exact handoffs. Noether S298's physical four-birth constructor retains named incidence beyond the scalar chart, so its success cannot be inferred from a leading-term relation.

Open: mixed independent 2,3 modes; unbounded chart banks, genuinely nonpolynomial growth with variable/polynomial prefactors, and renewable physical constructions that realize an exact target. This is a formal obstruction to one scalar projection, not a proof or disproof of Chan–Pak, Collatz or the automorphism-tower question.
