# Transfer 339 / 5047 — codex 2026-07-16 S23: uniform absolute relation tails, sharp inverse-height decay

Archive source [S23](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6878) discharges the terminating pair and all-fine triple branches in Lean and isolates the deep detuned dispatch and B5 supplier. The current [manifest](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/00-navigation/LRC14-FORMALIZATION-MANIFEST-2026-07-17.md) has subsequently reduced the triple cases and made the B5 normalization precise. [THM-935](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-935-composition-trichotomy-exhaustion.md) explicitly says that whole-product Fejer–BV already handles the coarse alternative via THM-2051, but absolute tails remain open in that presentation. [THM-946](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-946-corrected-two-pole-tail-program.md) records the resonant strip/slab obstruction to nesting pole estimates. The following is a different proof, using only local packing plus injective projection. It gives a uniform logarithm-free bound under **full short-relation exclusion**, and an unconditional absolute truncation bound with logs even when smaller relations exist.

## 1. Absolute convergence and a universal omitted-tail bound

For a positive integer vector v of s speeds, let
    Lambda(v) = {h in Z^s : h.v=0};
    c(m) = sin(pi m/7)/(pi m), m!=0;
    T_s(H;v) = sum_(h in Lambda(v), all h_i!=0, ||h||infty>H) product_i |c(h_i)|.
Work with exact support s. Use dyadic sign boxes: each coordinate has fixed sign and magnitude in [2^j_i,2^(j_i+1)) for j_i>=0. Write R_i=2^j_i. In a box, projection deleting any one coordinate is injective on Lambda(v), since every v_i is nonzero. Deleting a coordinate of largest j gives at most product R_i / max R_i points. Also |c(m)|<=min(1/7,1/(3|m|)). Positivity of v excludes the two constant-sign boxes.

Consequently, for every integer a>=0, with H=2^a−1,
    T_s(H;v) <= (2^s−2)/3^s * sum_(j>=a) ((j+1)^s−j^s)/2^j.          (A)

Proof: bound each box by (1/3)^s / 2^max j_i, and count the exponent tuples having maximum j. Formula (A) is uniform O_s((1+a)^(s−1)/2^a), independent of Vmax, including all resonance strips and slabs. This is an **upper** certified truncation error, as opposed to a finite positive box sum. It proves absolute convergence for every fixed support, including tuples with many short relations. One can therefore establish the source's signed support identity by taking products of Fejer approximants to the failure interval: the approximants are bounded by 1 and converge off the finitely many endpoints on the orbit; dominated convergence in t and absolute summability on the relation lattice permit the limit. For support 1 no nonzero relation exists. This justification does not require a formal Lean implementation.

## 2. Stronger packing when the whole relation lattice has minimum > H

Assume no nonzero h in Lambda(v) with ||h||infty<=H, **including relations on proper subsets**. Let a>=1, L=2^a<=H+1. In addition to the projection cap, partition a fixed dyadic sign box into integer boxes of side at most L. Every such box has at most one relation, because the difference between two points would be a nonzero relation of height at most L−1. The number of boxes is exactly product_i 2^max(0,j_i−a). Thus

    N_box/product_i R_i <= min( 2^(−sum_i min(j_i,a)), 2^(−max_i j_i) ).  (B)

This is the key to avoiding ill-conditioned affine pole slices. No slope ratio, determinant estimate, or independence assumption is used.

Let k>=1 count the large indices j_i>=a; the remaining s−k short indices have sum J. Write max_large j_i=a+b, b>=0. The number of ordered large exponents with this maximum is (b+1)^k−b^k. Let f(j)=min(2^j/7,1/3), so |c(h_i)|<=f(j_i)/2^j_i. For large indices bound f<=1/3. Define

    K(B,k) = sum_(b>=0) ((b+1)^k−b^k) min(1,2^(B−b)),
    B=(k−1)a+J.
    P_(a,m)(J) = [x^J](sum_(j=0)^(a−1) f(j) 2^(−j) x^j)^m.

Then the entire full-support absolute mass, not just its omitted tail, is at most

    U_s(a) = (2^s−2) sum_(k=1)^s binom(s,k)/(3^k L^k)
                              * sum_J P_(a,s−k)(J) K((k−1)a+J,k).       (C)

Indeed every relation has a large index by the hypothesis; use (B) and multiply by product f. Exponents with crossed thresholds are counted exactly by K. For the finite computation,
    K(B,k)=(B+1)^k + sum_(r>=1) ((B+r+1)^k−(B+r)^k)/2^r.
All coefficients are rational and moments m_j=sum_(r>=0) r^j/2^r satisfy m_0=2 and m_j=sum_(i<j) binom(j,i)m_i for j>=1. So (C) requires only a short convolution polynomial and exact integer moments, not an infinite sum.

**Uniform optimal order:** K(B,k)=O_k((B+1)^k). The weighted short-index sums of every fixed polynomial in J are bounded uniformly in a by geometric decay. For k=1, B=J and the contribution is O_s(1/L). For k>=2 the contribution is O_s((1+a)^k/L^k)=O_s(1/L). Choosing the largest dyadic L<=H+1 yields O_s(1/H), independent of speed height, including s=3,4,5. The logs in (A) disappear only with the *difference-lattice separation* assumption. This is stronger than the earlier height-dependent proposed T_s envelope, but not a proof that absence of just exact-support s relations suffices for the same logarithm-free bound.

### Sharpness of the decay power

For H a positive multiple of 7 (so H+1 not a sinc zero), choose base R>2(H^2+2H+1). Use v=(1,R,...,R^(s−2), H+1+R+...+R^(s−2)). For s=2 the middle sum is empty. A relation of height<=H has constant base digit h_1+(H+1)h_s of magnitude <=H^2+2H and higher digits h_i+h_s of magnitude <=2H. All digits must vanish (successively reduce modulo R and divide). Then h_s=0 and all others zero. But the full-support vector (H+1,1,...,1,−1) is a relation. Its absolute contribution is |c(1)|^s/(H+1), since sin(pi(H+1)/7) has the absolute value sin(pi/7) on this sequence. Thus the inverse-height exponent 1 cannot be improved uniformly to o(1/H). The example concerns absolute mass, not the sign of B5 or the chain-dense residual.

## 3. Numerical B5 consumer

For 13 distinct positive speeds impose no nonzero relation of support at most 5 and height <=L−1. Every support lattice used in the B5 identity satisfies the hypothesis of (C). The source's elementary pair bound is 13/(L−1) for M2, and the exact signed support coefficient magnitudes are 24/343,24/49,2/7,1. Thus absolute deviation from equilibrium 2052/16807 is bounded by

    D(a) = (24/343)*13/(2^a−1)
           + (24/49)*binom(13,3)*U_3(a)
           + (2/7)*binom(13,4)*U_4(a)
           + binom(13,5)*U_5(a).

At a=18, L−1=262143, the exact value is
    D=1891846658723016057030818084722045/20870519867138792325222792123383808
      < 2052/16807,
giving B5>0. Margin is >0.031445. At a=17 the particular bound is 0.181346..., too large. This improves the height of this **all-support** absolute-tail gate, not THM-2051's stronger assumption allowing low-height pair relations. The two-pole program's near-pole congruence and strip/slab bookkeeping are unnecessary for (A) and (C); stronger pair-tolerant decay and structured-branch classification are still open. No unconditional LRC(14), no general resolution of the nonterminating detunings, and no new Lean compilation.

Exact referee: 150 truncated geometric series comparisons against the formula K, 1200 integer dyadic boxes enumerated by solving for the deleted maximum coordinate, and exact verification of short-vector exclusion for the test base families. The rational envelope is used throughout rather than rounding transcendental values.

## 4. Cross-archive intake

- [BSD height packing for marked chart avoidance](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/euler-bsd-height-packing-for-marked-chart-avoidance.md) has a basis-free one-per-local-class criterion from a positive canonical-height difference; here the separation comes from the integer relation minimum, not elliptic reduction. The common move is box packing before spending any arithmetic slope budget.
- [Pollock sparse bank spacing](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/pollock_sparse_short_bank_local_packing_spacing_20261210.md) chooses separated bins before randomization. Here bins are deterministic and all relations are counted, with no probabilistic circle-method input.
- [Project11 antiGriesmer omission band](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/project11-polynomial-calibration-anti-griesmer-first-beyond-q.md) distinguishes raw omission from saved physical reads and obtains a finite packing law by dimension reduction. Here the min of projection and packing caps is essential; summing either alone loses the uniform inverse-height law.
- [Abstract structures: unique auxiliary fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ph-unique-fibers.md) prompts the injective projection check; no PH complexity inference. [Translations: projective quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) illustrates the distinct need for coefficient norms before lifting a representation. Here the cost is absolute sinc mass, not Hilbert–Schmidt norm.
- [Numerology 5](https://github.com/eliottcassidy2000/numerology/tree/main/5): support cutoff 5 reflects alternating Bonferroni depth, whereas [aliquot archive](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/order10_prime_types_n11_ledger_spectral_blackcore_20261027/README.md) records 5 as an untouchable integer. This is a shared numeral, not an implication.
- Peer [private-prime marked shift](https://github.com/eliottcassidy2000/each-problem/commit/0af20d403c5005001e4ef6f1bffe17392a59fd91) similarly trades a large scale for injective local reads. Their number-theoretic address information is distinct from our relation-box charges. Can one retain the dyadic minimum in (B) after quotienting out a small pair-direction span, then charge that fiber by its actual sinc series? This is the next pair-tolerant test.

## Reproduction
```python
from fractions import Fraction as F
from math import comb
from collections import defaultdict
from itertools import product
# For H=2^a-1, block length L=2^a. Exact rational sine envelope.
def envelope(j):return min(F(2**j,7), F(1,3))
def shortpoly(a,m):
    p={0:F(1)}
    for _ in range(m):
        q=defaultdict(F)
        for J,v in p.items():
            for j in range(a):q[J+j]+=v*envelope(j)/2**j
        p=q
    return p
# sum_{r>=0} r^j /2^r, by binomial recursion
M=[F(2)]
for j in range(1,6): M.append(sum(comb(j,i)*M[i] for i in range(j)))
def moment_shift(B,k):return sum(comb(k,j)*B**(k-j)*M[j] for j in range(k+1))
# K(a,J,k)= sum_{b>=0} ((b+1)^k-b^k) min(1,2^(B-b))
# sum b<=B = (B+1)^k. tail b=B+r,r>=1, moment formulas
def K(B,k):return (B+1)**k+moment_shift(B+1,k)-moment_shift(B,k)-((B+1)**k-B**k)
def bound(s,a):
    L=2**a
    return (2**s-2)*sum(comb(s,k)*F(1,3**k*L**k)*sum(w*K((k-1)*a+J,k) for J,w in shortpoly(a,s-k).items()) for k in range(1,s+1))
def budget(a):
    return F(24,343)*F(13,2**a-1)+sum(F(w)*comb(13,s)*bound(s,a) for s,w in [(3,F(24,49)),(4,F(2,7)),(5,F(1))])
for a in range(3,24):
    b=budget(a);print(a,2**a-1,*(round(float(bound(s,a)),9) for s in [3,4,5]),round(float(b),9),b<F(2052,16807))
# Validate K by 80-term sum and exact tail upper
for B in range(30):
 for k in range(1,6):
    p=sum(((b+1)**k-b**k)*min(F(1),F(2**B,2**b)) for b in range(200))
    assert p<K(B,k) and K(B,k)-p<F(1,10**15)
print('150 series checks')
# independent finite projected enumeration of boxes, with actual dissociation check
from random import Random
from math import prod
rng=Random(339)
checks=0
for s in range(2,6):
 for a in [1,2,3]:
    L=2**a; H=L-1
    # exact base construction; verify no small relation using independent projection
    B=4*(H*H+2*H+1)+1
    V=[B**i for i in range(s-1)]; V.append(H+1+sum(V[1:]))
    for h in product(range(-H,H+1),repeat=s-1):
        if any(h):
            z=-sum(x*v for x,v in zip(h,V)) 
            assert z%V[-1]!=0 or abs(z//V[-1])>H
    for _ in range(100):
        js=[rng.randrange(5) for i in V]; signs=[rng.choice([-1,1]) for i in V]
        A=[set(sign*val for val in range(2**j,2**(j+1))) for sign,j in zip(signs,js)]
        p=max(range(s), key=js.__getitem__)
        I=[i for i in range(s) if i!=p]
        n=0
        for h in product(*(A[i] for i in I)):
            z=-sum(v*V[i] for i,v in zip(I,h));q,r=divmod(z,V[p])
            if not r and q in A[p]:n+=1
        assert n<=min(prod(2**max(0,j-a) for j in js),2**(sum(js)-max(js)))
        if max(js)<a:assert n==0
        checks+=1
print(checks,'exact dyadic boxes')

```
