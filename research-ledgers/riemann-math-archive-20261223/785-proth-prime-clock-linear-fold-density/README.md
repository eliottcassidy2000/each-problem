# Transfer 785 — Sheared Proth prime clocks: exact p-adic linear/fold laws and canonical density

Source death-star:2026-07-20:S59s ([actual THM-1355 and third figurate triangle](https://github.com/eliottcassidy2000/math/commit/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce)). That session is mostly a dictionary of the two axes n*2^x+1, and its triangle/shear work overlaps [Transfer 778](https://github.com/eliottcassidy2000/each-problem/commit/d6aa923bb17351651430758961da402076070f76) and [Transfer 779](https://github.com/eliottcassidy2000/each-problem/commit/453af64c4b377a125695f160b14b878d05cbe116). We add actual prime-power divisibility structure of a sheared row and exact density/primality bounds for the canonical Proth region. No claim about the number of Fermat primes.

## 1. Correct the table's scope

The genuine Proth numbers are k*2^a+1 with a≥1, k positive odd and k<2^a. The archived table includes the larger generalized form, not every entry is a Proth number in this strict definition. Canonical k,a are unique, because a=v2(N−1). The x=0 boundary of the literal n*2^x+1 formula is n+1 (not n), and the archive's geometric-degree oddness comparison with Keller maps is disproved as in Transfer 777. Tournament Rédei parity remains true independently. The literal table still provides the two claimed axes and the Cullen/Fermat slices.

## 2. Named prime-power clock for the sheared row

Let b≥2, m an integer, t≥1 and consider F(x)=(m−t x)b^x+1. The sheared physical row has x≥0 with m−tx≥0; we first count congruences in the complete nonnegative periodic extension, not primes in a finite physical row. Let p be an odd prime not dividing b. Put d=ord_p(b), B=b^d, h=v_p(B−1)≥1, lambda=log_p B. The standard p-adic exponential/logarithm are inverse on pZ_p and 1+pZ_p for odd p, giving v_p(lambda)=h (e.g. [class field theory notes, §3.5](https://www.math.columbia.edu/~harris/website/content/2-courses1/1-mathematics-gr6657-spring-2026/cft-notes.pdf)). The following uses only their power series.

A full period modulo p^e is d p^e (not necessarily minimal). Keep the literal phase r=x mod d, 0≤r<d, so x=r+d y with y mod p^e. Multiplying F by b^(−x), a unit, reduces the congruence exactly to

    G(y)=M−T y+A exp(−lambda y) ≡0 mod p^e,
    M=m−tr,  T=td,  A=b^(−r).

Thus the finite phase and the p-adic lift are two separate marked reads. This also applies for any M,T∈Z_p and unit A, B∈1+pZ_p not equal to1.

## 3. Complete linear branch, including unequal valuations

Set kappa=v_p(T+A lambda). If kappa<2h, for all y,z∈Z_p,

    v_p(G(y)−G(z))=kappa+v_p(y−z).

To prove it expand about z: the linear term −(T+A lambda)(y−z) differs from the true linear coefficient by A lambda(1−exp(−lambda z))(y−z), of valuation at least 2h+v_p(y−z). The nonlinear terms have valuation at least 2h+2v_p(y−z), also at p=3 (the factorial denominators do not lower the second-order bound for lambda in pZ_p). Both errors have strictly higher valuation than the displayed linear term.

Therefore the normalized map (G(y)−G(0))/p^kappa is an isometry and bijection Z_p→Z_p: modulo any power of p it is injective on the finite residue set and hence onto. The exact number of roots modulo p^e is

    0                     if p^min(e,kappa) does not divide G(0),
    p^min(e,kappa)        otherwise.

For e>kappa this means exactly one root residue modulo p^(e−kappa), with p^kappa lifts at the read precision. This covers the common cases v_p(t)<h and v_p(t)>h, when kappa is their minimum (d prime to p). In particular if p does not divide t then kappa=0, and **every named phase has exactly one p^e-lift**, for every e and m. A prime's valuation of b^(p−1)−1 by itself does not determine the row count; the slope t and signed derivative cancellation are essential. Wieferich height h≥2 raises the slope depth necessary for stationarity.

## 4. Complete stationary branch: genuine square-fold count

If kappa≥2h, T has valuation exactly h and there is a unique stationary center y0∈Z_p given by

    exp(−lambda y0)=−T/(A lambda),
    y0=−log_p(−T/(A lambda))/lambda.

Indeed the ratio on the right is in 1+p^h Z_p precisely by the assumption. Translating y=y0+z gives the exact identity

    G(y0+z)=G(y0)+p^(2h) U0 z² V(z),
    U0=A exp(−lambda y0)(lambda/p^h)²/2,
    V(z)=2(exp(−lambda z)−1+lambda z)/(lambda² z²),

where V(0)=1. The coefficient U0 is a unit.

If p≥5 or h≥2, V(z) has integral convergent coefficients and V≡1 mod p as a power series: for n≥3, v_p(2 lambda^(n−2)/n!)≥1. Thus sqrt(V(z)) exists by the binomial series, also congruent to 1 with nonconstant coefficients divisible by p. The new variable w=z sqrt(V(z)) is an isometric bijection of Z_p (its difference is z−z' times a unit congruent to 1, and use finite-residue bijectivity). This is an exact analytic square normal form, not a Taylor truncation.

For e≤2h: all p^e phases survive iff G(y0)=0 mod p^e; otherwise none.
For e>2h: if G(y0) is not divisible by p^(2h), no phases survive. Otherwise put

    C=−G(y0)/(p^(2h) U0),       E=e−2h.

The exact count is p^(2h) times the number of w²≡C mod p^E. Explicitly the square count is p^floor(E/2) if C=0 mod p^E; zero if v_p(C)<E is odd or the unit part is nonsquare; and 2p^j if v_p(C)=2j<E and the unit part is square. All root possibilities are therefore determined by one centered square read, with the necessary doubled valuation.

**Exception p=3,h=1.** The cubic coefficient of V need not vanish mod3 (lambda/3 can be a unit), so it is unsafe to silently use the square normal form. Split y=j+3z for j=0,1,2; replace (M,T,A,B) by (M−Tj,3T,A B^(−j),B³). The new exponential height is 2. Apply the preceding full rules to each of the three balls and divide the summed mod-3^e counts by 3, because the actual internal z address is modulo 3^(e−1). Values are constant on those threefold lifts. This completes the count for every odd prime and every e, with no infinite tree search.

Examples actually in the base-two row with named phase r=0:
- p=5,d=4,t=15,e=4. For m=24,49,74,99,124,149, the mod-625 y-root counts are exactly 0,0,0,50,50,0. There is a genuine double-lift branch and divisibility can be absent despite the same initial stationary clock.
- p=3,d=2,t=3,e=3. For m=8,17,26,35,44,53,... the mod-27 counts repeat 0,9,18. This explicitly tests the ternary splitting rule instead of treating it as an ordinary odd-prime square branch.

This classifies the row's prime-power zero residues including singular slopes. It does not force actual primes at any row index.

## 5. A joint-clock CRT theorem, not an independence assumption

Take a finite odd squarefree or prime-power modulus Q=product p^e with gcd(Q,bt)=1. Put L=lcm_{p|Q} ord_p(b), P=lcm(Q,L). The full period P contains **exactly P/Q roots** of F(x)=0 mod Q. In particular the complete-period density is 1/Q, even if the individual exponent clocks d_p and the other prime powers overlap.

Proof: solve the CRT coordinates x mod ell^max(v_ell(Q),v_ell(L)) in increasing order of the prime ell. If ell does not divide Q its coordinate is free. If ell=p divides Q, the named phase x mod d_p depends only on strictly smaller prime factors, since d_p|p−1. Those have already been chosen. Section 3 with kappa=0 then fixes one residue for x mod p^e, leaving exactly p^(max(e,v_p(L))−e) extensions in that coordinate. Multiply the counts. For a fixed phase r mod L, compatibility is still essential: the unique p^e-lift must agree with r mod p^min(e,v_p(L)). The density theorem results from the triangular order of prime clocks, not a false product of arbitrary fixed phases.

By Möbius inversion the complete-period fraction avoiding every prime in any finite set coprime to bt is exactly product_{p}(1−1/p). More generally the joint divisibility indicators have the independent Bernoulli(1/p) law over that period. For t divisible by one of the primes use the linear/fold counts above and keep the literal shared phase; the product law is not asserted there. Nor does the full-period law give independent prime events in a short physical row x≤m/t.

## 6. Density of the canonical Proth region and an unconditional prime upper bound

Let C(X) count true Proth numbers ≤X. Put Y=X−1≥1, A=floor(log2(Y)/2), tau=sqrt(Y)/2^A∈[1,2). Summing the admissible odd k row by row gives the exact integer formula

    C(X)=sum_{a≥1} floor((1+min(2^a−1,floor(Y/2^a)))/2).

Rows a≤A contribute sum 2^(a−1)=2^A−1. The remaining rows, through floor(log2 Y), give Y/(2^(A+1))+O(log Y) by their geometric sum and the per-row rounding error. Consequently

    C(X) = sqrt(Y) (1/tau+tau/2) + O(log Y).

This oscillating coefficient lies between sqrt(2) and 3/2, with both attained as limit extrema. In any fixed odd modulus q, each row's odd-k progression is uniform up to one rounding error per residue, so each residue class of the canonical numbers has count C(X)/q+O(log X) (uniform additive error in the residue and odd q). The canonical odd multiplier condition is crucial: counting all duplicate entries would give a wholly different density.

Let Pi_Proth(X) count primes in this canonical region. The Montgomery–Vaughan [Brun–Titchmarsh inequality](https://doi.org/10.1112/S0025579300004708) gives unconditionally

    Pi_Proth(X)=O(sqrt(X)/log X).

For row a, primes are in the progression 1+2^a mod 2^(a+1), through min(X,2^(2a)+1). For (log2 X)/4≤a≤A, BT bounds the row by O(2^a/log X). For A<a≤3(log2 X)/4, it bounds by O(X/(2^a log X)), since the logarithm of upper limit/modulus remains Ω(log X). Summing both geometric tails gives the stated upper bound. The discarded small-a and large-a ranges contain only O(X^(1/4)+log X) canonical integers. No lower bound of the same order is asserted; Fermat-prime finiteness is untouched.

## 7. Three archive lenses and peer

- [Quadratic fold chart and optimal adaptive side bit](https://github.com/eliottcassidy2000/abstract-structures/commit/8de5179b9fd7a1d4e487fcc812d6f32e8bd666a5): its two real lifts require a side label. Here the stationary p-adic row has the literal square lift with odd valuation obstruction; the phase r and square-root sign are separate named data.
- [253 Wieferich exponent-cover lower bound](https://github.com/eliottcassidy2000/numerology/commit/b06c842286b58025fea6ad9b0ab4c57f1b04fd50): the archive uses high prime-power height in a finite cover. The precise new row test explains where Wieferich height changes stationarity, not whether such primes fulfill a global covering conjecture.
- [Henselian split to exact hostile fiber](https://github.com/eliottcassidy2000/translations/commit/c6ef18bd2e6134c19a2815d0232c15428245df25): the Hensel/address read can lose actual excess sign. Here the complete lift count retains that sign via G(y0), even when two slopes agree modulo p^h.
- [Peer simultaneous affine-tail interval peel](https://github.com/eliottcassidy2000/each-problem/commit/58e1d2fea30eac64db94d504b87d35c1e559b2a4): a single clock can govern clustered affine tails without independence of their multipliers. Our product law comes from a different literal ordering, the smaller prime factors of d_p, with exact phase compatibility. No LRC or Collatz closure follows.

Replay below: 1,680 local prime-power counts, including 740 stationary test cases, 60 actual base-two phase checks, 18 joint CRT periods, 17 selected singular-row counts, and 4,998 canonical Proth cutoffs. These are finite exact checks of the all-precision proofs.

```python
from itertools import product
from random import Random
def vp(x,p):
    if x==0:return 10**6
    a=0
    while x%p==0:a+=1;x//=p
    return a
def logmod(B,p,N):
    M=p**N;z=B-1;h=vp(z,p);a=0
    # n>=2N+2 => n*h-v_p(n)>=N
    for n in range(1,2*N+3):
        v=vp(n,p)
        if n*h-v>=N:continue
        den=n//p**v
        term=(pow(z,n,M*p**v)//p**v)*pow(den,-1,M)%M
        a=(a+(term if n%2 else -term))%M
    return a
def sqcount(A,p,e):
    mod=p**e; A%=mod
    if A==0:return p**(e//2)
    v=vp(A,p)
    if v%2:return 0
    s=v//2;u=A//p**v
    return 2*p**s if pow(u%p,(p-1)//2,p)==1 else 0
def count(M,T,A,B,p,e):
    if e==0:return 1
    h=vp(B-1,p)
    N=e+2*h+4;big=p**N
    A%=big
    lam=logmod(B,p,N);kap=vp((T+A*lam)%big,p)
    if kap<2*h:
        if (M+A)%p**min(e,kap):return 0
        return p**min(e,kap)
    if p==3 and h==1:
        res=sum(count(M-T*j,T*p,(A*pow(B,-j,big))%big,B**p,p,e) for j in range(p))
        assert res%p==0
        return res//p
    if e<=2*h:return p**e if (M+A)%p**e==0 else 0
    # solve B^{-y0}= -T/(A*lambda) to precision p^(e+h)
    m=p**(e+h)
    target=(-T//p**h)*pow((A*(lam//p**h))%m,-1,m)%m
    assert (target-1)%p**h==0
    y0=0
    for i in range(e):
        mod=p**(h+i+1)
        choices=[y0+j*p**i for j in range(p) if pow(B,-(y0+j*p**i),mod)==target%mod]
        assert len(choices)==1
        y0=choices[0]
    val=(M-T*y0+A*pow(B,-y0,p**e))%p**e
    if val%p**(2*h):return 0
    mod=p**(e-2*h)
    c=A*pow(B,-y0,mod)*pow(lam//p**h,2,mod)*pow(2,-1,mod)%mod
    return p**(2*h)*sqcount(-(val//p**(2*h))*pow(c,-1,mod),p,e-2*h)
def brute(M,T,A,B,p,e):
    q=p**e
    return sum((M-T*y+A*pow(B,-y,q))%q==0 for y in range(q))
rng=Random(785);checks=0;stationary=0
for p in [3,5,7,11]:
    for h in [1,2]:
        B=1+p**h
        for e in range(1,5 if p<7 else 4):
            N=e+2*h+6;mod=p**N;lam=logmod(B,p,N)
            for i in range(60):
                A=rng.randrange(1,mod)
                if A%p==0:A+=1
                if i%3==0:T=rng.randrange(0,mod)
                else:
                    j=h+rng.randrange(0,h+2)
                    T=(-A*lam+p**j*rng.randrange(0,p**2))%mod
                M=(-A+p**rng.randrange(0,min(e,2*h)+1)*rng.randrange(0,p**2))%mod
                assert count(M,T,A,B,p,e)==brute(M,T,A,B,p,e),(p,h,e,M,T,A)
                checks+=1;stationary+=vp((T+A*lam)%mod,p)>=2*h
print('prime-power local count checks',checks,'stationary branch',stationary)
for p,d,t,ms,e in [(5,4,15,list(range(24,150,25)),4),(3,2,3,list(range(8,100,9)),3)]:
    print('actual base2 rows',(p,d,t,e),[(m,count(m,t*d,1,2**d,p,e)) for m in ms])
    for m in ms:assert count(m,t*d,1,2**d,p,e)==brute(m,t*d,1,2**d,p,e)
# actual base2 clock for p not dividing t
for p in [3,5,7,11,13,17,19,23]:
    d=next(d for d in range(1,p) if pow(2,d,p)==1)
    for e in [1,2]:
        for m,t in [(1,1),(7,2),(24,3),(101,5)]:
            if t%p==0:continue
            N=d*p**e
            C=[x for x in range(N) if ((m-t*x)*pow(2,x,p**e)+1)%p**e==0]
            assert len(C)==d and len({x%d for x in C})==d
            checks+=1
print('with actual phase checks',checks)

from math import lcm,gcd,isqrt
crtchecks=0
for ps in [(3,7),(3,7,13),(5,11),(3,5,7),(7,13),(3,5,7,13)]:
    Q=__import__('math').prod(ps)
    L=lcm(*(next(d for d in range(1,p) if pow(2,d,p)==1) for p in ps))
    period=lcm(Q,L)
    for m,t in [(3,1),(13,2),(35,4)]:
        assert gcd(t,Q)==1
        roots=sum(((m-t*x)*pow(2,x,Q)+1)%Q==0 for x in range(period))
        assert roots==period//Q
        crtchecks+=1
print('joint CRT clocks',crtchecks)
# exact canonical count against the literal odd-number scan
for X in range(2,5000):
    Y=X-1
    count0=0
    for a in range(1,Y.bit_length()):
        K=min((1<<a)-1,Y>>a)
        count0+=(K+1)//2
    brute0=0
    for n in range(3,X+1,2):
        v=vp(n-1,2);k=(n-1)>>v
        brute0+=k<(1<<v)
    assert count0==brute0
print('canonical Proth count 4998 exact cutoffs')
```
