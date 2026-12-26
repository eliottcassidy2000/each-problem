# Transfer 482 — exact overlap core and sharp coupled reciprocal-orbit law

Source [kind-pasteur S128c45 / THM-973](https://github.com/eliottcassidy2000/math/commit/11df36863ff72b8c550db67ce3393f7611ae4842) (frozen index 4046). The archive recognizes that inner/outer near-pole residues share the parameter k, so multiplication of their averages is invalid except for coprime periods (or a separate argument). Its reported Lean result is the general *unpunctured* odd folded identity. The new result supplies an exact replacement for independence, valid at arbitrary finite rank, and obtains the actual sharp maximal pair correlation. The earlier [direct packing tail](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd) remains the independent untruncated T_s proof; averaging a complete coupled orbit does not by itself price every partial near-pole slice. No new Lean replay.

## 1. Generalized CRT: eliminate only the unshared parts of the periods

Let m_i≥1 be arbitrary integer periods, i=1,...,h. Let u_i be units modulo m_i, c_i arbitrary shifts, w_i any functions on Z/m_i, and put

    L=lcm_i m_i,
    d_i=lcm_(j≠i) gcd(m_i,m_j) (empty lcm = 1),
    D=lcm_i d_i = lcm_(i<j) gcd(m_i,m_j).

Define the physical fiber sum A_i(r)=Σ_{x≡r mod d_i} w_i(x), x in Z/m_i. Then the exact h-orbit identity is

    Σ_(t mod L) ∏_i w_i(u_i t+c_i)
       = Σ_(t mod D) ∏_i A_i(u_i t+c_i mod d_i).             (1)

The overlap core is D; the individual clocks do **not** become independent unless D=1. Proof: prime by prime the exponent in D is the second-largest among the m_i valuations (zero if none is shared); consequently gcd(m_i,D)=d_i and L/D=∏ (m_i/d_i). Fix t_0 mod D. Each t over this residue gives a tuple x_i=u_i t+c_i mod m_i with the specified d_i residues. Conversely any such tuple satisfies the pairwise CRT compatibility for u_i^(-1)(x_i−c_i), since gcd(m_i,m_j) divides both d_i and d_j. The tuple has a unique global t mod L, and that t is t_0 mod D because its congruences agree on every d_i. Thus entire Cartesian products of the fibers lift, proving (1). The identity handles affine shifts; if a slope is not a unit on its original modulus, reduce to its actual period first.

In the unshifted near-pole application let original modulus b_i and slope κ_i have e_i=gcd(b_i,κ_i), m_i=b_i/e_i. The punctured reciprocal of the original least residue is e_i^(-1) w_{m_i}(u_i t), where u_i=κ_i/e_i and

    w_m(0)=0;     w_m(x)=1/min(x,m−x), 1≤x<m.

The unpunctured function used for lavSum is different at zero. If e_i>1 and there is an extra shift not divisible by e_i, absorb the literal coset weight into w_i instead of asserting that it rescales the symmetric model. Formula (1) still applies.

## 2. Sharp maximum for the coupled pair (including affine phases)

For m,n≥2 set d=gcd(m,n), A(r)=Σ_{x≡r mod d} w_m(x) and B(r)=Σ_{y≡r mod d} w_n(y). After changing the common parameter by a unit modulo the overlap d, the pair sum over a full period L=mn/d is

    S(λ,δ)=Σ_(r mod d) A(r) B(λ r+δ),    λ a unit modulo d.

If d=1 this is exactly the independent product of full marginal sums. If d≥2, the maximum over λ AND δ is

    S_max = Σ_(r mod d) A(r) B(r),                       (2)

and equality holds exactly when δ=0 and λ=±1 mod d (these collapse when d=2). Thus perfect alignment of named nearest residues is the extremal coupling; the shared denominator alone does not give that extremal mass.

Proof of strict order. Write m=dM and t=r/d, 0<t≤1/2. If M=2h is even, then

    d A(r)=Σ_(j=0)^(h−1) [1/(j+t)+1/(j+1−t)].

If M=2h+1 is odd, add 1/(h+t) to the same sum. Each paired term decreases strictly as t increases to 1/2, and the additional term does too. At r=0 the punctured sum is 2H_(h−1)+1/h for even M and 2H_h for odd M, divided by d (M=1 has zero). This is strictly below the t=1/2 value, by comparing each positive reciprocal at a half-integer with its corresponding integer. So the common ordering, irrespective of m, is class 0 smallest, then maximal-distance classes, up through r=±1 largest. Other than the reflection pairs all levels are strict. Rearrangement gives (2) and equality requires preserving every tied level. In particular preserving the unique minimum forces δ=0; preserving the two largest (or singleton if d=2) forces λ=±1. Either choice indeed preserves every level.

## 3. Quantitative size and a partial-window caution

Let h_m=Σ_x w_m(x)=2H_floor((m−1)/2)+1_(2|m) 2/m. For d≥2, write C_m=3H_floor((m/d)/2)/d. The same fiber formula gives, uniformly in r,

    w_d(r) ≤ A(r) ≤ w_d(r)+C_m.

For r≠0 isolate the nearest 1/r term, bound the remaining j+t terms by 1/j and the j+1−t terms by 2/(j+1); r=0 is immediate. Therefore a literal explicit maximal average bound is

    S_max/L ≤ (d/(mn))[ Σ_r w_d(r)^2 + (C_m+C_n)h_d + d C_m C_n ].

In particular using Σ_r w_d(r)^2<π²/3 and C_m≤3h_m/d,

    max(d,h_m h_n)/(mn) ≤ S_max/L ≤ [π² d/3 +15 h_m h_n]/(mn).

The lower bound follows both from the coincident nearest-residue terms (sum ≥1) and the same-order Chebyshev inequality S_max≥h_m h_n/d. Thus the maximal coupled average has sharp order (d+log(m)log(n))/(mn) for d≥2, with a separate exact factorization when d=1. With m=dM,n=dN, fixed M,N and d→∞, the first displayed fiber bound gives S_max→π²/3, so the average is asymptotic to π²/(3dMN). For m=n=d odd, the exact inflation over the independent average is

    d·(2 Σ_{j=1}^{(d−1)/2}1/j²)/(2H_((d−1)/2))²
      ~ π² d/(12(log d)²).

It grows without bound, not a uniform factor or a spare logarithm. For example the enhancement is ~1.82777 at d=19 and ~2.22483 at 31.

For any contiguous N-term interval of the same periodic nonnegative product, the sum is at most ceil(N/L) S_max, not necessarily N/L·S_max. In the far weighted regime, starting at integer T≥1, split the tail into L-term blocks to get

    Σ_(t≥T) w_m(u t+c) w_n(v t+d0)/t²
      ≤ S_max [T^(-2)+1/(L T)].

The boundary term cannot in general be dropped; aligned nearest residues may occur immediately. With weight 1/t the analogous finite sum over T≤t≤U costs the boundary S_max/T plus a logarithmic term S_max/L·log(1+(U−T)/T), not a convergent infinite sum. This is a concrete replacement for unmarked averaging in a near-pole proof and identifies the remaining role of the dissociation support restriction.

## 4. More than two clocks

If all pairwise gcds equal a common d, the overlap core in (1) is exactly d and the m_i/d are pairwise coprime. For punctured reciprocal weights, the maximum over units and affine translations is the aligned product Σ_r∏_i A_i(r), by the common strict ordering established above. Layer-cake proof: for each vector of nonnegative level thresholds, the intersection of the selected upper level sets has size at most the smallest cardinality; common ordering attains that bound simultaneously. Integrate. For d≥2 equality forces the shifted overlap coordinates to agree up to reflection relative to any one chosen orbit, by the strict minimum/maximum levels (if d=2, the uniquely ordered two classes suffice). For general unequal pairwise gcds do not claim the same simple extremum: formula (1) supplies an exact smaller arithmetic model first. Its dimension is the shared period core, not the whole product of periods.

## Rational replay

435 modulus pairs through 30, 866 exact phase-alignment full-period comparisons; 1350 general overlap-core checks including noncoprime three- and four-clock systems with offsets. There is no numerical fit in the proof.

```python
from fractions import Fraction as F
from math import gcd,lcm,prod
from itertools import combinations_with_replacement
def w(m,x):
 x%=m;return F(1,min(x,m-x)) if x else F(0)
def fibers(m,d):
 A=[F(0)]*d
 for x in range(m):A[x%d]+=w(m,x)
 return A
N=0;M=0
for m in range(2,31):
 for n in range(m,31):
  d=gcd(m,n);A=fibers(m,d);B=fibers(n,d);L=lcm(m,n)
  for r in range(1,d//2+1):
   assert A[0]<A[r] and B[0]<B[r]
   if r>1:assert A[r-1]>A[r] and B[r-1]>B[r]
  best=sum(x*y for x,y in zip(A,B))
  for lam in range(d):
   if gcd(lam,d)!=1:continue
   z=sum(A[r]*B[(lam*r)%d] for r in range(d))
   assert z<=best
   assert (z==best)==(lam%d in {1%d,(-1)%d})
   v=next(x for x in range(n) if gcd(x,n)==1 and x%d==lam)
   assert sum(w(m,k)*w(n,v*k) for k in range(L))==z
   N+=1
  M+=1
assert (M,N)==(435,866)
checks=0
for k in (3,4):
 for ms in combinations_with_replacement(range(2,10),k):
  ds=[lcm(*(gcd(m,n) for j,n in enumerate(ms) if j!=i)) for i,m in enumerate(ms)]
  D=lcm(*ds);L=lcm(*ms)
  assert L==D*prod(m//d for m,d in zip(ms,ds))
  As=[fibers(m,d) for m,d in zip(ms,ds)]
  for mode in (0,1,2):
   us=[next(v for v in range((mode+i)%m or 1,m+1) if gcd(v,m)==1) for i,m in enumerate(ms)]
   cs=[(mode+i*i)%m for i,m in enumerate(ms)]
   a=sum(prod(w(m,u*t+c) for m,u,c in zip(ms,us,cs)) for t in range(L))
   b=sum(prod(A[(u*t+c)%d] for A,u,c,d in zip(As,us,cs,ds)) for t in range(D))
   assert a==b;checks+=1
assert checks==1350
```

## Three fresh archive lenses and one shared result

- [Prime-quartet repunit columns](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md), through [CRT columns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/repunit-crt-columns/archive-notes.md): separately records order, residue and exponent class. Can the second-highest-valuation overlap core give a smaller simultaneous row test without forgetting the CRT lift? Exact link is conditioning on the common period, not on equal numerals.
- [Six-factorization mod-19 hexagon](https://github.com/eliottcassidy2000/math/blob/0a904c7c690f5c37c0b299075a3774dffa55cd8b/05-knowledge/results/six_factorizations_incidence_hexagon_19_20261208.md), via [19's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/19/README.md): retains a signed return. Could a marked phase permutation distinguish the two extremal alignments from the next-best coupling? Here 19 is simply a useful finite extremal replay, not a proof of a hexagon correspondence.
- [Smaller positive Frobenius registers](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md) distinguish a shared regular character from independently sampled orbits. The overlap core is a precise finite analogue of retaining the shared label before summing conditional factors; no RH implication.
- The peer's [sharp partial CRT depth](https://github.com/eliottcassidy2000/each-problem/commit/d35c9f096bc0248d811c865c8e3a8fd11a6db50a) preserves shallow multiplicative clocks in the Collatz numerator bank, and the [fixed-time joint numerator test](https://github.com/eliottcassidy2000/each-problem/commit/9bb465fa96c03208f88dcfac33435ea1b434755d) exploits actual independent switches rather than declaring CRT projections independent. Here the rank-free additive model gives the complementary exact contraction; higher correlations have a shared-period price. It proves neither generic cycle exclusion nor unrestricted LRC/Erdős151.

The [six-small covering cutoff 7923](https://github.com/eliottcassidy2000/each-problem/commit/3dddedd5ea4a6f9ef5f98b975aa605ac20e7e9c7) remains the physical frontier; this session audits the separate coupled-orbit analytic branch, not an unexecuted lower-height speed census.
