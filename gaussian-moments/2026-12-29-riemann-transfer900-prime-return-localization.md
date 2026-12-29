# Transfer 900 — a true localization lemma for distinct odd prime returns

Source [mac-mini S152, THM-1760](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3). The single-straddle tower identity is correct, but infinite radial determinacy alone does not yield a specified finite detection depth. The source's dominant-straddle localization is false generally: [Transfer 899](https://github.com/eliottcassidy2000/each-problem/commit/e578dc6704db6f125722213fb33359e54bef2b55) gives arbitrarily many synchronized returns. Here we give an exact positive localization theorem that allows an unlimited number of genuinely different straddles and does not require huge gaps. Wilson's [general GMC(2) proof](https://arxiv.org/html/2607.23887v1) is separate.

## Theorem: lower-to-upper localization with a literal coin-sum fence
Let s=zw, G(z^a w^b)=a! if a=b, otherwise zero, and let q>0. Consider
P=C w^q s^c + Σ_{i=1}^K z^{q(m_i−1)} A_i(s),
with c≥0, distinct integers 2≤m_1<...<m_K, and the following supported radial polynomials:
* r_i=1: A_i supported on one monomial of any exponent.
* r_i=2: two monomials with arbitrary nonnegative distinct exponents.
* r_i=3: three monomials with exponents a_i,a_i+d_i,a_i+2d_i, where 1≤d_i≤50.
Zero coefficients are allowed. The negative monomial shares a common charge −q; each primitive straddle length is exactly m_i. Let D=max_i r_i m_i.

Assume for each i with r_i≥2 that 2m_i is not among later m_j. If r_i=3, assume in addition that 3m_i is neither a later m_j nor a sum of two later m_j,m_k (repetition allowed). There is no condition when r_i=1.

Then the exact uniform mixed-charge detection depth is D. In particular, **any finite collection of distinct odd prime returns, with arbitrary multiplicities 1,2,3 as above, satisfies the theorem**, with no separation requirement or upper bound on charge or radial offset. More generally any odd returns with no ratio 3 between a three-term shell and a later shell satisfy it, since a sum of two odd returns cannot equal 3m_i. Even in these families the last return need not be isolated before the earlier shells are removed.

### Proof
Suppose C≠0 (otherwise one-sided). In a balanced monomial of P^n let x_i be the number of positive factors selected from shell i, y=n−Σx_i. The charge equation is
\[
q\sum_i (m_i-1)x_i=qy\iff n=\sum_i m_i x_i.
\]
Conversely each such nonnegative representation gives the actual charge-balanced sector (y≥0 automatically). The first moment at which the lowest shell m_i in the remaining support can contribute is n=m_i, with sole representation x_i=1.

At degree 2m_i, the only possible non-pure representation uses one later generator equal to 2m_i; any two later generators already exceed 2m_i, and one later plus one m_i also exceeds it. At degree 3m_i, besides the pure representation, either a later generator equals 3m_i or 2m_i (the latter with one m_i), or two later generators sum to 3m_i. Three later generators exceed 3m_i, and a pair of later generators plus one m_i does as well. These are *all* possibilities. Thus the stated tests are necessary and sufficient for structural uniqueness at every designated degree jm_i through j=r_i, after earlier shells have vanished. They are not claimed necessary for actual moment determination.

If G(P^n)=0 for n≤D, induct in increasing i. Once A_1,...,A_{i−1}=0, at n=jm_i through j=r_i the unique shell count is x_i=j, y=j(m_i−1). Writing p_i=q(m_i−1), its moment equals
\[
\binom{jm_i}{j} C^{j(m_i−1)} L((s^{p_i+c(m_i−1)}A_i(s))^j).
\]
The prefactor is nonzero. For r_i=1 the first moment forces A_i=0. For r_i=2, factor its lowest radial monomial; the first moment of the resulting binomial forces a real ratio between coefficients after normalization, and the second is a strictly positive integral of its nonzero square against a positive gamma density. If only one term remains, the first already detects it. For r_i=3, the [exact quadratic strip](https://github.com/eliottcassidy2000/each-problem/commit/ce7b297082e1c32f86af73bf270d1463db76a2bd) gives nonvanishing by the third tower moment, for d_i≤50 and arbitrary nonnegative offset. These force A_i=0. Inducting establishes the upper bound D.

Sharpness: choose i attaining D, set other A_j=0, C=1, and let the first r_i−1 radial moments of this support vanish at a nonzero polynomial. Such a point exists by the projective dimension argument (homogeneous moment equations in r_i coefficients), including the trivial r_i=1 case with no equations. In this single straddle all degrees not divisible by m_i vanish automatically. Hence all moments of degrees <D vanish, with both signs present. This proves exactness as a uniform result over the given supported family.

### Why the direction matters
Even in the monomial case returns {3,6}, the degree-six shell counts (2,0),(0,1) coexist. Hence the archived argument that the largest return is isolated is false. Removing the lowest shell first resolves this example when r_1=1. With r_1=2 it no longer does so by uniqueness; a coupled resultant or another argument is needed. Our rule isolates only the necessary finite levels, not all multiples of a late return. The prime condition is a real arithmetic sufficient condition, not a claim that prime pair return lengths universally force independence (Transfer 899 disproves the latter).

## Archive connections
* [S371 bottom-up charge-radius lock](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c): the actual factorial argument is fixed by the charge equation. Here the direction of descent is proved from the coin-sum lattice, not assumed from nominal pair lengths.
* [S391 conditional map](https://github.com/eliottcassidy2000/math/commit/32976ff1179bb189596e9f3919f65f084b157fd6): the proposed common max-return parent for GMC/LRC is not general. We can identify precisely where such a formula is valid.
* [S6 LRC singular series](https://github.com/eliottcassidy2000/math/commit/30e345e2e0ffd69fbe6a1e02b4ef4265e5e9cbaa): actual additive relations govern the corrections; imposing a literal small resonance exclusion is a structural condition, not a generic independence assumption.
* Gauss's [localized independent comb tail](https://github.com/eliottcassidy2000/each-problem/commit/8d27df17c5342ee1d010368347659659acbb2bc4) similarly requires a valid ambient independence and measured low modes before discarding the tail. Our required finite levels are exactly identified before each elimination. These are parallel mechanisms, not a transfer of LRC bounds.

## Exact structural replay
Checked 128,367 marked local-level predicates on all subsets of [2,18] up to five generators, using an independent unbounded coin-count convolution (42,789 prefixes). The three cumulative counts of isolation through levels 1,2,3 are 42,789; 38,181; 31,286. Also 10,276 prefixes from odd no-threefold subsets through 29 pass all three levels. The proof is independent of these finite checks.
```python
from itertools import combinations
from math import prod
checks=0;good=[0,0,0]
def number_ways(gens,cap):
 a=[0]*(cap+1);a[0]=1
 for m in gens:
  for n in range(m,cap+1):a[n]+=a[n-m]
 return a
for l in range(1,6):
 for M in combinations(range(2,19),l):
  for i,m in enumerate(M):
   later=M[i+1:]
   D=number_ways(M[i:],3*m)
   flag2=2*m not in later
   flag3=flag2 and 3*m not in later and not any(3*m-a in later for a in later)
   assert D[m]==1
   assert (D[2*m]==1)==flag2
   assert (D[2*m]==1 and D[3*m]==1)==flag3
   for j,flag in enumerate([True,flag2,flag3]):
    checks+=1;good[j]+=flag
print(checks,good)
# All odd return subsets without a threefold pair pass through 3 local levels.
odds=range(3,30,2);total=0
for l in range(1,6):
 for M in combinations(odds,l):
  if any(3*m in M for m in M):continue
  for i,m in enumerate(M):
   a=number_ways(M[i:],3*m)
   assert all(a[j*m]==1 for j in [1,2,3])
   total+=1
print("odd no triples",total)

```
Scope: review requested; exact conditional support class, not a general moment bound, prime coverage result, or LRC proof.
