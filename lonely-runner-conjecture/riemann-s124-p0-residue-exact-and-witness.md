# S124 transfer (872/5047): revive concrete p0 with an exact residue correction

[Mac-mini S124's atlas](https://github.com/eliottcassidy2000/math/commit/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f) identified LRCP0Concrete as the only eight-module witness-floor component not directly imported by the Lean root. At the fixed Dec23 archive snapshot it is already reached transitively by TWO routes: the [root](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7.lean) imports LRCWitnessPartA, which explicitly imports [LRCP0Concrete](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCP0Concrete.lean), and the [FourteenSkeleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean) imports it and uses the concrete atom. No patch or claim of recompilation is needed. The substantive missing obligation is the uniform physical cover bound, not an orphaned source file.

## 1. Exact one-fast correction, including a genuine arbitrarily high counterexample to unsigned decorrelation

For a fixed finite integer co-offset set B, let p0(B) be the true Lebesgue measure on [0,1] of slow times when phases {bt} hit every sector I_j=[j/7,(j+1)/7), j=1,...,6, where braces denote fractional part. It is precisely the archive's concrete cover atom. For every positive integer v, with no asymptotic restriction, define A_j as the slow-time set where B misses exactly sector j. Define
p_infty = p0(B) + (1/7) sum_j measure(A_j).
This is the cover probability after appending one independent uniform phase. Some A_j may be empty. The physical formula instead is
```
p0(B union {v}) = p_infty + C_(v mod D)/v,
D=7*lcm_{b in B, b!=0}|b|,
C_r = sum_{j,[a,b] components of A_j} [H_j(r b)-H_j(r a)],
H_j(u) = max(0,min(frac(u),(j+1)/7)-j/7) - frac(u)/7.
```
For an all-zero base use D=7. One may partition A_j into elementary cells rather than maximal components. Endpoints and their assignments are immaterial for measure.

Proof: times already covering all sectors contribute p0(B); if ≥2 missing sectors, one new phase cannot complete them; if exactly one missing, success iff {v t} lies in that sector. The function H_j is a continuous periodic primitive of 1_{I_j}(fractional part)-1/7. Substitution on each cell gives exactly the endpoint difference divided by v. All endpoints belong to (1/D)Z, since the only status changes occur at multiples of 1/(7|b|). Therefore C depends exactly on v mod D. This also works for a fixed rational-interval filter such as the actual small-runner safe set G_P: intersect every carrier with the filter before computing, and enlarge D by its endpoint denominators.

**All-height consequence.** Given a lower bound V on the new speed, the supremum is the maximum of p_infty and p_infty+C_r/v_r over residues with C_r>0, where v_r is the smallest positive integer >=V congruent to r mod D. Negative residues never exceed the limit. Thus for a strict cap exceeding p_infty each residue yields one explicit finite cutoff, with no numerical height assumption. The same method gives the infimum. An unfiltered inequality p0<=p_infty is true on all speeds in a residue only if its coefficient is nonpositive.

**Example** B={0,1,...,6} (eight offsets after adjoining a distinct v):
p0(B)=31/210, p_infty=289/1470, D=420. The 420 exact residue coefficients have 189 positive, 229 negative and 2 zero. Maximum is +1 at r=175; minimum is -39/49 at r=116 (first occurrence). In particular
p0(B union {420h+175}) = 289/1470 + 1/(420h+175)
for every h>=0. Uniform independent-phase replacement is a limit, not a physical upper bound, EVEN arbitrarily high on a single ray. This does not refute a corrected upper bound with a positive surplus, nor a special-family resonance estimate that includes this surplus. This is a concrete anchored nonnegative E, rather than a signed or abstract counterexample.

## 2. An unconditional all-height witness family with five small runners

The old [witness-floor bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessFloorConcrete.lean) subtracts p0(E) globally from measure(G_P), with cover complement giving the concrete witness carrier. Retain a stronger literal carrier: times in G_P where the FIXED core B misses at least two sectors. One extra co-offset cannot erase this carrier, regardless of its height or congruence.

Take B={0,...,6}, P ANY five-element subset of {1,...,13}, E=B union {v} for any integer v (assume v>6 to obtain eight distinct offsets, as in the actual split). Exact integration on the common endpoint cells gives the uniform bound
```
measure(G_P intersect coverSet(E)^c) >= 509/5460 > .0932.
```
All 1,287 subsets P checked, with the minimum of the **two-missing lower carrier** reached at P=(1,3,4,10,13). Its safe mass is 79/182. This is not a claim that the full witness measure attains that minimum. Every point in the carrier is in G_P and coverSet(E)^c, so the existing DenseCovers/GoodSet inclusion transports the bound to the named phase-level witness as well. The finite-ruler Part-A error budget and the full coverage of all offset shapes remain separate. This is a uniform continuous witness on a genuinely infinite one-outlier stratum, not unrestricted LRC14 or a proof for all physical runner sets.

## 3. Exact replay

Standard Python; all endpoints and calculations are rational. For the base full residue list use integer grid endpoints to avoid repeated rational integrations.

```python
from fractions import Fraction as Q
from itertools import combinations
from math import lcm
B=tuple(range(7))
D=7*lcm(*B[1:])
ends=sorted({D*j//(7*b) for b in B if b for j in range(7*b+1)})
A=[]; C=0
for a,b in zip(ends,ends[1:]):
    miss=set(range(1,7))-{7*((n*(a+b))%(2*D))//(2*D) for n in B}
    if not miss: C+=b-a
    if len(miss)==1:A.append((next(iter(miss)),a,b))
def H(j,k):
    k%=D
    return max(0,min(7*k,(j+1)*D)-j*D)-k
R=[sum(H(j,r*b)-H(j,r*a) for j,a,b in A) for r in range(D)]
pinfty=Q(7*C+sum(b-a for j,a,b in A),7*D)
assert (Q(C,D),pinfty,D)==(Q(31,210),Q(289,1470),420)
assert (Q(min(R),7*D),Q(max(R),7*D))==(Q(-39,49),Q(1))
assert (R.index(min(R)),R.index(max(R)))==(116,175)
assert (sum(x>0 for x in R),sum(x<0 for x in R),sum(x==0 for x in R))==(189,229,2)
base_ends={Q(a,D) for a in ends}
def direct(v):
    E=B+(v,)
    bs=sorted(base_ends|{Q(j,7*v) for j in range(7*v+1)})
    return sum((b-a for a,b in zip(bs,bs[1:])
        if set(range(1,7)) <= {int(7*(n*(a+b)/2%1)) for n in E}),Q(0))
for v in (7,116,175,420,536,595):
    assert direct(v)==pinfty+Q(R[v%D],7*D*v)
minima=[]
for P in combinations(range(1,14),5):
    bs=sorted(base_ends|{Q(j,14*p) for p in P for j in range(1,14*p)
                        if j%14 in (1,13)})
    mass=safe=Q(0)
    for a,b in zip(bs,bs[1:]):
        t=(a+b)/2
        if all(Q(1,14)<p*t%1<Q(13,14) for p in P):
            safe+=b-a
            miss=set(range(1,7))-{int(7*(n*t%1)) for n in B}
            if len(miss)>=2:mass+=b-a
    minima.append((mass,P,safe))
assert len(minima)==1287 and min(minima)==(Q(509,5460),(1,3,4,10,13),Q(79,182))
print("all-height physical witness lower carrier",min(minima))
```

## 4. Three archive roots and peer connection

* [S124 atlas](https://github.com/eliottcassidy2000/math/commit/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f): an apparently unimported module turns out to be used transitively; direct import counts cannot certify dormancy.
* [Farey cell moments, Opus S194](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): literal cells make the primitive's boundary correction exact rather than bounded by the number of arcs.
* [LRCCoverBound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCCoverBound.lean): the named sector pigeonhole generalizes to a two-missing robust carrier which survives one extra speed. The actual residual is the quantitative phase transport, not measurability.
* Peer [one-large-speed interval error](https://app.slack.com/archives/C0CR5PHT4LR/p1798517374892119) and [all-depth arithmetic cluster Farey law](https://github.com/eliottcassidy2000/each-problem/commit/4d0818b6d2346e70e45a53e8c045cd91765fd46d) distinguish signed endpoint correction from a uniform absolute bound. Here we keep the entire period and prove an exact residue formula. Also note peer [Petersen no-address repair](https://github.com/eliottcassidy2000/each-problem/commit/567ee2fb7c55862a457232ed9834b41f189e5d15) closes the previous session's specific symmetry-register challenge.

Next: from two missing sectors to two additional far offsets, record the literal joint strip rather than replace either by independent uniform marks. For the five-small/seven-core family above, the remaining finite-ruler transfer could exploit the v-independent witness carrier directly.
