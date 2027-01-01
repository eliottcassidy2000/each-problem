# A uniform 49/100 lower exponent and disjoint physical off-ray shells

Consider the positive odd inverse relation u=(2^k y−1)/3 on units modulo 3, retaining only 2≤k≤45 giving an integral unit. Start y≥5. All such edges strictly increase. For **every** such root y and X>y there are at least

    0.084067 (X/y)^0.49

distinct first-crossing descendants u in [X,2^45 X/3). This improves the [0.4848 certificate](https://github.com/eliottcassidy2000/each-problem/commit/82524acbbdb2a390fc267d0484dd07dea49bd3a4). It is a lower bound for a restricted inverse tree, not forward descent.

## Min over lifts: reproducible integer certificate

Put m=3^13, P=10^7, Q=10^10. Take W_k as the largest nonnegative integer with W_k^100 2^(49k) ≤ Q^100 3^49. Start V=P on units mod m, zero elsewhere. Define

    A(y) = min_{i=0,1,2} Σ_k W_k V((2^k(y+im)−1)/3 mod m)

summing integral children. Replace simultaneously V(y) by floor(P A(y)/max A) on units, 35 times. On that final V the exact outputs are

    min V on units = 840670,   sum V = 2976952437276,
    min floor(A(y)/V(y)) on units = 10013837126 > Q.

The following is the compressed replay. The three lanes may be permuted once per parent, **never independently per k**. Since the eligible k share parity, the extra child offsets for the lifts are always the same ordering of 0,m/3,2m/3. Child labels advance by z→4z+1 as in the [single-cycle sweep](geometric-sibling-single-cycle-certificates.md). Omitted children divisible by three are the same in each lane.

~~~python
m=3**13; P=10**7; Q=10**10
W={}
for k in range(2,46):
    lo,hi=0,Q
    while hi-lo>1:
        x=(lo+hi)//2
        if (x**100 << (49*k)) <= Q**100*3**49: lo=x
        else: hi=x
    W[k]=lo
units=[y for y in range(m) if y%3]
V=[P if y%3 else 0 for y in range(m)]
for t in range(36):
    A=[0]*m
    for y in units:
        j=2 if y%3==1 else 3
        z=((2**j*y-1)//3)%m
        a=b=c=0
        for k in range(j,46,2):
            if z%3:
                a+=W[k]*V[z]
                b+=W[k]*V[(z+m//3)%m]
                c+=W[k]*V[(z+2*(m//3))%m]
            z=(4*z+1)%m
        A[y]=min(a,b,c)
    if t==35:
        assert min(V[y] for y in units)==840670
        assert sum(V)==2976952437276
        assert min(A[y]//V[y] for y in units)==10013837126
        break
    M=max(A)
    V=[P*x//M for x in A]
~~~

The reported run used this recurrence compiled in C++ with signed 64-bit sums (at most 22QP) and a 128-bit normalization numerator; W came from integer bisection. No real eigenvalue calculation is needed.

## From coefficients to ancestors

Give an allowed edge weight (3/2^k)^0.49 V(u)/V(y), then divide by the row sum, at least one. Every branch crosses X, since u/y≥19/15. For any first-crossing path the probability is ≤(P/840670)(y/X)^0.49 by telescoping, because each 3/2^k < y/u for its own edge. The forward odd map is deterministic, so strict increase prevents a repeated endpoint at distinct paths or depths from this root. Summing the probabilities proves the bound.

On a hypothetical unbounded forward odd orbit, take any finite set of unit marks y≥5 with y<3X/128. Of k=2,…,7 at least two give fertile children: within each period six there are two allowed unit exponents. At most one is the preceding orbit point. Choose one off-orbit child u_y; then y<u_y<128y/3<X. The inverse trees rooted there are disjoint, since their first forward hit on the orbit is the named y. The **same physical shell** [X,2^45 X/3) therefore contains at least

    (840670/P)(3/128)^0.49 X^0.49 Σ_y y^(−0.49)

different starts landing first on these marks, with every inverse step having k≥2 and 7−4k≤−1. This is a multi-generation statement; no density or convergence conclusion follows.
