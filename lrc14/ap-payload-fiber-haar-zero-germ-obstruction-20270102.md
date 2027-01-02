# S151 — A literal AP fixed-margin fiber crosses the Haar-zero gate

Actual [S151 family classifier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_labelled_packet_theorem_gauntlet_codex_s151.py), output and log L70031–70077 read. The [S150 payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_fixed_margin_labelled_packet_classifier_codex_s150.py) groups by q_bucket, q-cover bits, U14 zero and boundary profiles, C27 coarse state counts, and known atom keys. M and Haar mass are external audit fields. S151's F1/F4 classifier reads the latter, so the following does not refute the executable family_for procedure. It decisively refutes dropping those fields in favor of the literal fixed-margin key, even at the AP boundary.

## 1. The entire one-replacement AP-payload fiber for hole 12

Let B={1,...,11,13} and T_r=B∪{r}, r>13. Then T_r has exactly the same literal S150 fixed_margin_payload as AP={1,...,13} iff
```
12|r, r≡12 mod27, 14∤r.
```
Equivalently r=12+108j with j≥1 and j≠3 mod7.

Necessity: having the same q-cover bits requires 12|r since B has no 12-multiple; no speed may be a 14-multiple. AP contains one lower residue at each of shells1..13 modulo27. The histogram consists entirely of lower shells; it cannot have any hole, double, upper or zero. Since shell12 is missing, the replacement residue must be lower12 itself. Sufficiency: these conditions restore the exact q-cover bank, q_bucket=boundary-q14, all C27 states even with named shell indices, zero U14 counts and two boundary contacts per unit (the new speed is even and not a 14-multiple), and the atom bank is empty (no known 24/36 atom in this residue class). Mod14 the six original unit speeds are unchanged. All rows are primitive.

The smallest positive replacement is **120**, with M=2/25 and exact strict mass 311/42042 on eight components; AP in the same class has M=1/14 and no strict-safe point. The prior [all-height 12-hole peak theorem](https://github.com/eliottcassidy2000/each-problem/commit/cd75cba426a27980fab16cc95ce38e69ba9e34b0) gives M(T_r)=r/[12(r+5)] for every such r≥120, strictly greater than 1/14 and tending to1/12. Thus a single literal class contains both the F1 tight atom and infinitely many F4 positive fronts. No claim of a strict counterexample.

## 2. Even an arbitrary finite modular refinement cannot rescue this implication

Let m_1,...,m_h be any finite list of moduli, and choose L=lcm(12,14,27,m_1,...,m_h). Replace 12 by r=12+jL for j≥1. Keep all other speeds fixed. Then the two rows are literally equal as *labelled speed residues* at all those moduli, have the same qdiv=14, and same S150 payload. In particular the exact nested relative profile at 14, the six-unit apex-pressure class, all modular speed-pair data and all C27 shell indices agree. All finite modular observers in the bank agree no matter how they are combined or how high an order of correlations they compute.

At each of the six t=u/14, the original active owners at distance exactly 1/14 are the two odd speed representatives of ±u^−1. Their identities and derivatives are unchanged. The removed 12 and added r have the same value of circular distance at t and it is strictly above 1/14. By continuity, on some sufficiently small neighborhood of t the active lower envelope for each row is determined by the unchanged owners. Thus the two entire local clearance **germs** agree at each of the six unit witnesses, although the global strict-open predicate differs. This is stronger than equality of endpoint incidence counts or first derivatives. It does not assert equality on a fixed uniform across-height neighborhood.

For L=756 the first r=768 already yields M=64/773, strict mass 35891/3363360, twelve strict-safe components. These share with AP the same literal residue multiset mod14 AND mod27, and all six physical unit-boundary germs; six isolated weak unit witnesses remain but other positive fronts open. The source's concrete q14 magnitude liar r=96 has matching perfect *folded* C27 transversal but an upper shell12, so it does not establish equality of the actual S150 key. The new r=120 does, and r=768 preserves even all residues mod14.

## 3. Exact replay and consequence for packet migration

```python
from math import gcd
from collections import Counter
from fractions import Fraction as Q
A=list(range(1,14)); C=[v for v in A if v!=12]
def key(V):
    q=min(d for d in range(2,16) if all(v%d for v in V))
    cv=tuple(any(v%d==0 for v in V) for d in range(2,15))
    U=(1,3,5,9,11,13)
    D=lambda v,u:min(v*u%14,(-v*u)%14)
    zz=tuple(sum(D(v,u)==0 for v in V) for u in U)
    bb=tuple(sum(D(v,u)==1 for v in V) for u in U)
    R=Counter(v%27 for v in V); H=Counter()
    for a in range(1,14):
      l,r=R[a],R[27-a]; t=l+r
      s='hole' if t==0 else 'multi' if t>2 else 'double' if t==2 else 'upper' if r else 'lower'
      H[s,gcd(a,27)]+=1
    if R[0]: H['zero',R[0]]+=1
    atoms=tuple(a for a in (24,36) if a in V and 12 not in V)
    return q,cv,zz,bb,tuple(sorted((str(k),n) for k,n in H.items())),atoms
for r in (120,768,1524):
    assert key(C+[r])==key(A)
for r in (120,768,1524):
    I=[(Q(15,182),Q(13,154)),(Q(29,70),Q(41,98)),
       (Q(57,98),Q(41,70)),(Q(141,154),Q(167,182))]
    J=[(max(a,Q(14*j+1,14*r)),min(b,Q(14*j+13,14*r))) for a,b in I for j in range(r)
       if max(a,Q(14*j+1,14*r))<min(b,Q(14*j+13,14*r))]
    print(r,Q(r,12*(r+5)),sum(b-a for a,b in J),len(J))
```
Exact literal interval replay gives 120: 2/25,311/42042,8; 768:64/773,35891/3363360,12; 1524:127/1529,93189/8898890,22. The exact AP-key condition is algebraic, not inferred from finite tests.

The [arXiv fixed-margin binary swap chain](https://arxiv.org/abs/2606.22636) cannot transfer a global Haar-open invariant to a quotient that demonstrably erases it. A packet-migration proof must carry a *physical scale/wall register* or a separately proved monotone potential, not merely refine a finite periodic packet bank. This does not exclude a valid richer, magnitude-sensitive state lift, nor does it decide the LRC14 conjecture.
