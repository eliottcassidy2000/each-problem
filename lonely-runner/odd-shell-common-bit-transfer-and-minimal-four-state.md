# Exact common-bit transfer for all dyadic odd-shell banks

Source [HYP-2659](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2659-lrc14-euler-parity-carrier.md), codex S36, and [Euler carrier source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_euler_parity_carrier_codex_s36.py). The odd-shell carry profile can now be evaluated directly by an exact finite transfer, preserving the shared bit across different odd parts. This does not impose independence or settle general LRC14.

## Joint finite transfer

Let S be any finite set of positive integer speeds, each written 2^a m with m odd. Divide by the common gcd first, which preserves normalized circle measure. Let Q=7*lcm of the remaining odd parts. At clock a the state variable is x_a={2^a t}=(j+u)/Q, j in {0,...,Q-1}, u in [0,1). Initially j is uniform, u is uniform independent. Let b=floor(2u) be the next binary bit. Then

    j'=(2j+b) mod Q,    u'=2u-b.

For a speed 2^a m on that clock put d=Q/m=7k, where k is odd. Since {m*x_a}=((j mod d)+u)/d, the actual strict good condition at 1/14, away from measure-zero endpoints, is exactly

    k <= 2*(j mod d)+b < 13k.

Consequently for each clock a make a Q-state integer matrix T_a: for every j and b=0,1 add one edge to j' iff ALL marked odd parts at that clock pass the displayed test. Unmarked clocks have both edges. If A is the largest marked clock, the fixed-observer safe mass is exactly

    1^T T_0 T_1 ... T_A 1 / (Q*2^(A+1)).

This follows by sequentially exposing the independent bits of u; the surviving paths count equal-measure dyadic cells exactly. The normalized common gcd and phase state carry actual physical marks. Separate shell transfers cannot in general be multiplied, since they use the SAME bit and the SAME compatible j.

Reflection sends j to Q-1-j, b to 1-b, and preserves every good test and the successor. Therefore every matrix admits an exact quotient on (Q+1)/2 states: use one representative per reflected pair, sum its edge counts by target orbit, initialize by orbit sizes (2 except the middle singleton), and finish with the all-ones column. No assumption about spectra or uniform components is needed.

## A sharp four-state chart for a single odd shell

For one odd shell Q=7, with orbit order {0,6},{1,5},{2,4},{3}, the free and marked transfer matrices are respectively

    T = [[1,1,0,0], [0,0,1,1], [0,1,1,0], [2,0,0,0]],
    G = [[0,1,0,0], [0,0,1,1], [0,1,1,0], [2,0,0,0]].

Initialize w=(2,2,2,1). For arbitrary selected dyadic clocks use G at marked steps, T otherwise, and divide by 7 times 2 to the number of steps. Consecutive k marked clocks have survival C_k/(7*2^k) with C_k=w G^k 1. The exact generating recurrence is

    C_0,C_1,C_2,C_3=7,12,22,40,
    C_(k+4)=C_(k+3)+C_(k+2)+2*C_(k+1)-2*C_k.

The characteristic polynomial of G is X^4-X^3-X^2-2X+2. The first 4x4 Hankel matrix (C_(i+j)) has determinant -32. Thus no constant-coefficient scalar recurrence or fixed linear state realization of dimension below four can encode even this consecutive-clock survival sequence over Q. G is irreducible with a self-loop, so Perron-Frobenius yields survival asymptotic c*(rho/2)^k with c>0 and rho≈1.821049476694, unique Perron root. The per-clock rate is about .910524738347, not the independent rate 6/7.

## Exact decorrelation across missing exponent blocks

For the unmarked Q-state T, a length ell free word sends j to 2^ell j+d mod Q, one time for each d in [0,2^ell-1]. If ell is the multiplicative order of 2 mod Q, the residue bank is uniform plus exactly one returning word. Thus

    T^ell = I + ((2^ell-1)/Q)*J,
    (T/2)^ell = P + 2^(-ell)*(I-P), P=J/Q.

For g=ell*h+r with 0<=r<ell, the exact residual is

    (T/2)^g = P + 2^(-ell*h)*(T/2)^r*(I-P).

This gives an exact common-phase reset law for a genuine missing-clock interval, not for simultaneous marked shells. At Q=7, ell=3. In particular the two-clock survival at separation d=3h+r, r=1,2,3, is

    36/49 + 8^(-h)*kappa_r,
    kappa_1=5/98, kappa_2=3/196, kappa_3=-1/392.

The sign already changes at the three-step seam, so neither uniformly positive association nor multiplicative independence is valid for every clock pattern.

Even the distinct odd shells 1 and 7 are exactly independent at their first marked clock, but not across two adjacent clocks:

    M({1,7})=36/49,
    M({1,2})=M({7,14})=11/14,
    M({1,2,7,14})=30/49 = (11/14)^2 - 1/196,

where M denotes the level-1/14 safe mass, not the maximum clearance. This is a literal four-runner counterexample to multiplying independently measured shell survival laws.

## Replay

The following exact integer-bank and independent wall-sweep routines reproduce the certificate. The complete independent replay covered all 255 nonempty subsets of the first eight powers of two, 2,250 two-shell clock-mask banks for odd parts in {1,3,5,7,9} (every pair and two nonempty four-clock masks), and 180 seeded five-speed multi-shell banks: 2,685 comparisons, all exact.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
from functools import reduce

def transfer(S):
    d=reduce(gcd,S); P=[]
    for v in S:
        m=v//d; a=0
        while m%2==0: m//=2; a+=1
        P.append((m,a))
    Q=7*lcm(*(m for m,a in P)); A=max(a for m,a in P)
    w=[1]*Q
    for a in range(A+1):
        z=[0]*Q; active=[m for m,t in P if t==a]
        for j in range(Q):
            for b in (0,1):
                if all(Q//(7*m)<=2*(j%(Q//m))+b<13*Q//(7*m) for m in active):
                    z[(2*j+b)%Q]+=w[j]
        w=z
    return F(sum(w),Q*2**(A+1))

def sweep(S):
    E=[]
    for v in S:
        for k in range(v):
            E.append((F(14*k+1,14*v),-1)); E.append((F(14*(k+1)-1,14*v),1))
    E.sort(); A=len(S); last=F(0); mass=F(0); i=0
    while i<len(E):
        t=E[i][0]
        if A==0: mass+=t-last
        while i<len(E) and E[i][0]==t:
            A+=E[i][1]; i+=1
        last=t
    return mass

assert transfer([1,7])==F(36,49)
assert transfer([1,2,7,14])==F(30,49)
for x in range(1,256):
    S=[2**a for a in range(8) if x>>a&1]
    assert transfer(S)==sweep(S)
for m,n in combinations([1,3,5,7,9],2):
    for x in range(1,16):
        for y in range(1,16):
            S=[m*2**a for a in range(4) if x>>a&1]+[n*2**a for a in range(4) if y>>a&1]
            assert transfer(S)==sweep(S)
seed=37
def rand(N):
    global seed
    seed=(1664525*seed+1013904223)%(2**32)
    return seed*N//2**32
for i in range(180):
    S=set()
    while len(S)<5: S.add([1,3,5,7,9][rand(5)]*2**rand(4))
    S=list(S)
    assert transfer(S)==sweep(S)
```

The Euler/Glaisher carry retains the shell speed set via its actual binary digits. The transfer adds exactly the missing shared phase; it compresses a carrier without treating individual projected shell reads as complete. The reflected state compression is a precise, much simpler analogue of the separate [reflected Jacobi score chart](https://github.com/eliottcassidy2000/each-problem/commit/db0c65d87d1db6f71f1dc047daf3f357ac253e29): reflection reduces an invariant transfer but need not preserve an arbitrary other observable. No Hamilton, arithmetic reciprocity, or general LRC claim follows from the analogy.
