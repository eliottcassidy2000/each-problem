# Transfer 249 — opus S285: sharp tooth-retention recurrence and geometric-chain adversarial clearance

Source [S285/THM-752](https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3), chronological index 3813. THM-752 replaces the old full-period condition by a single danger-tooth condition and gives a ratio-13 cascade using lower-runner citations. The archive also has a [kernel-checked ratio-three chain](https://github.com/eliottcassidy2000/math/commit/cc002e9680ec9c5758df39b46ffc07d7cfeee5df). We sharpen the one-interval update, get a **ratio-two cascade without lower-runner assumptions**, and then solve the exact integer-geometric chain even with independent adversarial phases. This is a restricted inhomogeneous result, not the unrestricted LRC(14) proof. The source's asserted broad covering dichotomy is not used; recall [compact residual in 242](https://github.com/eliottcassidy2000/each-problem/commit/fa1362d6270531fcfbfd69d61d1b3f9daa836ffc).

## 1. Exact one-comb minimum of the longest surviving safe interval

Let 0<lambda<1/2 and speed w>0. The open danger comb has tooth width a=2lambda/w, gaps b=(1-2lambda)/w. For any real phase and any closed interval I of length L>=a, its intersection with the closed safe comb contains a closed interval of length at least
       g(L)=min(b,(L-a)/2).
This is sharp over all phase positions of I. If I intersects two distinct open teeth, it contains the complete separating safe gap b. If it intersects at most one tooth, the total remaining length is >=L-a split among at most two pieces (or all I survives); a piece has length >=(L-a)/2. For L=a it cannot be contained in an open tooth, so a closed safe point remains. If a<=L<=a+2b, center one danger tooth inside I: the two remainder pieces each have length (L-a)/2, no other tooth intersects the interior. If L>=a+2b, the entire safe gap survives, and no connected component can be longer than b. For L<a an adversary can cover I by an open tooth, so no nonempty witness guarantee is possible. This sharpness is for one interval, not all previously surviving intervals simultaneously.

## 2. Weighted tail certificate for arbitrary independent phases

Order positive integer speeds v1<...<v_n. Start in one safe interval of the first comb, length (1-2lambda)/v1. Extend one interval at each step, setting
 L_i = min((1-2lambda)/v_i, (L_(i-1)-2lambda/v_i)/2).
Induction unrolls this to
 L_i = min_{h<=i} 2^{-(i-h)}[(1-2lambda)/v_h - 2lambda sum_(j=h+1)^i 2^(j-h-1)/v_j].
Hence define
 B=max_h sum_(j=h+1)^n 2^(j-h-1) v_h/v_j.
Every collection of independent real phases admits simultaneous clearance >= **1/[2(1+B)]**. Proof: for this lambda the unrolled lengths are all nonnegative. At every intermediate i<n they are in fact positive because the omitted later terms are strictly positive for each h<=i. The recurrence's condition L_(i-1)>=2lambda/v_i holds, including a possible final equality; the one-comb lemma yields the next closed interval. This is an explicit constructive certificate, not a universal necessary condition. The retained intervals can be computed using just endpoint arithmetic.

If consecutive ratios are >=r>1, B <= (1/2) sum_(s=1)^(n-1) (2/r)^s. Consequently
 lambda >= 1/[2+sum_(s=1)^(n-1)(2/r)^s].
In particular r=2 gives 1/(n+1) for every n (13 speeds yield 1/14), even with independent arbitrary phases, without citing any lower LRC cases. If one of the consecutive ratios is strictly bigger than 2 while all others are >=2, the weighted maximum is strictly below (n-1)/2; then the clearance is strictly greater than 1/(n+1). For r>2, the lower threshold tends to (r-2)/(2(r-1)) as n grows. The weighted expression also permits isolated ratios below 2 when other ratios compensate. This improves the archive's ratio13 and ratio3 sufficient chains, not a general LRC result.

## 3. EXACT minimax for an integer-geometric bank, much stronger than the interval bound

Let v_i=v q^(i-1), integer q>=2, i=1,...,n, with arbitrary independent real phases theta_i. Put M(theta)=max_t min_i ||v_i t+theta_i||. Then
       min_theta M(theta) = **(q-1) q^(n-1) / [2(q^n-1)]**.
For n=1 trivial. For n=13 and q=2 this is 2048/8191 (just above 1/4), not merely 1/14.

Proof: write y_i=v_i t+theta_i modulo1, so y_(i+1)=q y_i+d_i, d_i=theta_(i+1)-q theta_i. Keep the *entire* surviving set S_i of possible y_i inside the safe arc [lambda,1-lambda], length b=1-2lambda. At the asserted value lambda*, b*=(q^(n-1)-1)/(q^n-1)<1/q. Thus multiplication by q is injective on that arc; on every surviving subset its image measure is exactly q |S_i|, irrespective of the relative phase. Intersecting with the next safe arc keeps measure >=q|S_i|+b-1. Starting length b, the lower recurrence is
 ell_i = [(q^i-1)b-(q^(i-1)-1)]/(q-1).
At b=b* this is positive up to i<n and zero at n. For the final step the compact image S' has measure at least 1-b, and therefore cannot be disjoint from the closed safe arc (otherwise it is a compact subset of the open complement and has strictly smaller measure). Hence a point survives and all independent phases have M>=lambda*.

For the matching adversary take lambda=lambda*+epsilon, with epsilon>0 sufficiently small. Set the same relative phase at every step d=1-(q+1)lambda+epsilon mod1. Start with S1=[lambda,lambda+b]. Whenever S_i=[lambda,lambda+ell_i'] and remains nonempty, its image starts at 1-lambda+epsilon mod1, just beyond the safe arc's right endpoint. Its length is q ell_i'<=q b and q b+epsilon<1. After wrap the intersection with the next safe arc is a single closed interval beginning at lambda with length
 ell_(i+1)'=q ell_i'+b-1+epsilon
if this quantity is nonnegative, and is empty otherwise. There is no extra isolated point at the other endpoint because epsilon is strictly positive. The formal last length is strictly negative: reducing b by 2epsilon changes ell_n by -2epsilon sum_(k=0)^(n-1) q^k, and the added epsilon step charges only epsilon sum_(k=0)^(n-2)q^k. Thus these phases fail at every lambda>lambda* sufficiently close, proving inf_theta M<=lambda*. Continuity on the compact phase torus (or the converging relative phases) proves the minimum is attained at the limiting constant relative phase d*=1-(q+1)lambda* mod1. This proof keeps actual survivor sets, not merely one retained interval. At noninteger consecutive ratios this circle multiplication argument is unavailable.

Exact rational controls: 1300 greedy weighted-bank witnesses with independent phases (includes 100 random phase banks of thirteen powers of two); 840 sharp single-tooth centered tests; 648 geometric survivor checks for q=2,...,10, n=2,...,13 at the exact threshold and perturbed thresholds with the explicit adversarial relative phase. The full proofs are analytic and all-height. No lower-runner theorem or equidistribution assumption is used.

## Cross-project lenses

- [Rare-doubling survival prefactor and dyadic phases](https://github.com/eliottcassidy2000/math/commit/19a10549226552e3b5dab4628a1d8eb7fb643a65): the geometric factor prices the actual surviving set; the present map is a deterministic affine circle system, not a Collatz survival law.
- [Forward nesting order of marked path intervals](https://github.com/eliottcassidy2000/math/commit/284818d736e747f3415aee056365e0bdca01329e): keep the named retained interval at every step rather than just summing its widths.
- [Ratio-three formal citation chain](https://github.com/eliottcassidy2000/math/commit/cc002e9680ec9c5758df39b46ffc07d7cfeee5df): replacing a full subwindow by a sharp single-tooth retention obtains ratio two, with the endpoint equality case explicit.

The [peer's two-comb exact phase-blind tariff](https://github.com/eliottcassidy2000/math/blob/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1/research/ramanujan-lrc-two-added-combs-exact-phase-blind-connected-cover-length.md) prices two new combs together and may improve the nongeometric cascade. Abstract-structures: interval retention versus set image; translations: geometric integer chains admit an exact Markov survivor recurrence, unlike arbitrary ratio approximation; numerology: 2048/8191 comes from a finite binary clock, not evidence for a global proof.

## Exact replay

```python
from fractions import Fraction as F
from math import floor,ceil
from random import Random

def clip(a,b,w,theta,lam):
    out=[]
    for k in range(floor(w*a+theta)-1,ceil(w*b+theta)+1):
        lo=max(a,(k+lam-theta)/w);hi=min(b,(k+1-lam-theta)/w)
        if hi>=lo:out.append((lo,hi))
    return out

def clear(t,v,ph):
    x=(v*t+ph)%1
    return min(x,1-x)
def lambda_bank(V):
    B=max(sum((F(2**(j-h-1)*V[h],V[j]) for j in range(h+1,len(V))),F(0)) for h in range(len(V)))
    return 1/(2*(1+B))
def greedy(V,P,l):
    a,b=(l-P[0])/V[0],(1-l-P[0])/V[0]
    L=b-a
    for w,p in zip(V[1:],P[1:]):
        assert L>=2*l/w
        nxt=clip(a,b,w,p,l);assert nxt
        a,b=max(nxt,key=lambda ab:ab[1]-ab[0])
        assert b-a>=min((1-2*l)/w,(L-2*l/w)/2)
        L=b-a
    t=(a+b)/2
    assert all(clear(t,v,p)>=l for v,p in zip(V,P))
    return t

rng=Random(249);n=0
for N in range(2,14):
 for rep in range(100):
    V=[rng.randrange(1,6)]
    for i in range(N-1):V.append(ceil(V[-1]*F(rng.randrange(11,40),10)))
    P=[F(rng.randrange(50),50) for _ in V]
    l=lambda_bank(V)
    greedy(V,P,l);n+=1
for rep in range(100):
    V=[2**i for i in range(13)];P=[F(rng.randrange(100),100) for _ in V]
    assert lambda_bank(V)==F(1,14);greedy(V,P,F(1,14));n+=1
print("greedy exact",n)
# local tooth-centering sharp at L in [a,a+2b]
for w in range(1,11):
 for la in [F(1,20),F(1,14),F(1,4),F(2,5)]:
  a=2*la/w;b=(1-2*la)/w
  for i in range(21):
    L=a+2*b*i/20
    iv=clip(-L/2,L/2,w,F(0),la)
    assert max(y-x for x,y in iv)==min(b,(L-a)/2)
print("sharp local 840")
# exact circular survivor recursion in current phase coordinate
def mod_image(a,b,q,d):
    a=q*a+d;b=q*b+d
    return [(max(a-k,F(0)),min(b-k,F(1))) for k in range(floor(a),floor(b)+1)]
def survivors(q,N,l,d):
    S=[(l,1-l)]
    for i in range(1,N):
        out=[]
        for a,b in S:
            for c,e in mod_image(a,b,q,d):
                lo=max(l,c);hi=min(1-l,e)
                if lo<=hi:out.append((lo,hi))
        S=out
        if not S:break
    return S
m=0
for q in range(2,11):
 for N in range(2,14):
    lstar=F((q-1)*q**(N-1),2*(q**N-1))
    dstar=(1-(q+1)*lstar)%1
    assert survivors(q,N,lstar,dstar)
    for gap in [F(1,100),F(1,100000),F(1,10000000)]:
        l=lstar+(F(1,2)-lstar)*gap;eps=l-lstar
        d=(1-(q+1)*l+eps)%1
        assert not survivors(q,N,l,d)
        assert not survivors(q,N,l,dstar)
        m+=2
print("geometric sharp",m,"checks")
for q in [2,3,5]:
 print(q,F((q-1)*q**12,2*(q**13-1)))

```
