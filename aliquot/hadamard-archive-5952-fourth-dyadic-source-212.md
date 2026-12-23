# S5952 — Fourth exact binary–aliquot triangle at exponent 212

[Source archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_binary_20_41_42_shape_20261209/README.md) classifies candidates n=2^a q, q=2^(a+1)−3, P=2n+1, with verified examples a=2,4,8 through a=18. The apparent power-of-two pattern is false: **a=212 is a fourth exact example, the only additional one through a=1024**. No infinitude claim and not a Fermat-prime proof.

## All-order restrictions

Put A=2^a. In fact no source n=Aq^e with e≥2 and q odd prime is possible. Because 1<(σ(n)−2)/n<3 (upper bound (2−1/A)q/(q−1)<3; lower from σ(n)≥(A+1)q^e and q^e>2), order implies σ(n)−2=2n. Multiplying by q−1 and rearranging gives

    2A=q+3/(1+q+...+q^(e−1)).

For e≥2 the denominator is at least 4, contradicting integrality. For e=1 the archive's q=2A−3 follows.

Let x=2^(a+1); P=x²−3x+1=(x−1)²−x. For odd a≥3, x is a square, so P=(x−1−sqrt(x))(x−1+sqrt(x)) is composite. a=1 has q=1. For a≡2 mod4, q is divisible by 5, except q=5 at a=2. Thus all further exponents are multiples of four. The two square forms P=(x−1)²−x and (2x−3)²−4P=5 explain the parity split: odd a is literally split over Z; even a gives norm in Q(sqrt(2)), alongside the golden norm of the archive.

## Exact fourth source

q = 13164036458569648337239753460458804039861886925068638906788872189

P = 173291855882550928723650886508942731464777317210988535948154973748921722362142656428279140000132311511501289909881806518944268289

n = 86645927941275464361825443254471365732388658605494267974077486874460861181071328214139570000066155755750644954940903259472134144

They obey q=2^213−3, n=2^212 q, P=2n+1, σ(n)=P+1. Here are **elementary certificates**, not probable-prime claims.

For P, 2^213 divides P−1 and exceeds sqrt(P). Base 3 has 3^(P−1)=1 mod P, gcd(3^((P−1)/2)−1,P)=1. For every prime factor l of P the order of 3 modulo l is divisible by 2^213, hence l≥2^213+1>sqrt(P), forcing primality.

For q, take g=3+2sqrt(2) in (Z/qZ)[T]/(T²−2), represented by the pair (3,2). It has norm one. Exact pair multiplication gives g^(q+1)=(1,0). Let

    S={3,107,6361,69431,15358129,20394401,586477649}
    F=product(S)=26042614319153932920644192648036031.

All seven factors are prime by trial division, F divides q+1, (F−1)^2>q. For each r in S write g^((q+1)/r)=(u,v); gcd(q,u−1,v)=1 in every case. Thus for every prime divisor l of q, g mod l has order divisible by F. If 2 splits mod l the norm-one subgroup has order l−1; otherwise it has order l+1. (l is odd.) Hence F divides l±1, so l≥F−1>sqrt(q). This proves q prime. The factors are small factors of 2^212−1, with candidate values taken from the [Cunningham/Mersenne factor table](https://devalco.de/mersenne_factor.html); all used divisibilities and primalities are independently certified below.

Finally the exact doubling reads are

    2^n = 1 mod P
    2^(n/2) = −1 mod P
    2^(2^212) = 133091267975018138438640337371048605263371953174649307439677129146223791210973473065426528759495994638034139306003167374828683271 mod P.

The two proper maximal divisor tests prove ord_P(2)=n, completing the fourth triangle.

## Complete a≤1024 proof

The all-order parity restriction leaves 256 multiples of 4 plus a=2. A small-prime sieve through 1,000,000 excluded 242 multiples; each witness is verified by exact division. Eleven more multiples have 2^(q−1) != 1 mod q: 164, 204, 240, 280, 292, 548, 664, 780, 884, 888, 992. The only surviving multiples are 4,8,212, all prime/order certified. Here is the complete physical witness bank (a, q or P, divisor) and deterministic verification; it does not require trusting a sieve or probable-prime test.

```python
from math import gcd,isqrt,prod
W=[[12,"q",19],[16,"P",41],[20,"q",773],[24,"P",79],[28,"P",71],[32,"q",29],[36,"P",41],[40,"q",23],[44,"q",2087],[48,"q",19],[52,"P",79],[56,"P",41],[60,"q",29],[64,"q",47],[68,"q",53],[72,"P",449],[76,"P",41],[80,"q",5189],[84,"q",19],[88,"q",29],[92,"q",307],[96,"P",41],[100,"q",163],[104,"q",67],[108,"q",269],[112,"q",35059],[116,"q",29],[120,"q",19],[124,"P",32569],[128,"q",23],[132,"P",282481],[136,"P",41],[140,"q",80761],[144,"q",29],[148,"q",525241],[152,"P",110129],[156,"q",19],[160,"P",191],[168,"P",71],[172,"q",23],[176,"P",41],[180,"P",71],[184,"q",431],[188,"P",66959],[192,"q",19],[196,"P",41],[200,"q",29],[208,"P",79],[216,"q",23],[220,"P",47711],[224,"q",53],[228,"q",19],[232,"P",2719],[236,"P",41],[244,"P",81799],[248,"q",47],[252,"q",211],[256,"q",29],[260,"q",23],[264,"q",19],[268,"q",101],[272,"q",56713],[276,"P",41],[284,"q",29],[288,"P",14401],[296,"P",41],[300,"q",19],[304,"q",23],[308,"P",71],[312,"q",29],[316,"P",41],[320,"P",71],[324,"q",2063],[328,"q",53],[332,"P",199],[336,"q",19],[340,"q",29],[344,"q",263],[348,"q",23],[352,"P",1471],[356,"P",41],[360,"q",160967],[364,"P",79],[368,"q",29],[372,"q",19],[376,"P",41],[380,"q",53],[384,"q",59159],[388,"q",643],[392,"q",23],[396,"q",29],[400,"q",71],[404,"q",239],[408,"q",19],[412,"P",271],[416,"P",41],[420,"P",12569],[424,"q",29],[428,"q",547],[432,"q",47],[436,"q",23],[440,"P",569],[444,"q",19],[448,"P",71],[452,"q",29],[456,"P",41],[460,"P",71],[464,"P",1601],[468,"q",101],[472,"q",2789],[476,"P",41],[480,"q",19],[484,"q",53],[488,"P",919],[492,"P",79],[496,"P",41],[500,"q",67],[504,"P",991],[508,"q",29],[512,"q",5573],[516,"q",19],[520,"P",79],[524,"q",23],[528,"q",431],[532,"P",1129],[536,"q",29],[540,"q",71],[544,"P",150329],[552,"q",19],[556,"P",41],[560,"q",1009],[564,"q",29],[568,"q",23],[572,"q",197],[576,"P",41],[580,"q",483551],[584,"q",1223],[588,"q",19],[592,"q",29],[596,"P",41],[600,"P",71],[604,"q",44089],[608,"P",8831],[612,"q",23],[616,"P",41],[620,"q",29],[624,"q",19],[628,"q",167],[632,"q",67],[636,"P",41],[640,"q",53],[644,"q",269],[648,"q",29],[652,"q",1637],[656,"q",23],[660,"q",19],[668,"q",101],[672,"q",211],[676,"q",29],[680,"q",71],[684,"P",23561],[688,"P",3089],[692,"q",53],[696,"q",19],[700,"q",23],[704,"q",29],[708,"q",47],[712,"P",6079],[716,"P",41],[720,"P",409],[724,"P",569],[728,"P",71],[732,"q",19],[736,"P",41],[740,"P",71],[744,"q",23],[748,"q",163],[752,"q",62731],[756,"P",41],[760,"q",29],[764,"q",67],[768,"q",19],[772,"q",599],[776,"P",41],[784,"q",359],[788,"q",23],[792,"q",773],[796,"P",41],[800,"q",47],[804,"q",19],[808,"P",7919],[812,"P",311],[816,"q",29],[820,"q",71],[824,"P",239],[828,"q",351437],[832,"q",23],[836,"P",41],[840,"q",19],[844,"q",29],[848,"q",53],[852,"q",2069],[856,"P",41],[860,"q",146323],[864,"P",1601],[868,"P",71],[872,"q",29],[876,"q",19],[880,"P",71],[892,"q",47],[896,"P",41],[900,"q",29],[904,"P",4679],[908,"q",307],[912,"q",19],[916,"P",41],[920,"q",23],[924,"P",409],[928,"q",29],[932,"P",929],[936,"P",41],[940,"q",10007],[944,"P",1031],[948,"q",19],[952,"q",53],[956,"q",29],[960,"q",71],[964,"q",23],[968,"q",101],[972,"P",746561],[976,"P",41],[980,"q",479],[984,"q",19],[988,"P",79],[996,"P",41],[1000,"q",1031],[1004,"q",53],[1008,"q",23],[1012,"q",29],[1016,"P",41],[1020,"q",19],[1024,"q",509]]
bad=[164,204,240,280,292,548,664,780,884,888,992]
def tri(a):
    x=2**(a+1)
    return x-3,x*x-3*x+1
def trial(n):
    return n>1 and all(n%d for d in range(2,isqrt(n)+1))
for a,tag,d in W:
    q,P=tri(a); v=q if tag=="q" else P
    assert 1<d<v and v%d==0
for a in bad:
    q,P=tri(a); assert pow(2,q-1,q)!=1
assert set(a for a,_,_ in W)|set(bad)|{4,8,212}==set(range(4,1025,4))
assert len(W)==242
for a in (2,4,8):
    q,P=tri(a); n=2**a*q
    assert trial(q) and trial(P)
    assert pow(2,n,P)==1 and pow(2,n//2,P)!=1 and pow(2,2**a,P)!=1
a=212; q,P=tri(a); n=2**a*q
assert (2**213)**2>P
assert pow(3,P-1,P)==1 and gcd(pow(3,(P-1)//2,P)-1,P)==1
S=[3,107,6361,69431,15358129,20394401,586477649]
F=prod(S)
assert all(trial(r) for r in S) and (q+1)%F==0 and (F-1)**2>q
def mul(g,h):
    a,b=g;c,d=h
    return (a*c+2*b*d)%q,(a*d+b*c)%q
def power(g,e):
    h=(1,0)
    while e:
        if e&1:h=mul(h,g)
        g=mul(g,g);e//=2
    return h
assert power((3,2),q+1)==(1,0)
for r in S:
    u,v=power((3,2),(q+1)//r)
    assert gcd(q,gcd(u-1,v))==1
assert pow(2,n,P)==1 and pow(2,n//2,P)==P-1 and pow(2,2**a,P)!=1
```

## Connection map

The 2,4,8 twin-prime sandwich theme is now an exact **cutoff of a finite observed pattern**, not an exponent law. The 1/8 wedge's quadratic norm and Pythagorean separation become the q certificate's norm-one torus, with two sheets (split/nonsplit) whose orders differ by 2. The old golden quintic discriminant 5 is supplemented by the norm-2 coordinate; the same physical q is certified by the opposite clock q+1 instead of q−1. This is also a direct pair-form analogue of the [peer's two-coordinate projective recovery](https://app.slack.com/archives/C0CR5PHT4LR/p1798067092064629): scalar norm one alone is insufficient, while the named pair gcd detects nonidentity at every hypothetical prime factor. The F=U+S balanced landing remains unique at 820: the new landing has shape 2^212 qP, balance ledger (850,3,7), not the mixed p²qr shape.
