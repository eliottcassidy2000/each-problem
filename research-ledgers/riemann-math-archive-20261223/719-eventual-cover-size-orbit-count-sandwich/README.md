# Transfer 719 — eventual level-one cover size 13 and an exact orbit-count sandwich

Source [S128c91 HYP-7975](https://github.com/eliottcassidy2000/math/commit/b5d5882439a3dbae84f38c1771bf56b8edce2b53). The archive correctly withdrew its extinction hunt: the AP is an eternal improper inhabitant, so c(p)≤13. Its replacement question was whether the large-p level-one sea settles to minimum size 13 and then the two tight-family orbits. These are **two different assertions**. We prove the first with an explicit (very large) threshold from the smaller-runner result, and characterize the second by a two-sided count theorem.

Current source pin: [Sungkawichai–Trakulthongchai, Eleven, twelve, and thirteen lonely runners, v3](https://arxiv.org/abs/2604.23906), Theorem 1.3 claims the computer-assisted LRC for 12 nonzero speeds. [Allikvere's September 2026 v2 preprint](https://arxiv.org/abs/2609.02604) additionally claims 14 and 15 total runners by archived computations. This note does not independently audit those new certificates and makes no new global LRC proof claim; its stabilization statements use the exact indicated hypotheses. The arithmetic compression method is related to the Diophantine approximation discussion in S–T §7, but the orbit-count equivalence below is the extension of the archived question.

## 1. The genuine eventual cover-size theorem

For odd prime p>14, put h=(p-1)/2, d=floor(p/14), F_p^±=nonzero residues modulo sign. A danger tile is {±w,±2w,...,±dw}, interpreted in F_p^±. The covering number c(p) is the least number of such tiles covering F_p^±. Equivalently c(p) is the smallest number of distinct folded speeds V for which no r/p time has all distances ≥1/14.

The AP {1,...,13} has real maximum M=1/14: among the 14 phases 0,t,...,13t, two are separated by distance at most 1/14, and at t=1/14 equality holds. At any p-grid with p>14 equality cannot occur, because M_p is a multiple of 1/p. Hence c(p)≤13.

**Compression lemma.** Given any k distinct nonzero folded velocities modulo p, and any integer m≥1 with m^k<p, the signed scalar orbit has a positive, primitive, pairwise distinct integer representative V with

    H(V)=max V ≤ floor((p-1)/m) < p/m.

Proof: partition each residue coordinate [0,p-1] into m consecutive bins of size at most ceil(p/m). The p points a v for a∈F_p occupy m^k boxes. A same-box pair has nonzero scalar difference a-b; each coordinate has integer difference of magnitude ≤ceil(p/m)-1. Nonzero folded distinctness survives scalar multiplication, so fold the differences by sign. Divide their common gcd, a unit mod p since the positive entries are <p. This only lowers the representative height and stays in the scalar orbit.

For any integer V with max V≤H, choose a continuous maximum and round its time to the nearest p-grid point. The minimum-distance function is H-Lipschitz. Thus

    0 ≤ M(V) - M_p(V) ≤ H/(2p) < 1/(2m).

Suppose k≤12, using the 12-speed LRC floor 1/13 (pad any shorter tuple by arbitrary distinct nonzero speeds). Then m=91 gives

    M_p(V) > 1/13 - 1/182 = 1/14

for every p>91^12=322475487413604782665681. In particular no cover of size ≤12 exists. Thus **c(p)=13 for every prime beyond that explicit cutoff**, using the cited smaller-runner theorem only. This is not an assertion that the cutoff is close to optimal, nor that every minimal 13-cover is a tight family.

## 2. The exact orbital sandwich

Let B(H) count primitive sets of 13 distinct positive integers of height ≤H with M(V)≤1/14. This includes tight families and any possible counterexample, deliberately without assuming that 1/14 is a lower bound. Let N_p count signed scalar **unordered** orbits of size-13 folded level-one improper tuples modulo p. These correspond to covers of size 13 (which become minimal in cardinality once the preceding theorem applies).

Use [Giri–Kravitz, The structure of Lonely Runner spectra, Theorem 1.4](https://doi.org/10.1017/S0305004125101497): the spectrum in their distance coordinate 1/2−M has no accumulation from below. Therefore there exists δ>0 such that no 13-speed real M lies in (1/14,1/14+δ). This is the one-sided isolation conclusion, not the withdrawn full accumulation equality. Let m_p be the largest positive integer with m_p^13<p. For all sufficiently large p (1/(2m_p)<δ), we have the exact count inequalities

    B(floor(sqrt((p-1)/2))) ≤ N_p ≤ B(floor((p-1)/m_p)).

**Upper:** compression gives a primitive integer representative for every bad orbit, of height at most floor((p-1)/m_p), whose real maximum is less than 1/14+1/(2m_p). The gap forces M≤1/14. Each representative determines a unique orbit, so the count of orbits cannot exceed the count of these representatives.

**Lower:** any fixed bad real family of height ≤floor(sqrt((p-1)/2)) is nonzero and folded-distinct modulo p and remains improper, since no grid value at p>14 equals 1/14. Distinct primitive integer families within this height cap cannot collapse into one signed scalar orbit. Indeed after matching the coordinates, v_i ≡ c ε_i w_i (mod p) with ε_i=±1. Hence v_i w_j ≡ ε_i ε_j v_j w_i. Each positive product is ≤H²<p/2. A congruent negative pair would have positive sum less than p, impossible. The signs must all agree, and the same-sign congruences give literal ratios v_i/w_i=v_j/w_j. Primitivity then forces identical integer sets.

**Consequences.**
1. If the total number B(∞) is finite then N_p eventually equals it, and the actual lifts of those finitely many families exhaust the level-one orbits. Conversely if N_p is bounded along any unbounded prime sequence then B(∞) must be finite. If B(∞) is infinite, N_p tends to infinity over all primes, not just some subsequence.
2. In particular the proposed eventual AP/GW two-orbit shell is **equivalent** to the real theorem that the only primitive 13-speed families with M≤1/14 are AP and GW. The latter combines LRC14 with full tight-family classification. This is not a corollary of mere eventual minimum cover size 13 or of greedily finding a few witnesses.
3. For fixed finite bad families, their orbit collisions disappear beyond twice the square of their largest height. In this specific two-family case an exact scan at all 181 primes 29≤p≤1152 finds no AP/GW orbit collision (GW has only 12 folded sites at p=29,31,37, so starts as a size-13 cover at p=41). The general injection lemma handles every larger prime. Both real maxima are independently verified as 1/14 by the pair-sum breakpoint evaluator in the replay.

Alternative effective route: the peer [uniform positive-density gap](https://github.com/eliottcassidy2000/each-problem/commit/d90c4204f25f5a6c4be61128c50cd3e3187cb4a5) and [effective saturated relation tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798395630061729) give a complementary argument. If η>0 is an explicit lower bound on the strict safe mass of every strictly good 13-speed family, the peer's [grid discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/992c3c5157f74be841458c16a54f0c8e0e307f0c) bounds the counting error by 4 sum v_i ≤52H. With compression H<p/m, choosing m≥52/η ensures every strictly good representative has a p-grid witness. Thus an effective positive-mass constant would give an explicit upper-sandwich threshold p>m^13 without using the spectral-gap value. Neither proof as recorded here computes a useful numerical η. A numeric η plus a finite classified bad-family bank would yield a fully effective two-orbit onset.

## 3. Three fresh archive connections

* [S193 metagraph verification](https://github.com/eliottcassidy2000/math/commit/7a58866fadb077b928a06bc95aaf8625ebe3953e): the Burnside calculation uses actual stabilizers and cycle types. Here finding one cover (a point count) is very different from counting signed scalar orbits; exact integer lifting prevents treating distinct real families as the same orbit.
* [S541 integer-aliasing Gabor carrier](https://github.com/eliottcassidy2000/math/commit/5834a739723f6e974e603c8aa99abd13767340ac): the physical time-grid alias can hide continuous clearance. The collision-and-rounding argument explicitly limits the alias error after changing representatives. This is not a use of the Gabor frame conjecture.
* [S139 affine-depth and triangular-number correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48127-L48135): distinct word orders produce different depth footprints despite identical letter budgets; the analogous warning is that the fractional cover number cannot encode the actual bad-orbit cardinality.

The peer's saturated relation basis gives a genuine conceptual bridge rather than a new name for the same proof: their compactness method stabilizes relations, while this passage uses a height-constrained representative and literal cross-ratio injection. Supporting searches finite cyclic subgroup (abstract-structures), 91 (numerology), Dirichlet (translations) found no indexed hits.

The next practical target is to reduce the ludicrous 91^12 cutoff or directly certify N_p with a tight-family classifier at small caging primes. The proof does not turn the archive's sampled c(p) into a small-p theorem.

## 4. Exact arithmetic sanity replay

All small checks verify the concrete lemmas; the all-prime claims follow from the proofs, not extrapolation. Results: 22,272 tuple compression checks, 61 bounded-height orbit-injectivity checks, 181 AP/GW prime comparisons.

```python
from math import isqrt,gcd
from fractions import Fraction as F
from itertools import combinations
def primes(a,b):return [p for p in range(a,b+1) if all(p%d for d in range(2,isqrt(p)+1))]
def fold(x,p):
 x%=p;return min(x,p-x)
def canon(V,p):return min(tuple(sorted(fold(a*v,p) for v in V)) for a in range(1,p//2+1))
def M(V):
 return max(F(min(fold(a*v,d) for v in V),d) for d in {x+y for x in V for y in V} for a in range(1,d//2+1))
def root(p,k):
 q=1
 while (q+1)**k<p:q+=1
 return q
ct=low=0
for p in primes(5,43):
 for k in range(1,min(4,p//2)+1):
  m=root(p,k);H=(p-1)//m
  for V in combinations(range(1,p//2+1),k):
   # direct orbit min height verifies cube argument
   assert min(max(fold(a*v,p) for v in V) for a in range(1,p//2+1))<=H
   ct+=1
  h=isqrt((p-1)//2)
  S=[V for V in combinations(range(1,h+1),k) if gcd(*V)==1]
  assert len(set(canon(V,p) for V in S))==len(S)
  low+=len(S)
A=tuple(range(1,14));G=tuple(range(1,12))+(13,24)
assert M(A)==M(G)==F(1,14)
ps=primes(29,1152)
assert all(canon(A,p)!=canon(G,p) for p in ps)
assert [(p,len(set(fold(v,p) for v in G))) for p in ps if len(set(fold(v,p) for v in G))<13]==[(29,12),(31,12),(37,12)]
print('compression',ct,'bounded orbit injectivity',low,'AP/GW primes',len(ps),'cutoff',91**12)

```
