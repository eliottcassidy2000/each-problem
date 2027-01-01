# Every rational cusp has a zero ladder after an Euler-product perturbation

Archive source [kind-pasteur S3](https://github.com/eliottcassidy2000/math/commit/623cb7dd93f66d7266e3ddaf0c9c08783addaeee), THM-488/489. [Gauss transfer 2216](https://github.com/eliottcassidy2000/each-problem/commit/8dfb1581e5b99865d00e01c6ffaa94b4e9247926) already closes the finite-flip rigidity at cusp 1 by tangential approach. The extension below retains every rational cusp, any positive integer eta power, and the leading physical depth/phase tariff. It does not claim an infinite-flip theorem or resolve the random Lyapunov exponent.

## Statement

Let E(z)=∏_{n≥1}(1−zⁿ), B≥1 an integer, ζ=exp(2πih/k) with gcd(h,k)=1, k≥1, and P a holomorphic germ near ζ, not identically zero. Set r=ord_ζ P≥0. Then E(z)^B+P(z) has infinitely many **simple** zeros in the open disk accumulating at ζ from both angular directions. Put

  A = π²/(6k²), α=BA, β=r+B/2.

There are zero sequences z_j, j→±∞, satisfying

  arg(z_j/ζ) ~ α/(2πj),
  1−|z_j| ~ (αβ/(4π²)) log|j|/j²
           = (B(r+B/2)/(24k²)) log|j|/j².

The argument uses its branch tending to 0. For any nonzero polynomial P, these sequences exist at every rational cusp. Hence the zeros of E^B+P and poles of its reciprocal accumulate at every point of the unit circle. Neither function has a meromorphic continuation through any boundary arc. In particular the finite-pentagonal-flip reciprocal has a dense boundary pole-accumulation set, not just one interior pole.

## Exact cusp transport

Write z=ζ exp(−1/v), Re(v)>0, τ=h/k+i/(2πv). Choose integers a,b with −ah−bk=1; the modular matrix M=[[a,b],[k,−h]] sends

  τ ↦ a/k + 2πiv/k².

The exact eta transformation, [NIST DLMF 23.18.5–7](https://dlmf.nist.gov/23.18.E5), combined with η(τ)=exp(πiτ/12)E(exp(2πiτ)), gives (principal square root)

  E(ζ exp(−1/v)) = K v^(1/2) exp(−Av+1/(24v))
                         E(exp(2πia/k−4π²v/k²)),
  K = sqrt(2π/k) exp(−πi s(h,k)),

where s(h,k)=Σ_{u=1}^{k−1}(u/k)({hu/k}−1/2) is the Dedekind sum. The modular phase exp(πi(a−h)/(12k)) cancels the corresponding factor in the multiplier; the remaining named phase is exactly the Dedekind sum. This includes k=1 with h=0, empty sum.

Write P(ζ exp(−1/v))=c v^(−r)(1+O(1/v)), c≠0, using its local Taylor expansion. Thus with C=K^B/c,

  E(z)^B/P(z) = C v^β exp(−αv)
                 [1+O(1/|v|)+O(exp(−4π² Re(v)/k²))].

The estimates hold uniformly on bounded-radius disks with Re(v)→∞; the product at the transformed argument tends to 1 by its absolutely convergent product estimate.

## One simple zero in each asymptotic phase cell

Fix a logarithm L of −C and let

  v_j^0 = [2πij + β Log(2πij/α) + L]/α

for both signs of large nonzero j (principal Log at the indicated imaginary points). Then Re(v_j^0)= [β log(2π|j|/α)+Re L]/α→∞. For v=v_j^0+u, |u|≤ρ for any fixed ρ<π/α, the preceding ratio converges uniformly to −exp(−αu): indeed v/(2πij/α)→1, and the exponential factor cancels the chosen phase exactly. Consequently 1+E^B/P converges to 1−exp(−αu), with precisely one simple zero in the disk and no boundary zeros. Rouché gives exactly one zero counted with multiplicity in each sufficiently large cell. P itself is nonzero there because its local zero at ζ is not reached. Using arbitrarily small fixed ρ gives v_j=v_j^0+o(1).

The cells are disjoint, the map v↦ζ exp(−1/v) is injective there for large |j|, and every Re(v_j)>0 ensures |z_j|<1. Since Im v_j~2πj/α and Re v_j~β log|j|/α, direct reciprocation yields the two claimed asymptotics. The depth is governed by the vanishing order of the perturbation plus half the eta power; the angular spacing carries the rational cusp's denominator squared.

When P is a nonzero polynomial, rational cusps are dense in the circle and at each cusp the zeros/poles just proved approach the boundary. Every boundary arc therefore contains a limit point of interior zeros/poles. A meromorphic continuation of the reciprocal cannot have those accumulating poles in its domain; for the denominator, isolatedness of zeros would likewise force it identically zero in a continuation neighborhood, impossible because these are simple zeros.

## Independent numerical replay (not the proof)

45-decimal arithmetic checked the exact transformation against the direct Euler product at v=1.3+1.9i for h/k=0/1,1/2,1/3,1/5,2/5,3/7, all errors below 7×10^(−46). At each of these six cusps we solved the transformed zero equation with P=(z−ζ)^r, (B,r)=(1,0),(1,2),(24,0), j=64,128. All 36 residuals below 2×10^(−42), all Re(v)>0. For (B,r)=(1,2), scaled displacements α|v_j−v_j^0| declined from 0.104–0.146 to 0.057–0.079. At power 24 the corresponding displacement is larger at these finite phases, as expected; no uniform-in-B asymptotic is inferred.

Structural registers: residue-tree precision (a named cusp conductor, not an aggregate radial value), exact versus noisy traces (phase register survives cancellation), and Ferro/Bott clocks (period versus scale). The B=24 specialization shares the archived code discriminant's eta power, but this analytic perturbation result does not settle support realizability or imply [72,36,16] existence/nonexistence.
