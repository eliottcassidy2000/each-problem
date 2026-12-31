# Exact primitive-band collision-energy transfer for the alternating-zero stationary law

## Scope

This extends the actual stationary law in [Euler's paper and replay](https://github.com/eliottcassidy2000/each-problem/commit/e147608bfc87903264da67093a9116a253b032b4). It is an all-precision identity and a finite certificate, not a proof of absolute continuity, an exact physical root exponent, or Collatz.

Write X=1+3 Z_3, A(z)=z/4 and B(z)=1+3z/2; the stationary probability satisfies mu=r A_*mu+(1-r)B_*mu, r=3/4. Use j=log_4 z as the coordinate on X (4 generates every finite quotient). The image of B lies in the depth-one cell j=2 mod 3. Define the bijective isometry Psi on Z_3 by log_4 B(4^j)=2+3 Psi(j). Indeed multiplication by 3 in B changes the difference valuation by exactly one, and log_4 on X removes one valuation digit. Hence Psi bijects *each* congruence partition; this is not an arbitrary permutation of a fine level.

Let p_m be the coordinate distribution mod 3^m, and define L_m=3^m sum p_m(j)^2 (L_0=1). The collision-energy increments E_m=L_m-L_(m-1) are nonnegative by Cauchy-Schwarz. Use unnormalized probability Fourier coefficients hat p_m(k)=sum p_m(j)e^(2 pi i kj/3^m). Parseval identifies E_m with the sum of |hat p_m(k)|^2 over k not divisible by 3.

## Exact weighted primitive-band law

Let q=Psi_*p_(m-1), N=3^(m-1). Fourier transform stationarity at precision 3N, in the log coordinate where A shifts j by -1. With theta=2 pi k/(3N), this gives

hat p_m(k) = [(1-r)/(1-r e^(-i theta))] e^(2i theta) hat q(k mod N).

For m>=2, group k=l,l+N,l+2N, where 3 does not divide l. Summing the three geometric multipliers by the ordinary roots-of-unity filter gives

E_m = sum_{3∤l mod N} K(2 pi l/N) |hat q(l)|^2,
K(phi) = (3/7)(1-R^2)/(1+R^2-2R cos phi), R=27/64.

To see the filter directly expand 1/|1-r e^(i theta)|^2=(1-r^2)^(-1) sum_{d in Z}r^|d| e^(i d theta). Only multiples of 3 survive. Because Psi is a bijective isometry, the full and lower-precision square sums of q equal those of p_(m-1), so the unweighted primitive sum is exactly E_(m-1). This yields the sharp one-step norm bracket

(111/637) E_(m-1) <= E_m <= (39/37) E_(m-1).

For arbitrary distributions at the previous level the maximum at this precision is K(2 pi/N); it is attained by a small real cosine perturbation of uniform pulled back through Psi. The same proof for any appropriate level gives the minimum at the closest primitive angle to pi. Therefore an all-depth strict contraction cannot be proved by taking the operator norm alone. This is a statement about arbitrary input distributions, not a stationary counterexample. E_1=2/37 exactly.

The amplifying arc is precise: K(phi)>1 iff cos(phi)>11837/12096. Only m>=5 can have an amplifying primitive mode. For m<=4 the nearest primitive angle is at least 2 pi/27, whose cosine is <11837/12096 (e.g. elementary alternating Taylor bounds using 3.14<pi<22/7). At m=5, 2 pi/81 gives the reverse strict inequality. High frequencies damp; only near-zero *primitive* logarithmic frequencies can obstruct convergence. A criterion sufficient for absolute continuity with L2 density is uniform average K<=c<1 in these stationary primitive bands from some depth onward. Equivalently, L2 boundedness holds exactly when the nonnegative E_m sum is finite; the compatible finite densities are the conditional-expectation martingale. The criterion requires the actual Psi-transported Fourier mass, not just the unmarked L_m.

## Independent exact integer finite replay

All actual ratios E_m/E_(m-1), m=2..12, are <47/100. The largest certified upper bound is below .462395 (m=6). At depth 12 the rigorous interval for L_12 is contained in (1.07192951512,1.07192951514). This tightens the finite bound, not the all-depth question.

Algorithm: use S=2^60 and lower integer masses at each level. Enumerate 4^j mod 3^(m+1). The B-image vector h has one entry for each lower-level atom (embedded in j=2 mod3), retaining its lower numerator. The exact stationary equation in cyclic order is p_j=(3 p_(j+1)+h_j)/4. Start the integer lower array at zero and sweep from last index down to 0, using the old index-0 value at the wrap. Flooring is monotone, including across levels; each sweep remains a componentwise lower bound. Use ceil(200/Nfine)+1 sweeps. The certified loss S-sum(a) bounds the remaining mass *without* needing a convergence estimate. For U=sum a_i^2,V=max a_i, the true L_m is between Nfine U/S^2 and Nfine(U+2 V loss+loss^2)/S^2. Compare adjacent interval differences exactly.

```python
S=2**60
a=[S]
bounds=[(S*S,S*S)]
for m in range(1,13):
    N=3**m; M=3*N
    z=[]; x=1
    for j in range(N):
        z.append(x); x=4*x%M
    ix={x:i for i,x in enumerate(z)}
    h=[0]*N
    for j,v in enumerate(a):
        b=(1+3*z[j]*pow(2,-1,M))%M
        h[ix[b]]=v
    a=[0]*N
    for _ in range((200+N-1)//N+1):
        q=a[0]
        for j in range(N-1,-1,-1):
            q=(3*q+h[j])//4
            a[j]=q
    loss=S-sum(a); U=sum(v*v for v in a); V=max(a)
    lo=N*U; hi=N*(U+2*V*loss+loss*loss)
    if m>=2:
        prevlo,prevhi=bounds[-1]
        _,prevprevhi=bounds[-2]
        assert 100*(hi-prevlo)<47*(prevlo-prevprevhi)
    bounds.append((lo,hi))
    print(m,loss)
lo,hi=bounds[-1]
assert lo*10**11>107192951512*S*S
assert hi*10**11<107192951514*S*S
```

Independent BigInt replay: loss for m=1..12 is 7,21,63,172,506,1632,4943,14747,44325,132868,397979,1195308. The high-precision array contains 531441 cells. A new target is to control the primitive-band distribution under the nonlinear bijective isometry Psi, rather than extrapolate the excellent finite ratios or use its worst-case norm.

## Cross-links

- [Pell square prime-power clocks](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md): observed valuation clock rather than signed state.
- [Binary two-root all-precision sampling](https://github.com/eliottcassidy2000/math/blob/753116cc9d98c3e91f71a750f44c8306f3da4e9d/research/project03-two-root-all-precision-binary-stall-and-noise.md): precision aliases and named frequencies before averaging.
- [Scalar interpolation precision](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md): boundary marks determine the retained primitive digit.
