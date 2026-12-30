# Bounded retiming has the same quadratic synchronization tax

December 30, 2026. Transfer 731, source S318 (index 5378). AI-assisted derivation, independently checked carry identity. Restricted terminal charts, not Chan–Pak coverage.

Source: [dyadic switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/DYADIC_SWITCH.md), [bidirectional reservoir](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/BIDIRECTIONAL_RESERVOIR.md), [readiness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/READINESS_CHECK.md). The archived O(r^3) bounded-retiming count improves to O(r^2).

Let K(0)=0, K(2x)=K(x), K(2x+1)=K(x)+x+(x mod2). For fixed rational a,b, positive fixed integers h1 != h2, fixed shift t and any bounded error E(x), count nonnegative integers x<2^R with
```
|a x - h1 K(x) + h2 K(x+t) + b + E(x)| <= L,
```
where x+t>=0 and L is fixed. The count is O(R^2), with a constant depending on the fixed data and the bound on E. This includes the actual two-chart difference with fixed low seams: the extra parity terms are bounded. Swapping charts and translating x reduces to t>=0 (the cutoff changes by O(1)). The t=0 argument is the archived one.

Write V(x)=sum b_i 2^(-i-1), where b_i are binary digits starting at the low end. Unwinding K gives |K(x)-x V(x)| <= 1+floor(log2 x) for x>=1: for each set bit the corresponding floor differs from x/2^(i+1) by <=1, and the adjacent-bit correction is 0 or 1. Hence each near-match satisfies
```
|x [a-h1 V(x)+h2 V(x+t)]| <= C(1+log2(x+1)).
```
The bounded t V(x+t) is absorbed in C.

Choose p with M=2^p>t. For each residue r=x mod M without a carry, V(x+t)-V(x) is a fixed constant. The archived reversed-grid argument gives O(u+1) candidates in shell 2^u<=x<2^(u+1), because d=h1-h2 is nonzero and V on the shell is a translated 2^-u grid. Summing gives O(R^2).

For a carrying residue r>=M-t, put r'=r+t-M. Let j be the exact number of trailing ones in floor(x/M), including j=0. Put m=p+j+1, write x=2^m Z+y and x+t=2^m Z+y', with
```
y=r+M(2^j-1),  y'=r'+M2^j.
```
This convention includes the case all existing high bits are ones, with Z=0 and an implicit leading zero. Let v=rev_p(r), v'=rev_p(r'). The precise carry identity is
```
a-h1 V(x)+h2 V(x+t)
 = a - A0 + (2h1+h2 - d V(Z))/2^m,
A0 = [h1(v+1)-h2 v']/M.
```
Indeed rev_m(y)=(v+1)2^(j+1)-2 and rev_m(y')=v'2^(j+1)+1. Note the residual coefficient is strictly positive, uniformly between positive constants depending only on h1,h2: 0<=V(Z)<1.

If a != A0, all sufficiently large j have |a-h1 V(x)+h2 V(x+t)| >= |a-A0|/2; the near-match inequality bounds x absolutely. For the finitely many other j there is a fixed difference V(x+t)-V(x), and the same reversed-grid argument gives O(R^2) in total. If a=A0, positivity gives Z<=x/2^m <= C'(1+log2(x+1)) <= C'(1+m+log2(Z+1)). Thus Z=O(m+1). For each j<=R there are only O(p+j+1) possible high integers Z; their low digits are already forced. Summing gives O(R^2). Finite union over residues and a fixed finite shift menu preserves the bound.

The resonant carry branch, which looked like an extra factor R, therefore cannot synchronize at arbitrary high-prefix scale: long carry forces the remaining high word to have numerical value only linear in the carry length. This depends on physical terminal h>0; signed fake reservoirs would not justify the positivity argument.

## Replay

The integer identity was verified for all t=1..32, all carrying residues r, j=0..10, h1,h2=1..5 (145,200 checks); exact replay:

```python
def rev(x,m):
    return int(f'{x:0{m}b}'[::-1],2)
n=0
for t in range(1,33):
    p=t.bit_length(); M=2**p
    for r in range(M-t,M):
        rp=r+t-M
        for j in range(11):
            m=p+j+1
            y=r+M*(2**j-1); yp=rp+M*2**j
            for h1 in range(1,6):
                for h2 in range(1,6):
                    A=(h1*(rev(r,p)+1)-h2*rev(rp,p))*2**(j+1)-h1*rev(y,m)+h2*rev(yp,m)
                    assert A==2*h1+h2
                    n+=1
assert n==145200
```

Three structural connections: [signed voltage-lift constraint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md) keeps the ordinary sheet data instead of only a merged invariant; the residue/carry partition here does exactly that. [Tight suffix factors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/TIGHT_SUFFIX_FACTORS.md) require literal independent factors rather than the same generating function: long-carry branches are not independent of high-word size. [Descent and glue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/DESCENT_AND_GLUE.md) requires the actual middle endpoint, not equal scalar values; bounded retiming still has zero density. The peer's [quartic field block compiler](https://github.com/eliottcassidy2000/each-problem/commit/70d0d6094060a5e94f906104fec882065510d64f) likewise distinguishes a real block system from a mere count, but its quadratic-tower route is independent of this arithmetic bound. No arbitrary-target lift is proved.
