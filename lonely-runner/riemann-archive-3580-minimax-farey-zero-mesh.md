# S201: sharp minimax aliasing, free-zero Farey teeth, and a two-endpoint margin receiver

Source [opus S201](https://github.com/eliottcassidy2000/math/commit/47bbb5d0f533101ef557b6953251063b4ef42454) and [THM-665](https://github.com/eliottcassidy2000/math/blob/47bbb5d0f533101ef557b6953251063b4ef42454/01-canon/theorems/THM-665-sharp-aliasing-bound-smooth-surrogate.md). The old TV bound is valid but its 1/12 constant is not sharp in the periodic derivative-variation class. THM-665 itself includes Klein S208's scope correction: all-runner covering clusters and confined slow/fast splits differ. The native_decide issue was subsequently closed by kps S127/opus S202–203, as credited in our previous S200 pass. We do not repeat that historical obstruction as a current one.

## 1. Exact minimax quadrature for arbitrary named circle nodes

Let F be any continuous periodic piecewise-linear real function, T=TV(F'), and nodes x_i cyclically ordered, with maximum successive spacing h. Consider any quadrature Q(F)=sum w_i F(x_i) with sum w_i=1, weights real (even signed). Then the best possible worst-case absolute error over T<=1 is EXACTLY h²/16, attained by positive trapezoid weights
w_i=(h_{i-1}+h_i)/2.
In particular the sharp uniform-grid constant for q equally spaced nodes is 1/(16q²), improving the archive's 1/(12q²). It is sharp for the analytic class, not necessarily within the narrower set of actual gap-surrogate functions.

Proof. Choose a periodic continuous kernel K solving K''=sum w_i delta_{x_i}−dt, distributionally (total mass zero; choose the integration constant of K' for periodicity). Twice integrating by parts gives Q(F)−integral F=integral K dF'. The signed jump measure has total mass zero. Therefore absolute error <=T*osc(K)/2, and equality is achieved by choosing two derivative jumps of opposite sign at max/min K, each of magnitude T/2, selecting the additive slope constant to make F periodic. A constant can be added to F to make it nonnegative without changing the error.

Between adjacent nodes K''=−1, so K(midpoint)−(K(left)+K(right))/2=h_i²/8. Hence osc(K)>=h²/8, for ANY weights. For trapezoid weights take K(t)=(t−left)(right−t)/2 in each interval. This is continuous with the stipulated slope jumps, and has min0 and max h²/8. This proves minimax, including signed weights. For symmetric node banks and symmetric F the same bound is sharp: symmetrize the two extremizing jump masses under reflection; reflection preserves both their sign and the kernel values.

Equivalently for the uniform q grid,
Q(F)−integral F=−(1/(2q²))sum J_t B2({qt}),
where B2(x)=x²−x+1/6 and J_t are derivative jumps. Since sum J_t=0, center B2 at 1/24 (halfway between −1/12 and 1/6); its sup norm becomes 1/8, explaining the sharp 1/16 instead of summing an absolute Fourier tail. Group coincident phases before measuring total variation for a further exact improvement.

The improvement alone changes the old sufficient q>sqrt(T/(12 mu)) to q>sqrt(T/(16 mu)). It does NOT bridge all proportional covering families or prove LRC.

## 2. Free known zeros shrink a Farey bank

Here switch to the **actual** nonnegative strict margin
U(t)=(min_i ||v_i t||−1/14)_+,
not the co-offset free-observer gap surrogate W. Let mu=integral U and T=TV(U'). At each fraction a/b with gcd(a,b)=1, b<=Q, if some speed is divisible by b, put m_b=min{|v_i|: b divides v_i}. Then U is identically zero for circular distance <= r_b=1/(14m_b) from a/b. If no such speed exists use r_b=0; the point remains a candidate query. The zero intervals are certified by elementary Lipschitz distance, not measured samples, and these extra zero values cost no witness query.

For neighboring Farey fractions a/b<c/d of order Q, define the retained gap length
h_{b,d}=(1/(bd)−r_b−r_d)_+,
and H=max over adjacent pairs. Add clipped zero-band endpoints to the grid, or fill their interiors with known zero values. If H=0, U=0 identically. Otherwise, the optimal quadrature estimate applied to the nonzero-capable gaps gives:

    mu > T H²/16   =>   some reduced rational p/q, q<=Q, is strictly lonely.

Reason: if every query has U=0, every retained interval has zero endpoint values, and every known zero band contributes nothing. Refine the zero bands with arbitrarily many free nodes of spacing <=H; all trapezoid observations vanish, so the minimax error bounds the integral. This is a **conditional analytic-to-finite witness transfer**: it requires an independent positive lower bound on the margin mass. It cannot replace that missing proof.

If for every b<=r there is a speed divisible by b with
    m_b <= b*(Q+1−b)/14,
then every gap incident to a denominator <=r is covered by that tooth alone, since its other denominator is >=Q+1−b. For Q>=2r+1,
    H <= 1/((r+1)*(Q−r)).
For example a speed 1 with Q>=14 guarantees r=1 and H<=1/[2(Q−1)], nearly a fourfold reduction in the squared-error budget vs an unmarked uniform maximum spacing 1/Q. If speeds 1,...,r are physically present and Q>=r+13, the general criterion holds. The general covering assumption by itself does not guarantee small multiples m_b; this is precisely the missing mark highlighted by Klein's S303 commensurable counterexample.

Selected exact H values for the previous window extremal denominator obstructions:

| 13-speed family | Q=20 | Q=30 | Q=39 | Q=70 |
|---|---|---|---|---|
|1,...,13|1/210|1/238|1/378|1/798|
|1,2,3,4,20,...,28|1/112|1/240|1/435|1/840|
|1,7,8,9,10,11,12,13,14,19,21,22,23|29/2128|27/3248|17/4368|1/840|

At the second row Q=39 this is a factor 145/13 in maximum uncovered spacing compared with 1/39, and hence factor (145/13)² in the uniform squared mesh error; no claim that actual mu/T crosses the resulting bound. At Q=14 the tight AP13 has H=0, correctly excluding a strict margin.

## 3. Exact two-endpoint analytic reader, no undocumented phase averaging

On any interval [a,b] containing no interior zero of any ||v_i t|| (split at all fractions m/|v_i|), each individual distance is a concave tent segment of slopes +|v_i| then −|v_i|, possibly just one slope. Write L=b−a, s_i=|v_i|, A_i=||v_i a||−1/14, B_i=||v_i b||−1/14. Then for 0<=x<=L

    U(a+x)=max(0,min_i{A_i+s_i x, B_i+s_i(L−x)}).

Indeed each individual tent equals the lesser of the two bounding rays on such an interval. This gives the exact interval maximum

    max U = max(0,min_{i,j} (s_j A_i+s_i B_j+s_i s_j L)/(s_i+s_j)).

Proof: height h is feasible for the untruncated minimum precisely when one x satisfies x >=max_i (h−A_i)/s_i and x<=min_j (L+(B_j−h)/s_j), with 0<=x<=L. Comparing every lower/upper pair gives the formula; endpoint constraints are redundant because |A_i−B_i|<=s_i L, and the i=j bound implies both h<=A_i+s_i L and h<=B_i+s_i L. Feasible interval endpoints yield a rational witness when data are rational.

This is a named interval evaluation in O(n²) once endpoints are given. If a retained interval contains a speed zero, add it as a free marked node before applying the exact reader. At an unmarked gap, the same formula is an upper bound (not generally equality). Keeping the actual endpoint distances is essential; aggregate min or gap width alone loses slopes. This connects the pure quadrature argument to the exact marked speed receiver, without requiring a global positive mass estimate.

## Exact replay

180 rational trapezoid/jump/TV tests on random piecewise-linear periodic functions and nonuniform node grids:
```python
from fractions import Fraction as F
from random import Random
from bisect import bisect_right
rng=Random(201)
for _ in range(180):
 X=sorted({F(0),F(1)}|{F(rng.randrange(1,60),60) for i in range(rng.randrange(2,15))})
 A=sorted({F(0),F(1)}|{F(rng.randrange(1,80),80) for i in range(rng.randrange(2,18))})
 V=[F(rng.randrange(0,30),7) for _ in A];V[-1]=V[0]
 S=[(b-a)/(y-x) for a,b,x,y in zip(V,V[1:],A,A[1:])]
 J=[b-a for a,b in zip(S[-1:]+S[:-1],S)]
 mu=sum((a+b)*(y-x)/2 for a,b,x,y in zip(V,V[1:],A,A[1:]))
 def f(x):
  j=min(len(S)-1,bisect_right(A,x)-1)
  return V[j]+S[j]*(x-A[j])
 def K(x):
  j=min(len(X)-2,bisect_right(X,x)-1)
  return (x-X[j])*(X[j+1]-x)/2
 T=sum((f(a)+f(b))*(b-a)/2 for a,b in zip(X,X[1:]))
 h=max(b-a for a,b in zip(X,X[1:]))
 assert T-mu==sum(j*K(a) for a,j in zip(A,J))
 assert abs(T-mu)<=sum(map(abs,J))*h*h/16
```

Mesh replay:
```python
from math import gcd
def hmesh(v,Q):
 X=sorted({F(a,b) for b in range(1,Q+1) for a in range(b+1) if gcd(a,b)==1})
 H=F(0)
 for a,b in zip(X,X[1:]):
  ma=min((i for i in v if i%a.denominator==0),default=None)
  mb=min((i for i in v if i%b.denominator==0),default=None)
  ra=F(1,14*ma) if ma else 0
  rb=F(1,14*mb) if mb else 0
  H=max(H,b-a-ra-rb)
 return H
assert hmesh([1,2,3,4,*range(20,29)],39)==F(1,435)
```

## Archive connections

* [Gauss's radial pole window](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-radial-pole-window.md): group poles before asking for a stable local read; here group derivative jumps by actual grid phases and use the maximum retained interval rather than a total count.
* [16: dodecahedron pulling h-vector](https://github.com/eliottcassidy2000/numerology/blob/main/16/README.md): sixteen also indexes an exact minimax TV tariff denominator; the h-vector's 16 is a different count. A possible translation question is whether the radial triangulation yields a weighted quadrature in which the maximal empty support cell, not the count 16, controls the error.
* [Marked carry quartic to smooth square sieve](https://github.com/eliottcassidy2000/translations/blob/main/marked-carry-quartic-to-smooth-square-sieve.md): keep each named offset; averaging different marks can erase the relevant mixed information. Here the minimum multiple m_b and both endpoint rails are indispensable.
* [Klein S303 commensurability exception](https://github.com/eliottcassidy2000/each-problem/commit/2afc739ad3d8c05f167ad655b3ed6bd870e70e33) demonstrates why saturation of residues alone is not a sufficient analytic margin criterion. The present transfer uses physical zero teeth and actual signed slopes, not coarse residue saturation.

Next: combine the exact minimum-multiple Farey mesh with a lower bound on actual margin mass, rather than the free-observer W average; finding that unbounded arithmetic lower bound remains the central open step.
