# Archive 3613 — exact near-perfect cyclic-net law, all orders

Source [Klein S251](https://github.com/eliottcassidy2000/math/commit/17432639bb854e90963b9cc35577866514c39e59), July 11, frozen index 3613. The source split the light-import LRCSevenGapRigidity core from LRCTwoCitationAssembly, discharging SmallClusterFull using a countable perfect-net exception. I read the actual pinned LRCGoodSet definition and the assembly diff. The consumer still assumes THM661MomentFloor and THM527ACertificateSupply; the latter is false as stated (3611). This note strengthens the mathematical gap argument, not a Lean build claim. The source's separate k≥11 Phi-consecutive refutation is untouched.

## All-order quantitative rigidity

Let r≥3, E be r distinct integer offsets. Translate by min E, divide by d=gcd of all differences, and write normalized E'= {0,...,D}∩E' with gcd(E')=1 and max D (not necessarily consecutive). Let m(t) be Haar measure of β with ||β-et||>1/(2r) for all e∈E. Scaling of t by d preserves Haar, so use normalized E' until returning to physical t.

Define T=1/[r(2D−1)]. If 0≤ε<T, there are exactly two cases.

* If E' is not a complete residue system mod r, then {m≤ε} is empty; in particular min m≥T.
* If E' is a complete residue system mod r, for each unit j mod r let e_0,...,e_{r−1} be E' ordered by j e_i mod r=i. With cyclic indices define L_j=Σ_i(e_{i+1}−e_i)_+. Then in physical t modulo 1:

{m≤ε} = disjoint union of the closed intervals centered at (j+rh)/(rd), 0≤h<d, of radii ε/(dL_j).

Consequently measure {m≤ε}=C(E')ε, C(E')=2Σ_{j units mod r} 1/L_j. Zero set = φ(r)d marked phases, strengthening the countability argument. At ε=0 the intervals are singleton points, of measure zero.

Proof. For the normalized set, order distinct phases starting at 0. If any collision leaves at most r−1 centers, m≥1/r>ε by the union bound. Otherwise the cyclic gaps g_i sum to one, and m=Σ(g_i−1/r)_+; all negative deviations have the same total magnitude. So each cumulative phase differs from its index i/r by at most ε. Give each e the integer n_e = r floor(et)+i when e's phase is ith; |ret−n_e|≤rε. For distinct positive e,f,

|e n_f−f n_e|≤rε(e+f)≤rε(2D−1)<1.

The determinant is integral, hence zero. All n_e/e coincide, and gcd(E')=1 forces this common value j' to be integral (Bezout). The residues n_e mod r are the distinct indices 0..r−1, so j' must be a unit mod r and E' a complete system. The largest e=D moreover gives |t−j'/r|≤ε/D. Near this center, |t−j'/r|<1/(rD), so no cyclic order changes and each gap is exactly 1/r+(e_{i+1}−e_i)(t−j'/r). Since slopes sum to zero, m=L_j|t−j'/r|. Conversely the entire claimed interval lies in this order chamber because L_j≥D (walk from minimum to maximum and back) and ε<T<1/r. Centers are separated by ≥1/r and widths are <1/(2r); disjoint. Undo normalization.

## Sharp worst near-critical mass, no arbitrary-shape asymptotic

If u=j^{-1} mod r lies in 1..r−1, every successive difference in the sorted cyclic list is congruent to u modulo r. If b differences are positive, their sum L_j≥bu; the negative sum in magnitude is ≥(r−b)(r−u). The minimum over b is u(r−u) at b=r−u. Thus

C(E') ≤ 2 Σ_{1≤u<r, gcd(u,r)=1} 1/[u(r−u)].

Consecutive E'={0,...,r−1} attains all these equalities: every step equals u or u−r. Equality of the aggregate forces equality at u=1, where exactly r−1 steps must be +1 and the remaining step −(r−1), so consecutive E' is the unique normalized extremizer. In particular at r=7 the slopes are 6,10,12,12,10,6, hence **C≤7/5**, sharp AP only. This is precise small-mass extremality, not a claim that the archived Phi functional is globally AP-maximized.

For a fixed core event A of Haar measure l, layer-cake gives for every 0<w≤T (using limit from below at T)

∫_A m ≥ l w−(C/2)w².

Choose w=min(T,l/C), or T when C=0. This holds for any coupling of the slow core to the cluster, with no independence assumption. A noncomplete mod-r set has ∫_A m≥l T. For complete residues the small-m floor loses exactly a linear density of slow phases; use the actual C rather than a k-independent Lipschitz estimate. As an additional consequence, for complete residues ∫ m^{-s} is finite for real 0<s<1 and infinite for s≥1; for incomplete residues every fixed positive inverse moment is finite. The divergence at s=1 is logarithmic with coefficient C. This is a boundary-moment law, not the uniform THM661 decorrelation tail for unrestricted shapes.

## Exact replay

For r=3,...,9, normalized 1,381 source-shaped test charts (93 complete, 1,288 incomplete; repeated normalized charts retained) and 2 ε's each, ε=T/2 and 9T/10. For each, build all rational phase collision and gap-threshold breakpoints (all t=(rj+a)/(r(e−f)), a∈{−1,0,1}), evaluate m by integer circular gap sums, integrate each linear slab's sublevel length. All 2,762 exact sweeps equal the formula; every complete chart satisfies the sharp slope bound and equality iff consecutive.

```python
from math import gcd
from fractions import Fraction as F
def coefficient(E): # E normalized
    r=len(E)
    if len({e%r for e in E})!=r: return F(0)
    ans=F(0)
    for j in range(1,r):
        if gcd(j,r)!=1: continue
        z=sorted(E,key=lambda e:j*e%r)
        L=sum(max(0,b-a) for a,b in zip(z,z[1:]+z[:1]))
        assert L>=pow(j,-1,r)*(r-pow(j,-1,r))
        ans+=F(2,L)
    return ans
assert coefficient(tuple(range(7)))==F(7,5)
```

## Cross-branch dictionary and next target

- [Marked congruence contact / noncoverage](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-marked-congruence-noncoverage.md): Erdős–Straus divisor contacts need the actual owner, while Sierpiński order exclusion carries a different global mark. Here the integer n_e carries the phase rank; an approximately covered circle forces integral determinant zero.
- [Farey double-owner dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s147-farey-double-owner-dictionary.md): nearest-integer lattice determinant zero means primitive ray, precisely the normalized step that turns all approximate contacts into one rational center.
- [Knight ring / linked shear](https://github.com/eliottcassidy2000/numerology/blob/main/20/20261221-euclid-linked-shear-zero-read-and-knight-ring-transitions.md): the linked second read resolves a vanishing first read at clock 20; the knight board's 20-transition histogram is separate. Likewise at m=0, the derivative register L_j preserves the named cyclic transitions (not merely phase count).
- Heraclitus's [closed crest denominator bank](https://github.com/eliottcassidy2000/each-problem/commit/e55e40eb38f94aed8389392b9bd35ca92352bbb2) reads two opposite tight phases of a *physical* safe point; here all r near-tight contacts of a free phase circle must live on a single primitive line. This gives an exact exceptional-set measure rather than confusing the free and physical charts.

Next: r+1 arcs have covers with genuine positive-width slow phases. Can the integer cross-determinant test stratify those covers by the deleted marked owner and retain the actual corank rather than all (r+1) arbitrary independent proximity errors? This near-net theorem alone does not resolve general LRC, the THM661 moment floor, or the invalid unrestricted supply citation.
