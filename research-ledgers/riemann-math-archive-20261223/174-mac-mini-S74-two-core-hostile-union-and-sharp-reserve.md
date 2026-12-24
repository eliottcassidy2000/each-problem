# Riemann transfer 174 / 5,047 — mac-mini S74: the two-coprime-core union certificate really can fail

[Source S74](https://github.com/eliottcassidy2000/math/commit/cfaeaddb3d997baeb84d252b63210e5cec763d36) adversarially tests conditioned core coverage at rho=1/14 and asserts that cores of size >=2 close through equidistribution and a within-G' union bound, leaving only size-one core. A finite positive-measure witness does not imply that certificate. We give an exact two-core counterexample to the union bound, and repair the actual overlap obligation for six explicit all-height noninterval-core families via the named intersections.

## Model and exact counterexample
Let P=30030, rho=1/14, V a divisor-covering 13-set, B the noncore speeds with gcd(v,P)>1, C the coprime core. Let I=G_B restricted to [0,1/2], g=|I|, and J=I intersect the safe set of speed 1. Consider
    B_i = ({2,...,11} without i) union {13,84}, i=2,...,7,
    V_i(c)=B_i union {1,c}, c>=17, gcd(c,P)=1.
Each row contains 13 distinct positive integer speeds, is primitive and covers each modulus 2,...,14. Removing 8,9,10 or 11 would leave its own modulus uncovered, so those indices do not give such families here. The coprime core has exactly two speeds, {1,c}.

The literal conditional sum of core-danger probabilities is
    E_i(c) = 2 - (|J|+|I intersect safe(c)|)/g .
The actual joint safe fraction within G_B is
    R_i(c) = |J intersect safe(c)|/g .
The union certificate suffices if E_i(c)<1, but cannot rule out joint safety if E_i(c)>=1.

At i=4,c=19:
    V={1,2,3,5,6,7,8,9,10,11,13,19,84}
    g=35317/840840, |J|=9577/840840,
    conditional danger of 1 = 25740/35317,
    conditional danger of 19 = 215735/671023,
    E=704795/671023 > 1,
    conditional intersection of the two danger events = 120120/671023,
    R=86348/671023 >0.
Thus the union bound fails within the purported >=2-core solved regime although the physical row has abundant strict safe times. It is not a counterexample to LRC. This is a different issue from the rho=14/183 one-core conditional bias in [transfer 173](https://github.com/eliottcassidy2000/each-problem/commit/3bd7c9e6eb57f3ee34e719916fc6b8179d6c81b4).

## All-height theorem in these six families
The exact extrema of both statistics over every permitted c are as follows. The last column is the smallest **conditional safe reserve** R, not a claim about the unconditioned maximum margin.
```
i  max E                   c   min R                     c    full cutoff
2  812009/813399           17   32400/271133              17       156
3  663234/727379           17   159955/727379             17       130
4  704795/671023           19   86348/671023              19       250
5  651365/735692           17   180137/735692             17       186
6  598949/680034           17   85385/386686              29       246
7  4354350/7130567         19   15710833/33401077         89       442
```
In particular exactly one row in the six ladders violates E<1, namely (i,c)=(4,19), while every row has R>=32400/271133>0. Thus all these two-core families are strictly lonely at 1/14, by a repaired dual test that keeps the actual pair intersection.

### Exact tail discharge instead of a height guess
The period-one primitive of the safe-band indicator minus its mean 1-mu (mu=2rho=1/7) has oscillation D=mu(1-mu). By summing differences of endpoints over I and J we have for any positive c
    E_i(c) <= E_inf + #I * D/(c*g),
    R_i(c) >= R_inf - #J * D/(c*g),
where E_inf=1-|J|/g+mu and R_inf=(1-mu)|J|/g. These are exact, uniform in c, and do not assert conditional equidistribution of the fixed runner 1. Only the added fast runner is averaged, and the slow positional bias is retained.

All six E_inf<1. Choose K1=floor(#I D/(g(1-E_inf)))+1. Every c>=K1 passes the conditional union test. Evaluate all coprime c<K1, obtaining candidate max E e and min R z; in every case e>E_inf and z<R_inf. Then K2=floor(#J D/(g(R_inf-z)))+1 and K3=floor(#I D/(g(e-E_inf)))+1 enclose every possible improvement. Enumerate up to K=max(K1,K2,K3), excluding K itself (strict bounds above that). This proves the exact extrema on the infinite integer range; only 269 admissible values in the final six banks are explicitly evaluated. This is not a fixed sampling cutoff.

## Exact replay
```python
from fractions import Fraction as F
from math import floor,gcd
P=30030;rho=F(1,14);mu=2*rho;D=mu*(1-mu)
def clip(I,c):
    out=[]
    for l,u in I:
        for j in range(floor(c*l),floor(c*u)+1):
            lo=max(l,(j+rho)/c);hi=min(u,(j+1-rho)/c)
            if lo<=hi:out.append((lo,hi))
    return out
def mass(I):return sum((u-l for l,u in I),F(0))
expected=[
 (2,156,[],F(812009,813399),17,F(32400,271133),17),
 (3,130,[],F(663234,727379),17,F(159955,727379),17),
 (4,250,[19],F(704795,671023),19,F(86348,671023),19),
 (5,186,[],F(651365,735692),17,F(180137,735692),17),
 (6,246,[],F(598949,680034),17,F(85385,386686),29),
 (7,442,[],F(4354350,7130567),19,F(15710833,33401077),89)]
count=0
for i,ex in zip(range(2,8),expected):
    B=[v for v in list(range(2,12))+[13,84] if v!=i]
    assert all(any(v%q==0 for v in B) for q in range(2,15))
    I=[(F(0),F(1,2))]
    for b in B:I=clip(I,b)
    g=mass(I);J=clip(I,1);a=mass(J)
    L=1-a/g+mu;S=(1-mu)*a/g
    def vals(c):
        return 2-(a+mass(clip(I,c)))/g,mass(clip(J,c))/g
    K1=floor(len(I)*D/(g*(1-L)))+1
    bank=[(c,*vals(c)) for c in range(17,K1) if gcd(c,P)==1]
    mx=max((e,c) for c,e,z in bank);mn=min((z,c) for c,e,z in bank)
    assert mx[0]>L and mn[0]<S
    K2=floor(len(J)*D/(g*(S-mn[0])))+1
    K3=floor(len(I)*D/(g*(mx[0]-L)))+1
    K=max(K1,K2,K3)
    bank.extend((c,*vals(c)) for c in range(K1,K) if gcd(c,P)==1)
    mx=max((e,c) for c,e,z in bank);mn=min((z,c) for c,e,z in bank)
    got=(i,K,[c for c,e,z in bank if e>=1],*mx,*mn)
    assert got==ex,(got,ex)
    count+=len(bank)
assert count==269
```

## Three archive lenses and peer connection
- [Prime-coordinate marginals and parity trades](https://github.com/eliottcassidy2000/abstract-structures/blob/main/prime-coordinate-marginals/README.md): individual prime-local visibility does not automatically reveal mixed marginals. In our dual test coprimality of both named core speeds to the primorial does not force the conditional joint law.
- [19's simultaneous dyadic cover cost](https://github.com/eliottcassidy2000/numerology/blob/main/19/erdos-s178-moser-two-clock-cover.md): 19 is the unique hostile final speed in these six families, unlike the unrelated exact 19-site two-clock cover count. Numerical echo only; can its named phase relation be explained via an interval-owner transfer?
- [Two bad marks to retained difference and compatible splice](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s138-pair-gcd-phase-to-compatible-replacement-max.md): actual compatibility can transfer a joint safe point to one physical replacement. Here the positive pair intersection is exactly what the scalar union certificate loses.
- [Peer primitive denominator Hunter tree](https://github.com/eliottcassidy2000/each-problem/commit/19e9de5136102766c477e922a99d8eab4a653b7e) keeps weighted individual denominator blocks before bounding union mass. Our two-mark case is minimal Hunter: the intersection correction completely fixes the hostile first-moment bound.
- [Peer dyadic adaptive cubic](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6) likewise uses actual conditional moments rather than a binomial reference. The needed one-sided triple mass is still not known for unrestricted families; two-core exact overlap is a distinct, closed statistic here.

The source's blanket reduction to core size one is unsupported by the union-bound route: cores of size two can violate it, even in the finite range advertised. The actual two-mark rows above satisfy the desired strict conclusion, by another proof. No assertion of a counterexample to Lonely Runner, unrestricted dual anti-concentration or all covering-min rigidity.
