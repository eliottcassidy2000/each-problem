# Transfer 771 — S75 quantitative pinning and exact first-cell escape

Actual [Opus S75](https://github.com/eliottcassidy2000/math/commit/ac0762d1705cc602c76ac41fa96183ebe1026599) read: the [117-line Lean file](https://github.com/eliottcassidy2000/math/blob/ac0762d1705cc602c76ac41fa96183ebe1026599/04-computation/lean/TournamentH7/TournamentH7/LRCResiduePinning.lean) explicitly retains hnd, the premise of no multiple of 13. Its imported [exists_residue_one_of_tight](https://github.com/eliottcassidy2000/math/blob/ac0762d1705cc602c76ac41fa96183ebe1026599/04-computation/lean/TournamentH7/TournamentH7/LonelyRunnerMathlib.lean) uses a lower margin 1/[q(V+1)] when a unit residue is missed. The source reports green build; not independently kernel-replayed. The following exact real-variable extension keeps all speed and residue data.

## Theorem: exact marked first-cell optimum

Let q>=3, a coprime to q, S a finite nonempty positive speed bank with no q-multiple. Put r_i=a v_i mod q in {1,...,q-1}. Along the backward, no-wrap cell from t0=a/q the lifted phase at speed i is x_i(u)=r_i/q-v_i u (u>=0).

The exact supremum of clearance over this cell, including its boundaries, is

D_- = min( min_j r_j/q, min_{i,j} [v_i r_j+v_j(q-r_i)]/[q(v_i+v_j)] ).

The minimizing terms are named ports. A witness is u=max(0,max_i (r_i/q-1+D_-)/v_i). The forward formula is identical using q-r_i instead of r_i.

Proof: at target clearance D, simultaneously require D<=x_i(u)<=1-D. Thus max(0,max_i (r_i/q-1+D)/v_i)<=min_j (r_j/q-D)/v_j. Comparing the zero lower bound gives D<=min_j r_j/q; comparing each other lower bound with each upper gives the stated pair inequalities. These are necessary and sufficient. They include i=j, enforcing D<=1/2. At the maximum positive D the witness lies within the no-wrap cell. The optimum of the two first cells is therefore max(D_-,D_+). This is a local optimum, not in general the global M.

## Quantitative residue pinning with a named speed

Suppose class +1 is missing among the r_i. If -1 is also missing, t0 already has clearance >=2/q. Otherwise let m=min{v_i:r_i=q-1} and H=max S. In the backward cell use u=1/[q(H+m)] and D=1/q+m/[q(H+m)]. Each binding -1 phase moves toward the safe interior by at least m u. Every nonbinding phase starts at >=2/q, and its backward shift is at most H u; all upper endpoints remain safe as well (for r<=q-2 initially <=1-2/q, and the binding phase is <=1-D after moving at least m u). Thus M>=D. For m=1 this is the source's margin; a tall surviving opposite mark yields a far larger gap.

Consequently if M<=1/q+epsilon with 0<=epsilon<1/q, every missing unit residue c requires that the opposite class -c be represented by a speed m<=q epsilon H/(1-q epsilon). Indeed pick a=c^-1 and use the theorem. Distinct missing residues require distinct opposite classes, so the number of missing unit residues is at most the number of physical speeds below that cutoff. If epsilon<1/[q(H+1)], there is no missing unit residue at all, and for prime q with q-1 speeds the residue map is bijective. At exact tightness epsilon=0 this recovers the source's pinning theorem with the same hnd premise. No implication of hnd from tightness here.

This argument also gives an exact strict-improvement certificate without searching either direction of a rational phase: a unit class missing causes one of the two first cells to exceed 1/q, and when both opposite signed classes occur the two first-cell optima equal 1/q (their two binding tent lines constrain both directions).

## Replay

```python
from fractions import Fraction as F
from math import gcd
checks=sharp=0
for q in range(3,20):
    for a in range(1,q):
        if gcd(a,q)!=1: continue
        for k in range(90):
            V=[1+(k*31+i*47+q*a*13)%173 for i in range(5)]
            V=[v for v in V if v%q]
            if not V: continue
            r=[a*v%q for v in V]
            D=min([F(x,q) for x in r]+[
              F(v*y+w*(q-x),q*(v+w))
              for v,x in zip(V,r) for w,y in zip(V,r)])
            u=max([F(0)]+[(F(x-q,q)+D)/v for v,x in zip(V,r)])
            assert all(D<=F(x,q)-v*u<=1-D for x,v in zip(r,V))
            checks+=1
            if 1 not in r and q-1 in r:
                m=min(v for v,x in zip(V,r) if x==q-1)
                assert D>=F(1,q)+F(m,q*(max(V)+m))
                sharp+=1
assert (checks,sharp)==(10620,2388)
```

Exact integer comparison replay passed 10,620 marked cells and 2,388 missing-sign cases. The local formula explains why the uniform height-only margin can be weak and pinpoints the actual opposite mark. It does not prove the global lift rigidity for multiple lifts, or remove the separate modulus premise. Related: [sharp single-lift gap](https://github.com/eliottcassidy2000/each-problem/commit/2bf9f12598e52b115cb7e9123d27d0ad5f47aa14).
