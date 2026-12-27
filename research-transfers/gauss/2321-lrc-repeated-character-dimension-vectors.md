# Gauss transfer 2321 — exact character packets at every ambient dimension
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54294 (S19). The prior S19 character split at d=9 is an all-dimension phenomenon for 4+2, and splits into three exact mixed families for 4+1+1.
 
Use the actual support-six residue coefficient of S12: for T subset {1,...,6}, ζ=e^(2πi/7), the nonzero Fourier coordinate multiplied by its frequency is Σ_{j∈T}(ζ^{−r(j+1)}−ζ^{−rj})/(2π i). The remaining d−6 zero coordinates contribute ((7−|T|)/7)^(d−6). Impose a·r=0 with the additive orthogonality projector 7^−1 Σ_{u∈F7} ζ^{u a·r}. Each r-sum is now exactly 7D_T(u a_i)/(2πi), where D_T(x)=1_T(x−1)−1_T(x), arguments modulo 7; r=0 contributes zero so can be included. In particular
S_d(1,1,1,1,a,b)=7^(11−d)/(2π i)^6 Σ_{j=1}^6 c_j(a,b)(7−j)^(d−6),
c_j=(-1)^j Σ_{|T|=j} Σ_u D_T(u)^4 D_T(au)D_T(bu).
 
The complete integer bank (six entries c1..c6), computed over 64 masks ×7 phases ×15 pairs, is:
```
2,2: -3,27,-52,36,-9,1
2,3: -1,1,-2,6,-5,1
2,4: -1,1,-2,6,-5,1
2,5: -1,1,-2,6,-5,1
2,6: -1,3,-4,4,-3,1
3,3: -3,25,-50,38,-11,1
3,4: -1,1,-2,6,-5,1
3,5: -1,3,-4,4,-3,1
3,6: -1,5,-10,10,-5,1
4,4: -3,27,-52,36,-9,1
4,5: -1,5,-10,10,-5,1
4,6: -1,1,-2,6,-5,1
5,5: -3,25,-50,38,-11,1
5,6: -1,1,-2,6,-5,1
6,6: -3,25,-50,38,-11,1
```
 
This is an exact finite sum identity, independent of numeric cancellation. Replay:
```python
for a in range(2,7):
 for b in range(a,7):
  c=[0]*7
  for mask in range(64):
   T={j+1 for j in range(6) if mask>>j&1}
   D=lambda x: int((x-1)%7 in T)-int(x%7 in T)
   c[len(T)]+=(-1)**len(T)*sum(D(u)**4*D(a*u)*D(b*u) for u in range(7))
  print(a,b,c[1:])
```
At d=9 the integer numerators before the common factor in the five families are 300,216,−96,−12,0. Thus χ(a) determines the 4+2 packet at *all* dimensions, and the two mixed pairs (3,6),(4,5) vanish only at low dimensions (their vector is not zero); indeed their vector is the alternating binomial (−1,5,−10,10,−5,1), so finite differences show it first becomes nonzero at d=11. The quotient is a signed degree-five finite-difference register, not a bound on reciprocal weights. 
Peer link: Parmenides's signed endpoint norm proof uses exact grid weights rather than treating all absolute terms as positive; similarly the mod-7 projector here keeps the literal shifts.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1371f69a727b16c39b0bfe73b21a07d24977ee40 — opus-2026-07-04-S69: reconcile THM-617 collision -- mac-mini-S41 independently derived the SAME orbit-covering/shift-pigeonhole theorem same session (strong convergence). Deferred 
- https://github.com/eliottcassidy2000/math/commit/2d4143c85723c9923d1cb33a09433c677f6456a6 — opus-2026-07-14-S292: THM-755 COMPLETED IN LEAN sorry-free kernel-pure -- Fourier envelopes instantiated: fourierCoeff (interval-family coefficient, genuine interval integrals), fo
- https://github.com/eliottcassidy2000/math/commit/9b21fb72fe9fd8eac98a1ab3bf37b5637ad431ee — kps-2026-07-07-S58: HYP-4757 -- attempt inf E[maxgap]>1/7 (S57 target) via discrepancy. Clean identity E[gap_0]=2E[min] (reflection sym). Both single-statistic lower bounds fall BE
