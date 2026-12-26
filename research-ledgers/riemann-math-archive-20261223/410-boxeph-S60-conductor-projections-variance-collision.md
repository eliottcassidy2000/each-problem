# Transfer 410 — rational conductor projections and a physical variance collision

Source: [Boxeph S60, LEM-031](https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064), [factorization statement at archived revision](https://github.com/eliottcassidy2000/math/blob/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064/01-canon/theorems/LEM-031-factorization-law-frame-distribution.md). Continuation of [Transfer 409](https://github.com/eliottcassidy2000/each-problem/commit/bd575b6b6c2a2af07a39652be0ad3d9d96d3e0d8): same owner-resolved signed divisor coincidence data force the same mean. They do NOT determine the variance, even on literal seven-speed sections, and the first difference can be located at a single primitive conductor.

## 1. The conductor ledger without complex arithmetic

Use P=7 lcm(E) and the nonzero-frequency cross from Transfer 409. Divide by pi² and denote the real rational result by f(w), w in G=(Z/P)^*. An additive difference Delta contributes
`2 eps_i eps_j (B2({wDelta/P})-1/(6P²))`
for ordered cross-owner pairs. B2(x)=x²-x+1/6. The evenness f(-w)=f(w) implies every odd multiplicative character vanishes, including the odd Legendre characters mod 3 and 7 of S60. The later archived correction S61 already recognizes this parity explanation. For the archived character correlation cross(w)=sum_a W(a)X(aw) on a gcd class, if the transform of X is averaged against conjugate chi then the weight factor is summed against chi (not its conjugate); this fixes the convention independently of character choice.

For d|P, let E_d denote conditional expectation onto the reduction w mod d. The reduction of uniform G to units modulo d is uniform. Under CRT for prime powers, conditional expectation projections E_d commute and `E_d E_e=E_gcd(d,e)`: each prime-power tower is nested, and independent coordinates tensor. The component with exact conductor d is therefore
`F_d=sum_(e|d) mu(d/e) E_e f.`
In particular for d>1 this equals the difference product of the successive prime-power projections. Distinct F_d are orthogonal: on some prime tower one has a mean-zero layer where the other is measurable at the preceding layer. They sum to f, since divisor Möbius inversion gives E_P f. In character language these are exactly the sums of characters with conductor d. Consequently
```
M_d=||F_d||² = sum_(e|d) mu(d/e)||E_e f||² >=0,
Var(f)=sum_(d>1) M_d.
```
These are rational numbers and can be computed by residue-class sums alone. For each d, `||E_d f||²= (1/|G|) sum_(a in U_d) (sum_(w mod d=a) f(w))² / (#fiber)`. This is an exact directly usable conductor grouping of the S60 factorization; no characters or complex roundoff are required.

There is also a direct rational conditional Bernoulli kernel. Write h=P/gcd(P,Delta), u=Delta/gcd(P,Delta), g=gcd(d,h), with h=1 allowed. Conditional on w=a mod d, w mod h is uniform over the units congruent to a mod g, by CRT. Inclusion-exclusion over primes of h not dividing g, followed by the Bernoulli multiplication formula, gives
```
E_d[B2({wDelta/P})](a)
 = phi(g)/phi(h) *
   sum_(e|h, gcd(e,g)=1) mu(e) (ge/h) B2((a*u*e^-1 mod g)/g).
```
At g=1 use B2(0). To see the inner formula explicitly, for e coprime to g, the integers b mod h divisible by e and congruent to au mod g can be written b=e v, with v congruent to au e^-1 mod g among h/e possible v. Their B2-sum is (ge/h) B2 of the remaining fractional phase. Multiplying by the reciprocal number of units in the fiber proves the assertion. This includes d=1, the unconditional divisor mean. It can produce each E_d from the sparse signed endpoint ledger rather than materializing the entire unit function.

## 2. Literal physical collision: same full named owner divisor ledger, distinct variance

Use the exact source section convention from [S25 endpoint script](https://github.com/eliottcassidy2000/math/blob/79fad6094af1ed4d17faff3551e27ede4c8ec9cb/04-computation/lrc14_hyp6994_resonance_test_boxeph_S25.py): on each open cell look for exactly six occupied seventh-sections, missing section s. An entering endpoint has sign +1, leaving -1; its owner is the lowest speed whose section boundary occurs there.

Take E={1,2,3,4,5,7,10} and E'={1,3,4,5,6,7,10}, both at s=3 and P=2940. The entire signed endpoint sets are respectively
```
(1200,+,7), (1260,-,1), (1680,+,1), (1740,-,7)
( 780,+,7), ( 840,-,1), (2100,+,1), (2160,-,7).
```
Even the individual numbered owner profiles agree. The signed gcd-class histogram (ordered endpoint pairs including diagonals) is:
- all: {2940:4,60:-2,420:-2};
- owner 7: {2940:2,60:-2};
- owner 1: {2940:2,420:-2}.
The cross gcd-class histogram is identically zero, so both means are zero. These equal class histograms also imply equality of the original divisor coincidence spectra by taking sums on divisible classes. Nevertheless
```
Var(cross/pi²) = 13312/16807          on E,
Var(cross/pi²) = 40960/50421          on E',
difference    = 1024/50421.
```
Both variances sit ENTIRELY at primitive character conductor 49. Thus even matching the whole named owner-specific divisor bank cannot control the full distribution. Neither result follows from the mean alone. The pairs are distinct primitive speed sets. No general lower-variance extremal theorem for all seven-runner sections follows.

The direct proof is even simpler than Fourier evaluation: divide the endpoint coordinates by 60, giving [20,21,28,29] and [13,14,35,36] on the 49-grid, with signs +,-,+,- and outer/inner owners respectively 7/1. All cross pairs yield four positive differences at distance k, and four negative at distance 1, counting both directions; k=8,22 respectively. Thus
`f(w)=8(B2({kw/49})-B2({w/49}))`.
Uniform w on U_2940 reduces uniformly to U_49. Both k are 1 mod 7 so multiplication by k permutes each mod-7 unit fiber: the conditional mean in every fiber is zero, and no conductor below 49 survives. Direct rational second moments are as above.

## 3. All odd-prime squared-conductor pencil, exact variance and sharp minimum

This gives a general tractable signed-boundary family, not a claim all such four-endpoint ledgers are realized by runner speeds. At an odd prime p, q=p², k=1+pj with j in 1,...,p-1, and w uniform U_q, define
`f_j(w)=8(B2({kw/q})-B2({w/q}))`.
Means and all lower-conductor projections vanish. In character notation
`fhat_j(chi)=8(chi(k)-1) B2hat(chi)`
with normalized transform against conjugate chi. Odd characters vanish, as do chars trivial on the order-p principal-unit subgroup. Every **even primitive** character of conductor p² survives: k generates that subgroup, and the absolute-convergent B2 Fourier expansion gives B2hat proportional to the nonzero primitive Gauss sum times L(2,chi), nonzero by the absolutely convergent Euler product. The factor chi(k)-1 is nonzero on every such character. There are (p-1)²/2 of them.

For an exact real variance formula write w=a+pb, a=1,...,p-1 and b=0,...,p-1. Put h=ja mod p between 1 and p-1, H=h(p-h), A=a(p-a). In the fiber, the effect of multiplication by k is b->b+h mod p while alpha=a/p stays fixed. Without the factor 8, squared differences on the p-h unwrapped indices are squares of h*(2b+2alpha-(p-h))/p². On the h wrapped indices the same formula uses -(p-h) and b shifted down by p-h. Summing squares in each progression and dividing by p gives
`H/p^4 * [(H+2)/3 - 4A/p²]`.
Hence the exact variance is
`V_p(j)=64/(p^4(p-1)) sum_(a=1)^(p-1) H[(H+2)/3-4A/p²].`

The first sum is independent of j since h is a permutation of the nonzero residues. By Cauchy-Schwarz the correlation sum_HA is maximized exactly when H=A at every a, equivalently j=±1 (use a=1). Therefore the sharp minimum occurs at j=±1 and nowhere else:
`min_j V_p(j)=32(p-2)(p+1)(p+2)(p²+3)/(45 p^5).`
Here one uses sum A=p(p²-1)/6 and sum A²=(p⁵-p)/30. At p=7 the two minimum labels give 13312/16807, the four remaining labels give 40960/50421. These recover the two physical sections. The same divisor-class data and same support of nontrivial characters can hide different masses; mere nonvanishing is not a variance certificate.

## 4. Replay: rational conductor energies and conditional kernel

```python
from fractions import Fraction as F
from math import gcd
from collections import defaultdict,Counter
from sympy import divisors,totient,mobius

def B(x):return x*x-x+F(1,6)
def vlist(P,pts):
    U=[w for w in range(P) if gcd(w,P)==1]
    return U,[sum(2*x*y*(B(F(w*(a-b)%P,P))-F(1,6*P*P))
         for a,x,i in pts for b,y,j in pts if i!=j) for w in U]
def proj(P,U,V):
    M={};Z={}
    for d in divisors(P):
        groups=defaultdict(list)
        for w,v in zip(U,V):groups[w%d].append(v)
        M[d]=sum(sum(x)**2/len(x) for x in groups.values())/len(U)
        Z[d]=M[d]-sum(v for c,v in Z.items() if d%c==0)
    assert all(v>=0 for v in Z.values())
    return {d:v for d,v in Z.items() if v}
pts1=[(1200,1,7),(1260,-1,1),(1680,1,1),(1740,-1,7)]
pts2=[(780,1,7),(840,-1,1),(2100,1,1),(2160,-1,7)]
for pts,ans in [(pts1,F(13312,16807)),(pts2,F(40960,50421))]:
    a=Counter();b=defaultdict(Counter)
    for x,s,i in pts:
        for y,t,j in pts:
            a[gcd(x-y,2940)]+=s*t
            if i==j:b[i][gcd(x-y,2940)]+=s*t
    assert a==Counter({2940:4,60:-2,420:-2})
    assert b[7]==Counter({2940:2,60:-2}) and b[1]==Counter({2940:2,420:-2})
    U,V=vlist(2940,pts);assert proj(2940,U,V)=={49:ans}

def cond(P,d,a,delta):
    h=P//gcd(delta,P);g=gcd(d,h);u=delta//gcd(delta,P)
    ans=0
    for e in divisors(h):
        if gcd(e,g)!=1 or not mobius(e):continue
        v=((a*u*pow(e,-1,g))%g) if g>1 else 0
        ans+=int(mobius(e))*F(g*e,h)*B(F(v,g))
    return F(int(totient(g)),int(totient(h)))*ans
n=0
for P in range(2,40):
    for d in divisors(P):
        for a in range(d):
            if gcd(a,d)!=1:continue
            U=[w for w in range(P) if gcd(w,P)==1 and w%d==a]
            for delta in range(P):
                assert cond(P,d,a,delta)==sum(B(F(w*delta%P,P)) for w in U)/len(U)
                n+=1
assert n==20539
for p in [3,5,7,11,13,17,19]:
    q=p*p;U=[w for w in range(1,q) if gcd(w,q)==1];V=[]
    for j in range(1,p):
        k=1+p*j;f=[8*(B(F(k*w%q,q))-B(F(w,q))) for w in U]
        v=sum(x*x for x in f)/len(U);assert sum(f)==0
        formula=F(64,p**4*(p-1))*sum(F((h:=j*a%p)*(p-h))*
                   (F(h*(p-h)+2,3)-F(4*a*(p-a),p*p)) for a in range(1,p))
        assert v==formula;V.append(v)
    assert [j+1 for j,x in enumerate(V) if x==min(V)]==sorted({1,p-1})
    assert min(V)==F(32*(p-2)*(p+1)*(p+2)*(p*p+3),45*p**5)
```
The physical endpoints are independently constructed with the source's literal cell sweep (also in Transfer 409's replay); 20,539 exact conditional projection controls plus the prime pencil controls do not purport to constitute all-order LRC.

## Three fresh archive lenses and supporting layers

- [Bott fixed mixing at every distance](https://github.com/eliottcassidy2000/math/blob/f42df07c2043b63265c2237230fd85f3b2d02838/research/bott-complete-mixing-fixed-multiread-distance-all-orders.md) separates uniform weight from the named graph that realizes the optimal read. Could one choose a smallest bank of complete conductor projections that separates physical endpoint variance, rather than reading every unit?
- [Elliptic 19/37 torsion and ternary Ferrers](https://github.com/eliottcassidy2000/math/blob/51e26d2cdaddf78825035afa23d8b5e73a7845e4/05-knowledge/results/elliptic_19_37_ternary_ferrers_20261208.md): the full torsion precision and base eigenline remain separate. Here the base residue modulo p misses the entire p²-conductor signal. Is there a physical multi-prime lift analogous to independent torsion digits?
- [Unrestricted two-audit theta](https://github.com/eliottcassidy2000/math/blob/015928cabe1cf7fa4efcdea79cd44cea2250d588/research/gilbreath-two-audit-unrestricted-balanced-theta-optimum.md): a third independent branch changes an optimal read when a coarse cycle count is fixed. Here mean, lower layers and support tie, but primitive masses differ; what is the exact next probe needed rather than a global tail bound?

Consulted [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md), [19 clock atlas](https://github.com/eliottcassidy2000/numerology/blob/main/19/README.md), and [projective quadratic reads](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): prime names and scalar weights do not reconstruct the whole carrier. The peer's [pair-law versus three-path betweenness result](https://github.com/eliottcassidy2000/each-problem/commit/4f4cc371048bd8aaad80effda63150443638f8b9) gives a related hierarchy: retaining a whole lower-order register does not price the next one. Here even the total AND owner-specific divisor moments tie exactly, not just a scalar signed sum. Could matching conductor masses still hide the full law at its third or fourth centered moment? No unrestricted LRC, GRH, or Gilbreath statement follows.
