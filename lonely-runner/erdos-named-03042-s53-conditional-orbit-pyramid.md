# Transfer 760 — the conditioned orbit pyramid (S53)

Named archive index 3042, mac-mini:2026-07-05:S53, receipt [af2d427](https://github.com/eliottcassidy2000/math/commit/af2d42774be466294fefe8590849c68d3787ae37). Read the actual [three-lift source](https://github.com/eliottcassidy2000/math/blob/af2d42774be466294fefe8590849c68d3787ae37/04-computation/lrc_l3_floor_macmini_S53.py) and [chain ledger](https://github.com/eliottcassidy2000/math/blob/af2d42774be466294fefe8590849c68d3787ae37/05-knowledge/results/lrc_multilift_ledger_macmini_S53.md). The archive reports a double replay of the three-lift chain, not completion of the five/six-lift tails. This note independently improves a local certificate, not an unrestricted LRC proof.

## Exact orbit rule after forced divisibility
Write d_q(x)=min(x mod q,q-(x mod q)). For a fixed reduced a/q, the minimum of d_q(a(b+Hj)) over every integer j is exactly d_g(ab), where g=gcd(H,q). Indeed the orbit consists of precisely the residues congruent to ab modulo g; its nearest approaches to 0 and q are the two distances defining d_g. Thus clearance >= beta for all j iff d_g(ab)>= beta*q. This also gives all-height clearance for any finite subinterval of j, though necessity need not hold for truncated intervals.

In the 12-runner lifts r+13k, once all other coordinates are fixed, let D be the lcm of the still uncovered unique divisors in {7,...,12} belonging to lifted labels. Conditional on passing the divisibility sieve, the last speed must satisfy w ≡0 mod D and w≡r mod13. Since gcd(13,D)=1 there is one congruence w≡b mod13D. The exact all-height window is therefore
  25 d_g(ab) >= 2q, g=gcd(13D,q).
The old orbit test is the special case D=1. Its denominator search 13u, u<=5 cannot see many conditional cylinders. The row-level certificate can be tested immediately after computing D, before allocating the segmented uncleared array. For multiple unresolved coordinates, if a divisor has more than one possible owner, split by assignments of each uncovered divisor to an actual owner; on each branch apply the same rule with D_i equal to the lcm assigned to coordinate i. This is a finite disjunction covering exactly the sieve-surviving union, not a claim that all divisors belong to the coordinate with the same residue. Different assignments may overlap; do not add their counts. A common a/q must clear the fixed speeds and every free coordinate cylinder in a branch. This is the same distinction as a marked feedback/anchor register versus separate anonymous local votes.

For an explicit strict improvement take C={1,2,7}, last residue 1, fixed lifted speeds 15,20 and base {3,4,5,6,8,9,10,11,12}. The still uncovered divisor is 7, so last speed w=14+91j. At t=3/91, the last residue is constantly 42; among the fixed speeds the smallest d_91(3v) is 9; hence all such positive w have margin >=9/91>2/25. No unconditional all-height witness at q<=319 exists with the fixed bank, and in particular none from the original 26,39,52,65 bank.

## Exact diagnostics
Literal integer checks of the orbit identity for q=2..70,H=13M,M=1..20, all coprime a and b=0..min(q,20)-1: 581280.
Benchmark small-prefix bank: all C triples from 1..12, designate one c last, take the other two residues p1<p2 and positive lift heights ka,kb=1..4, retaining w1<=w2. Retain D>1. 5559 prefixes; 2496 have an ordinary all-height witness with q in {26,39,52,65}. Of the remaining 3063, none has unrestricted all-height witness anywhere q=8..319, but 3048 have a conditioned one in the same bank. Replayed every selected conditional orbit (3816 residue checks). Fifteen remain; this is a diagnostic subset of the full chain, neither a new global floor nor a rerun of S53's 13.3B cells. Pseudocode sufficient for replay:

```python
from math import gcd,lcm
from itertools import combinations
def d(x,q): x%=q;return min(x,q-x)
def find(qs,M,b,fixed):
    for q in qs:
        g=gcd(13*M,q)
        for a in range(1,q//2+1):
            if gcd(a,q)==1 and 25*d(a*b,g)>=2*q and all(25*d(a*v,q)>=2*q for v in fixed):
                return (a,q,g)
def prefixes():
    for C in combinations(range(1,13),3):
        base=[v for v in range(1,13) if v not in C]
        for c in C:
            p1,p2=[p for p in C if p!=c]
            for ka in range(1,5):
                for kb in range(1,5):
                    w1,w2=p1+13*ka,p2+13*kb
                    if w1>w2: continue
                    fixed=base+[w1,w2]
                    D=lcm(1,*[r for r in C if r>=7 and all(v%r for v in fixed)])
                    if D==1: continue
                    b=next(w for w in range(13*D) if w%13==c and w%D==0)
                    yield fixed,c,D,b
```

Archive lenses read from the atlas and actual receipts: [guarded slots and the shared 37-adic clock](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b) preserves actual clock versus strip; [optimal adaptive observational pins](https://github.com/eliottcassidy2000/math/commit/5de3d5066cad6c30d8363a32945e4357494cf20e) separates imposed guards from observed states; [six omitted-label Hoffman–Singleton banks](https://github.com/eliottcassidy2000/math/commit/2f2870dfebb282b6a409571724a6677075da77f6) reconstruct named allocations rather than just their count. The public source [prior composite-tail correction](https://github.com/eliottcassidy2000/each-problem/commit/40cdec1f166d8847d89424e61ac5f7bf876f60d9) likewise retains gcd-dependent physical heights. Next: enumerate the minimal assignment bank and test the five/six-lift tails; no completion claimed.
