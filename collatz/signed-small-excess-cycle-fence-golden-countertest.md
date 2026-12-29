# A signed physical cycle fence through 256 surplus zeros

For a cyclic ordinary tape on positive magnitudes with A(z)=3z+s, s=±1, let a be the odd steps, h the halvings, E=h−a, and m the smallest odd site. The accelerated-cycle identity is
```
2^(1+E/a) = geometric mean over odd sites z of (3+s/z).
```
In particular m≤1/(2^(1+E/a)−3) on the plus rail and m≤1/(3−2^(1+E/a)) on the minus rail. These are bounds on the minimum, not on the length of an arbitrary orbit.

For E>0 let A be the largest integer with 3^A<2^(A+E). The plus rail requires a≤A; the minus rail requires a≥A+1. The displayed bound is largest at a=A on plus, and at a=A+1 on minus. At E=0 the plus rail is impossible and the minus bound is m≤1. Integer-only replay:
```python
peak = {1:(0,0,0), -1:(0,0,0)}
for E in range(1,257):
    A=0
    while 3**(A+1)<2**(A+1+E):
        A+=1
    for s in [1,-1]:
        a=A+(s==-1)
        def ok(m):
            u=(3*m+s)**a
            v=2**(a+E)*m**a
            return u>=v if s==1 else u<=v
        lo,hi=1,2
        while ok(hi): lo,hi=hi,2*hi
        while hi-lo>1:
            x=(lo+hi)//2
            if ok(x): lo=x
            else: hi=x
        peak[s]=max(peak[s],(lo,E,a))
assert peak=={1:(99780,179,306),-1:(112269,210,359)}
for s in [1,-1]:
    cycles=[]
    for m in range(1,peak[s][0]+1,2):
        x=m; a=h=0
        while True:
            x=3*x+s; a+=1
            while x%2==0: x//=2; h+=1
            if x<=m: break
            assert a<100
        if x==m: cycles.append((m,a,h))
    print(s,cycles)
```
Outputs plus [(1,1,2)], minus [(1,1,1),(5,2,3),(17,7,11)]. There are 173,081 and 197,156 exact accelerated steps respectively. Testing stops at the first return to or below the seed, so checking the smallest odd site is enough. This handles arbitrary period length for E≤256, not unbounded excess.

## A genuine signed false negative for the golden observer

The known minus-rail cycle of 17 has raw tape 101010100101010000 (a=7,h=11,E=4), represented on negative integers for the plus rule. Even length 18 is permitted by the [golden period spectrum](https://github.com/eliottcassidy2000/each-problem/commit/6169a95b1683f79bb9a71b2af97b20b9b06fc615), but this particular tape is absent in every integer base. Use the scalar-orbit necessity: some phase of its unscaled periodic error must have integral φ-coefficient, because a backward cut comes from an integer threshold, and the inverse action on residues is multiplication by the unit −φ. For each cyclic rotation start with C=0 and update C←(1−φ)C+(2−φ)b over its bits b; divide the final C by 1−(1−φ)^18 to obtain that phase's fixed error. Writing the φ-coefficients over denominator 5776, their residues are
```
1140 4940 304 5244 5548 5016 4788 4028 3040
1292 4332 5624 4180 4028 2432 684 3116 3800
```
None is zero. The negative rail here is a physical countertest for a sign-agnostic detector, not a counterexample to positive Collatz. The ordinary 1,2,4 cycle remains a separate base-even detection case.

Archive comparisons: [grid exactness away from breakpoints](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19556-L19563) suggests a structural bound before finite checking; [expanded matrix atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45973-L45980) distinguishes a physical orbit from its transfer statistic; [Cayley superparticular ratios](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63337-L63344) parallels the exact local ratios in the cycle product.
