# S168 — exact all-depth prime-power residual section, sharp valuation-histogram bounds

Named rotation 2354. [S168 residual packet grid](https://github.com/eliottcassidy2000/math/commit/ea1574657441dfbd0389a52109f7618beb18e173) and [technique multiverse](https://github.com/eliottcassidy2000/math/commit/8189e7dc44c89cb1aa26b0a5b71a2ed65617244f) asked to replace finite hard-row evidence with family templates retaining the actual phase and period. Inspired by Klein's [single-rung septimal/dyadic blocker theorem](https://github.com/eliottcassidy2000/each-problem/commit/ac0cfc3affec14ff66e68c271b7a450298884dd8), here we solve the entire prime-power **valuation-histogram** extremal problem at threshold1/(2p). It creates an unbounded real LRC14 exit family, but not a general proof.

## Theorem: exact min/max for each valuation histogram

Let p be an odd prime, q=p^a, a>=1, and S any finite set of distinct positive integer speeds. Consider unit phases x/q with strict condition ||v x/q||>1/(2p) for each v∈S. If any speed is divisible q then none clear. Otherwise classify the speed v=p^b u by effective depth k=a-b (u unit, k=1,...,a). Let m_k be the number of rows at that depth. Depth1 is inoperative: all its unit values are at least1/p.

Among all speed sets with the given histogram and no zero residue the EXACT minimum and maximum number of clearing unit phases are

    L=(p−1) ∏_{k=2}^a max(0,p−m_k),
    U=(p−1) ∏_{k=2}^a (p−1_{m_k>0}).

There are no boundary equalities at these odd moduli. The products are not a claim that phases at successive levels are independent; they follow from conditional, per-parent integer counts. Both extrema are attained by actual positive distinct speeds for every histogram.

Proof. At effective depth k>=2, the dangerous residues of the pulse are the interval of integers

    −(p^(k−1)−1)/2,...,(p^(k−1)−1)/2.

These are exactly p^(k−1) consecutive centered representatives of Z/p^(k−1). Thus on each unit parent modulo p^(k−1), exactly ONE of its p children mod p^k is dangerous. Multiplication by u, a unit, permutes parents and children, so every depth-k row has exactly this transversal property. A depth<k row is constant on a parent's children; its avoidance is enforced at its own level. For each surviving parent, m_k rows therefore remove at most min(p,m_k) children and at least one if m_k>0. Begin with p−1 unit roots at depth1, multiply the bounds to get L and U.

For L, at each k>=2 choose row multipliers u=1+t p^(k−1), t=0,...,min(p,m_k)−1. At a fixed child x, varying t moves ux through all p lifts of that parent's image because x is a unit. Hence these rows block distinct children on **every parent simultaneously**, regardless of earlier surviving parents. Use extra copies of any residue, adding distinct positive multiples of q to physical speeds if m_k>p; the full p choices already cover. At depth1 choose distinct speeds in the same inactive unit residue. Distinct effective depths have disjoint valuations. For U choose all multipliers at any active depth congruent1 modulo p^k, with distinct positive lifts. Then every row at that depth blocks exactly the same child. This proves both exact extrema; no fictitious independently selectable local mask.

## First-prime-power witness and robust threshold at 13 speeds

Let B=max_v valuation_p(v). Assume for every b<B there are at most p−1 speeds of p-adic valuation b. At q=p^(B+1), the maximum valuation rows have effective depth1 and block nothing, while all lower groups obey m_k<=p−1. The lower product is positive, so an actual strict unit phase exists. This is the **first** clearing p-power denominator: every smaller p-power is blocked by a speed of valuation B. No finite height assumption.

If the total row count is 2p−1 (in particular p=7, exactly 13 runners), at most 2p−2 rows are active at the first clearing denominator. For nonnegative m_i<=p−1 and Σm_i<=2(p−1), the product of (1−m_i/p) is minimized by concentrating in two full groups of p−1. To see this, if 0<x<=y<p−1, moving one unit from x to y decreases the product: set A=p-x>=B'=p-y, and (A+1)(B'−1)=AB'+B'−A−1<AB'. Thus clearing fraction >=1/p². This is sharp with two groups of p−1 and one inactive row.

For p=7 the explicit sharp case is

    S={1,50,99,148,197,246, 7,56,105,154,203,252, 49}.

Here q=343, valuation0 has six rows, valuation1 has six rows, valuation2 has one inactive, exactly SIX of the 294 unit phases survive. The first 7-power witness denominator is343, and 49 is blocked. Primitive row, arbitrary-height lifts preserve these exact phase residues.

This gives a direct global sufficient condition: every 13-speed set **without a nonmaximal 7-adic valuation class of size at least seven** has a strict witness at its first possible pure-7 denominator, with at least 1/49 of its unit phases clearing. A heavy group at maximal valuation is harmless at that denominator. This condition is not universal; the unresolved case is the nonmaximal ≥7 group, not an anonymous residual. It is stronger than “some active rung has at least seven rows”: here exact conditional counts across all rungs give an explicit uniform exit.

## Exact controls

1,047 complete histogram extrema and 900 arbitrary-row controls for p=3,5,7; depths2..4. Code:
```python
from itertools import product
from math import prod
def safe(p,a,S):
    q=p**a
    return sum(all(2*p*min(v*x%q,(-v*x)%q)>q for v in S)
               for x in range(1,q) if x%p)
def comps(n,a):
    if a==1:yield [n]
    else:
        for k in range(n+1):
            for c in comps(n-k,a-1):yield [k]+c
checks=0
for p in (3,5,7):
    for a in range(2,5):
        for h in comps(2*p-1,a):
            S=[]
            for i,m in enumerate(h):
                for t in range(m):
                    u=1+p*t if not i else 1+(t%p)*p**i+(t//p)*p**(i+1)
                    S.append(p**(a-i-1)*u)
            assert len(S)==len(set(S))
            assert safe(p,a,S)==(p-1)*prod(max(0,p-m) for m in h[1:])
            assert safe(p,a,[p**(a-i-1)*(1+t*p**(i+1))
                    for i,m in enumerate(h) for t in range(m)])==(p-1)*prod(p-(m>0) for m in h[1:])
            checks+=1
assert checks==1047
S=[1+49*t for t in range(6)]+[7*(1+7*t) for t in range(6)]+[49]
assert safe(7,3,S)==6
```

The numerical controls executed the lower-extremizer formula and random comparisons; upper extremizer follows from the same literal child construction (its assertion included for independent replay).

## Cross-archive links

* [S52 septimal isolated-wall cutoff](https://github.com/eliottcassidy2000/each-problem/commit/504c70345d7904f6ee829367006d9e7004fafa94): the old six-runner/lift geometry is the critical supply threshold; here it is conditional one-child deletion on each retained level.
* [S136 3-power Lucas/Burnside shells](https://github.com/eliottcassidy2000/each-problem/commit/6b8b589cf06c773b22cc10d38dfabc0dacc4364b): divisor shell labels are part of the state, and the quotient structure remains physically marked. This theorem uses p-adic parent/child rather than abstract scalar density.
* [S152 signed F7 displacement and parity lifts](https://github.com/eliottcassidy2000/each-problem/commit/d53a582dec006e7ecf382b507201fcfc230c8690): same-clock rows only cover if joint child placements cooperate. We achieve the extremal alignment by actual multipliers, not by selecting each parent independently.
* Klein's [S261 first-rung rigidity](https://github.com/eliottcassidy2000/each-problem/commit/ac0cfc3affec14ff66e68c271b7a450298884dd8) and [S263 octave grammar](https://github.com/eliottcassidy2000/each-problem/commit/89d0c14765c598705ae745ede7efa976329f1692) supply the practical inspiration. The all-depth product gives exact min and max over entire valuation-profile families and explains the special role of one full same-level bank. Hadamard's [S5947 p-adic gap plateau](https://github.com/eliottcassidy2000/each-problem/commit/e167623211c6e46f5883f18da16463494264033d) likewise distinguishes conditional branches from a scalar limit.

This is a concrete new exact-period exit template for S168's residual atlas. A heavy nonmaximal valuation class remains possible; neither a global 7-adic coverage theorem nor unrestricted LRC14 is claimed.
