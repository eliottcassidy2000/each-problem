# S164b — finite strong/weak zipper for seven fixed runners; sharp Fourier-height transition

Named rotation 2350. [S164b handoff atlas](https://github.com/eliottcassidy2000/math/commit/163ca640a50fa80fceb8ffa6fd2bab2cee902512), [chronological zipper target](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47357-L47363). Instead of comparing many possible proof carriers by a scalar, we give a literal finite **decision partition** of the entire family with seven specified speeds and at most six arbitrary outsiders. This is a familywise theorem; it neither decides every possible seven-core simultaneously by one fixed constant nor asserts full LRC14.

## The all-height uniform-degree theorem

For 13 distinct positive integer speeds S, let v7 be the seventh smallest speed. There is a universal explicitly bounded degree

    D(v7)=84^127 v7^128

such that S has positive-length strict safe support at threshold1/14 **iff** the Toeplitz matrix of D_S(t)-1 of degree D(v7) has a negative eigenvalue. Moreover, whenever strict, a submatrix at some d<=D(v7) has a Rayleigh quotient <=-5/378.

For seven fixed speeds, this is a uniform finite degree bound for *all* remaining six outsider magnitudes, including close ratios and resonances. Earlier [S156](https://github.com/eliottcassidy2000/each-problem/commit/98bbe7c375412f4ab41adb702f1e120db5f57362) proves that for six fixed speeds and seven increasing outsiders the required first negative degree diverges. Thus seven fixed speeds is the sharp transition for this type of uniform Fourier completeness. Not a claim that six-core families are algorithmically undecidable.

### Proof by literal safe-core support and finite frequency

At an intermediate stage retain a core C containing 13-r speeds, 0<=r<=6 unknown/unretained outsiders. Let B>=max C and suppose the core has a strict safe component I of width ℓ. All its danger endpoints are rational (14j±1)/(14v). Distinct such endpoints differ by at least 1/(14B²); hence ℓ>=1/(14B²). At x=center(I), choose m=ceil(3/ℓ) and let

    P(t)=(Σ_{j=0}^{m-1} exp(2πij(t-x)))²,
    K=|P|²/∫|P|².

It is an arc-centered nonnegative kernel, exactly a polynomial test of degree d=2m-2<=84B²-2. Its normalizer is (2m³+m)/3 by elementary convolution of two length-m uniform coefficient vectors. For distance u from x, |Σ exp(2πiju)|<=1/(2|u|) on 0<|u|<=1/2. Thus leakage beyond the safe interval is at most

    ∫_{|u|>=ℓ/2} K(u)du <= 1/[2(mℓ)^3] <= 1/54.

Indeed 2∫_{ℓ/2}^∞ du/(16u^4)=1/(3ℓ³), divided by at least 2m³/3. Every unseen runner of speed >d has **exactly** its constant 1/7 contribution, since all its nonzero Fourier frequencies are beyond d. Thus if all r outsiders exceed d,

    ∫K(D_S-1) <= -1+r/7+(13-r)/54 <= -5/378.

No probabilistic independence; this is a uniform actual margin for the normalized quadratic form.

Start with the seven smallest speeds B0=v7. For a strict physical row every prefix core is strict. Otherwise a strict row cannot extend that core. At each step compute exact strict core support. If the next outsider exceeds 84B² it and all later speeds exceed d; certify immediately. Otherwise retain the next outsider and replace B by 84B², continue. After at most six additions the complete row is retained and r=0; if strict choose the same kernel. B6<=84^63 B0^64, so d<=84 B6²<=84^127 B0^128. Conversely if the actual row has no positive-length strict safe support, D_S-1 is nonnegative a.e., so all Toeplitz matrices are PSD. These two directions prove exact equivalence and uniform robust negative margin on the strict side.

## 2. Complete finite weak/strict partition, not just a spectral bound

For a *fixed* seven-speed core the same construction branches through finite prefixes: at each node there are only finitely many next speeds <=84B²; a larger next speed with strict core immediately certifies the entire remaining unbounded tail. At most six nodes along any branch. If a core has zero strict safe support, its closed-safe set is finite (possibly empty), since all danger endpoints are finite. The full row has a closed weak witness iff one of those finitely many actual points meets the outsider inequalities. For a rational point a/q, this test uses precisely the outsider residues mod q, not their magnitudes. Thus a zero-open terminal node has an exact finite cyclic-residue decision partition into closed-only versus no-witness. The closed points can be kept with their one-sided binding owner labels as in [S164](https://github.com/eliottcassidy2000/each-problem/commit/9f3612e680265e1c20b36e041d84d844d1c17777).

This supplies a literal zipper:
    finite prefix → strict kernel with explicit height cutoff OR next bounded label
    zero-open core → named finite closed points → residue-only weak test.

All leaves are typed; no unnamed fail-state, no assumption that a finite list of denominators globally suffices. The tree can be enormous. This is a decidable family classification procedure with explicit support-preserving handoffs, not global counterexample exclusion.

## 3. Sharper practical far threshold for seven cores from 1..13

Every seven-speed core has positive safe measure at threshold1/14 by the union bound with strict overlap: sum of seven danger measures is1, but all seven overlap in a positive neighborhood of0, so their union has measure<1.

All C(13,7)=1716 cores retained from {1,...,13} were swept on exact tick denominator L=14*lcm(1,...,13)=5045040. The minimum over cores of their largest positive-length safe interval is exactly **16/1001**, achieved precisely by

    {1,4,5,7,9,11,13} and {1,4,7,9,10,11,13}.

Thus m<=ceil(3*1001/16)=188, degree<=374. If every one of six outsiders exceeds374, all 1716 cores have the same certified margin -5/378 without any fixed-ratio restriction. The kernel may choose a different core center; the universal degree cap does not claim a universal center.

Reproduce the finite core census:
```python
from math import lcm
from itertools import combinations
from fractions import Fraction
L=14*lcm(*range(1,14))
def width(S):
    E={0:0,L:0}
    for v in S:
        for j in range(v):
            for a,d in [(1,-1),(13,1)]:
                x=L*(14*j+a)//(14*v)
                E[x]=E.get(x,0)+d
    k=len(S); p=0; cur=best=0
    for x,d in sorted(E.items()):
        if k==0:cur+=x-p;best=max(best,cur)
        else:cur=0
        k+=d;p=x
    return Fraction(best,L)
rows=[(width(S),S) for S in combinations(range(1,14),7)]
assert len(rows)==1716
m=min(w for w,S in rows)
assert m==Fraction(16,1001)
assert [S for w,S in rows if w==m]==[(1,4,5,7,9,11,13),(1,4,7,9,10,11,13)]
```

## Archive / peer links

* [S34 logarithmic prime witness for six outsiders](https://github.com/eliottcassidy2000/each-problem/commit/ae9589cbe0aa388168f238c6663d13f4bdf864ee): a different output carrier with the same six-fast safety budget; our proof supplies an actual Fourier sign with a hard degree threshold.
* [S46 critical-wall barycentric height](https://github.com/eliottcassidy2000/each-problem/commit/0241deb736d83e0539a632b11f7512392b7a6f18): at the critical seven-outsider boundary the union budget is exhausted and kernel proof must retain resonant geometry. Our strict margin disappears exactly there.
* [S52 septimal isolated-wall linear cutoff](https://github.com/eliottcassidy2000/each-problem/commit/504c70345d7904f6ee829367006d9e7004fafa94): a special cheaper threshold after a six-carrier label; here seven fixed arbitrary speeds need no such divisibility premise but the global cap is conservative.
* Klein's [adaptive denominator bound](https://github.com/eliottcassidy2000/each-problem/commit/1c2daf2d57341200dc2d46789b9d278e5bb08a42) and Neményi's [period-three exact Pareto cutoff](https://github.com/eliottcassidy2000/each-problem/commit/ff06ccfac099aaee22054f984b407fb14170638a) illustrate how finite state cutoffs must follow from an actual physical recursion. Here the squared Dirichlet kernel gives the explicit recurrence instead of a guessed height.

This closes the *fixed seven-core* strict/weak handoff in the zipper with quantitative degree. The remaining variable-core global exclusion, critical seven-fast state lift and unrestricted LRC14 are open.
