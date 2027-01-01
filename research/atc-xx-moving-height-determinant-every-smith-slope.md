# Moving finite-height determinant tails: every slope, every breakpoint

Extend [the marked Haar convolution](https://github.com/eliottcassidy2000/each-problem/commit/51904345c4d07e2e20527939ae7b9f06948e6c4e) for [ATC XX's actual denominator](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2738-L2758). Use GL_r over Q, r≥2, D clearing the entries of z and its inverse at finite places, λ=|det z|_f, and finite maximal compact mass one. The threshold moves with Y: taking a limit law first would not suffice.

Write V(Y,α,c) for the volume with D≤Y and λ>cY^α, c>0 fixed. For 1≤w<r integral put

    B_w = floor((r²+w²)/2),    A_w = B_w+1.

**Open pieces.** For w of opposite parity to r and w−1<α<w+1,

    V(Y,α,c) ~ [C_w (1−|α−w|)/(2w A_w)] c^(−w) Y^(A_w−wα) log Y.

So above this cutoff log(λ/(cY^α)) converges in distribution to an exponential random variable of rate w. This incorporates the full even-rank range 0<α<r except even breakpoints. For odd r it starts at α>1; the central region is given below.

**Breakpoints.** For 0<α=w<r of the same parity as r,

    V(Y,w,c) ~ K_w(c) Y^(A_w−w²),

with a strictly positive constant and **no log**. The exponents on either side meet continuously here. For instance at rank four the successive powers are 9−α for 0<α<2 and 13−3α for 2<α<4; at 2 the volume has order Y^7 with no logarithm. For c=1 the region α≥r is empty by λ≤D^r.

For odd r and 0<α<1 the fraction of the total finite volume tends to (1−α)²/2. Inversion handles the opposite tail. These results also describe the unweighted count of actual right K(L) cosets after multiplying by their common inverse mass I(L), even if L varies. They do not address counting rational global points.

## Tilting the Smith profile

For local exponents a_1≤...≤a_r let d=max|a_i|, e=−Σa_i, W=Σ(2i−r−1)a_i. The local volume is p^W times P_r/∏P_m for equal-value multiplicities m, P_m=∏_{i≤m}(1−p^(−i)), as proved in the preceding note. Tilt by λ^w and normalize by D^(−B_w). The maximum of W+we at fixed d is dΣ|2i−r−1−w|=d B_w. The sign choices attaining it are already sorted: negative coefficients require −d, positives +d.

When w and r have opposite parity, a single zero coefficient leaves e ranging over all integers from (w−1)d to (w+1)d, once each. For the same parity there is one maximizer e=wd. Let E be the list of maximizing e at d=1, and F_p the measure with atoms at (p^d,p^e) of mass equal to local volume times p^(we−B_w d), including d=0. As in the preceding note form the multiplicative convolution

    R = ∏_p [F_p * ∏_{j∈E}(δ_(1,1) − δ_(p,p^j))].

The d=1 residual is O_r(1/p) in total variation and d≥2 is polynomial in d. Therefore Σ |R(m,μ)|/m <∞ and C_w=Σ R(m,μ)/m is strictly positive by its Euler product. Undoing the factors gives the exact measure: for each residual atom (m,μ) and independent integer indices n_j≥1, N=∏ n_j,

    D=mN,   λ=μ ∏ n_j^j,    mass=R(m,μ) (mN)^B_w λ^(−w).

The signs only occur in the residual bookkeeping.

## Uniform moving log-window calculation

On an open piece write N=abd' with b the high-mark index and d' the low-mark one, and a the middle index. Put X=Y/m and β=α−w. For fixed real s and |β|<1 use

    x=N/X,    t=log(b/d')−β log X+s.

On 0≤x≤1 and compact t-windows the measures summing N^B_w times the point masses at (x,t), divided by X^A_w log X, tend to

    (1−|β|) x^B_w dx dt / 2.

Here is a direct proof including the truncation at the asymmetric edge. For each a≤X the rescaled b and d' have respective scales √((X/a) X^β exp(−s)) and √((X/a) X^(−β) exp(s)). Their product is X/a, so the normalized area element is dx dt/2. After weighting, the multiplier in the sum over a is 1/(a log X). On a fixed t-window the rescaled region is bounded. The two meshes shrink uniformly for a≤X^(1−|β|−ε); Riemann sums there give the claimed integral times the harmonic fraction 1−|β|−ε. For a above a constant times X^(1−|β|), one coordinate has upper bound below one and there are no terms. On the intervening band, bound the number of pairs by the product of the two coordinate bounds, O(X/a) per unit t-strip uniformly in its location and shift. Its normalized contribution is O(ε)+o(1). Let ε decrease to zero. The same rectangle estimate gives an unnormalized O(X^A_w (1+log X)) bound on each unit t-strip for all X≥1, independent of s.

Take s=log(μ/(c m^α)); then log(λ/(cY^α))=u=t+w log x. The test remaining after extracting (cY^α)^(−w) is exp(−wu) on u>0. This is not a compact t-window. First keep x≥δ and u≤M; the boundary has area zero. For 2^(−j−1)<x≤2^(−j) and l≤u<l+1, j,l≥0, t belongs to a strip of bounded width. Use the rectangle bound at X/2^j with shifted t, gaining 2^(−j A_w) exp(−wl). This is summable independently of m and μ. The remaining prefactor after normalization is bounded by a constant times |R(m,μ)|/m. Thus we may remove both truncations and sum the residual atoms. The x integral contributes 1/A_w, the u integral 1/w. This proves the first formula. Replacing c by c exp(v) for any fixed v≥0 proves the overshoot claim.

## At a breakpoint

Only a single free integer n remains. Write ν=μ/m^w, x=mn/Y, so λ/Y^w=ν x^w. A one-dimensional power sum, dominated by c^(−w) times the unmarked tilted sum, gives

    K_w(c) = Σ_(m,μ) R(m,μ)/m · ∫₀¹ x^B_w (ν x^w)^(−w) 1_{ν x^w>c} dx.

For positivity, choose a fixed large prime p with p>2^w c. At p take a depth-one profile with e=w+1 (move a positive coordinate to zero); at all other primes take the unique maximizing profiles. For Y/2<D≤Y with p exactly dividing D, λ=p D^w exceeds the threshold. The mass per D is bounded below by a positive constant depending on p,r times D^(B_w−w²), since the maximizing block multiplicity factor is ≥1. Summation proves positivity.

For the central odd range use w=0, E={−1,0,1}, and normalize by the total finite volume. With free product abd'≤X weighted by (abd')^B_0, the log fractions (log b,log d')/log X become uniform on the unit triangle. Indeed sum out a by the power sum (the total error is O(X^(B_0+1)(1+log X)) by summing over bd'≤X); the leading weights are proportional to 1/(bd'), giving area by harmonic sums. Their difference has density 1−|v| on [−1,1]. Fixed residual shifts disappear after scaling and absolute summability permits averaging. This gives (1−α)²/2.

## Full adelic height, still cutting on the finite determinant

For H(g)D(z)≤Y retain the same finite mark λ(z)>cY^α. Integrate the finite result at Y/H with c replaced by cH^α. On open pieces the constant gains the factor ∫H^(−A_w) dg; at a breakpoint replace K_w(c) by ∫H^(−A_w+w²) K_w(cH^w) dg. The uniform bounds above dominate both by a constant times H^(−A_w), integrable by the real calculation of the preceding note. For the central odd piece the same fraction holds by dominated convergence. This last statement is about the finite determinant, not a constraint on its product with the real determinant.

## Finite check of the exposed profiles

~~~python
from itertools import combinations_with_replacement
cnt=0
for r in range(2,9):
 for w in range(1,r):
  for d in range(1,5):
   v=[(sum((2*i-r+1-w)*z for i,z in enumerate(x)),-sum(x)) for x in combinations_with_replacement(range(-d,d+1),r) if max(map(abs,x))==d]
   b=max(v)[0]; assert b==d*((r*r+w*w)//2)
   assert sorted(e for a,e in v if a==b)==([w*d] if (w-r)%2==0 else list(range((w-1)*d,(w+1)*d+1)))
   cnt+=len(v)
print(cnt) # 150695
~~~
