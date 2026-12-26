# Sharp right endpoint of the L229 named two-rise test

Keep the [independently checked L229 receipt](https://github.com/eliottcassidy2000/each-problem/commit/8171eeb5eb958bac342688cf97c5636c6ae678ee)'s entry floor L=11235000000000000000000, first climb k>=6, first arrival floor Z-1=57046187113065314181446 and required second arrival T=2^119-1. The first positive two-block witness is exactly **60411933919894174695423**, with k,l,b,l'=(60,1,21,1). This is a sharp range for the *local test*, not a cycle or an extension of the upstream estimates.

Write n=2^k u-1, n1=(3^k u-1)/D with D=2^l and l>=1. Fix the exact second odd-run length b, B=2^b. The exact valuation condition n1+1=B mod 2B gives one progression for u modulo 2BD, namely (1+D(B-1))/3^k. Reaching T after the second cooldown, even with only a single halving, requires n1>=ceil((2T+1) B/3^b)-1. Therefore enumerate only card intervals above that bound and test the least u in each progression. This relaxes the second cooldown, so a lower-end nonexistence is rigorous. The first witness realizes cooldown 1, making the boundary exact. This is the two-block instance of the [affine receipt](https://github.com/eliottcassidy2000/each-problem/commit/9b33401ae4212b7bdd212f71c9086eddd3660ac8) with an exact instead of a lower valuation in the second block.

```python
L,Z,T=11235000000000000000000,57046187113065314181446,2**119-1
cd=lambda a,b:(a+b-1)//b
def scan(w):
    U=2**w-2
    best=None; cards=hits=0; max1=0
    for k in range(6,w):
        p,q=3**k,2**k
        hi=(U+1)//q
        D=2
        while (nmax:=(p*hi-1)//D)>=Z:
            max1=max(max1,nmax)
            for b in range(1,(nmax+1).bit_length()):
                B,R=2**b,3**b
                N=cd((2*T+1)*B,R)-1
                if N>nmax: continue
                cards+=1
                low=max(cd(L+1,q),cd(max(Z,N)*D+1,p))
                M=2*B*D
                a=(1+D*(B-1))*pow(p,-1,M)%M
                v=low+(a-low)%M
                if v>hi: continue
                hits+=1
                x=q*v-1
                if best is None or x<best: best=x
            D*=2
    assert max1<T
    return cards,hits,best
assert scan(75)==(58496,0,None)
assert scan(76)==(65323,3,60411933919894174695423)
x=60411933919894174695423
trace=[]
for _ in range(2):
    k=l=0
    while x%2: x=(3*x+1)//2; k+=1
    while x%2==0: x//=2; l+=1
    trace.append((k,l,x))
assert trace==[(60,1,1110627151231526923972757002649599),
              (21,1,2769840306931368840637008237220388137)]
assert trace[-1][-1]>=T
```

The moving-clipping, valuation-tree and sharp-port analogies are archived respectively at [nested deadline windows](https://github.com/eliottcassidy2000/math/commit/a59f1469643077faec9e53b117d033eab99e8874), [all-minor return valuation](https://github.com/eliottcassidy2000/math/commit/0a8d8c0b7c121cd7ed3c125362c5924c86908a6c), and [sharp seven-replacement witness](https://github.com/eliottcassidy2000/math/commit/ff4ab34832f22daa793e05dd5b1daf250e1187a1).
