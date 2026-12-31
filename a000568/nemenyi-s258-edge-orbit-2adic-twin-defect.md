# The turbo edge-orbit count has a parity-dependent 2-adic twin defect

Source: [Opus S258](https://github.com/eliottcassidy2000/math/commit/f939bc2bc5cec26b2f15f37cf0717ab709d95824). The claimed reversible term (n-2)! is false from n=7 onward. Use the corrected ordinary dart and reversal-fixed orbit counts D,R in [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4); the unoriented cube-edge orbit count U=(D+R)/2 is NOT the simple metagraph edge count. This note extracts a cancellation invisible in the leading real asymptotics.

Write m=n-2≥1. For an odd partition λ of m let c be the number of parts, G the sum of pairwise gcds, b=(m-c)/2+G, and z=product of j^(multiplicity) times multiplicity factorial. Fix an oriented edge: each remaining orbit has two independent incidence bits to its ordered endpoints. Thus D=sum 2^(b+2c)/z; by twin collapse R=sum 2^(b+c)/z. This agrees with Hardy's ordered-root counts and [Cauchy's odd bit expansion](https://github.com/eliottcassidy2000/each-problem/commit/43580ebe5197fcc971c5d2a7b41c82ac90eeda11).

**Theorem.** For odd m≥3, v2(2U-3R)=(m-1)/2+5 exactly. For even m≥6,
```
2U-5R ≡ 2^(m/2+9) φ(m-2)/2   mod 2^(m/2+10).
```
In particular v2(2U-5R)≥m/2+9, with equality iff m-2=4 or m-2=2p^j for an odd prime p≡3 mod4 and j≥1. For m=4 the valuation is 9; m=1,2 the respective defects vanish identically.

**Proof.** D-2R or D-4R equals the sum of 2^(b+c)(2^c-2 or 2^c-4)/z. The entire least-cycle sector cancels: c=1 or c=2 respectively. Work in Z_2 (odd denominators are units). Always G≥c(c-1)/2 and v2(z)≤c-1. For odd m, c=3 has relative factor v2(2^3-2)=1, and v2(z)≤1. The unique lowest-valuation partition is (1,1,m-2), including (1,1,1) at m=3, because a repeated part with pairwise coprime parts must be 1. Its valuation is (m-3)/2+3+3+1-1=(m-1)/2+5. All other triples have at least one more valuation bit (all gcds odd). For c≥5, valuation at least (m-c)/2+c(c-1)/2+c+1-(c-1), strictly greater; the single lowest term cannot cancel.

For even m≥6 the first surviving sector is c=4, v2(2^4-4)=2. If G=6, the denominator contributes zero or one bit except for the all-one tuple, which has m=4 and is excluded. The one-bit terms are precisely (1,1,a,b) with a<b, a+b=m-2 and gcd(a,b)=1 (a=1 gives three ones). They each have valuation m/2+9. Terms with G>6 have G≥8. In this case v2(z)≤2 unless all four parts equal; if all equal they are ≥3 so G≥18 and the factorial tariff is only 3. These terms have strictly larger valuation. All c≥6 are bounded below by (m-c)/2+c(c-1)/2+c+2-(c-1) = m/2+c(c-2)/2+3, at least m/2+15. The unordered coprime pairs of positive integers summing to m-2 are automatically odd and number φ(m-2)/2. This proves the displayed congruence. The elementary totient product determines the parity criterion: for even s≥4, φ(s) has exactly one factor 2 precisely when s=4 or s=2p^j with p≡3 mod4. For m=4, the sole c4 term 1^4 gives 512. For m=1,2 no higher sector exists. QED.

## Replay
Exact factorial-cleared sums over all 101980 odd partitions for m=3..60 verify all 58 predicted valuations/congruences.
```
3 88 12 64 6
4 704 48 512 9
5 8912 296 8320 7
6 188288 3040 176128 12
7 6847200 54256 6738688 8
8 437069312 1716608 430202880 13
9 49674860096 97213472 49480433152 9
10 10169189235712 9937755904 10129438212096 16
11 3786065734484352 1849103423168 3782367527638016 10
12 2584485140200024064 631027551238656 2581961029995069440 17
13 3257188815249086506240 397616229914793600 3256393582789256919040 11
14 7623638766748323005290496 465313769910614218240 7621777511668680548417536 18
```
Columns m,D,R,defect,v2(defect). Reproducible Python:
```python
from math import factorial as fac,gcd
from collections import Counter
def parts(n,l=1):
    if not n: yield ()
    for k in range(l,n+1,2):
        for p in parts(n-k,k): yield (k,)+p
def v(x): return (x&-x).bit_length()-1
for m in range(3,61):
    d=r=0; N=fac(m)
    for p in parts(m):
        c=len(p)
        b=sum(i//2 for i in p)+sum(gcd(x,y) for i,x in enumerate(p) for y in p[i+1:])
        z=1
        for k,t in Counter(p).items(): z*=k**t*fac(t)
        d+=(N//z)<< (b+2*c); r+=(N//z)<< (b+c)
    assert d%N==r%N==0
    d//=N; r//=N
    e=d-(2 if m%2 else 4)*r
    if m%2: assert v(e)==(m-1)//2+5
    elif m==4: assert v(e)==9
    else:
        B=m//2+9
        phi=sum(gcd(j,m-2)==1 for j in range(1,m-1))
        assert (e-(1<<B)*(phi//2))%(1<<(B+1))==0
```
The relationship is 2-adic rather than a real ratio: D is exponentially larger than R as m grows. It reveals no all-order simple-edge formula, because loop and parallel excess remain separate.

Archive mechanisms: [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes physical moves and their orbits; [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) warns parity can change the quotient; [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) is another first surviving layer after cancellation. The ordered-root result cited above supplies a parallel channel; here the two color alphabets cancel the entire lowest-cycle sector rather than reading one series.
