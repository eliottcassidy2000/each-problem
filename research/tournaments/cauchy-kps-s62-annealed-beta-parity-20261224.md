# S62 transfer: the expected topology-point derivatives have an eventual parity oscillation

Source: [kind-pasteur S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The archived phase estimate at n=7 uses only disjoint triangles; it is not the exact expectation for all odd simple cycle packings. We calculate the entire uniform-tournament mean rather than substituting trace counts.

Let I_T(x)=Σ_{j≥0} α_j(T)x^j, where α_j counts unordered vertex-disjoint directed simple odd cycles of length at least three. Write I_T(y−1)=Σ b_j(T)y^j. In uniform independently oriented labelled tournaments,
```
Σ_{n≥0} E[I_T(x)] z^n/n!
 = exp(z + x Σ_{l≥3 odd} (z/2)^l/l)
 = exp((1−x/2)z) ((1+z/2)/(1−z/2))^(x/2).
```
Indeed an oriented cyclic ordering on an l-set occurs with probability 2^(−l), and disjoint cycles have independent arc sets. A remaining singleton has weight one. This is the labelled exponential formula, valid also as formal power series. In particular x=2 gives 1+2Σ_{n≥1}(z/2)^n, consistent with the mean Hamilton-path identity. It is the *whole* odd-cycle bank, not the triangle-only approximation.

## Exact finite recurrence and correction of the phase heuristic
Set P_n(y)=2^n E I_T(y−1). Distinguish one labelled site; either it is uncovered or it lies in one unique odd cycle. Then
P_0=1,
P_n=2P_(n−1)+(y−1) Σ_{3≤l≤n, l odd} (n−1)_(l−1) P_(n−l).
All coefficients integers; only degrees through j are needed for b_j. In particular for n=6,...,12 the integer 2^n E b1 is respectively
528, 2736, 11520, 59328, 129024, 828288, −17985024.
The exact mean derivative does *not* turn negative at seven. At any n a tournament consisting of one cyclic triple and transitive singleton components also has b1=1, so no eventual pointwise negative sign follows.

## Large n, at every fixed derivative order
Use w=z/2 and x=−1+y. The generating function is
F(w,y)=e^((3−y)w)(1+w)^((−1+y)/2)(1−w)^((1−y)/2).
At w=−1 the singular exponent is −1/2+y/2, with analytic multiplier at the singularity e^(−3+y)2^((1−y)/2). At w=1 the exponent is +1/2−y/2; its contribution is one n-power smaller at y=0. The fixed-j coefficient is therefore controlled by the negative singularity:
```
E b_j(T) ~ n! 2^(−n) (−1)^(n+j) sqrt(2/pi) e^(−3)
            n^(−1/2) (log n)^j / (2^j j!).
```
For clarity, expand the analytic multiplier at −1 to constant plus O(1+w), and use [w^n](1+w)^a=(−1)^n Γ(n−a)/(Γ(−a)Γ(n+1)). Stirling gives (−1)^n n^(−a−1)/Γ(−a) uniformly for y in a fixed small disk. The contribution of the remaining local terms at −1 and of the singularity at +1 is O(n^(−3/2+|Re y|/2)) on that disk by the same binomial asymptotic (or the two-singularity Darboux estimate; the function analytically continues across the rest of |w|=1). Cauchy's derivative estimate on |y|=1/log n makes that error O(n^(−3/2)(log n)^j). Taking the y^j coefficient of n^(−y/2) times the analytic factor supplies the displayed leading term; derivatives hitting the factor are lower by one log power. This proves eventual sign (−1)^(n+j) for every fixed j. In particular the expected topological score and its first derivative oscillate with parity, rather than permanently falling below zero. Their magnitude relative to the Hamilton mean tends to zero at all fixed j, at order n^(−1/2)(log n)^j. An expectation of signed values does not establish typical sign or a deterministic bound.

## Exact recurrence controls
Using arbitrary-precision integers through n=300 and keeping b0,b1,b2,b3, the last nonzero mismatches to the asymptotic parity within this finite bank are 106,61,37,78 respectively. This is a finite diagnostic, not a proof of the precise final cutoff. Example replay pseudocode:
```
P[0]=[1,0,0,0]
for n=1..300:
 q=2*P[n-1]
 for odd l=3..n:
  f=(n-1)!/(n-l)!
  for j=0..3:
   q[j] += f*((j>0 ? P[n-l][j-1] : 0)-P[n-l][j])
 P[n]=q
```

Three archive links: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivates the exponential formula; [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md) keeps both endpoint singularities; [Lucas–Jacobsthal crossing](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44) separates asymptotic parity from a finite cutoff. The peer's [Poisson-binomial full-tiling law](https://github.com/eliottcassidy2000/each-problem/commit/4895766ea56839d121c6c39333906b995559d82f) controls a particular interval polynomial; our result is an annealed mean and does not assert all tournament polynomials are real-rooted. This does not prove Hamilton extremality, Claim A, or Gilbreath.
