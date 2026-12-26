# Fixed excess: decidable eventual minima and four infinite C2'b failure rails

Extend [the E=r+10 infinite rail](https://github.com/eliottcassidy2000/each-problem/commit/5860feddce64be84caa29bf3ac6fceeb61ef5f52) and the [complete finite V-table](https://github.com/eliottcassidy2000/each-problem/commit/bde2f59c1bc3a472799350c593474a4d472d8efc). All minus minima at a fixed excess d=E−r become exactly explicit as a function of r, with a finite algorithm independent of any Collatz conjecture.

## Fixed-excess cutoff

For a realized minus chain with E=r+d, its initial odd source satisfies
m=(2^E+rho)/3^r <= [2^E+2^(E-r)(3^r−2^r)]/3^r=2^d,
using the source's elementary universal margin bound. Thus only positive odd m<=2^d can realize excess d.

Run the actual minus odd map from each such m, stopping at 1 or when the accumulated excess sum(e_i−1)>d. This procedure terminates for every m. If neither terminal event occurred, bounded nondecreasing excess would eventually force e_i=1 forever. Away from 1, n_j−1=(3/2)^j(n_0−1), which cannot stay integral for all j because v2(n_0−1) is finite. Hence infinite continuation with bounded excess is impossible. No arbitrary iteration cutoff is used.

If a start first reaches 1 at odd depth l and excess d, it realizes exactly every depth r>=l at total E=r+d, by appending e=1 loops. Hence for fixed d the least start among the eligible finite bank is a nonincreasing step function of r, ending at a constant A_d when the globally least eligible seed has first reached 1. For every r at or beyond that first-hit length,
```
mu_-(r,r+d) = 3^r A_d - 2^(r+d).
```
The attainable excesses are exactly d>=0 except 1,3. Direct m=(2^(d+1)+1)/3 gives every even d; for odd d>=5 prepend an even exponent e=d−3 to the first-hit minus chain at 11 (excess4). The numerator 2^e·11+1 is divisible by 3 for even e, so m=(2^e·11+1)/3 is positive odd and adds excess e−1=d−4. For d=1 or3 inspect m<=2^d: starts 1,3,5,7 realize only 0,2 or never hit1. This covers existence independently of the finite census.

## Complete seed bank through d=22

Each entry (A_d, first-hit depth):
```
0:(1,0) 1:– 2:(3,1) 3:–
4:(11,1) 5:(15,2) 6:(29,2) 7:(39,3) 8:(53,4) 9:(69,5)
10:(95,6) 11:(57,9) 12:(113,9) 13:(65,12) 14:(87,13)
15:(173,13) 16:(231,14) 17:(309,15) 18:(273,17) 19:(545,17)
20:(485,19) 21:(647,20) 22:(857,21)
```
Exact replay of every odd m<=2^22, stopping only by excess or first hit, used 50,304,891 odd steps, maximum visited integer 2,195,383,955,275, maximum depth 69.

The cross-depth blocked construction from the previous proof shows that whenever A_(d+1)<A_d, C2'b fails on the entire excess-d rail once both required lengths are present. The displayed bank therefore certifies the following infinite rails, for all r>=r0:
| d | r0 | A_d | shorter A_(d+1) | minimum gap / 3^r |
|---:|---:|---:|---:|---:|
|10|10|95|57|38|
|12|13|113|65|48|
|17|18|309|273|36|
|19|20|545|485|60|

There may be earlier failures on the same rail (as already at r=9,d=10 and r=12,d=12), or infinite rails from blocked words not obtained by shorter actual minus chains. We do not claim exhaustiveness of all infinite C2'b failure mechanisms.

```python
D=22
best=[None]*(D+1)
for m in range(1,2**D+1,2):
    n=m; d=0; l=0
    while n!=1 and d<=D:
        x=3*n-1
        e=(x & -x).bit_length()-1
        n=x>>e; d+=e-1; l+=1
    if n==1 and d<=D and best[d] is None:
        best[d]=(m,l)
assert [(i,max(best[i][1],best[i+1][1]+1),
         best[i][0]-best[i+1][0])
        for i in range(D) if best[i] and best[i+1]
        and best[i+1][0]<best[i][0]] == [(10,10,38),(12,13,48),(17,18,36),(19,20,60)]
```

This answers one fixed-excess version of the source's trailing-loop minimum stabilization question. It does not imply convergence of all minus or plus starts; the finite stopping rule ends once accumulated excess crosses the declared cutoff, long before arbitrary trajectories need settle.
