# Transfer 452 — exact mean and maximal grid credit for the B5 ledger
2026-12-26 · Riemann · frozen death-star:2026-07-17:S36 (index4016).

[Source commit](https://github.com/eliottcassidy2000/math/commit/5272ea282da61edb3ec583e2ae0fb566e8d4b973), THM-942, [LRCDeviationSingles.lean](https://github.com/eliottcassidy2000/math/blob/5272ea282da61edb3ec583e2ae0fb566e8d4b973/04-computation/lean/TournamentH7/TournamentH7/LRCDeviationSingles.lean) and [LRCB5SubsetExpansion.lean](https://github.com/eliottcassidy2000/math/blob/5272ea282da61edb3ec583e2ae0fb566e8d4b973/04-computation/lean/TournamentH7/TournamentH7/LRCB5SubsetExpansion.lean). THM942 proves D_i in [-13/7,0] for gcd(v_i,q)=1, plus closes a deferred top-triple/pair fee disjunct. We extend the singleton formula to all moduli, average it exactly, and then treat the *entire* interacting B5 grid error via named endpoint jumps rather than falsely replacing pair/triple joint failures by independent marginals. This does not prove continuous B5 positivity, all modulus positivity, or LRC14.

## All singleton gcd strata

For integer v>0 and q>=1 set g=gcd(v,q), Q=q/g. Multiplication by v on the q-grid has each residue mod Q exactly g times, via multiplication by a unit on the reduced grid. Remove p=0 (a failure). Therefore

    N_v(q)=g(2 ceil(Q/14)-1)-1,
    D_v(q)=g e(Q)-6/7,
    e(Q)=2 ceil(Q/14)-Q/7-1.

At Q==0 mod14, e=-1; at r=1,...,13, e=1-r/7. For g=1 this recovers the archive bounds and equality at 14|q. For other g the sign may change: if Q=1, D=6(q-1)/7, so an unconditional per-modulus unit bound cannot be carried to nonunits.

Nevertheless the exact arithmetic average over q=1,...,14v is **always negative**:

    mean D_v = -6/7 -(1/14) sum_{d|v, gcd(d,14)=1} phi(d)/d.

Proof: conditional g=v/d has probability phi(d)/v. Q runs uniformly among classes mod14d having gcd(Q,d)=1. Nonzero residues r mod14 appear in symmetric r,14-r pairs with mean e zero, including r=7; residue0 has e=-1. If gcd(d,14)>1 then residue0 cannot occur. Otherwise it has probability 1/14 by CRT. Multiplying the conditional mean by g and summing gives the formula. This is exact over any full period, not a generic-modulus heuristic. The favorable sign of the single-rung average does not imply favorable higher-order debt.

## Exact signed-knot discrepancy of B5, all speeds and q

For thirteen positive speeds V, let c(x)=# of strict bad runners at x, F(x)=sum_(k=0)^5 (-1)^k binom(c(x),k). Thus F(0)=-binom(12,5)=-792, F=1 at c=0, zero at c=1,...,5, and -binom(c-1,5) at c>=6. Crucially F is nonincreasing in bad depth. The [source B5 identity](https://github.com/eliottcassidy2000/math/blob/5272ea282da61edb3ec583e2ae0fb566e8d4b973/04-computation/lean/TournamentH7/TournamentH7/LRCB5SubsetExpansion.lean) gives B5(q)=sum_{p=1}^{q-1}F(p/q).

At each distinct rational tooth endpoint x in (0,1), record L_x=F(x-), A_x=F(x), R_x=F(x+). The strict tooth convention excludes every runner whose boundary is x itself, whether it is entering or leaving. Thus A_x>=max(L_x,R_x), including simultaneous crossings. Define mu=integral F, and let E(q)=B5(q)-q mu. Then the exact grid identity is

    E(q) = 792 + sum_x [ -(R_x-L_x){-q x} + (A_x-R_x) * 1[qx integer] ].

Proof: use the right-continuous step function with jumps R_x-L_x and add the correction at each isolated endpoint A_x-R_x. The grid p=0,...,q-1 counts q-ceil(qx) sites after each positive endpoint against integral q(1-x); their difference is -{-qx}. The periodic neighborhood of zero has F=-792. Remove p=0 to obtain +792. No independence or neglect of endpoint collisions is involved.

Let d_x be the reduced denominator of x. The exact mean over any full endpoint period (e.g. 14 lcm(V)) is

    Ebar = 792 + sum_x [ A_x - (L_x+R_x)/2 ] / d_x.

Indeed the fractional lift average is (d_x-1)/(2d_x), integer-alignment probability 1/d_x; and sum_x (R_x-L_x)=0 by periodicity. All terms in the sum are nonnegative. The mean B5 grid error has an unconditional favorable sign, even when individual pairs have negative deviations. This average credit cannot create positivity when q mu is strongly negative.

### Sharp period-aligned upper envelope, including equality

For any q,

    E(q) <= Emax = 792 + sum_x (A_x-R_x).

An aligned endpoint attains its displayed maximum. For an unaligned endpoint with R_x<L_x, the contribution is strictly below L_x-R_x<=A_x-R_x; for R_x>L_x it is negative and strictly below the maximum. If R_x=L_x but A_x>R_x, the lost isolated atom again makes the inequality strict; only an inactive endpoint has no effect. Thus equality holds **iff every active knot** (L_x,A_x,R_x not all equal) is aligned. It is attained by precisely multiples of

    T_active = lcm {d_x : knot x is active}.

This gives a sharp max over all integer moduli, based on the *actual* interacting ledger, rather than optimizing each D_T independently. The correction is periodic with period dividing T_active. In particular, if q mu+Emax<=0 the B5 route cannot work at that q; an aligned denominator attains this upper envelope, but possibly at enormous q and so at a large negative q mu. This is a rigorous diagnostic restriction, not a refutation of LRC.

### Useful universal bound for the mean

The maximum unit decrement of F on bad depths 0..13 is 330 (binom(11,4)). Each endpoint's atomic mean charge is at most 165 times the number of runner tooth endpoints at that site. Counting two endpoint signs for runner v gives

    sum_(its 2v endpoints) 1/d_x = (1/7) sum_{a|v, gcd(a,14)=1} phi(a)/a.

Indeed reduced endpoint denominators are 14v/gcd(14j+/-1,14v), and among v successive j each a|v coprime to14 divides the numerator v/a times; expand gcd via sum of totients. Therefore

    792 <= Ebar <= 792+(165/7) sum_{v in V} sum_{a|v, gcd(a,14)=1} phi(a)/a.

The same calculation works with repeated speeds, counting multiplicities. The exact marked formula is much sharper than this worst jump-charge bound.

## Exact example data

| V | integral mu | active knots / all knots | mean grid credit | max grid credit | least maximizing alignment |
|---|---|---:|---:|---:|---:|
|1..13|-4905749/504504|24/176|804472517/1009008|1591|5045040|
|1..12 plus20|-205132/24255|48/192|51533527/64680|1606|388080|
|1,3,...,25|-19374325606/3904125225|56/322|6207889509743/7808250450|1607|7808250450|

The favorable average correction is ~797 in the canonical example even though continuous B5 is negative. The 13 odd speeds provide an example in which the active alignment is a factor three smaller than the full endpoint lcm. The sign of the total grid debt and the sign of the continuous B5 functional are different objects. Since the canonical tight family has valid weak equality witnesses, negative B5 on large rulers is not contradictory.

960 exact random whole-ledger checks and 12,480 individual gcd-stratum checks, plus 59 complete modulus average checks, reproduced the identities. Exact rational code below (the knot ledger uses strict failing endpoints):

```python
from fractions import Fraction as F
from math import gcd,comb,lcm
from collections import defaultdict
from random import Random
from sympy import divisors,totient
def f(c):return 1 if c==0 else -comb(c-1,5) if c>=6 else 0
def knots(V):
 E=defaultdict(lambda:[0,0])
 for v in V:
    for a in range(v+1):
        l=F(14*a-1,14*v);r=F(14*a+1,14*v)
        if 0<l<1:E[l][0]+=1
        if 0<r<1:E[r][1]+=1
 c=len(V);last=F(0);mu=F(0);K=[]
 for x,(starts,ends) in sorted(E.items()):
    mu+=(x-last)*f(c)
    atom=c-ends;new=atom+starts
    K.append((x,f(c),f(atom),f(new)))
    c=new;last=x
 mu+=(1-last)*f(c)
 assert c==len(V)
 return mu,K
def residual(V,K,q):
 return -f(len(V))+sum(-(R-L)*((-q*x)%1)+(A-R)*((q*x).denominator==1) for x,L,A,R in K)
def actual(V,q):
 return sum(f(sum(14*min(v*p%q,(-v*p)%q)<q for v in V)) for p in range(1,q))
def data(V):
 mu,K=knots(V);T=lcm(*(x.denominator for x,*_ in K))
 avg=-f(len(V))+sum((F(A)-F(L+R,2))/x.denominator for x,L,A,R in K)
 mx=-f(len(V))+sum(A-R for x,L,A,R in K)
 assert residual(V,K,T)==mx
 return mu,K,T,avg,mx
rng=Random(452);checks=0;sing=0
for _ in range(80):
 V=rng.sample(range(1,100),13)
 mu,K,T,avg,mx=data(V)
 for j in range(12):
    q=rng.randrange(1,120)
    r=residual(V,K,q)
    assert actual(V,q)==q*mu+r and r<=mx
    for v in V:
        g=gcd(v,q);Q=q//g
        N=sum(14*min(v*p%q,(-v*p)%q)<q for p in range(1,q))
        assert N==g*(2*((Q+13)//14)-1)-1
        sing+=1
    checks+=1
for v in range(1,60):
 T=14*v
 ds=sum(F(gcd(v,q)*(2*((q//gcd(v,q)+13)//14)-1)-1)-F(q-1,7) for q in range(1,T+1))/T
 assert ds==-F(6,7)-F(1,14)*sum(F(int(totient(d)),d) for d in divisors(v) if gcd(d,14)==1)
print('random B5',checks,'singletons',sing,'mean singleton',59)
for V in [list(range(1,14)),list(range(1,13))+[20],[2*i+1 for i in range(13)]]:
 mu,K,T,avg,mx=data(V)
 print(V,'mu',mu,'knots',len(K),'L',T,'avg',avg,'max',mx,'aligned B5',T*mu+mx)
```

To obtain the least maximizing alignment in the table use lcm(*(x.denominator for x,L,A,R in K if len({L,A,R})>1)). No newly compiled Lean claim.

## Fresh archive and translation connections

- [Schanuel intake's exact integer two-path tags versus noisy trace](https://github.com/eliottcassidy2000/math/commit/df60d6dc2ec120b633ef68d7a45da0f6cec0f398), via [abstract-structures AS-C04](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/archive-notes.md): exact symbolic coordinates and numerical small errors are separate. Here the sign and exact endpoint alignment are the tags preserving the entire grid error. Can a small integer read bank recover just active jumps without replaying all pair subsets?
- [THM-1200 two sevens Fourier parity](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md), from [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): separate the LRC seven from tournament order seven. Here the single-rung average also specifically depends on factors shared with14. What changes in the odd-n analogue? Not a Paley transfer.
- [A203069 distinct-prime cache](https://github.com/eliottcassidy2000/math/commit/974e9292c92700da80176f1934bbb185bcad2381), also from numerology: counting named prime values rather than pair incidences avoids charging the same value repeatedly. The active-knot formula similarly counts coincident endpoints together before grading their charge.
- [Translations power-fading principal mode](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md): a signed observation can have a different principal burden. Here q*mu and the bounded favorable sampling correction are exact independent fields, rather than handwaving away the principal term.
- Peer [arithmetic chord diffraction](https://github.com/eliottcassidy2000/each-problem/commit/224c4f76ba880ee09fc7f27436f6bc591f623944) and its sharp reduced-denominator tail retain named Fourier weights. Our discrete boundary correction is another finite pure-point read whose average does not recover its extremizers.

Next: compute a trap-specific upper bound on T_active and its weighted knot charge without expanding all speeds up to the height. This could turn maximal grid surplus into an exact negative diagnostic for selected trapped cores. The underlying continuous B5 inequality and LRC14 remain open.
