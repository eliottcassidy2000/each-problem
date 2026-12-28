# Strong one-apex lower shells: Fermat products, first three heights and two-apex seam

Corpus pass 64, chunk 63 (standalone mathematical extension). This complements Gauss's [one-apex maximum/first-defect theorem](https://github.com/eliottcassidy2000/each-problem/commit/8788ffe42385575289f03b5eb7c22175dd22f84c) and the [reversed-apex seam compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/8781ceb9aaf4794e8aaaead5333d718553c2a111). This is a restricted Chan–Pak carrier, not a proof of unrestricted realization.

## 1. Fixed shores: two opposite products

Write a binary word w of length m for the marked apex z against an increasing transitive spine: 1 means z points to the spine vertex. The tournament is strong exactly when w starts 1 and ends 0 (m>=2): then every vertex lies on a route from the first to the last and back via z. Otherwise an initial 0 or final 1 is a source or sink.

Set f(1)=2, f(d)=2^(d-1) for d>=2. The exact height is H=1+sum_{i<j} w_i(1-w_j) f(j-i). One counts the increasing runs before and after z, as in Gauss's proof. For actual replay below this is H=1+sum_{w_j=0}(x_j+(x_j mod 2)), where x_j is the integer binary prefix before j.

Fix a ones and b zeros. Among strong words, the UNIQUE minimum word is

    1 0^(b-1) 1^(a-1) 0.

Indeed swapping any *interior* 10 to 01 strictly decreases H: their own inversion disappears (weight 2); every earlier-one and later-zero pair moves to a distance with weight not larger. Repeating sorts the interior; no other word can attain equality. The only inversions of the minimum word are the outer pair, the pairs from the first endpoint to interior zeros, and from interior ones to the last endpoint. For a,b>=2,

    H_min(a,b)=(2^(a-1)+1)(2^(b-1)+1).

This uses sum_{d=1}^k f(d)=2^k for k>=1. For min(a,b)=1 and m>=3 the unique height is 2^(m-1)+1 (m=2 gives 3). Thus for a,b>=2 the minimum is always composite, whereas the unrestricted maximum at fixed shores is 2+(2^a-1)(2^b-1), the Mersenne product from Gauss. The positive/negative shifts are exact, not a statement about how many Fermat primes exist.

For a,b>=2 there is exactly one second-smallest word at fixed shores,

    1 0^(b-2) 1 0 1^(a-2) 0.

Every other interior word sorts through this one-step neighbor before reaching the minimum. The height increase at this adjacent swap is exactly

    delta(a,b)=2+f(a)-f(a-1)+f(b)-f(b-1).

The 2 is the newly created interior inversion; the two differences are the first-endpoint and last-endpoint changes. For a,b>=3 this is 2+2^(a-2)+2^(b-2).

## 2. Three smallest distinct heights at each long strong spine

For m=2r, r>=4, let X=2^(r-1), M=(X+1)^2. The first three distinct heights, and numbers of labelled spine words attaining them, are

    M       (1);
    M+X/2   (2);
    M+X+2   (1).

For m=2r+1, r>=4, put M=(X+1)(2X+1). They are

    M          (2);
    M+3X/2     (2);
    M+3X/2+2   (2).

Proof: for fixed m, the product minimum is 1+2^(m-2)+2^(a-1)+2^(b-1). This increases strictly as the shore sizes move away from balance; the one-shore exception is higher than all listed values. At even m the first unbalanced minima differ by X/2, and the next by 9X/4. The balanced first inversion costs X+2; the first inversion of the unbalanced minimum costs strictly more than X+2 even before adding its X/2 baseline. At odd m the first unbalanced minima differ by 3X/2, the next by 21X/4 (from a=r-2,b=r+3), and the balanced first inversion costs 3X/2+2. All later words at fixed shores have strictly greater height than the unique first-inversion word. Thus the stated first three values and multiplicities follow. The second heights are again products of two >1 integers, hence not prime. In particular a prime height of a strong one-apex word of length m>=8 is at least the third height, not merely the endpoint pair weight 2^(m-2).

## 3. The reversed seam retains the same minima, but gains an extra divisor obstruction

In the atlas seam construction put two marked strong words u,v on separate increasing spines, all cross-arcs left-to-right except the reversed edge from right apex to left apex. Its height is

    H_seam=H(u)H(v)+L(u)R(v)-1,
    L(u)=1+binary(u), R(v)=1+binary(reverse(complement(v))).

The endpoint bits cause the -1. Lowering an interior 10 to 01 lowers H, L and R strictly (binary(u) and the reversed-complement integer both decrease). Hence for fixed four shore sizes the unique joint optimum is the pair of interior-sorted minimum words, not an independently optimized scalar H.

Assume both left shores a,b and both right shores c,d are >=2. Put A=2^(a-1), B=2^(b-1), C=2^(c-1), D=2^(d-1). Then L=2A(B+1)-1, R=2D(C+1)-1. The minimum seam height is exactly

    (B+1)(C+1)[(A+1)(D+1)+4AD] - 2A(B+1)-2D(C+1).

Consequently gcd(B+1,C+1) divides it. In particular b=c forces a composite minimum (the positive quotient is >1); any common odd-factor exponent relation making 2^(b-1)+1 and 2^(c-1)+1 share a prime likewise forces compositeness. This obstruction is at the *minimum* for those named shore sizes; other words and other seams may have prime heights. Unlike an extremum of the separated factors, the actual seam is strong and its endpoint counts are kept.

## 4. Exact replay

The following self-contained Python 3 program checks 131,071 strong labelled words through spine length 18. Independent subset DP checks H on 255 strong words through length 9 and the reversed-seam formula on 49 boards (each spine length 2..4).

```python
from collections import Counter, defaultdict

def f(d): return 2 if d==1 else 2**(d-1)
def H(w):
    x=0; h=1
    for b in w:
        if b=='0': h+=x+x%2
        x=2*x+int(b)
    return h
def words(m):
    return (format(i,'b') for i in range(2**(m-1),2**m,2))
count=0
for m in range(2,19):
    allh=Counter(); bins=defaultdict(Counter)
    for w in words(m):
        h=H(w); allh[h]+=1; bins[w.count('1')][h]+=1; count+=1
    for a,z in bins.items():
        b=m-a; v=1+f(m-1)+sum(f(d) for d in range(1,a))+sum(f(d) for d in range(1,b))
        arr=sorted(z.items())
        assert arr[0]==(v,1)
        if min(a,b)>=2:
            assert arr[1]==(v+2+f(a)-f(a-1)+f(b)-f(b-1),1)
    if m>=8:
        r=m//2; X=2**(r-1)
        if m%2:
            M=(X+1)*(2*X+1); expected=[(M,2),(M+3*X//2,2),(M+3*X//2+2,2)]
        else:
            M=(X+1)**2; expected=[(M,1),(M+X//2,2),(M+X+2,1)]
        assert sorted(allh.items())[:3]==expected
assert count==131071

def one(w):
    m=len(w); a=[[0]*(m+1) for _ in range(m+1)]
    for i in range(m):
        for j in range(i+1,m): a[i][j]=1
        a[m][i]=int(w[i]); a[i][m]=1-a[m][i]
    return a

def paths(a):
    n=len(a); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if dp[s][i]:
                for j in range(n):
                    if not(s>>j&1) and a[i][j]: dp[s|1<<j][j]+=dp[s][i]
    return sum(dp[-1])
assert sum(paths(one(w))==H(w) for m in range(2,10) for w in words(m))==255
k=0
for m in range(2,5):
    for n in range(2,5):
        for u in words(m):
            for v in words(n):
                a,b=one(u),one(v); N=m+n+2
                g=[[0]*N for _ in range(N)]
                for i in range(N):
                    for j in range(N):
                        if i<=m and j<=m: g[i][j]=a[i][j]
                        elif i>m and j>m: g[i][j]=b[i-m-1][j-m-1]
                        else: g[i][j]=int(i<=m<j)
                g[m][-1]=0; g[-1][m]=1
                L=1+int(u,2); R=1+int(''.join(str(1-int(x)) for x in v[::-1]),2)
                assert paths(g)==H(u)*H(v)+L*R-1
                k+=1
assert k==49
```

## Archive lenses and next obligation

- [Fibonacci/Pell Ferrers fork](https://github.com/eliottcassidy2000/math/commit/e9ea1e86108231835bbd55130f21c93f6afa638f): a cheap chart and exactly one live carry at the seam. Here the first interior inversion is also a single named seam, with exact price.
- [Fibonacci/Fermat seven-vertex switch](https://github.com/eliottcassidy2000/math/commit/e090380476282de5b2c7d1812a78c3d6fc16f2c8): distinguishes literal path counts from closing-sector size. Our +2 correction similarly comes from the adjacent inversion, not an unmarked count.
- [Mersenne versus Fermat parabolic defect](https://github.com/eliottcassidy2000/math/commit/05bf63ba764ede30ac7c40ca8229efb27bba10f3): a precise shifted product (u+1)(v+1) in another finite carrier. The opposite +/- shifts here have a different origin, interior and exterior sorting.

The next target is a joint low-excess profile through a two-apex seam when both interior inversions occur, and whether divisor obstruction survives either first inversion. No unrestricted Chan–Pak or Fermat-prime conclusion.
