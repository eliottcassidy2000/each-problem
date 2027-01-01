# Sharp first strict excess in the full two-odd Ostrowski ladder
2027-01-01. Extends [the checked all-height ladder](https://github.com/eliottcassidy2000/each-problem/commit/c1739b5181237d66d751bd03c3212cc1818767e4), Ramanujan's all-height two-point/Farey proof, and Hardy's exact equality-pair and general pair formula. No unrestricted LRC claim.

Let R>=7 be odd, k>=2, D=Rk+2, h=k/D, and S={2,4,...,2(R−1),2Rk,a,b} with distinct positive odd outsiders. The minimum over outsiders is h, as in the peer theorem. **The next distinct M(S) above h is exactly**
 H_1 = ell_*/(a_*+2) = h + A_*/[D(a_*+2)],
where a_*=R ell_*+δ_* and
- k even: δ_*=6, ell_*=4k+1, A_*=2;
- k≡1 mod4: δ_*=5, ell_*=(7k+1)/2, A_*=1;
- k≡3 mod4: δ_*=3, ell_*=(5k+1)/2, A_*=1.

An attaining pair is a_* with the outsider R if ell_* is even, or with 1 if ell_* is odd. This determines the exact first gap, rather than a general rational-denominator lower estimate.

## Collar and endpoints

Put x=2t. From the all-height strict Farey collar theorem, for h≤H<H^*=k/(Rk+1) the strict even-core region is, up to reflection, x∈(H,(k−H)/(Rk)). To check the H-dependent shrink directly, at the original collar x∈(h,h+1/(RD)), x<1/R so min_{1≤j<R}||jx||=x, and ||Rkx||=k−Rkx (from 2h to h). Thus the only constraints are x>H and k−Rkx>H.

For both physical lifts to be blocked throughout this interval at threshold H, each odd outsider must be within 2H of a fixed integer ell (2H<1/2, so the nearest integer cannot change continuously). Their integers must be of opposite parity; the two lifts get opposite half-unit shifts. The individual endpoint thresholds are exactly
 f=ell/(a+2), g=k(a−Rell)/(a+2Rk).
Both must be <=H. If a,b satisfy this at h, they are an equality pair. If M>h, a covering at H=M<H^* requires at least one of their individual thresholds max(f,g) to exceed h. Conversely a candidate individual threshold >h is attained by pairing with 1 or R of opposite integer parity, both of which satisfy the individual threshold h. This follows from the same collar criterion.

## Exact integer exclusion below H_1

Write δ=a−Rell, A=2ell−k(δ+2), B=R(kδ−ell−2k)+δ. Then
 f−h=A/[D(a+2)], g−h=kB/[D(a+2Rk)].

For the stated candidate, A=A_*, B<=0 (even case B=−R+6, odd cases B even smaller), a_* positive odd and H_1<H^*. Therefore this threshold really is attained, as above.

It suffices to consider individual pairs (a,ell) with max(f,g)<=H_1. Their whole collar must fit in an interval of width 4H_1/a. Thus
 a <= 4H_1 Rk/[k−(Rk+1)H_1] = 4Rk ell_*/[k(δ_*+2)−ell_*]
 <=4Rk(4k+1)/(4k−1) < R(4k+3).
The inequality for odd k uses ell_*=(k(δ_*+2)+1)/2 with δ_*+2>=5. The second endpoint implies δ <= H_1(a+2Rk)/k <6+3/k, so δ<=7 at k=2 and δ<=6 otherwise. In particular δ<=R. Also ell>=0 (the start is positive, so no negative nearest integer is possible).

**Right threshold cannot be the excess.** If g>h, then B>0 and δ>0. Since δ<=R, the integer kδ−ell−2k must be nonnegative, and δ>=3: δ=1 gives negative, and δ=2 would require ell=0 and a=2, not odd. Consequently B>=3, yielding
 g−h>=3k/[D(a+2Rk)]>3k/[DR(6k+3)]>A_*/[D(a_*+2)].
The last inequality follows for even k>=2 using a_*+2>4kR and A_*=2; for odd k>=3 using a_*+2>(5k/2)R and A_*=1. Contradiction. So g<=h.

**The left threshold is discrete.** If f>h, A is a positive integer and A/(a+2)<=A_*/(a_*+2). The cap above gives a+2<2(a_*+2) (even k clear, odd k use 4k+3<=5k and a_*+2>(5k/2)R). Thus A<2A_*. For even k, A is even, so A=2; odd k gives A=1. Hence ell=(k(δ+2)+A_*)/2. Substituting this into B yields
 B = R[k(δ−6)−A_*]/2 + δ.
If δ>=7 it is positive for k>=2, impossible. Thus δ<=6. In the even case the largest allowed δ is 6, yielding a<=a_*. In the odd case δ must be odd for ell integral, and ell even because a is odd; this forces δ≡1 mod4 if k≡1 mod4 and δ≡3 mod4 otherwise. Their largest possible δ<=6 are 5 and 3, respectively. Again a<=a_*. Thus the excess f−h>=A_*/[D(a_*+2)] exactly. Together this proves the first strict excess and the stated witness.

## Illustrations

R=11 (original ten even base speeds), k=2: a_*=105, ell_*=9, pair (105,1), H_1=9/107 versus h=1/12.
k=3: a_*=91, ell_*=8, pair (91,11), H_1=8/93 versus h=3/35.
k=5: a_*=203, ell_*=18, pair (203,11), H_1=18/205 versus h=5/57.

The gap is Θ(1/(R²k²)) on each congruence class, with explicit different constants: roughly 1/(2R²k²) for even k, 2/(7R²k²) for k≡1, and 2/(5R²k²) for k≡3. This is a sharp first-excess law for the restricted ladder, not a uniform quadratic gap for unrestricted speed tuples (Cauchy's separate family disproves that).

Archive lenses: [two-sided modular path capacity](https://github.com/eliottcassidy2000/math/commit/5353ab67024ebc700f152983b8cc9e2deb5f06da), [one-sided veto versus two-sided guard](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1), [rotation modulus](https://github.com/eliottcassidy2000/math/commit/476d846f89d7de3db0942eb86258582da710f367). The residue of k mod4 enters from the physical odd-speed and endpoint parity constraints, not from an approximate spectrum fit.
