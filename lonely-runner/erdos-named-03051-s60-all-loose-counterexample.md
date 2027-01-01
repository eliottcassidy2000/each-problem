# Transfer 769 — S60 all-loose conjecture is false, by an infinite Farey family

Source: [mac-mini 2026-07-05 S60, HYP-4162](https://github.com/eliottcassidy2000/math/commit/4435dc62f5a9d346f0c2b5a338e1d843a4992e97). Read session log, reflection, hypothesis entry and broadcast diff. The archived all-loose claim was explicitly verified only, not proved: a 12-speed bank without a dilated 11-term AP supposedly has M>=2/23. The archive's restricted AP-with-holes bank misses the following family.

## Theorem (unconditional)

For every integer b>=3, let V_b={1,...,b-1,2b,2b+1}. Then M(V_b)=1/(b+1), even though V_b contains no dilated {1,...,b}. Thus at b=11 the twelve-speed bank {1,...,10,22,23} has M=1/12<2/23. It also defeats the stronger proposed descent to the preceding second value. This does not refute the weaker 2/25 threshold.

Proof. At t=1/(b+1), all speeds have nonzero residue mod b+1: the final two have residues -2,-1. Hence M>=1/(b+1).

Suppose all distances are strictly greater than 1/(b+1). By reflection let t in [0,1/2]. It is not a Farey endpoint of order b-1, since such an endpoint makes a core distance zero. Put t in a consecutive Farey cell a/r<c/s of order b-1, with r,s<=b-1, rc-as=1 and r+s>=b. The core distances at r,s are at most rt-a and c-st, whose minimum peaks at 1/(r+s), at the mediant t0=(a+c)/(r+s). Thus r+s=b. Write t=t0+u. For u<0 the left distance is 1/b-r|u|, for u>0 the right distance is 1/b-s|u|. Write v=r or s respectively. The core condition implies v|u|<1/[b(b+1)]. The outsider 2b requires 2b|u|>1/(b+1), since 2bt0 is integral and distance to the nearest integer is at most 2b|u|. Combining forces v<2, hence v=1. Reflection reduces to r=1, a=0, t0=1/b, and u<0. The core then gives t>1/(b+1), while the outsider gives t<1/b-1/[2b(b+1)]. Consequently -1/(b+1)<(2b+1)t-2<1/[2b(b+1)], violating the other outsider. Contradiction.

No dilated b-term AP is contained: d=1 misses b; d>=2 has at most floor((b-1)/d)+2 terms, strictly less than b for b>=4. For b=3 direct check {1,2,6,7} contains no {d,2d,3d}.

## Additional exact witness

The twelve-speed set {1,2,3,4,5,6,7,8,9,11,20,36} has M=3/37 (at 3/37), still above 2/25 but below 1/12 and 2/23. The following finite exact replay is independent of the analytic family. Every maximum is at a pairwise intersection of the signed linear tent pieces (or a tent peak). All denominators divide a positive sum or difference of two speeds, allowing i=j for peaks. Compare fractions by integer cross multiplication. This is a complete evaluation, not a grid lower bound.

```python
from fractions import Fraction

def opt(V):
    best = Fraction(0)
    for x in V:
        for y in V:
            for d in (x+y, abs(x-y)):
                if not d: continue
                for a in range(1,d//2+1):
                    h=min(min((a*z)%d, d-(a*z)%d) for z in V)
                    best=max(best,Fraction(h,d))
    return best
for b in range(3,31):
    V=list(range(1,b))+[2*b,2*b+1]
    assert opt(V)==Fraction(1,b+1)
V=[1,2,3,4,5,6,7,8,9,11,20,36]
assert opt(V)==Fraction(3,37)
assert all(not set(d*j for j in range(1,12))<=set(V) for d in range(1,4))
```

The Farey proof is what settles the unbounded family; the replay for the second witness is finite. S60's AP branch is separate and unaffected. The all-loose recursive conjecture at 2/23 cannot be used as a lemma for LRC14. The unrestricted second-value gap and LRC remain open.

Archive context: [S59 AP ladder](https://github.com/eliottcassidy2000/each-problem/commit/5b392cf77b0d0253e1fd3a993f5bd48935a8b9b1); [one-outsider exact Farey theorem](https://github.com/eliottcassidy2000/each-problem/commit/13415bfb9e62e383f7ef224b4f90b7998dc8661c). The obstruction requires two literal blockers and survives every b, not simply a fixed denominator anomaly.
