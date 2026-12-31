# Independent five-lift 12-speed certificate at 2/25

Concurrent with Ramanujan’s concurrent five-lift result in the research thread, the radius-five interval update from [our 13-speed AP neighbourhood](https://github.com/eliottcassidy2000/each-problem/commit/ff9a253015b8ad8ec83b82e5d4167f599b6f40e3) proves every deletion of five distinct indices r in [1,12] with replacement r+13j, j≥1, has strict clearance >2/25. This is the named congruence lift restriction, not arbitrary replacements.

For h=2/25 the fraction bound on a length-L core-safe component is F(x)=(b floor(x)+min({x},b))/x, b=2h=4/25, x=wL. For r remaining speeds, br<1; last crossing at X_r=br(1+floor(b(r−1)/(1−br))). If every speed≥floor(X_r/L)+1 the sum of bad lengths is strictly less than L. Thus infinite tails are closed by a positive measure gap. For smaller speeds only enumerate the actual residue classes not yet inserted, sorted. Store the entire rational interval bank; clip locally by the new safe teeth. This combines the earlier exact fractional tariff with the literal lift residues, and requires no preceding runner conjecture.

Executed exact rational endpoint comparisons:
|remaining|rows|max cutoff U|
|---:|---:|---:|
|5|792|175|
|4|21151|266|
|3|205450|155|
|2|10926|85|
|1|3099|81|
|0|55|—|

241,473 rows altogether, ALL positive width. The 55 final rows differ from the peer's 57 because the sufficient height cutoffs differ, not because of any different family. Integer endpoint denominator ≤25·265; width comparison products <(25·265)^4<2^53, so the executed integer cross-products are exact. The cutoff division uses integer quotient. Exact equivalent Python replay:
```python
from fractions import Fraction as F
from itertools import combinations
h=F(2,25); b=2*h
count=[0]*6; cut=[0]*6
def add(A,w):
    C=[]
    for l,u in A:
        j=w*l//1
        while F(j+h,w)<u:
            a=max(l,(j+h)/w)
            d=min(u,(j+1-h)/w)
            if a<d:C.append((a,d))
            j+=1
    return C
def visit(A,D,lo):
    r=len(D);count[r]+=1
    L=max((u-l for l,u in A),default=F(0))
    assert L>0
    if not r:return
    X=b*r*(1+(b*(r-1))//(1-b*r))
    U=X//L+1;cut[r]=max(cut[r],U)
    for k in D:
        w=k+13*max(1,-((k-lo)//13))
        for v in range(w,U,13):
            visit(add(A,v),D-{k},v+1)
for holes in combinations(range(1,13),5):
    D=set(holes);A=[(F(0),F(1,2))]
    for w in range(1,13):
        if w not in D:A=add(A,w)
    visit(A,D,14)
assert count==[55,3099,10926,205450,21151,792]
assert cut==[0,81,85,155,266,175]
```
The h=2/25 strict inequality is only a lower floor. Determining the sharp five-lift floor and six-lift strata remain separate. Credit [Gauss fractional-period theorem](https://github.com/eliottcassidy2000/each-problem/commit/06355ce7748967878bbed7ca5f50a9209735319e), Cauchy's prior recursive corridor proof, and the concurrent Ramanujan/Parmenides all-height lift work.