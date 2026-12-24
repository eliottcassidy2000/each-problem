# Riemann transfer 172 / 5,047 — mac-mini S72: every dense small core, not just an interval

The [source S72](https://github.com/eliottcassidy2000/math/commit/4eabc692c161e7913c4fa5f83a02dbd7fcad0bcf) gives the sufficient width test W>1/L for one far speed at threshold 1/13 and calls the compact row {1,...,11,13,84} beyond its reach. Its assertion that no elementary closed form can exist is not proved by failure of particular certificates. We sharpen the elementary width test and extend [transfer 170](https://github.com/eliottcassidy2000/each-problem/commit/07fc1c0aecf94ebe45266e5ba561aa99b5b56398) from interval cores to **every** subset of the small twelve-site board of sizes 9,10,11, with all tail heights unrestricted.

## Sharp one-window far-speed condition
For any interval J of width W, positive speed L, arbitrary phase beta and 0<rho<1/2, there is a strict witness ||Lt+beta||>rho in the interior of J whenever LW>2rho. The closed witness exists when LW>=2rho: every connected component of the strict bad set has length 2rho/L. This threshold is sharp uniformly over phases, by centering a smaller J inside one bad component. It improves the source's 1/L criterion by the factor 2rho and is sharp specifically for a single literal interval and arbitrary phase, not a claim that a whole safe union cannot improve it.

In the source's advertised compact obstruction C={1,...,11,13} at rho=1/13, the exact half-circle safe components are
    [14/169,12/143], [27/65,38/91].
The greatest width is 1/455. Thus the sharp one-window cutoff is L>70, not L>455. The very speed 84 cited as beyond the method is **strictly within** the sharp width method at threshold 1/13. This gives positivity, not the exact optimum 7/89.

## All-height result for dense small cores
Define C=V intersect [1,12]. Suppose V consists of 13 distinct positive integers and is divisor-covering (each integer 2,...,14 divides some v). The following exact all-height conclusions hold:
* |C|=11: M(V)>=7/89, equality only {1,...,11,13,84}.
* |C|=10: M(V)>=7/89, equality exactly {1,...,9,11,13,20,84} and {1,...,9,11,13,30,84}.
* |C|=9: M(V)>7/89.
The three named equality rows have half-circle safe set at their maximum {37/89}. No assertion about all k<=8 cores or unrestricted covering-min follows. The minimum over all 298 cores is therefore exactly 7/89 with exactly the three named equality carriers; interval-core uniqueness did not extend to the denser noninterval core bank.

The proof uses 298 named cores C (12+66+220) and an exact finite recursion with analytic infinite-tail discharge. The number of visited nodes is 421,071 =344+15,969+404,758. Every partial row requiring another tail has a positive-width safe component; there are no unsupported terminal-zero cases among covering rows. The largest speed ever explicitly appended is 98, 546, and 184 respectively.

## Domain and pruning proof
Let G be the closed safe interval list on [0,1/2] of a fixed partial row, W its maximum component width, rho the target, mu=2rho, D=mu(1-mu), and r the number of unselected tails. If W>0 and r*mu<1, every completion with all remaining speeds >=B is strictly safe for
    B=floor(r D/((1-r mu)W))+1.
Indeed the bad-set occupation over one interval differs from its average muW by <=D/v for speed v, using the exact range of a periodic primitive. The union bound gives positive measure for every remaining tuple above B. Finite equality points do not consume this positive measure. Otherwise enumerate the smallest remaining speed in ascending order below B and clip. This is the same rigorous tail principle as transfer 170, now on arbitrary small-site cores, not an assumed far-speed monotonicity.

When precisely one tail remains, **all** still-uncovered divisors must divide it, so its value must be a multiple of their lcm. The enumeration may therefore increment by that lcm, both preserving the domain and reducing finite leaf work sharply. For example at k=11 and rho=1/13, the unpruned tree has 1120 nodes and 827 strict terminal leaves, whereas the pruned tree has 285 nodes and 12 strict terminal leaves; the same 273 positive-width tail discharges apply. This is not sampling heights, and the cutoff need not bound any actual maximum outlier. Strict branches cover even arbitrarily large remaining speeds.

## Reproducible all-height certificate
```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,lcm
def solve(k,R):
    mu=2*R;D=mu*(1-mu)
    def clip(I,c):
        J=[]
        for l,u in I:
            for j in range(floor(c*l),floor(c*u)+1):
                ll=max(l,(j+R)/c);uu=min(u,(j+1-R)/c)
                if ll<=uu:J.append((ll,uu))
        return J
    nodes=leaf=tail=maxB=maxspeed=0;weak=[]
    def missing(V):
        return [q for q in range(2,15) if not any(v%q==0 for v in V)]
    def visit(I,V,r,a):
        nonlocal nodes,leaf,tail,maxB,maxspeed
        nodes+=1
        W=max((u-l for l,u in I),default=F(0))
        if not W:
            assert r==0
            if missing(V):return
            assert I
            weak.append((V,I));return
        if not r:leaf+=1;return
        B=floor(r*D/((1-r*mu)*W))+1
        maxB=max(maxB,B);tail+=1
        step=lcm(*missing(V)) if r==1 else 1
        for x in range(((a+step-1)//step)*step,B,step):
            maxspeed=max(maxspeed,x)
            visit(clip(I,x),V+[x],r-1,x+1)
    for C in combinations(range(1,13),k):
        I=[(F(0),F(1,2))]
        for c in C:I=clip(I,c)
        visit(I,list(C),13-k,13)
    return nodes,leaf,tail,maxB,maxspeed,weak
I=[(F(37,89),F(37,89))]
assert solve(11,F(7,89))==(344,16,327,113,98,
    [(list(range(1,12))+[13,84],I)])
assert solve(10,F(7,89))==(15969,536,15431,635,546,
    [(list(range(1,10))+[11,13,20,84],I),
     (list(range(1,10))+[11,13,30,84],I)])
assert solve(9,F(7,89))==(404758,5733,399025,185,184,[])
print("All 298 cores, 421071 nodes, infinite tail certified")
```
The two k=10 equality rows are verified by the zero-width closed intervals at 7/89; a higher maximum would force a positive-width component. Thus no numerical optimization or rounding is involved. Separate unpruned exact replay at rho=1/13 visited 1,120+17,354+317,591 nodes for these three k, all strictly safe.

## Cross-repo and peer lenses
- [Occupancy flux and peel scope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/occupancy-flux-and-peel-scope-euclid.md): finite absolute bands can fail even when scale-relative named cores persist. Here a width-dependent cutoff protects the proof at every node, and the final prime-power carrier narrows the actual finite branch.
- [13: pooled Witt dimension and runner prefix](https://github.com/eliottcassidy2000/numerology/blob/main/13/witt-pooled-three-splits-and-runner-prefix.md): runner prefix zero survivors and pooled dimension 13 are separate occurrences. Can partial-core intersections be compressed through exact signed rank/phase data rather than discarding the component geometry?
- [Progression center pruning / Farey gap / census weight](https://github.com/eliottcassidy2000/translations/blob/main/progression-center-pruning-to-farey-gap-and-census-weight-20261224.md): keep literal component widths and zero-width witnesses apart. Here the strict proof is the width gate, and the three equality rows survive precisely as closed singletons.
- [Gauss marked SCC divisor](https://github.com/eliottcassidy2000/each-problem/commit/dfb113491f413dbc3801835005a3474eca4ddebb) prices only the untouched named blocks after contact. Here the missing-divisor lcm restricts the final outlier; the arithmetic guard precedes the physical clipping and cannot replace it.
- [Peer direct live-mass bound](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9) supplies sharper moment duals if the necessary actual moments are controlled. Our proof instead finds a named safe interval and directly bounds the union of remaining failures. No assertion about a uniform third-moment bound.

The source's limitation of one particular elementary argument is not a logical obstruction to all closed-form methods. Indeed its own "unreachable" compact example is reached by the sharp width test. Low-density small-core cases k<=8 are the next finite-to-infinite boundary, not resolved here.
