# Sharp pair overlap at every reciprocal integer loneliness threshold

2026-12-30. Generalizes the [sharp fourteen-runner pair overlap](https://github.com/eliottcassidy2000/each-problem/commit/04f3a5ae785098b7b7ada367f757ce2a3cde0d6e). The earlier proof used a Fourier tail bound and small exact census; the following direct interval argument works for every n≥3.

**Theorem.** For distinct positive integer speeds u,v and integer n≥3,
```
measure {t mod1 : ||ut||<1/n and ||vt||<1/n} ≥ 2/[n(n−1)].
```
Equality holds precisely when the reduced speed ratio is 1:(n−1), in either order.

Divide the pair by its gcd, preserving joint measure, and write coprime A<B. The danger intervals have centers i/A and j/B and radii 1/(nA),1/(nB). Lift center pairs to the real line and index them by d=Bi−Aj∈Z. By Bézout, each d occurs, and its solutions differ by integer-time translation. The intersection length is
```
[(A+B−n|d|)_+ − (B−A−n|d|)_+]/(nAB).
```
Intervals belonging to one speed have disjoint interiors because 1/n<1/2. Thus summing over d counts the circle intersection exactly.

Define T(x)=Σ_{d∈Z}(x−n|d|)_+, x≥0. Its derivative away from multiples of n is 1+2 floor(x/n). Hence
```
I(A,B)=[T(B+A)−T(B−A)]/(nAB)
      = ∫_{B−A}^{B+A} [1+2 floor(x/n)] dx /(nAB).
```
For x=nq+r, 0≤r<n, T(x)=nq²+(2q+1)r, giving the exact equivalent formula
```
I(A,B)=4/n² + [r_+(n−r_+)−r_−(n−r_−)]/(n²AB),
r_±=(B±A) mod n.
```

## Sharp bound

* If B≤n−1, the d=0 term gives 2/(nB)≥2/[n(n−1)]. Equality requires B=n−1; if A>1, then B+A>n and B−A<n, so d=±1 give positive extra terms. For A=1 they vanish along with every other term.
* If B=n or B=n+1, A≤n. The nondecreasing derivative g(x)=1+2 floor(x/n) has mean 2 on [n−A,n+A], since g(n−y)+g(n+y)=4 for 0<y<n. Shifting the center to B cannot decrease the integral. Thus I≥4/(nB)≥2/[n(n−1)]. The comparison is strict except potentially n=3,B=4; there shifting the interval increases the integral strictly for A=1,2,3, so equality is excluded.
* If n≥4 and B≥n+2, g(x)>2x/n−1 almost everywhere. Integration gives I>4/n²−2/(nB)≥2/[n(n−1)], as B≥n+2≥n(n−1)/(n−2). For n=3 the same argument works at B≥6. The only remaining case n=3,B=5 has A=1,2,3,4, with exact overlaps 6/15,14/30,20/45,26/60 from the integer formula, all greater than 1/3.

This proves the universal bound and uniqueness of the reduced equality ratio, without any Fourier estimate or asymptotic assumption.

## Many-speed consequence

Once a danger union contains one speed, adding any other distinct speed increases its measure by at most 2/n−2/[n(n−1)]. Thus for r distinct speeds its measure is at most
```
2r/n − 2(r−1)/[n(n−1)].
```
The same sharp pair charge can be subtracted for each arbitrary extra speed when starting from any known template union bound, always comparing to a fixed speed already in the union. No disjointness of pair overlaps is assumed. At n=14 this recovers the exact 1/91 pair tariff used in the elementary seven-divisible fibre theorem.

These are exact two-speed and sufficient many-speed measure results, not the unrestricted Lonely Runner conjecture.