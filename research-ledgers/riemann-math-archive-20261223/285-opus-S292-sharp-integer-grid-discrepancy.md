# Transfer 285 — a sharp integer-range envelope improves THM-755's Fourier band

Source [opus 2026-07-15 S292 checkpoint](https://github.com/eliottcassidy2000/math/commit/0423052d16f55b43e9bb57ebecd4bb65b9a5e216), [THM-755](https://github.com/eliottcassidy2000/math/blob/2b8f600f26ab0be911ed5b6c53600438a15c4d77/01-canon/theorems/THM-755-capped-envelope-H-band.md). The source checkpoint proposed formalizing the capped Fourier envelope; the current theorem file documents the later Lean completion, which is credited, not rerun here. We replace the analytic cap for the geometric discrepancy by an optimal exact integer-range bound and improve the per-core H cutoff. This is a paper proof plus exact Python replay, not a new Lean formalization.

## 1. The optimal envelope for a union of arcs

Let G⊂R/Z be a union of at most r arcs of measure A (0<A<1), v a positive integer, d=min(r,v), x=vA. Set
    K(t)=Σ_(j=0)^(v−1) 1_G((t+j)/v),  0≤t<1.
Then E K=x, and Parseval (or the exact grid mean identity from THM-755) gives
    disc_v = Σ_(l≠0)|ĝ(lv)|² = Var(K)/v².
Indeed the averaging map selects multiples of v, with frequencies rescaled by v. Each component of length a_i contributes floor(v a_i) plus the indicator of one arc of length {v a_i} on the folded circle. To verify, count the integers in a translated interval of length v a_i. A component crossing the circle cut is handled by lifting endpoints to one directed interval; changing the cut only rotates the folded coordinate. Endpoints are null sets. Thus range(K) has span at most r and lies in [0,v]. Its integer support fits inside [k,k+d] for some integer k∈[0,v−d]. Necessarily k≤x≤k+d.

For any random variable Y in [k,k+d], (Y−k)(k+d−Y)≥0 implies Var(Y)≤(E Y−k)(k+d−E Y), with equality iff Y takes only the two endpoints. It follows:

    disc_v ≤ (1/v²) max_(k integer, 0≤k≤v−d, k≤x≤k+d)
                         (x−k)(k+d−x).                   (E)

The optimal k is the permitted integer nearest x−d/2. This is not merely an upper bound: it is **sharp for every A,r,v** over sets with at most r components. Choose a maximizing k and integers k_i≥0 with sum k across d components. Put p=(x−k)/d. In successive blocks of k_i+1 cells of width 1/v, put an arc starting at the first cell's grid point and of length (k_i+p)/v. There is space because k+d≤v. All residual arcs coincide with [0,p) in folded coordinates. Thus K=k+d·1_[0,p), with mean x and exact variance (x−k)(k+d−x). If p=0 or 1, degenerate empty arcs are dropped or adjacent arcs joined; still at most r components. For r≤v and 0<p<1, all r components are nonempty and separated. No independence or random placement assumption is used.

For earlier Fourier estimates c_m≤A and c_m≤r/(π m), both remain valid. The new envelope exploits the *integer* support relation shared across frequencies, rather than summing their independent caps.

## 2. Exact improved (H) boundary

Since the range interval length is at most r, (E) implies, for x=vA,
    disc_v ≤ rA/v−A²      if x≤r/2,
    disc_v ≤ r²/(4v²)    if x≥r/2.
For the first branch, maximize the parabola over k≥0; it is decreasing when x≤r/2. Alternatively use width d≤r and obtain an even better estimate when r>v. For the second branch the product is ≤r²/4. Therefore

    v > r/(7A)  ⇒ disc_v < 6A².

This improves archived r/(π A) by factor 7/π ≈2.23, replacing it with an exact rational boundary. It is **sharp as a universal H criterion** in terms of A and r: when r≤v and A=r/(7v), choose r arcs of length 1/(7v) at separate grid origins. Then K=r with probability 1/7 and 0 otherwise, so disc=6A². This is also the exact physical obstruction behind the old single-tooth witness: intervals of that length can occupy the same bad phase. The existing witness criterion (THM-752) already exploits this geometric length scale; the new statement proves that the H *variance* itself admits the sharp universal cutoff, plus the exact rounding envelope (E).

Do not infer the stronger cutoff for a nonspecific signed or complex sum; the nonnegative integer count is crucial.

## 3. A second, length-aware envelope (no contact placement needed)

Let p_i={v a_i} be the fractional residual lengths. Write residual indicators for arcs J_i in the folded circle. Their pair covariance is |J_i∩J_j|−p_i p_j ≤ min(p_i,p_j)−p_i p_j. Therefore

    disc_v ≤ [Σ_(i,j) min(p_i,p_j) − (Σ_i p_i)²]/v².     (L)

Sorting p_1≤...≤p_r, the first sum is Σ_i (2(r−i)+1)p_i, so the bound costs a sort and rational arithmetic. Equality holds whenever all residual arcs are nested up to null sets. More specifically, the construction with starts at grid points realizes nested residuals for fixed lengths if Σ_i ceil(v a_i)≤v; components with integral lengths can touch others, which is harmless for an at-most-r bound. Thus (L) is an exact sharp placement bound in this feasible regime. For general fixed positions actual pair overlap can be much less. The best cheap certificate is min(E,L).

## 4. Exact 91-core replay (scope: 12-of-14 interval cores)

Take the 91 distinct 12-subsets of {1,...,14}, each G the exact 1/14-safe set. Define the old test bank strictly as max(core)<v≤floor(r/(π A)); using a rational enclosure of π yields 3,943 pairs. This differs from the archive's ceil-based 4,032 count, so keep the denominators explicit. The new H envelope reduces the remaining pairs to 1,118, a reduction of 71.65%. The extra residual-length test reduces to 482; direct exact folded overlap finds 21 genuine H failures in that bank, matching the old residual count. The maximal per-core numbers after the three tests are 60,45,10. This does not say the 21 are runner counterexamples, since H is sufficient only.

Examples:
- P={1,...,12}: A=6617/194040, r=12, new edge 332640/6617≈50.27 vs old 112. Integer-range residual v=13..50; length-only residual 13..37; true H fails exactly v=13,26.
- P={1,...,11,13}: A=426/35035, r=4, new edge 10010/213≈46.9953 vs old ≈104.7. Length-only residual 14..38, actual failures 14,15,16,18,24,30,36.
- P={2,...,12,14}: A=16517/194040, r=14, new edge 388080/16517≈23.50 vs old ≈52.35. Length-only bound certifies every v>14 (including all 9 possible residual steps). No spectral summation or contact sweep is needed.
- Archived spread core with r=278 and A≈0.13743 has new approximate edge ≈289 instead of 644. The exact core coordinates are not needed for the universal theorem, and this approximate comparison is not a new census of that core.

The 6,240 equality constructions below uniformly span r=1..8, v=1..20, A=m/40, m=1..39; 3,000 further random rational arc families all respect both bounds. The finite core scan uses literal folded interval sweeps, not estimates of individual Fourier terms.

## 5. Cross-archive lenses and peer connection

- [Heraclitus adjacent-edit chord variance and arc covariance](https://github.com/eliottcassidy2000/math/blob/2b8f600f26ab0be911ed5b6c53600438a15c4d77/05-knowledge/results/heraclitus_adjacent_edit_sine_variance_constant_and_arc_covariance_20261211.md): both compute genuine arc covariance; the determinantal process has a logarithmic circle correction, whereas our residual count has a sharp Bernoulli range because correlations can be maximally nested. Can a fixed tournament-shore constraint forbid the nested equality configuration?
- [Rule 30 clock-fibre Fourier shells](https://github.com/eliottcassidy2000/math/blob/2b8f600f26ab0be911ed5b6c53600438a15c4d77/05-knowledge/results/cauchy_rule30_clock_fibre_fourier_shells_20261211.md): the total shell energy forgets individual phase decay; here physical grid variance is exactly one such grouped energy. Could a dyadic shell retain an integer-range bound after a triangular coordinate change? No Rule 30 prize result is claimed.
- [Erdős 25 interval-deletion two-regime variance dimension](https://github.com/eliottcassidy2000/math/blob/2b8f600f26ab0be911ed5b6c53600438a15c4d77/research/cauchy-erdos25-interval-deletion-two-regime-variance-dimension.md): geometric interval structure matters beyond occupancy densities. Here the bound is attained by aligned arcs; an independent CRT process has different covariance constraints. Can the exact folded support limit furnish a finite-height bound for a marked deletion pattern?
- Peer [sharp second diamond minimum via compressed finite cores](https://github.com/eliottcassidy2000/each-problem/commit/e41326f3feedd0570b5ca376b67ff383f5584c1e) derives a tight geometric tariff and only then scans the residual finite cores. Our integer-range extremizer is all-order and the 91-core scan is a test of a cheaper exact certificate, not a new global LRC theorem. Could a similar integer-range invariant distinguish the second tournament coefficient without enumerating the remaining cores?

This continues the [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) objective of an exact reversible observer (grid sample count ↔ grouped Fourier energy), [numerology](https://github.com/eliottcassidy2000/numerology) 7-tooth threshold with a literal extremizer, and [translations](https://github.com/eliottcassidy2000/translations) distinction between equivalent geometry and an insufficient scalar test. No claim of an unrestricted proof or Lean re-verification.

## 6. Exact replay

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil
def good(core):
    bad=[]
    for w in core:
        for k in range(w+1):
            bad.append((max(F(0),F(14*k-1,14*w)),min(F(1),F(14*k+1,14*w))))
    bad.sort();res=[];end=F(0)
    for a,b in bad:
        if a>end:res.append((end,a))
        end=max(end,b)
    if end<1:res.append((end,F(1)))
    return res
def rangebound(a,r,v):
    x=v*a;d=min(r,v)
    return max((x-k)*(k+d-x) for k in range(max(0,ceil(x-d)),min(v-d,floor(x))+1))/v**2
def nestedbound(G,v):
    ps=sorted((v*(b-a))%1 for a,b in G)
    return (sum((2*(len(ps)-i)-1)*p for i,p in enumerate(ps))-sum(ps)**2)/v**2
def disc(G,v):
    a=sum(b-a for a,b in G)
    base=sum(floor(v*(b-a)) for a,b in G);ev={F(0):0,F(1):0}
    for l,r in G:
        p=v*(r-l)%1
        if not p:continue
        s=v*l%1;t=s+p
        if t<=1:
            ev[s]=ev.get(s,0)+1;ev[t]=ev.get(t,0)-1
        else:
            ev[s]=ev.get(s,0)+1;ev[F(1)]=ev.get(F(1),0)-1
            ev[F(0)]=ev.get(F(0),0)+1;ev[t-1]=ev.get(t-1,0)-1
    h=base;prev=F(0);out=F(0)
    for t,delta in sorted(ev.items()):
        out+=(t-prev)*(h-v*a)**2;h+=delta;prev=t
    assert prev==1 and h==base
    return out/v**2
for C in [list(range(1,13)),list(range(1,12))+[13],list(range(2,13))+[14]]:
    G=good(C);a=sum(b-a for a,b in G);r=len(G);new=F(r,7)/a
    old=floor(r/(3.141592653589793*float(a)))
    vbad=[];nbad=[];ab=[]
    for v in range(max(C)+1,old+1):
        d=disc(G,v); u=rangebound(a,r,v); n=nestedbound(G,v)
        assert d<=min(u,n)
        if u>=6*a*a:vbad.append(v)
        if n>=6*a*a:nbad.append(v)
        if d>=6*a*a:ab.append(v)
    print(C,'measure',a,'r',r,'new',new,float(new),'old',old)
    print('range not certified',vbad,'length not certified',nbad,'actual H fails',ab)
# random exact endpoints and constructions
from random import Random
rng=Random(285)
cnt=0
for r in range(1,9):
  for v in range(1,21):
    for m in range(1,40):
      a=F(m,40);x=v*a;d=min(r,v);best=rangebound(a,r,v)
      k=max(range(max(0,ceil(x-d)),min(v-d,floor(x))+1),key=lambda k:(x-k)*(k+d-x))
      p=(x-k)/d;G=[];t=0
      for i in range(d):
        ki=k if i==0 else 0
        G.append((F(t,v),(F(t+ki)+p)/v));t+=ki+1
      assert disc(G,v)==best
      cnt+=1
for _ in range(3000):
  r=rng.randrange(1,10);v=rng.randrange(1,60)
  pts=sorted(rng.sample(range(1,201),2*r));G=[(F(x,202),F(y,202)) for x,y in zip(pts[::2],pts[1::2])]
  a=sum(b-a for a,b in G)
  assert disc(G,v)<=min(nestedbound(G,v),rangebound(a,r,v))
print("sharp constructions",cnt, "random checks 3000")
from collections import Counter
counts=Counter();fails=[];maxband=[0,0,0]
for C in combinations(range(1,15),12):
    G=good(C);a=sum(b-a for a,b in G);r=len(G)
    pi_lo=F(3141592653589793,10**15); pi_hi=F(3141592653589794,10**15)
    old=floor(r/(pi_lo*a));assert old==floor(r/(pi_hi*a))
    f=[0,0,0]
    for v in range(max(C)+1,old+1):
        counts['old']+=1
        u=rangebound(a,r,v);n=nestedbound(G,v)
        if v<=r/(7*a):counts['r/7a band']+=1
        if u>=6*a*a:counts['range remaining']+=1;f[0]+=1
        if min(u,n)>=6*a*a:
            counts['length remaining']+=1;f[1]+=1
            d=disc(G,v)
            assert d<=min(u,n)
            if d>=6*a*a:
                counts['actual remaining']+=1;f[2]+=1;fails.append((C,v))
    for i in range(3):maxband[i]=max(maxband[i],f[i])
print("91 cores",counts,"max per core",maxband)
print("actual failures",fails)

```
