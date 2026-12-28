# Klein S20: sharp pair conflict and a uniform small-odd-core gate

[Source HYP-3607](https://github.com/eliottcassidy2000/math/commit/95b2007f4d7a0e034b75ab19088978ace67a897b) treats Cauchy–Schwarz positivity on sampled later levels as evidence for a uniform core bound. [S18](https://github.com/eliottcassidy2000/each-problem/commit/5ad14cab3db4e760230d44cf326d7222194502e6) refutes nominal-depth localization. What can actually be proved is a cardinality-and-contact bound; here is an exact maximum for the opposite-sheet collision of any two odd speeds, a second-best bound, and a uniform new range that includes 5 odd + 3 even speeds.

## Sharp collision law over arbitrary odd pair heights

Write δ=1/14, d(t)=1[||t||<δ] on the circle. For odd distinct positive speeds a,b put
I(a,b)=∫d(at)d(bt+1/2)dt.
This is invariant under dividing by their common gcd, which is odd. Hence assume gcd(a,b)=1 and a<b. The intervals in t have respective radii δ/a,δ/b and centers i/a,(j+1/2)/b. The nonzero center differences are precisely every odd numerator/(2ab), modulo1, each exactly once: the map (i,j)→2bi−a(2j+1) modulo2ab is injective by reducing modulo a and b, and there are ab odd possibilities. The two symmetric short distances r/(2ab), for positive odd r, yield the exact overlap
I(a,b) = (1/(7ab)) Σ_{r≥1 odd, 7r<a+b} min(2 min(a,b), a+b−7r).
No wrap ambiguity occurs since the sum of the two interval radii is <1/2.

The Fourier coefficients of d are 2δ at zero and sin(2πδh)/(πh) for h≠0. The common-frequency expansion on reduced odd a,b gives
|I(a,b)−1/49|≤2/(π²ab) Σ_{h≥1}1/h² = 1/(3ab).
In particular for ab≥60 the upper bound is <2/77. For ab≤59 the formula is a finite exact check on 38 ordered reduced odd pairs a<b. It gives
**I≤2/63**, equality only a:b=1:9;
**I≤2/77** for every other ratio, attained exactly 1:11 or 3:11.
The following rational replay proves the finite comparison independently of any maximum-height assumption.

```python
from fractions import Fraction as F
from math import gcd
rows=[]
for a in range(1,60,2):
    for b in range(a+2,60,2):
        if a*b>59 or gcd(a,b)>1:continue
        x=F(sum(min(2*a,a+b-7*r) for r in range(1,a+b,2)
                if 7*r<a+b),7*a*b)
        rows.append((x,a,b))
assert len(rows)==38
assert max(rows)==(F(2,63),1,9)
other=[row for row in rows if row[1:]!=(1,9)]
assert max(x for x,a,b in other)==F(2,77)
assert [(a,b) for x,a,b in other if x==F(2,77)]==[(1,11),(3,11)]
assert F(1,49)+F(1,180)<F(2,77)
```

For doubled time u=2t each odd speed kills at most one lift t,t+1/2. For a pair, the probability over u that BOTH lifts are killed is exactly 2I(a,b), by the two opposite ordered events, which are disjoint and equal in measure. Thus the worst conflict probability is 4/63 and runner-up 4/77.

## Whole odd-bank gate with a marked chain bonus

Let r=|O|≥1 be the number of odd speeds, s=|E| the even-bank size, m'=m(E/2), and B(O)=Pr_u(no safe lift of O). If no lift survives, at least two named odd speeds kill opposite lifts. Union-bound over pairs. Crucially ratio-9 edges among distinct positive speeds form disjoint paths (between x and 9x): no cycle and at most r−1 such edges. Charge those at 4/63 and all other pairs at 4/77. For every odd bank of arbitrary height,
B(O)≤K_r=(r−1)4/63+[binom(r,2)−r+1]4/77.
In particular K_1=0, K_2=4/63, K_3=124/693, K_4=80/231, K_5=56/99.

On the even-safe set of doubled times, whose measure is m', at least one lift meets O except on a set of measure ≤K_r. Therefore
m(O∪E)≥(m'−K_r)_+/2, hence ρ≥(1−K_r/m')_+/(2m(O)).
Using the even-bank union bound m'≥1−s/7 certifies strict positive mass for:
- r=1 with any even-safe m'>0 (indeed ρ≥7/12);
- r=2 and s≤6;
- r=3 and s≤5;
- r=4 and s≤4;
- r=5 and s≤3.
The last new range would fail under the unmarked max-pair charge 10·4/63=40/63>4/7. The chain-aware charge is 56/99<4/7 and gives ρ≥1/198 even without using the extra upper bound m(O)≤6/7. This supplies a true certificate for all such partitions, including the (5,3) branch, with no restriction on speed heights or descent index. The cases (6,2), (7,1), and larger dense banks are not resolved by this calculation.

## Uniform Cauchy–Schwarz small-core constants

Let X=N₂(u)/2∈{0,1/2,1}, m=E[X]=m(O). Put B=P(X=0). Solving the three mass equations gives Var(X)=1.5m−0.5+0.5B−m². Hence CV²≤3/(2m)−(1−B)/(2m²)−1. Use the cruder B≤binom(r,2)4/63 and m≥1−r/7. For r=1,2,3,4 the function is decreasing on the permitted m-interval because its derivative is [1−B_max−1.5m]/m³≤0 there. This proves respective uniform CV² bounds
5/72, 41/225, 37/96, 22/27.
The first is sharp since a single odd speed has exactly one killed lift on 2/7 of doubled times. The r=3 bound certifies positive CS floor even at s=5: (37/96)(5/2)=185/192<1. The direct conflict argument is better for the borderline r=2,s=6 and r=4,s=4. These are cardinality bounds, not universal statements about deeper levels.

## Three archive roots and a physical peer bridge

- [Named primitive endpoint leak](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3705-lrc-successor-bulk-endpoint-leak-tariff.md) is a different approach to uniform height cutoffs; here Fourier tail bounds truncate the exact ratio bank.
- [Chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) motivates charging actual ratio chains rather than declaring all pairs extremal at once.
- [Rooted Burnside correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) separates the marked exceptional pair class from the generic mass; this is the analytic analogue.
- [Peer transparent-pair criterion](https://github.com/eliottcassidy2000/each-problem/commit/f10637b9d84695e0ee5ce2f46f782c45333fe0da) detects zero opposite-lift conflict; the present theorem gives its sharp maximum and second-best branch.

The uniform small-core CV claim is now partially proved, with a sharper direct positive-mass gate. None of these finite-size split conditions solves the unrestricted lonely-runner conjecture.
