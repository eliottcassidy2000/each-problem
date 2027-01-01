# Transfer 2300 — fast isolated odd speed and exact integer-slope packet limit

## Source and distinction
[S42/HYP-2668](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53908) found the unique B14 counterexample to a global 2p1/5 tax:
E'={0,1,4,6,8,10,12,14}, apex16, tax7071/17584. A natural question is whether the single odd speed in this even-heavy packet can be sent to infinity while a nearby apex follows it. The following gives a uniform limiting theorem on every fixed integer-slope ray for all seven six-even cores H=[2,4,6,8,10,12,14] minus one site. For slope one it exactly computes the sharp positive limiting tax for every fixed offset of either parity. This does not bound every simultaneous unbounded b,w; however the same coupling additionally proves a uniform actual finite-height wedge near integer slopes, with no fixed-offset assumption.

## 1. Two-clock transfer and missing pair kernel

Fix H as above. For odd positive b tending to infinity let E'_b={0} union H union {b}. Take w=k b+d for fixed positive integer k and fixed integer d, subject to w>max E'_b eventually, and allow a fixed common apex phase theta. The phase of b is y={bx}; on replacing x by x'=(floor(bx)+Z)/b for independent uniform Z, (x',y) becomes independent uniform two-torus coordinates, with |x-x'|<1/b. The old H forms change sectors only near one of their seven walls, and the apex phase is k y+d x+theta. Coupling loss for any marked sector event is at most 14(sum H+|d|)/b, by the argument in [Transfer 2296](https://github.com/eliottcassidy2000/each-problem/commit/04c75e2034ff4ea67f11cadc91922bdb9552a473). The fast form y is unchanged. Because the core contains even speeds and b is odd, gcd of the core is one for these H (each has gcd2). This yields actual convergence along the specified integer ray, not just a heuristic product approximation.

Write alpha_j for the exact measure of x where {0} union H misses j of the six inner sectors. Let h=1/7 and I_s=[s/7,(s+1)/7). Since y is independent uniform in the limit, after the b vertex the limiting probabilities are

    p0 = alpha_0 + h alpha_1,
    p1 = (1-h) alpha_1 + 2h alpha_2.

On a cell where the old H misses just s, a final fill from the apex requires y not in I_s and k y+d x+theta in I_s. Let

    Q_k(s,t;z) = integral_{I_s} 1_{I_t}(k y+z mod1) dy.

The conditional fill probability over y is h-Q_k(s,s;d x+theta). On a cell with two missing s,t it is Q_k(s,t;d x+theta)+Q_k(t,s;d x+theta). All other old miss counts contribute no single-missed fill. This explicitly retains which two labels were missing before the fast odd vertex; the missing count alone is insufficient.

The centered indicator of I_t has primitive oscillation h(1-h)=6/49, hence |Q_k-h^2|<=6/(49k) by integration on the one interval I_s. For every fixed k,d,theta the normalized limiting tax satisfies

    |Delta_infty|/p1 <= (6/(49k)) (alpha_1+2alpha_2)/p1.

For the seven omissions in increasing order 2,4,...,14, the constants multiplying 1/k are 7596/29897, 8301/31052, 288/1001, 13/46, 1614/6083, 2649/10283, 34/133. Thus there is a uniform upper bound 288/(1001 k)<2/5 along every such fixed integer-slope ray, even allowing a fixed shifted apex. This is a genuine asymptotic exclusion of persistence of the S42 finite-height counterexample in this regime. The error constant in b depends on d, so the limiting conclusion alone does not settle all varying offsets.

### Actual finite-height wedge (uniform in integer slope)
The same coupling is valid at any integer b,k,d even if k,d vary: when x is moved to x', y is unchanged, so only d changes the apex's phase. The error on the single-miss mass is at most 14 sum(H)/b, and on the fill mass at most 14(sum(H)+|d|)/b. Let C_i be the corresponding exact coefficient above (we may use the k=1 bound for every k>=1). Since m_infty <= (1/7+C_i)p1_infty, the finite-b inequality m_b <= (19/35)p1_b (equivalently Delta_b <= 2p1_b/5) is ensured by

    (2/5-C_i) p1_infty >= 14*((54/35) sum(H)+|d|)/b.

For these seven H the largest constant term in the resulting required b is 194481000/8149 (~23865.628), and largest coefficient on |d| is 2521050/8149 (~309.369), both at omit6. Thus the simple uniform sufficient condition

    b >= 23866 + 310 |d|

proves the actual 2p1/5 tax for every odd b, every positive integer k, integer d satisfying that condition and w=k b+d>max(E'_b), and every common theta. This is an exact infinite region rather than only an asymptotic limit; it does not handle apex ratios outside these narrow integer-slope collars. The explicit constants are intentionally conservative union bounds.

## 2. Sharp parity-resolved optimization for k=1, theta=0

Let A(z)=(h-||z||)_+, the overlap of two arcs I_s and I_s-z. For k=1, Q_1(s,t;z)=A(z-(t-s)/7). On a cell with a single miss the conditional fill probability is h-A(dx); on a two-miss cell it is A(dx-l/7)+A(dx+l/7), l=min(|t-s|,7-|t-s|) in {1,2,3}. The complete limiting numerator is the sum of these literal integrals in x.

A has integral h^2. The primitive of A-h^2 has oscillation exactly (h-h^2)^2=36/2401, the integral of its positive part on the single circular interval ||z||<h-h^2. Merge adjacent old x cells with one miss (regardless of label, because the kernel is now the same), and adjacent two-miss cells with the same l. If their counts are c1,c2, the normalized limiting tax obeys

    |Delta_infty|/p1 <= 36(c1+2c2)/(2401*d*p1).

For every integer d>floor(7200(c1+2c2)/(2401 p1)), it is less than 1/200. Each parity maximum obtained inside this finite bank exceeds 1/200, hence is the true sharp maximum over *all* positive integers d of that parity, with unique maximizing d. This is an all-offset theorem **for the limiting ray quantities**; it is not a uniform limit in d.

| omitted even | p1 limit | c1,c2 | cutoff d | maximum even d (argmax) | maximum odd d (argmax) |
|---:|---:|---:|---:|---:|---:|
|2|4271/10290|34,48|939|8837/239176 (4)|18829/1913408 (15)|
|4|2218/5145|38,58|1071|71779/2484160 (6)|71059/12065920 (51)|
|6|4147/10290|38,64|1235|122839/3483480 (2)|167749/27867840 (1)|
|8|138/343|30,56|1058|31673/869400 (2)|4871/772800 (33)|
|10|869/2058|34,46|894|2671/72996 (2)|2699/243320 (15)|
|12|1469/3430|30,46|854|3031/88140 (4)|251/28476 (5)|
|14|171/490|34,32|842|37733/861840 (2)|349/25536 (15)|

The global even-offset maximum across the seven H is 37733/861840 at omit14,d=2. The global odd-offset maximum is 349/25536 at omit14,d=15. Since b is odd, odd d gives an even apex, and even d an odd apex. In particular the source's strong even-apex resonance with isolated odd b=1 cannot maintain anything close to the same tax as that odd b runs fast with fixed offset. The seven maxima distinguish parity of the offset rather than merely the even-core count.

## 3. Exact arithmetic replay
For H, set D=7*lcm(H), h_D=D/7. Partition x at all integer wall ticks kD/(7v), v in H. Read the old sector word at the midpoint of each interval [a,b]/D; tally all alpha_j; merge the one- and two-miss kernel types as specified. Let L_1,L_2 be total D ticks of these types. Then p1=(6L_1+2L_2)/(7D).

For integer z let n=floor(z/D), r=z mod D in [0,D); define
```
T(z)=2*n*h_D^2 +
      (2*h_D*r-r^2                if r<=h_D,
       h_D^2                      if h_D<=r<=D-h_D,
       h_D^2+(r-D+h_D)^2          otherwise).
```
This equals 2D^2 times the periodic primitive integral of A from 0 to z/D; allowing negative z handles shifted tent centers exactly. For a cell [a,b]/D and integer shift tD (where t=0 or ±l/7),

    integral_a/D^b/D A(d*x-t) dx = (T(d*b-tD)-T(d*a-tD))/(2D^2*d).

A one-miss cell also contributes h*(b-a)/D with opposite tent sign. Two-miss cells contribute two shifted tents. Sum integer numerators over the common denominator 2D^2*d. Subtract p1/7, divide by p1 and compare using rational cross products. For each omission, enumerate d=1,...,cutoff and classify parity; total 6,893 exact offsets. The centered-primitive inequality above certifies every omitted d and all uniqueness statements. The independent replay confirms all cell counts, p1 values, cutoffs, parity maxima and argmaxes.

The general integer-slope bound is an independent extension: it relies only on an interval overlap norm and the actual two-miss label transition, not on enumerating k,d or on the shell-full gate. It is complementary to the bounded-core all-height theorem of [Transfer 2298](https://github.com/eliottcassidy2000/each-problem/commit/afd8fec8a67c7ef7b65ae4d66131fd6551068fa0). No unrestricted LRC or global p1 tax is claimed.

Independent second replay audited the full exact lag census, uniform k-slope constants, and finite wedge coupling arithmetic, including the common shift and simultaneous variation of k,d within the stated collar.
