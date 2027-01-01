# Unequal-cut entropy forces long crossing matchings

This separates the genuinely new loss `r(n)+r(2n)-r(3n)` from the inherited dyadic loss `2r(n)-r(2n)` in the [three-lane discussion](https://github.com/eliottcassidy2000/each-problem/blob/39f2f12bbe2ddff13f8346d96676108c3c2c2aa2/erdos-142/prime-lane-lifts-periodic-carry-defects.md). It works for any fixed progression length k≥3; the growth corollary below is for k=3. These are log-scale integrals, not either signed arithmetic mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## Exact toll after removing Jensen's gap

Put r=r_k, R(x)=r(ceil x), F(t)=t−log R(e^t). Fix a cut fraction λ in (0,1), set a=−log λ, b=−log(1−λ), X=e^t, and put
```
T(t)=log((R(λX)+R((1−λ)X))/R(X)).
J(t)=log(λ exp(−F(t−a))+(1−λ) exp(−F(t−b)))
       + λF(t−a)+(1−λ)F(t−b).
```
Both are nonnegative: T by subadditivity and ceiling, J by Jensen. For fixed lower cutoff t0,
```
integral_[t0,L](T−J) dt = H(λ) F(L)+O_{λ,t0,k}(1)
H(λ)=−λ log λ−(1−λ) log(1−λ).
```
Indeed the exact integrand is F(t)−λF(t−a)−(1−λ)F(t−b). Integrate by translating the two terms and cancel the interiors. The upper boundary integrals are λ times the integral over [L−a,L] and 1−λ times the integral over [L−b,L]. On these fixed-width windows F differs from F(L) by O_λ(1): monotonicity and interval subdivision bound the ratio of r-values between 1 and the ceiling of the ratio of interval lengths. The lower boundary is constant.

In particular the half cut has J=0 identically. For the one-third cut write x=e^t/3 and n=floor x. Replacing the three ceiling lengths by n,2n,3n changes the log toll by O(1/r(n)); r is 1-Lipschitz at integer lengths. This is integrable in t, using, e.g., the 0/1 ternary-digit construction for 3-AP-free sets. Thus
```
sum_{n≤N} (1/n) log(1+(r(n)+r(2n)−r(3n))/r(3n))
  = (log 3−(2/3)log 2) log(3N/r(3N)) + integral J + O_k(1).
```
The upper endpoint may be taken at log(3(N+1)); changing to log(3N) costs O(1) in F. Replacing log(1+1/n) by 1/n costs O(1) since the toll is at most log 2. For triples the [Kelley–Meka bound](https://arxiv.org/abs/2302.05537v6) makes the sum grow at least as (log N)^α for some α>0. In particular the normalized unequal-cut loss cannot be o((log n)^(α−1)) on the whole tail. This says nothing about the natural density of the scales carrying the toll.

## Literal matchings on any two extremizers

Glue any two separate extremizers of lengths n and 2n into consecutive blocks in [0,3n), in either order. Every k-AP crosses the cut. Remove the last (k−1)D sites of the left block (or its entirety if shorter), where D is a positive integer. All crossing progressions of step ≤D met that collar, whose occupied count is ≤r((k−1)D). Afterward let ν be the maximum matching of crossing k-APs. Every such matched progression has step >D. Deleting the vertices of a maximal matching hits every surviving progression, so
```
kν ≥ r(n)+r(2n)−r(3n)−r((k−1)D).
```
For any fixed k one may choose D=floor sqrt(n). The collar divided by r(3n) is summable with weights 1/n, already by the elementary base-three 0/1 digit lower bound r(3n)≫n^(log_3 2). Hence the cumulative log-scale normalized matching mass is at least (H(1/3)/k) log(3N/r(3N))−O_k(1), since log(1+z)≤z and J≥0. All witnesses are literal increasing progressions glued across one contiguous cut. They are not the periodic-carry triples of the earlier three-lane lift.

This turns an aggregate genuinely ternary tariff into a robust interface statement for actual extremizers. It does not bound either E_p(n), settle the fixed-length equivalent, or force linear matching size at each seam.
