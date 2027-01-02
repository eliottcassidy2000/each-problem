# Four spare edges: exact second crossover for 2-regular observation graphs

Follow-up to [S110e](https://github.com/eliottcassidy2000/each-problem/commit/3343f690d430d1fd62b30d58235c3af89703ba0b) and [Shannon's three-spare-edge theorem](https://github.com/eliottcassidy2000/each-problem/commit/32125b8c23151e98e7614775d37d3d481142a36e). This concerns a 2-regular simple **observation mask**, not the orientation of a tournament. Take even n>=6, and retain the Walsh degree n-4. We count its energy in units 1/(n)_(n-4)^2.

**The unique maximizing cycle partition for every even n>=62 consists of two odd cycles of sizes n/2-x and n/2+x, where x>=0 has parity making n/2+x odd and x^2 is nearest to (9n-43)/4.** In particular the two lengths differ by asymptotically 3 sqrt(n), rather than being nearest-equal. At n=12,14,...,60 four nearest-equal odd cycles uniquely win; at n=10 use (3,3,4); n=8 use (3,5); n=6 ties (6) and (3,3). Nearest-equal means sizes differ by at most two. Finite replay below handles the crossover at 60->62.

## Counting by literal missing edges
Each cycle must omit at least one edge and the selected paths must have even positive lengths. For C_l with h omitted edges, put m=l-h. If m<0 or is odd its score f_h(l)=0; if m=0 its score is 1. Otherwise marking the start of an even path run yields the exact count
  f_h(l)=sum_(1<=c<=min(h,m/2)) (l/c) binom(m/2-1,c-1) binom(h-1,c-1) 4^c.
The c powers weight the independently reversible path components. For any cycle partition the score is the coefficient of y^4 in the product of sum_(h=1)^4 f_h(l)y^h. Consequently at most four cycles contribute.

The possibilities by parity and omitted-edge allocation are:
- One even cycle: f_4(n)=V(n)=(4/3)n^4-24n^3+(452/3)n^2-324n for n>=6.
- Two even cycles a,b: f_2(a)f_2(b)=16a(a-3)b(b-3).
- Three cycles, two odd a,b and even c: 64abc(c-3).
- Four odd cycles: 256abcd.
- Two odd cycles a,b: f_1(a)f_3(b)+f_1(b)f_3(a).

For odd l>=3, f_1(l)=4l; for even l>=4, f_2(l)=4l(l-3). For odd l>=5, f_3(l)=(4/3)l(2l^2-18l+43); when l=3 the value is 1 rather than the polynomial value 28. Hence for a,b>=5 the two-odd score W(n,x), x=(b-a)/2, is
  W=(4/3)n^4-24n^3+(344/3)n^2+(96n-1376/3)x^2-(64/3)x^4.
At a=3 (or b=3), the polynomial is a strict overestimate; therefore it cannot beat an attained unrestricted lattice maximum.

## Exact all-height comparison
For n>=72, each of the two-even, three-cycle, and four-cycle scores is <=n^4, respectively by ab<=n^2/4, ab<= (n-c)^2/4 and c(n-c)<=n^2/4, or AM-GM on four lengths. Meanwhile V(n)>n^4: its leading difference n^4/3-24n^3 is nonnegative and the remaining n^2,n terms are positive. Complete the square in the remaining comparison:
  W-V=(4/3)[54n^2-531n+1849-16(x^2-(9n-43)/4)^2].
Choose x of the required parity nearest to sqrt((9n-43)/4), within one of it. Then |x^2-(9n-43)/4| <= 3 sqrt(n)+1. For n>=72, using sqrt(n)<=n/8, the bracket is positive:
  54n^2-531n+1849-16(3sqrt(n)+1)^2 >= 54n^2-687n+1833 >0.
This choice also obeys n/2-x>=5 as x<=1+1.5sqrt(n). Hence the *actual* two-odd maximum strictly beats V and every other partition. It is attained by the square nearest to (9n-43)/4 over nonnegative integers of the required parity. There is no tie: the center has denominator 4 with odd numerator for even n, whereas the midpoint of two candidate squares of the same parity is integral. Since x=(3/2)sqrt(n)+O(1), the gap of cycle sizes is 3sqrt(n)+O(1).

## Finite exact replay
All nondecreasing partitions into at most four integers >=3, even n=6,...,70, were compared by the coefficient formula. The counts at 60,62 are respectively 12,960,000 (four 15-cycles) and 14,771,360 (19,43). At 62,...,70 the unique winners already obey the above nearest-square rule. Here is the literal reproducible loop (also checked through n=100):

```python
from math import comb
def f(l,h):
    m=l-h
    if h<1 or m<0 or m%2:return 0
    if not m:return 1
    return sum(l*comb(m//2-1,c-1)*comb(h-1,c-1)*4**c//c
               for c in range(1,min(m//2,h)+1))
def parts(n,m=3,r=4):
    if not n: yield ()
    elif r:
        for a in range(m,n+1):
            for b in parts(n-a,a,r-1):yield (a,)+b
def score(p):
    v=[1,0,0,0,0]
    for l in p:
        v=[sum(v[i]*f(l,j-i) for i in range(j)) for j in range(5)]
    return v[4]
for n in range(6,72,2):
    ps=list(parts(n)); m=max(map(score,ps))
    winners=[p for p in ps if score(p)==m]
    assert all(len(p)==4 and max(p)-min(p)<=2 for p in winners) if 12<=n<=60 else True
    if n>=62:
        xs=[x for x in range(n//2-2) if (n//2+x)%2]
        x=min(xs,key=lambda x:abs(4*x*x-(9*n-43)))
        assert winners==[(n//2-x,n//2+x)]
    print(n,m,winners)
```

The 60->62 transition is separate from the three-spare-edge 77->79 transition. The quartic term in x here is essential, because the first leading n^4 coefficients of one cycle and two balanced odd cycles coincide. The exact tie-breaking adjustment is on scale sqrt(n), not a fixed imbalance.

Archive connections: [even-run path-component distribution](https://github.com/eliottcassidy2000/each-problem/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This is a near-top-degree nonadaptive observer optimum, not the full Hamilton-count extremum.
