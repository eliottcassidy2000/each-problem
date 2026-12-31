# S6 transfer — exact commensurate far-bundle corridor (LRC14)

Status: proved interval lemma with finite exact arithmetic certificate; conditional on the same smaller-runner LRC citation as the archived endgame. Not a proof of unrestricted LRC14.

Actual source: [MSG-1677](https://github.com/eliottcassidy2000/math/blob/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6/agents/broadcast/MSG-1677-from-kind-pasteur-2026-07-04-kps-2026-07-04-s6-formal-endg.md) and [LRCEndgameAssembly.lean](https://github.com/eliottcassidy2000/math/blob/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameAssembly.lean), read in full. The source reduces the remaining obligation to compressed covering families, conditional on LRCUpTo13. The S5 arbitrary-phase caps treat each far runner separately. Here a commensurate bundle is charged once, by its actual physical forbidden component.

## Theorem

For 0<h<=1/13 define B_J(h)={x mod 1: some j in J has ||jx||<h}, J a nonempty subset of {1,...,12}. Every open connected component has length at most 2h. If 1 belongs to J this is exact: the component about 0 is exactly (-h,h). For J contained in {2,...,12} the uniform stronger bound is (64/55)h; at h=1/14 the exact worst component length over such J is (89/84)h, and at h=14/183 it is (1181/1176)h. Both fixed-height bounds attained by the full J={2,...,12}.

Proof. Monotonicity in J reduces each assertion to the full indicated bank. Draw intervals with center a/j and radius h/j on the real line and repeat periodically. Intervals with equal reduced center can be replaced by the largest (even if the reduced denominator itself isn't in J). For distinct centers a/j,b/l overlap occurs iff |al-bj| < h(j+l). At h<=1/13 a numerator >=2 cannot overlap (j+l<=24); numerator 1 requires distinct denominators and j+l<=23. Therefore new edges in the overlap graph appear only immediately above the thresholds 1/s, 14<=s<=23, before the final endpoint 1/13. For h<1/23 distinct centers cannot overlap. At h=1/23 the same follows by open intervals. On (1/s,1/(s-1)] the graph is unchanged from its closed-interval version at exactly 1/s, except that at the upper endpoint touching pairs are still not edges. This statement also works with lifted seam intervals. Each connected bank is a finite string (the certificate below gives gaps at each left endpoint); its width divided by h is the maximum over pairs of centers of |x_i-x_j|/h + 1/j_i + 1/j_j, hence nonincreasing in h until the next merge. It suffices to check the finite table just ABOVE each break, computed by allowing equality in the merging algorithm there. At every s the largest width for all 12 is 55440/(s*27720)=2/s. For J=2..12 the corresponding integer numerators at s=14,...,23 are 29370,31020,32256,27720,27720,27720,27720,27720,27720,27720. Largest ratio to h is 32256/27720=64/55. The endpoint-specific open calculations give the stated ratios. Note: width bound remains valid for strict bad intervals with a touching singleton good point: merging those at a threshold is used only for an upper bound. Near the seam no other interval extends the component beyond h when 1 is included, since its length is already 2h.

## Consequence for compressed families

Let k+f=13, k>=1, and let the base k positive speeds have maximum B and a time t0 of clearance h0>=1/(k+1). By the 1-Lipschitz distance to integers, base clearance >=h in the full closed corridor [t0-(h0-h)/B,t0+(h0-h)/B], for h<h0. Let the remaining f speeds be gJ={gj:j in J}, |J|=f, J subset of {1,...,12} and g>0. The corridor in the g-scaled coordinate has length 2g(h0-h)/B. If this is >=2h, it cannot fit in any OPEN bad component (equality allowed), so the entire 13-speed set has clearance >=h. In particular:
* h=1/14: g/B >=(14-f)/f suffices.
* h=14/183: g/B >=14(14-f)/(14f-13) suffices.
If 1 not in J replace 2h by the exact stronger widths above. This is valid without large-gap assumptions on individual speeds, and includes compressed bundles: e.g. f=6 at h=1/14 needs only g>=4B/3, not the arbitrary-phase six-gate 40B threshold. At h=14/183 the same f needs g/B>=112/71. The physical diagram links all harmonics through one phase; separate arbitrary-phase caps would forget that constraint. An arbitrary noncommensurate bundle is not covered. For arbitrary base phases the stated interval lengths are sufficient; no global extremizer claim.

## Exact replay (pure Python, integer arithmetic)

```python
from math import lcm
Q = lcm(*range(1,13))
assert Q == 27720

def maxwidth(a,b,first=1,closed=False):
    D=b*Q
    intervals=[]
    for v in range(first,13):
        for j in range(v+1):
            intervals.append((max(0,(j*b-a)*(Q//v)),
                              min(D,(j*b+a)*(Q//v))))
    intervals.sort()
    merged=[]
    for l,r in intervals:
        if merged and (l<merged[-1][1] or (closed and l==merged[-1][1])):
            merged[-1]=(merged[-1][0],max(merged[-1][1],r))
        else:
            merged.append((l,r))
    assert len(merged)>1
    assert merged[0][0]==0 and merged[-1][1]==D
    # The two boundary components are one circle component.
    return max(merged[0][1]+D-merged[-1][0],
               *(r-l for l,r in merged[1:-1]))

assert [maxwidth(1,s,1,True) for s in range(14,24)] == [55440]*10
assert [maxwidth(1,s,2,True) for s in range(14,24)] == [
    29370,31020,32256,27720,27720,27720,27720,27720,27720,27720]
assert maxwidth(1,14,2)==29370
assert maxwidth(14,183,2)==389730
assert maxwidth(14,183,1)==776160
```

The integer sweep was exercised directly in JS with the exact same integer endpoints, and all subsets excluding 1 were also checked at both specified heights (4094 additional banks). No Lean build is asserted.

## Cross-connections

- [S6 formal endgame](https://github.com/eliottcassidy2000/math/blob/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameAssembly.lean) separates the one remaining compressed obligation from earlier discharge.
- [Farey product vs forbidden minor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150): individual lengths don't determine connection; the numerator-one overlap threshold does.
- [Gap race wall swap](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): explicitly tracking contacts makes equality at a touching point legal.
- Cauchy's [linear-cut ledger](https://github.com/eliottcassidy2000/each-problem/commit/6c2dfeb45477510b1e0689736227982da6e56b46) counts actual arithmetic walls distinct from circular collisions; the present proof similarly uses physical overlap components, not the count of wall contacts. For a small rationally commensurate group the shared wall arrangement pays an entire bundle.

Open: extract comparable maximum-gap bounds for larger primitive harmonic banks or detuned, noncommensurate groups. The covering-min theorem and full compressed obligation remain unproved.
