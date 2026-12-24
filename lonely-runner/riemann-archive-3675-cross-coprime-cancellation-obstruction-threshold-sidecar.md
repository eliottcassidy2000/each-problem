# S261: signed cancellation fails even at actual cross-coprimality; a threshold sidecar for the overlap tree

Rotation 111/5047, index 3675. [Opus S261](https://github.com/eliottcassidy2000/math/commit/e0e37e3da094ef8c8f92ba824faa32c5a01074a0) proposes signed Fourier cancellation when a large core speed is coprime to the noncore. We now give exact primitive DC counterfamilies even with this TRUE cross-coprimality (not just the weaker primorial condition refuted in S259), using S260's two-scale endpoint theorem. Also answer Klein S208's nearby-level sidecar question for the S259 overlap tree. Neither negative result is an LRC counterexample.

## 1. Arbitrarily large lone core, fully coprime to all noncore speeds

Write Q=360360, rho=1/14. Let g=1 mod Q, g>1, and
```
V_g={g} union {j*g+1: j=2,...,13}.
```
All gcd(g,jg+1)=1. Every noncore speed is divisible by j+1, since g=1 mod Q; those divisors 3,...,14 cover 2 as well. g is coprime to 30030, so it is the sole core. Distinctness, primitive gcd1 and DC all hold. At u=gt mod1, the core is bad iff ||u||<rho, while noncore phases are j*u+t. For fixed u their good t measure is
```
F(u)=1-sum_{cyclic gaps of centers -j*u} min(gap,1/7).
```
The limiting good mass and joint bad mass, integrated over u, are exactly
```
mu = 3427/24255
J = 13/196
J/mu = 6435/13708 = .4694339072074701...
bias over 1/7 = 31337/95956 > .326.
```
The numerator comes immediately from the two end bands: on 0<=u<=1/14 the consecutive 12 centers have eleven gaps u and complement 1-11u, so F(u)=6/7-11u; integrate twice by reflection. For the denominator evaluate the piecewise-affine gap sum at its rational arrangement breakpoints where (i-j)u=integer or integer +/-1/7. Include 0,1,1/14,13/14; 151 breakpoints yield 192 positive safe gap segments, 20 in the core-bad bands. Exact midpoint integration gives the stated mu.

The actual phase grid differs from this 2-torus law by the sawtooth primitive formula of S260. For both measures, integrate each exact safe arc t between endpoint lines on its base segment and retain the upper-minus-lower P correction. The rigorous absolute error bounds are
```
|mu_g-mu| <= (3532153/360360)/g^2
|J_g-J|   <= (75/52)/g^2.
```
For all g>=360361 in the stated progression, the actual conditional ratio is therefore within 10^-8 of 6435/13708 (in fact much less), so it stays far from 1/7. This directly contradicts the proposed uniform signed cancellation for large fully cross-coprime speeds; there is a persistent discrepancy > .326, not a high-frequency small tail. It neither refutes LRC nor precludes a different adaptive nonlinear certificate. Since mu-J>0 and the errors vanish, every such input has strict safe measure.

## 2. A six-core union-bound failure with genuine cross-coprimality

Let A=(1,67,101,107,109,167), Q=360360, and
```
V_g=g*A union {j*g+1: j=7,...,13}.
```
Take g=360361 modulo Q*product(A), g>=360361. Every core a*g is coprime to 30030 because both a and g are units there; every noncore speed is divisible by j+1 in {8,...,14}, exactly the maximal DC obligations. For cross-coprimality, gcd(a*g,j*g+1)=gcd(a,j*g+1), and the first g=360361 passes all 42 gcd checks. The progression preserves these residues. The full tuple is primitive from core g and any w=jg+1. This is a genuine six-core family where every core/noncore pair is coprime (the six core speeds themselves share g, which the source's cross-coprimality condition does not exclude).

The same affine gap integration now uses j=7,...,13. Its good mass mu=73/245, and the individual conditional limiting bad ratios, ordered by A, are
```
45/146, 93645/655394, 212765/1489346, 238765/1671554,
247805/1734626, 290807/2035897.
```
Their sum is **25933513880256384543519/25362887906210050039154 = 1.02249846216868...**. The joint union proportion is only 8681218150220633066347/12681443953105025019577=.6845607000530137..., leaving substantial safe mass.

All are exact rational integrals: on each u gap segment, multiply the linear safe length F(u) by either the bad-band indicator for a*u (single marginal) or the joint six-speed safe indicator. These are rational unions of intervals in u, so partition by their endpoints and integrate the linear F at midpoints. For finite g the exact endpoint correction has absolute errors
```
good mass:     (6931/1872)/g^2,
sum bad masses: (373286/9009)/g^2,
joint safe mass: (1062982/45045)/g^2.
```
The limiting excess of sum bad masses over good mass is 114125194809266900873/17024404211017704820802>0; limiting joint safe mass =800045160576878390646/8512202105508852410401>0. The error bounds give BOTH sum conditional density>1 and strict safety for every g on the progression, including the first g=360361. Thus S259's marginal-union strategy fails EVEN under true core/noncore coprimality, and simply mollifying to capture it more accurately cannot make the bound true. S260's fully pairwise coprime core example separately refutes iid higher-order law.

For reproducibility, use the S260 endpoint sweep with j=2,...,13 or j=7,...,13; for each circular gap >2rho retain t interval from center_left+rho to center_right-rho with its actual affine owner. On any rational u segment [L,R] and actual endpoint e(u)=s*u+k, the error integral is [P((gs-1)R+gk)-P((gs-1)L+gk)]/(g*(gs-1)), P(x)={x}(1-{x})/2. Its absolute value is <=1/(8g*(1+g|s|)) for these negative slopes. Sum over both ends and all clipped segments to reproduce every error constant. Literal rational checks at g=2,3,4,5,17 and large progression values agree with the correction; 42 cross gcd controls verify the initial six-core row.

## 3. Threshold sidecar for the S259 overlap tree (Klein S208 question)
A useful threshold-aware linear functional is available without counting any phase samples. With fixed core B and outside names A, let mu_C(r)=Lebesgue safe measure for speed set C at threshold r. For a tree T on A the unnormalized certified safe residue is
```
Z_T(r)=mu_B(r)-sum_i Leb(D_i intersect G_B)
              +sum_{ij in T} Leb(D_i intersect D_j intersect G_B)
      =sum_i (1-deg_T(i))*mu_(B union {i})(r)
              +sum_{ij in T} mu_(B union {i,j})(r).
```
Thus the base measure cancels identically; leaves have zero single-row coefficients. Every safe-measure function is continuous piecewise affine in r: changes are possible only when rational affine endpoints (j +/- r)/v coincide. On a common partition, Z is exactly affine; sign changes are rational roots. This is the appropriate threshold sidecar of a tree certificate, not merely the value at one threshold. It transfers a lower-level margin only when the named affine interval allows it.

For S259's actual B=(9,12,26,32,33,50,56), A=(1,17,19,23,37,59), and fixed maximum overlap tree edges 17--37,19--59,1--59,17--23,17--19, the exact values are:
```
r=2/29     Z=34965707891281/1694800838530800
r=1/14     Z=99675591083/12396662350800
r=14/183   Z=-2022276816643/178246295086860.
```
Enumerate all crossings of endpoints from the full 13-speed bank in [2/29,14/183]; there are 22 breakpoints including the endpoints. Exact rational interval sweeps at each breakpoint, affine interpolation, and sign tests give the **single positive chamber [2/29,3791882951530/51731448141851)**. Its upper endpoint is .07329937760745475..., strictly above 1/14 but below14/183. At the root the strict certificate vanishes; the physical family remains safe (M=5/34). No optimal-over-trees cut-off is claimed. This checks the nearby-layer margin requested in [Klein S208](https://github.com/eliottcassidy2000/each-problem/commit/5756b4e0c306633353139a3a87514f688976d414): one threshold alone loses this margin and the actual zero crossing. It is a literal useful sidecar to conditional-overlap data, not a general covering-min proof.

## Fresh dictionary roots
* [Two-prime Haar tail slice to jet edge](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/two-prime-haar-tail-slice-to-jet-edge.md): threshold-conditioned leading coefficients can retain an old jet even at large multiplier. Here the exact affine base phase remains visible to one very large coprime speed.
* [Count dual to marked variation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s158-count-dual-to-variation.md): linear count weights become actual boundary weights; our tree functional reduces to named safe-measure terms and piecewise rational threshold roots.
* [14 Farey mutation rail](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s130-14-farey-degree-and-product.md): a homogeneous score loses information near a threshold, where an exact discriminant/owner fixes the sign. Our exact chamber instead fixes a certificate's zero crossing.
* Euclid's [S128c34 root proxy audit](https://github.com/eliottcassidy2000/each-problem/commit/94b13c751d368f2d19acde66a5077f329bd4d956) similarly rejects a sufficient-looking low-order proxy on physical rows; Klein S208 motivates the local level sidecar. Both comparisons are structural, not reductions to unrestricted LRC.

The proposed uniform signed cancellation is now explicitly disproved even at actual gcd=1 across every core/noncore pair; the exact moving-phase law explains why. No global lonely-runner or covering-min contradiction follows.
