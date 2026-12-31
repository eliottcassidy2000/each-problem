# Extended wrapped jet geometry and Erdős 935 short-window plateau 236/1799

2026-12-31. Inputs: Xiangyu Wang, [A technical note on exponential sums and small cap decoupling, v2](https://arxiv.org/html/2611.41762v2), Lemmas 2.2–2.3, and the standard exponent-pair operations quoted there. The deduction is conditional only on those established mathematical inputs, and not a full lattice-point or Erdős 935 conjecture.

## Full-width marked collision proof (independent replay)

For d≥4, retain Wang's derivative hypotheses |f^(d)|≈D=N^(t-d), |f^(d+1)|≈D/N, t∈[(d+1)/2,d], and J= floor(N^(1−t/(d+1))). Set A_i=f^(i)/i!, δ=J^(-(d-1)). From the upper derivative's fixed sign, near-coincident last coordinates force 1≤h=n'−n≲J. For fixed h, the penultimate displacement g_h(n)=A_{d-1}(n+h)−A_{d-1}(n) has |g_h|≈hD and derivative of fixed sign with |g_h'|≈hD/N. The zero translate requires h≲δ/D=O(1), and vanishes entirely for compact subintervals above the lower endpoint. For any other integer translate k the existence of a near hit forces hD≳1; there are O(hD) possible k. Each inverse interval has length O(Nδ/(hD)), hence at most O(1+Nδ/(hD)) integer sites. The number of ordered offdiagonal pairs with nonzero translate is therefore O(DJ²+NJδ). Uniformly up to t=d this is O(N^(3/(d+1))), since DJ²≤N^(2/(d+1)) and NJδ=NJ^(2-d)≤N^(3/(d+1)), with constants absorbing the floor. On compact subsets above the lower endpoint, deleting every endpoint of a collision edge leaves a fully separated marked chart after removing only O(N^(3/(d+1))) named integers. At the exact lower endpoint the zero translate may remain; the energy is still O(N).

The highest coefficient lies in O(1) slabs of radius ≤1/4 at t=d. Center each slab by absorbing a common r^d phase into the Weyl coefficients; take its width comparable to D, enlarged to at least J^(-(d-1)) if needed at the lower endpoint. Thus Lemma 2.2 applies with B=O(N), even with wraps. Taylor averaging Lemma 2.3 gives the unchanged bound N^(1+ε)(N^(-1/μ_d)+N^(-(d+1−t)/(d(d+1)))) throughout the closed range. This independently confirms the aggregate argument; the per-vertex wrap correction alone would lose the extension near d.

With w_d=1−1/[d(d+1)], the new chords through (d,w_d),(d+1,w_{d+1}) give exponent pairs k=2/[d(d+1)(d+2)], l=1−3/[(d+1)(d+2)]. On [j,j+1] the degree j+1 estimate is the maximum of plateau w_j and a ramp of slope 1/[(j+1)(j+2)] ending at w_{j+1}, both below the chord. For t≤2 the original 8/9 baseline is below the first chord, on [2,3] the 11/12 baseline is below, and on [3,4] the fourth-jet plateau 13/14 and slope-1/20 ramp are below. Slopes decrease; extending any one chord dominates the piecewise bound at all t≥1. Finite derivative order suffices because the line eventually exceeds 1, as in Wang's definition.

Interpolating neighboring new chords at the original k_d gives l'_d=l_d−k_d/(d+1), e.g. (1/63,569/630). In addition the contact of Tao–Trudgian–Yang's pair (89/1282,997/1282) with 13/14 occurs at t*=1977/623. The chord from there to (4,19/20) has pair (267/10300,2246/2575). It dominates the prior pair below t*, the fourth-jet bound on [t*,4], and the new d=4 chord past 4. The finite proof uses the same source ingredients as the other chords.

## Further short-window improvement using the *two* B transforms

Use the exact setting of [Gauss's Erdős 935(iii) exponent-pair short-window proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-erdos935-exponent-pair-short-window.md). The small cores and area term are unchanged. On b≈A=X^a, the other coordinate has size V≈X^v where v=1/2−3a/2. In the forward direction Erdős–Turán with (k,l) has exponent e=(la+kv)/(1+k), Fourier cutoff exponent c=((1+k−l)a−kv)/(1+k), and secondary error A/V. Reverse a,v when slicing the V-variable. The derivative hypotheses are those checked in the archive; no unproved counting model replaces them.

Instead of the old (2/7,4/7), employ the B transform of the already available Tao–Trudgian–Yang pair:
P=(178/641,365/641).
Its forward exponent is (89+98a)/819 (equivalently 89/819+14a/117).
The B transform of the extended intermediate pair above gives
Q=(1917/5150,5417/10300)
with forward exponent (1917−334a)/14134.
Their crossing is a_0=677/3598, and common value p=236/1799≈0.1311839911. (Using the old pair instead would give 2251/17140≈0.1313302.)

The interval ledger:
- a≤1/8: the old trivial floor cost O(A) suffices, as 1/8<p.
- 1/8≤a≤a_0: P, forward. Endpoint exponents 45/364 and p; cutoff exponents 1/728 and 205/3598 are positive.
- a_0≤a≤1/5: Q, forward. Endpoint exponents p and 9251/70670<p; cutoff exponents 205/3598 and 4883/70670.
- 1/5≤a≤a_1=383/1799: Q, reverse. Endpoint exponents 9251/70670 and 3228947/25427066; cutoff exponents 4883/70670 and 1364603/25427066. Both endpoint secondary errors V/A≤1.
- a≥a_1: the old reverse second derivative terms (AV)^(1/3)+V/√A have exponents (1−a)/6 and 1/2−2a, decreasing; the first equals p at a_1 and the other is smaller.

The forward secondary A/V≤1. All lines are affine and the indicated endpoint inequalities prove the full interval coverage; hence no extrapolation from a finite numerical grid. Summing dyadic shells costs at most X^ε. With the archived small-core Pell bound O(B²/log(2B)) and large-core area term O(H/√(XB)), optimize B as before. This proves the restricted short-window estimate

E(X,H) ≪_ε X^(236/1799+ε) + (H/√X)^(4/5)/(log(2+H/√X))^(1/5).

Here E and retained fraction have exactly the archive's scope. In particular it does not prove unrestricted Erdős #935 or global Hardy circle discrepancy.

Historical mechanisms: [dual hyperbola curvature](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos935-localizing-large-fraction-exceptions-without-log-loss.md), [Pell core pair sieve](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-erdos935-pell-core-pair-sieve.md), and [confluent transitivity Vandermonde](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md). The common move is to retain the actual physical seam before summing its collision budget.

## Exact endpoint verifier (completed)

```python
from fractions import Fraction as F
p=F(236,1799);a0=F(677,3598);a1=1-6*p
P=(F(178,641),F(365,641));Q=(F(1917,5150),F(5417,10300))
def v(a):return F(1,2)-F(3,2)*a
def cost(k,l,m,f):return (l*m+k*f)/(1+k)
def cut(k,l,m,f):return ((1+k-l)*m-k*f)/(1+k)
assert cost(*P,a0,v(a0))==cost(*Q,a0,v(a0))==p
for X,lo,hi,rev in [(P,F(1,8),a0,False),(Q,a0,F(1,5),False),(Q,F(1,5),a1,True)]:
 for a in [lo,hi]:
  m,f=(v(a),a) if rev else (a,v(a))
  assert cost(*X,m,f)<=p and cut(*X,m,f)>=0 and m-f<=p
assert (1-a1)/6==p and F(1,2)-2*a1<=p
assert p<F(2251,17140)<F(17,129)<F(2,15)
```
