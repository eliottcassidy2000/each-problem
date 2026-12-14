# Erdős #600: polylog-width runs of large relative gaps for every adjacent cap

Let g(n)=F_(b+1)(n)−F_b(n), for any fixed b≥1. For every ε>0 put W(n)=(log n)²(log log n)^(2+ε) at large n. There are arbitrarily large N at which
```
g(N)>F_b(N)/W(N).
```
Each such N starts a run of Ω(N/W(N)) consecutive sizes with g(n)≥F_b(N)/(2W(N)). Thus every adjacent cap has near-quadratic gaps throughout runs of almost linear length divided by an explicit polylogarithm. This is an infinitely-often result, not a bound at every order.

**Input.** The [subscale adjacent-cap cloning lemma](https://github.com/eliottcassidy2000/math/blob/1c2e78d696d1c06fb73622f6d9de813aa642df1f/research/erdos600_every_adjacent_cap_near_quadratic_gap_subscale_cloning_20261214.md) says, with a_b(n)=F_b(n)/n² and p=k/m≤1/2,
```
a_(b+1)(m+k) ≥ (1−C_b(p²+p/m)) a_b(m).
```
This retains whole surviving triangles and discards blocks contaminated by an edge with ≥2 cloned witnesses.

**Multiplicative proof.** Suppose g(n)/F_b(n)≤1/W(n) eventually. Write t=log m and f(t)=1/[t(log t)^(1+ε/2)]. Starting at any sufficiently large m, take k=ceil(m f(log m)) and iterate m→m+k. The actual p is asymptotic to f(t). The t increments are log(1+p)≈p and tend to zero, while the order and t grow without bound. Since f is decreasing and slowly varying on each step,
```
∑ p² ≪ ∫_(t_start)^∞ f(t)dt < ∞.
```
The rounding contribution ∑p/m is likewise finite by comparison with ∫exp(−t)dt. The assumed relative gaps at the arrival points have finite sum, bounded by a constant times ∑p², since W(m+k)^(−1)=f(log(m+k))²≤f(log m)². But the exact normalized relation is
```
a_b(m+k)(1+g(m+k)/F_b(m+k))
    ≥ (1−C_b(p²+p/m)) a_b(m).
```
The product of all relative losses is positive, contradicting a_b(n)→0 for a fixed cap by triangle removal. The multiplicative argument is why this relative conclusion does not need a lower bound on the size of an extremizer.

Finally [sampling one named surviving triangle per edge](https://github.com/eliottcassidy2000/math/blob/304f844d5a14aa5c730690939f9a075d89802a53/research/erdos600_long_gap_windows_and_partial_blowup_envelope_20261214.md) gives F_b(N+h)≤[(N+h)_3/(N)_3]F_b(N), and F_(b+1) is nondecreasing. Therefore for small enough absolute c and 0≤h≤cN/W(N) the gap decreases by at most F_b(N)/(2W(N)). The Behrend construction gives F_b(N)≥N^(2−o(1)) to interpret the resulting absolute gap. For b=1 the sharper dyadic envelope gives longer intervals; the point here is a uniform qualitative improvement for every adjacent pair.
