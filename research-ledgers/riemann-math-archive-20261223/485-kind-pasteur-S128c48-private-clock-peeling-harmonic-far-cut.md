# Transfer 485 — the private-clock peel and the harmonic far-element cutoff

Source: [S128c48](https://github.com/eliottcassidy2000/math/commit/11158e94f9b28503a1e7438b2713c95872a55b26), [THM-995](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-995-trapped-cut-excludes-tight-locus.md). Its original title says the equality horn is removed, but its later text correctly leaves the primitive covering equality case conjectural. The archived [THM-724 maintained correction](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-724-single-killer-covering-min-rigidity.md) distinguishes one element >13 times the largest core element from having only one speed ≥13. It also corrects extrapolation of a local binding slope past its horizon. We give two unconditional conditional-on-core-witness estimates, no conjectural prime-13 tightness classification and no proof of unrestricted covering-min. Whenever invoking the 12-speed lower bound M(C)≥1/13 below, we use it as the prior-core theorem stated in the source, rather than asserting a new verification of it.

## 1. The single far element: replace the largest speed by a harmonic mean

Let C contain at least two distinct positive speeds; let H>J be its largest two. Let μ=M(C) be the core maximum. For every positive added speed v, define h=2HJ/(H+J). Then

```
M(C ∪ {v}) ≥ max{ μ v/(v+H), min( μ v/(v+h), v/(2(v+H)) ) }.
```

Proof: fix a maximizing time t0. For 0<τ<μ, write θ_a={at0}, so θ_a∈[μ,1−μ]. The connected core component at threshold τ that contains t0 is exactly (L,R), with

    L=t0−min_a (θ_a−τ)/a,
    R=t0+min_b (1−τ−θ_b)/b.

These formulas use the actual good intervals containing t0 and do not extrapolate an affine maximum germ. If the two extrema are achieved at different named owners a,b, its length W obeys

    W≥(μ−τ)(1/a+1/b)≥2(μ−τ)/h.

If both owners are the same, W=(1−2τ)/a≥(1−2τ)/H. A single added speed's closed bad set is a union of separated teeth of length 2τ/v. To cover this connected open core component, one tooth must contain it. Consequently either case is impossible when τ<min(μv/(v+h),v/(2(v+H))). Letting τ tend up to this threshold proves the second term. Independently the global H-Lipschitz estimate includes an interval of width 2(μ−τ)/H, proving the first term. Neither estimate needs v t0 integral or even near zero.

For the weak LRC(14) goal τ=1/14, μ≥1/13 immediately gives strict M>1/14 as soon as

    v>13 h = 26 HJ/(H+J)  and  v>H/6.

In particular every distinct 12-core with v≥13H (including equality), and even a range strictly below that threshold, clears the weak target without any covering or core-AP rigidity assumption. More generally a hypothetical failure with v>H forces v≤26HJ/(H+J). In terms of v/H=r<13, it forces J/H≥r/(26−r). For example a ratio r=10 forces J/H≥5/8. This is not a proof of the strong 14/183 floor.

The exact same component provides a sharper phase read: if failure happens at this core time then there must be an integer m satisfying

```
|v(L+R)/2 − m| ≤ τ−vW/2 .
```

Conversely this inequality is exactly the condition that the entire named open component is covered by that added speed's closed bad tooth. A negative right side rules out the tooth. This retains the actual shifted center when the two sides have unequal widths.

## 2. An exact shallow-lift theorem for arbitrary divisible cores

Let c≥2, let C=cA be any nonempty core with known time T for normalized A satisfying min_{a∈A}||aT||>τ, where 0<τ<1/4. The c lifted times (T+j)/c, j∈Z/c, keep every core clearance fixed. For each outsider v_i write m_i=c/gcd(c,v_i). At these lifts the outsider phases depend only on j mod m_i.

**One private order peel.** Suppose I is the current set of outsiders, and choose i∈I with

    L=lcm_{j∈I\{i}} m_j,
    k=m_i/gcd(m_i,L)>1.

For any residue j0 mod L solving all other constraints, extending it to residues mod lcm(L,m_i) gives k choices. The v_i phases of these choices form k equally spaced points on the circle: v_i L/c has exact order k. A closed bad arc of length 2τ contains at most floor(2τk)+1 of those points. Since τ<1/4 and k≥2, this is less than k. Thus at least k−floor(2τk)−1 lifts solve the remaining constraint. No assumption about the phases' origins or the common residue choices is made.

Consequently deleting such an outsider is an **exact feasibility equivalence** for the marked normalized core time, not just an implication from a union bound. Reinsert the deleted outsiders in reverse order to construct a witness. The terminal tied-order core R (indices having no private prime-power height over the other surviving orders) is canonical: eligibility is monotone upon removing other indices. Every subset with no eligible deletion survives all legal peels, and the terminal set itself has this property. Therefore the order of peels cannot alter R.

If R has s good residues among L_R=lcm_{i∈R} m_i (empty lcm 1), write k_1,...,k_t for the free multiplicities recorded in any deletion order. Then
```
Pr_{j mod c}(all good) ≥ (s/L_R) ∏_{u=1}^t (k_u−floor(2τ k_u)−1)/k_u .
```
Indeed, starting from s residues, reverse insertion multiplies both the number of options and the modulus by k_u; at each step the stated fraction is guaranteed independent of all previous phases. Remaining unused factors c/lcm_i m_i merely duplicate each witness. This gives strict feasibility iff the terminal residue bank has s>0.

**Consequences.**
1. Any 12-speed core of gcd c>1 plus a speed not divisible by c clears τ=1/14 at a lift of any normalized core time with margin >1/14. In particular using the source's prior M(A)≥1/13, this entire case is strict, without assuming A is an AP or near one. In fact one can retain core clearance up to min(M(A),1/4), taking closed boundary at equality. This extends THM-724's proved special AP shallow case to an arbitrary divisible core.
2. For any ≤12 distinct core speeds, if all outside orders peel away, the same source premise guarantees a strict 1/14 witness for the whole packet. For fewer than 12, pad the normalized core to 12 distinct positive speeds before applying that premise. The peel does not need more margin as more outsiders are added.
3. If each outsider order is squarefree with exactly two prime factors, view it as an edge of a multigraph on primes. The peel is precisely leaf-edge deletion; the tied residual is the graph's 2-core. Thus a forest of orders always lifts, with an explicit density product. A triangle of orders 6,10,15 has no peel; the path orders 6,10,35,77 have complete peel. In arbitrary prime powers an order can disappear when it owns a unique maximum valuation even if the prime appears in every other order at lower height. The graph statement alone would miss this.

The result is a finite local transport at a given core time. The tied residual may be genuinely empty of good phases (e.g., at c=2 two outsiders with opposite bad parity). It is not an unrestricted LRC or a prime-13 tightness theorem. In particular general primitive near-dilations need not have any exact common divisor core, and the compact multi-killer case remains open.

## 3. Exact replay

1,476 one-fast exact pair-sum maximum checks on 2–4 speed cores from 1..9 and adding the next six speeds, 1,320 improvements over the plain global Lipschitz lower bound. 6,000 exact rational lifted packet checks using c≤120, ≤8 outsiders and several τ<1/4; 1,236 empty terminal cores, 4,764 nonempty; 1,562 with actual deletion. Both extremal deletion orders agreed; strict feasibility and the multiplicative count bound were checked against every lift.

## 4. Cross-repo archive lenses and peer connection

* [Cross-field A000568 dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md) from [AS-C09](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md): an address is not an integer trajectory. Here the actual lift is explicitly (T+j)/c, rather than an abstract residue substitution. Can a leaf of the marked tournament action likewise be repaired on a fiber without changing old edges?
* [Period-14 parity-Hasse jet obstruction](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md) from [numerology/14](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md) warns that a single residue clock forgets magnitudes. The first theorem uses actual two largest speed magnitudes; the second uses exact common-divisor lift periods. Neither substitute suffices for the other.
* [64-row empty-direction closure](https://github.com/eliottcassidy2000/math/blob/e729d6a0dd6f135fdc69d14a5148b1c7b52b54f5/research/additive_seam_exact_64_empty_direction_closure.md) from the [A203069 translation](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) keeps literal marks under an available translation. Here the translation L preserves every remaining phase; can a comparable direction test isolate the cyclic tied core?
* The [peer's partial harmonic-cap identity](https://github.com/eliottcassidy2000/each-problem/commit/cff7f24e7e446c9cd9c06f0b988f2633b1f0d8ec) explicitly counts remaining legal capacities before charging overlaps. The product bound is an exact capacity analogue when each newly inserted role owns a free cyclic direction. The Erdős menu geometry is not asserted to have this private-direction property.

Next: examine the tied-order core of size three, especially cycles 6,10,15, where pairwise gcd dependencies remain but the free prime components give a small joint CSP. No universal closure yet.

## Python replay

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
from random import Random
rng=Random(485)
def norm(x):return min(x%1,(-x)%1)
def exact(V):
    Q={a+b for a in V for b in V}
    return max(F(min(min((v*j)%q,(-v*j)%q) for v in V),q) for q in Q for j in range(q))
def bound(C,v):
    H,J=sorted(C)[-1],sorted(C)[-2]
    mu=exact(C)
    h=F(2*H*J,H+J)
    return max(mu*v/(v+H), min(mu*v/(v+h),F(v,2*(v+H))))
# The first term (ordinary Lipschitz bound) also holds for arbitrary phase:
# walk toward the nearest half-integer, or stay when already above its target.
n=0;improved=0
for k in (2,3,4):
 for C in combinations(range(1,10),k):
  mu=exact(C); H=max(C)
  for v in range(H+1,H+7):
   B=bound(C,v)
   assert exact(C+(v,))>=B,(C,v,B)
   improved+=B>mu*v/(v+H)
   n+=1
print('one-fast exact checks / improved',n,improved)
def peel(ms,reverse=False):
    keep=list(range(len(ms))); gone=[]
    while 1:
        ok=[]
        for i in keep:
            L=lcm(*(ms[j] for j in keep if j!=i))
            k=ms[i]//gcd(ms[i],L)
            if k>1:ok.append((i,k))
        if not ok:return keep,gone
        i,k=ok[-1 if reverse else 0];keep.remove(i);gone.append((i,k))
n=0;empty=0;nonempty=0;strong=0
for trial in range(6000):
 c=rng.randrange(2,121)
 vs=[rng.randrange(1,4*c) for _ in range(rng.randrange(1,9))]
 # drop core multiples: the lift calculation concerns outsiders.
 vs=[v for v in vs if v%c]
 ms=[c//gcd(c,v) for v in vs]
 T=F(rng.randrange(0,31),31)
 tau=rng.choice([F(1,14),F(1,9),F(1,5),F(3,13)])
 # T is the time in the normalized core: lift (T+j)/c
 def ok(j,ids):
    return all(norm(F(vs[i],c)*(T+j))>tau for i in ids)
 R,gone=peel(ms)
 R2,_=peel(ms,True)
 assert R==R2
 L=lcm(*(ms[i] for i in R))
 old=sum(ok(j,R) for j in range(L))
 full=sum(ok(j,range(len(ms))) for j in range(c))
 lower=F(old,L)
 for i,k in reversed(gone):
    new=k-(2*tau*k).__floor__()-1
    assert new>0
    lower*=F(new,k)
 assert (old>0)==(full>0)
 assert F(full,c)>=lower
 if not R:empty+=1
 else:nonempty+=1
 strong+=bool(gone)
 n+=1
print('peel checks / empty / nonempty / used',n,empty,nonempty,strong)
# A deterministic three-outsider squarefree cycle, and a path:
for ms in [(6,10,15),(6,10,21),(4,8,12,24),(6,10,35,77)]:
 print('orders',ms,'peel',peel(ms))

```
