# Three-even-step equal-clock merges: complete nearest-displacement law

This extends the two-even-step classification in the ongoing equal-clock basin discussion. Use the shortcut map T(x)=x/2 for even x and (3x+1)/2 for odd x. A length L=k+t word with k odd steps and t even steps has affine clock
```
2^L T^L(x)=3^k x+C.
```
If the jth even step follows a_j odds, 0<=a_1<=...<=a_t<=k, and r=2/3, the exact carry is
```
C/3^k = 1−2^t r^k + sum_{j=1}^t 2^(j−1) r^(a_j).
```
This follows by delaying each subsequent odd term by one binary position for each inserted even step, or by summing the geometric tail. Thus equal-clock, equal-k merges occur exactly when the displayed sum differs by an integer; a competitor with larger carry joins from a smaller root. Its residue is enforced by the affine congruence, not merely a formal carry.

## The three-even theorem
For every k>=1 and t=3, put f(a,b,c)=r^a+2r^b+4r^c. In each congruence fiber modulo 1, order the f-values. Every consecutive gap is exactly 1, except the single zero-residue fiber
```
(0,1,1), (0,0,0), f=5,7
```
whose gap is 2. In particular every forward-ballot root (all prefix multipliers >=1) which has a strictly smaller equal-clock equal-k competitor has nearest displacement 1. The exception begins with an even step and is not ballot. There are no larger nearest displacements in the three-even family, at any clock length.

### Proof by reduced denominator
When b<c (type U), f=4r^c+(r^a+2r^b); its reduced 3-adic denominator depth is c. For a<b=c (type V), f=r^a+4r^(c−1); depth c−1, including the special a=c−1 giving leading coefficient 5. If all three indices equal c (type W), f=7r^c=4r^c+2r^(c−1) for c>=1. The only integer cases are U none, V=(0,1,1) depth zero, W=(0,0,0) depth zero. At positive depth j, every U has c=j, V has c=j+1, W has c=j. The special V with a=j has reduced coefficient 5*2^j modulo 3; U, ordinary V and W have coefficient 4*2^j (or 7*2^j), so the special V is alone.

Subtract the common 4r^j in the remaining cases. U remainders are r^a+2r^b, b<j; V remainders r^a, a<j; W remainder 2r^(j−1). Now:
- U–U: the off-diagonal two-term remainder has denominator depth b and leading coefficient 2*2^b, while diagonal a=b=t reduces to 2r^(t−1) for t>=1, or to 3 for t=0. Equal residues either coincide or are the pair (t,t) and (0,t−1), difference 1. This is the two-even-step rule.
- V–V: distinct indices have distinct denominator depths, so never collide.
- U–V: at positive remainder depth the coefficients 2 and 1 differ modulo 3, hence only integer remainders can match. The V remainder 1 (a=0) meets U remainders 2,3 (diagonal t=1,0), whenever present. For j>=2 both are present, giving consecutive integers.
- U–W: for j>=2 the only match is U with a=0,b=j−1, giving W remainder plus 1. At j=1 W remainder 2 meets the integer U remainder 3.
- V–W: at positive remainder depth the distinct coefficients prevent congruence; at j=1 the V remainder 1, W remainder 2, U remainder 3 form a consecutive chain.
There is no overlap between noninteger and integer remainder classes. These comparisons establish every fiber and gap. At the maximal index j=k some V candidates are absent; this can delete the smallest term in the integer remainder chain but cannot create a gap. Thus the statements hold at finite k as well.

## Extension and limits
An equal-clock merge survives every common suffix, because C-difference is multiplied by 3 for each further odd step and both branches share the same future parity. Therefore the nearest positive displacement of a given ballot cylinder can never increase in its descendants once a merge is known. Any unbounded-nearest construction must introduce new first-merge cylinders, and must involve >=4 even steps; in fact for the observed 25-clock counterexample many more are present. For unrestricted words one even-free suffix after a single odd step gives unbounded nearest displacement by placing that odd at later and later positions of fixed parity; those words begin even, so this does not resolve the ballot restriction.

More generally, a ballot word has a_j>=ceil(j log 2/log(3/2)), so each term 2^(j−1) r^(a_j)<=1/2. If both competitors are ballot, the displacement is at most floor(t/2). This is not an upper bound on the actual smaller-root bank, in which the competitor may start with an even step.

## Verification
Exact bucket checks through k=35 on all triples (a,b,c) reproduced the allowed gaps and the unique exception for each k, with 5890 ballot adjacent-gap entries and no ballot displacement greater than one. Reproducible code:
```python
from collections import defaultdict
from itertools import combinations_with_replacement
for k in range(1,36):
    p=3**k; V=[2**a*3**(k-a) for a in range(k+1)]; d=defaultdict(list)
    for a,b,c in combinations_with_replacement(range(k+1),3):
        D=V[a]+2*V[b]+4*V[c]
        d[D%p].append((D,a,b,c))
    for rem,L in d.items():
        L.sort()
        for x,y in zip(L,L[1:]):
            assert y[0]-x[0]==p or (rem==0 and x[1:]==(0,1,1)
                    and y[1:]==(0,0,0) and y[0]-x[0]==2*p)
            if all(3**a>=2**(a+j) for j,a in enumerate(x[1:],1)):
                assert y[0]-x[0]==p
```
This is an exact all-length restricted odd/even word classification, not a global Collatz proof. The existence of arbitrarily large nearest displacement in the forward-ballot bank remains open.
