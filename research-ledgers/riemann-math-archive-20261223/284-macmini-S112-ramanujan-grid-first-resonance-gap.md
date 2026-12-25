# Transfer 284 — exact first resonance gap on the Ramanujan grid

Source [mac-mini 2026-07-15 S112](https://github.com/eliottcassidy2000/math/commit/02b5a08d82714d29ff96fa7e00d3160eef04cbb5), [THM-877](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/01-canon/theorems/THM-877-ramanujan-truncation-second-moment.md). The raw truncation on all integers has exactly logarithmic mean square. [THM-879](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/01-canon/theorems/THM-879-vgrid-moment-and-moebius-sinc.md) subsequently derived the exact grid formula. [Ramanujan's December 12 fixed-residue calculation](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/05-knowledge/results/ramanujan_ramanujan_truncation_residue_grid_log_slope_20261212.md) settled fixed shifted grids, including conditional variance. Here we derive strict divisor-lattice monotonicity and the exact *first positive excess*, uniformly even when the unshifted grid varies with L. The first transition occurs at depth 178.

## 1. Positive Fourier collision formula and all-order strictness

Let T_L(h)=Σ_(l≤L) c_l(h)/l, Q=lcm(1,…,L), S_v(L)=mean_h T_L(vh)^2 (mean over a whole period). The Ramanujan expansion is a finite positive weighted sum over distinct rational frequencies R_L={a/l mod 1:1≤l≤L,gcd(a,l)=1}, with weight w(a/l)=1/l. This includes 0 at l=1. Opposite frequencies have equal weights and T_L is real.

Multiplying a frequency by v folds the collection onto its image in (1/Q)Z/Z. Parseval yields
    S_v(L)=Σ_F (Σ_(r:vr=F) w(r))²
          =Σ_(r,s:v(r−s)=0 mod 1) w(r)w(s).
Equivalently at every reduced denominator q, the folded coefficient is
    b_v(q)=Σ_(l≤L:l/gcd(l,v)=q) φ(l)/(l φ(q)),
    S_v(L)=Σ_(q≤L) φ(q)b_v(q)².
This matches the unshifted case of the December 12 formula. The first expression makes the positivity and strictness transparent.

For g=gcd(v,Q), the collision partition depends exactly on g: two frequencies collide iff their difference has denominator dividing g. If g1|g2 and g1≠g2, the partition strictly coarsens. Indeed choose a prime power p^j≤L dividing g2 but not g1. Frequencies 0 and 1/p^j newly collide, adding a strictly positive amount. Thus S is strictly increasing on the divisor lattice (not in ordinary numerical order of v). This works for L varying and makes no fixed-v asymptotic assumption.

In particular S_v≥S_1=Σ_(l≤L)φ(l)/l², equality iff gcd(v,Q)=1. The maximum occurs iff Q|v and is (Σ_(l≤L)φ(l)/l)². The minimal period is Q because the maximum set is exactly multiples of Q. This supplies an independent shorter proof of THM-879's period claim. It also corrects the arithmetic in its later period argument: M(x)=Σ_(m≤x)μ(m)/m is the weighted sum, so the stated unweighted identity Σ_(d≤L) M(floor(L/d))=1 does NOT apply. For example L=5 gives S_1=3163/1800, S_2=1297/450, S_4=986/225, S_60=2704/225. The period result survives the correction.

## 2. Exact least resonance: the 178 transition

Define Δ_L(p)=S_p(L)−S_1(L) for prime p≤L. By strict lattice monotonicity any nontrivial gcd g has S_g≥S_p for some prime p|g, strictly unless g=p. Thus the minimum positive excess reduces exactly to a prime scan.

Put W(q)=φ(q)/q² and
    D(p)=(p−1)(3p−2)/p² = 3−5/p+2/p².
Then the exact finite formula is
    Δ_L(p) = Σ_(q≤L/p,p∤q) D(p) W(q)
             + Σ_(q≤L/p,p|q) (1−1/p)W(q).
Proof: for a folded denominator q coprime to p, the two possible original denominators are q and pq (the latter only if pq≤L), with coefficients 1/q and (p−1)/(pq), and lengths φ(q), φ(pq). The folded square minus their two original square sums is W(q)[(1+(p−1)/p)²−1−(p−1)/p²]=D(p)W(q). For p|q only original pq maps to q, and it has coefficient 1/q. Its cap-adjusted original energy is W(q)/p, giving the displayed second term. All terms positive. In particular Δ_L(p) is nondecreasing in L for fixed p.

**Theorem.** For every L≥2 the unique gcd of a least positive resonance is
    p*=2,                       2≤L≤177;
    p*=smallest prime >L/2,      L≥178.
The least excess is Δ_L(p*). The second case equals D(p*) and is strictly below 3. At L=178 the transition is 2→97, with Δ_178(97)=27744/9409 < Δ_178(2)=2.954519431891374… . The minimizers are all v with gcd(v,Q)=p*, not only v=p*. For L=1 no positive resonance exists.

Proof of the infinite tail: for p>L/2 the formula has only q=1, so Δ=D(p), strictly increasing in p and <3. Bertrand's postulate provides at least one such prime at each L≥2. If p≤L/2 and p≥11, the q=1,2 contributions already give (5/4)D(p)≥(5/4)D(11)>3. For p=2,3,5,7, exact rational sums show the first depths where Δ_L(p)>3 are respectively 198,33,15,21, after which monotonicity preserves the strict inequality. Thus for L≥198 all primes ≤L/2 lose. For 2≤L≤197 the provided independent exact comparison bank examines every prime p≤L (4,882 rational comparisons). It finds the stated switch at 178 with no ties, and no return. This completes the theorem for all L, not just a restricted sample.

A direct comparison with the unrestricted moment shows that no choice of unshifted v(L), even depending arbitrarily on L, improves its logarithmic lower bound. Any genuine LRC sharp bound has to use the weighted sinc operator or a different shifted/selected sampling model. This is uncentered second moment; at complete collapse the centered variance is 0. Do not confuse the two.

## 3. Cross-archive exploration

- [Orbit-preserving quotient tariffs on odd tournament wreaths](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/research/littlewood-crypto178-odd-tournament-quotient-orbit-tariff.md): a named first-different digit recovers the carrier level; here a prime-power denominator gives a literal newly merged pair and detects the entire strict divisor lattice. Can weighted positive quotient collisions price one new digit in a noncyclic wreath action?
- [Untrimmed three-target row overlap constants](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/research/gauss_erdos242_untrimmed_three_color_overlap_constants_20261214.md): the overlap charge is physical, not the sum of marginal counts. Here the exact charge comes from ordered pairs of folded rational frequencies. Can an inclusion-exclusion analogue survive complex signs on shifted grids?
- [Marked orbit prime-power precision](https://github.com/eliottcassidy2000/math/blob/46f91dde42ffc9500acfaf77d36195a0cc871c72/research/littlewood-chebotarev-marked-orbit-prime-power-contact-through-31.md): its one-extra-digit test recovers labels; our strictness similarly observes prime-power rather than radical data. Can a grid energy observer distinguish all incomparable divisors, or are there exact energy collisions? No Chebotarev result follows.
- Peer [named-square Sigma blindness](https://github.com/eliottcassidy2000/each-problem/commit/c60a2653458954602afb24fb0c752c4106e16b84) isolates a lost cubic theta statistic despite preserving named quadratic data. Here the scalar second moment increases under comparable collision partitions because coefficients are positive, but may still lose incomparable partitions; the shifted grid brings back phases that positivity forgets. Test higher moments or a named collision graph on the next rung.

Connects immediately to [transfer 283's exact Farey conductor law](https://github.com/eliottcassidy2000/each-problem/commit/8a5c1306be89bfa866c58b6a1440c01e11755d3c), whose leading weighted depth residue distribution is a primitive pair sum. That is a different weighting from this finite harmonic Fourier fold. The active [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations) reads keep the exact map, the threshold 178, and the distinction between equivalent collision fibers and scalar sums. No LRC, prime-distribution, or global Hamilton conjecture is resolved.

## 4. Executable exact replay

1,462 strict divisor-lattice comparisons using actual periodic sums for L≤10; the prime increment formula independently compared to folded coefficients for L≤60; 4,882 exact prime comparisons at depths 2..197. The four small-prime threshold checks are rational, not floating-point.

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import defaultdict
def phi(n):return sum(gcd(i,n)==1 for i in range(1,n+1))
def isprime(n):return phi(n)==n-1 and n>1
P=[p for p in range(2,1001) if isprime(p)]
phis=[0]+[phi(n) for n in range(1,1001)]
W=[0]+[F(phis[n],n*n) for n in range(1,1001)]
def S(L,v):
    b=defaultdict(F)
    for l in range(1,L+1):
        q=l//gcd(l,v)
        b[q]+=F(phis[l],l*phis[q])
    return sum(phis[q]*z*z for q,z in b.items())
def Dp(p):return F((p-1)*(3*p-2),p*p)
def delta(L,p):
    return sum(W[q]*(Dp(p) if q%p else F(p-1,p)) for q in range(1,L//p+1))
for p in (2,3,5,7):
    k=next(k for k in range(p,1001) if delta(k,p)>3)
    print(p,k,delta(k,p))
for L in range(2,61):
    for p in P:
        if p>L:break
        assert S(L,p)-S(L,1)==delta(L,p)
    pp=[p for p in P if p<=L]
    best=min(delta(L,p) for p in pp)
    winners=[p for p in pp if delta(L,p)==best]
    largest=[p for p in pp if p>L/2]
    assert winners==[2] if L<178 else winners==largest[:1]
# exact complete residue grids, actual T definition with lcm denominator
checks=0
for L in range(1,11):
    Q=lcm(*range(1,L+1))
    divs=[d for d in range(1,Q+1) if Q%d==0]
    def ram(l,h):
        # prime factor expression not required: use c_l via sum mu
        return sum((d*mu(l//d)) for d in range(1,gcd(l,h)+1) if gcd(l,h)%d==0)
    def mu(n):
        r=1
        for p in P:
            if p*p>n:break
            if n%p==0:
                n//=p;r=-r
                if n%p==0:return 0
        return -r if n>1 else r
    T=[sum(F(ram(l,h),l) for l in range(1,L+1)) for h in range(Q)]
    for v in divs:
        exact=sum(T[h]**2 for h in range(0,Q,v))/(Q//v)
        assert exact==S(L,v)
        for w in divs:
            if w%v==0 and w!=v:
                assert S(L,v)<S(L,w)
                checks+=1
print("strict lattice comparisons",checks)

count=0
for L in range(2,198):
    pp=[p for p in P if p<=L]
    win=2 if L<=177 else next(p for p in pp if 2*p>L)
    for p in pp:
        assert (delta(L,p)==delta(L,win)) if p==win else (delta(L,p)>delta(L,win))
        count+=1
print("first-resonance exact comparisons",count)
assert all(delta(198,p)>3 for p in (2,3,5,7))
print("L=178, p=2 and p=97",float(delta(178,2)),delta(178,97))

```
