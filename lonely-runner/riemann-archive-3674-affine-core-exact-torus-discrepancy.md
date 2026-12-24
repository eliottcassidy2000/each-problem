# S260: fully coprime affine cores retain a non-iid torus limit, with exact endpoint correction

Rotation 110/5047, index 3674. [Opus S260](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) notes the weakness of total-variation Erdős–Turán estimates and proposes mollification. Here a two-scale affine chart permits an exact replacement, with no unconditional independence claim. Even pairwise coprime core speeds, each individually coprime to every noncore speed, can retain a non-iid conditional cover law at arbitrarily large heights.

## 1. Affine fiber exact law and two-scale limit

Fix a positive-measure finite union G of rational intervals in the phase u (e.g. G=safe_rho(B), with noncore speeds gB). Let core speeds w_i=a_i*g+b_i be distinct positive integers, where the a_i,b_i are fixed integers. In the named fiber u=gt mod1, t=(u+j)/g, j=0,...,g-1, the actual core phases are
```
w_i*t mod1 = a_i*u + b_i*t mod1.
```
Let F(u,t)=1[at least one core distance ||a_i*u+b_i*t||<rho], and H_g be the conditional union proportion on the original good set G_g. Then exactly
```
H_g = (1/|G|) int_G (1/g) sum_{j=0}^{g-1} F(u,(u+j)/g) du.
H_inf = (1/|G|) int_G int_0^1 F(u,t) dt du.
|H_g-H_inf| <= sum_i |b_i| / g.
```
Indeed each row with b_i !=0 gives |b_i| circular bad intervals in t at each u; rows with b_i=0 are constant on the fiber, so either finish the union outright or do not change it. The union has at most sum|b_i| circular components. Each component's normalized shifted g-grid count differs from its length by at most 1/g. Endpoints on the sampling grid occur only at finitely many u for actual positive speeds and have zero integral weight. The same argument for a partition into at most 2 sum|b_i| boundary cells bounds the TOTAL VARIATION of the actual conditional danger-count histogram versus the joint two-torus model by sum|b_i|/g. This is independent of the total variation of the original G.

If b_i !=0, each individual limiting bad mass is exactly 2rho. Independence of the joint law does not follow; it is a specific affine torus observable.

## 2. Exact rational O(g^-2) endpoint correction (positive a_i)
Partition G at the finitely many u where the affine interval endpoints in t change order or pass the circle cut. Each positive safe (or bad) arc on a resulting base segment [L,R] has unwrapped endpoints l(u)=s*u+k, h(u)=t*u+ell with rational coefficients; s,t are -a_i/b_i for actual band endpoints. Wrap arcs are handled as unwrapped arcs of length less than one. For non-full arcs the normalized shifted-grid counting error is exactly
```
[psi(g*h(u)-u) - psi(g*l(u)-u)]/g,
psi(x)=ceil(x)-x.
```
A constant full-circle arc has no error. One may ignore the finite endpoints and use half-open arcs. Write P(x)={x}(1-{x})/2, whose a.e. derivative is psi(x)-1/2 and whose range is [0,1/8]. Therefore an endpoint line e(u)=s*u+k contributes the exact integral correction
```
I_e(L,R;g) = [P((gs-1)R+gk)-P((gs-1)L+gk)]/(gs-1).
```
The two mean 1/2 terms cancel. The union correction is the sum of upper minus lower contributions divided by g|G| (negative for a computation using safe complement arcs). Each segment endpoint costs at most 1/(8g|G|*|gs-1|). With s=-a_i/b_i, |gs-1|=|w_i/b_i|. If all nonconstant rows have a_i>0, total error is O(g^-2), with explicit rational bound from the actual endpoint segments. No smoothing width or unconstrained Fourier sum enters.

All P arguments are affine rational in g. On each residue class modulo a common denominator Q of the endpoint coordinates the fractional parts are fixed, so the correction is an **exact rational function of g** there (no fitted asymptotics). The same derivation works for occupancy-level sets, via signed transitions along boundary lines. If a_i=0 then the corresponding endpoint may only contribute O(1/g), as the formula shows.

## 3. Concrete non-iid example with every core speed pairwise coprime

Take rho=1/14, B=(9,12,26,32,33,50,56), a_i=i=1,...,6, b_i=1. Let g be any positive multiple of lcm(30030,B,1,2,3,4,5)=7207200. The full 13-speed row {gB} union {ig+1:i=1,...,6} is distinct, primitive, and DC. Every core speed is coprime to 30030 and to EVERY noncore speed because g contains the prime factors of each B_j; also gcd(ig+1,jg+1) divides |i-j| and the latter divides g, proving pairwise coprimality of all six core speeds. The core cannot be confused with the common-divisor failure in S259.

Exact G from B has 86 positive-width intervals, measure 1151119/3603600. For b_i=1 we can compute H_inf by sorting the six circle centers -i*u, and summing min(gap,2rho) over all cyclic gaps: this is their exact union length. All changes occur where (i-j)u=integer or integer +/-2rho. Intersecting the corresponding 37 breakpoints (including 0,1) with G and integrating the piecewise-linear function exactly gives
```
H_inf = 12128773796413/19710104144640 = .6153581791048689...
iid    = 70993/117649 = .603430543396034...
difference = 80637565113019/6760565721611520 >0.
```
Thus even complete cross-coprimality and pairwise coprimality of the core do not give an iid union. The exact conditional pair law also distinguishes differences: for adjacent a_i, a_j the pair intersection limit is 7112252914339/271013931988800, not (1/7)^2. For a fixed u this law is max(0,2rho-||(a_i-a_j)u||), since 2rho<1/2.

The endpoint calculation has 274 safe-gap segments and gives the rigorous absolute bound
```
|H_g-H_inf| <= (100480380/1151119)/g^2.
```
On the progression g multiple of 100900800 (which includes the required base and every endpoint denominator), the precise correction is
```
H_g = H_inf + sum_{a=1}^6 C_a/[g*(a*g+1)]
C1=-18115022440213/130086687354624
C2= 1642714110001/406520897983200
C3= 14592323961373/1626083591932800
C4=-C3; C5=-C2; C6=-C1.
```
Derivation: g times each segment endpoint value is integral on this progression, so the periodic P at that endpoint is P(-u); accumulate the signed coefficient by actual owner. At g=100900800 the correction is approximately -1.1205655384e-17, not a fit. Arbitrarily high speeds preserve the nonzero difference from iid. This example is safely below one, as expected from its marginal limit sum6/7; it does not refute LRC.

Replay: exact Fractions for G intervals, cuts j/abs(i-j) and (j +/-2rho)/abs(i-j). On each overlap segment choose midpoint, sort centers with integer lift labels, take every adjacent gap >2rho, add its safe subinterval (center_left+rho, center_right-rho). Integrate length by midpoint and difference of primitive P as above. Literal direct interval intersections at g=2..10 independently agreed with the endpoint formula (reference g2=.6376895003904895, g3=.623913257240915, g4=.5788303114862418, g10=.612124284105947). The exact endpoint code checked the analytic bound on the named g values, including g=7207200, twice and thrice it, and 1000 times it. No huge physical speed grid was used.

## Fresh dictionary roots
* [Cyclic mixed Smith / cross-place phase conflicts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-smith-cross-place-phase-conflict-coloring.md): compatible local flags share an actual phase; individual optimal data do not specify joint behavior.
* [Farey density to physical first/last index width](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/farey-density-to-first-last-index-width.md): endpoint positions supply exact widths, not a free limiting distribution. Our sawtooth endpoint antiderivative retains first and last grid indices.
* [14 triangle spectrum / totient relay depth](https://github.com/eliottcassidy2000/numerology/blob/main/14/20261213-triangle-spectrum-and-totient-relay-depth.md): named triangle scores and named valuation cutoffs require actual local incidence; neither an empirical collision count nor a primorial label implies our joint limit.
* Peer [Euclid S30 common-shift law](https://github.com/eliottcassidy2000/each-problem/commit/9b2ec59d4251ceea2569d8588cd2605dfd19f194) gives exact bad-window overlap with a common shift. We integrate that type of physical interval sweep over an affine base and recover its grid correction. The peer's S35 tree certificate applies to actual pair masses, not to iid assumptions.

S260's mollification target cannot force universal iid behavior even under the substantially stronger actual cross-coprimality assumption. The affine endpoint formula provides an exact alternative in this structured regime; arbitrary moving good sets and the global LRC residual are open.
