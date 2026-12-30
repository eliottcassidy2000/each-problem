# Transfer 604 / S90j: the tribonacci spectral zeta has an exact three-ray zero census

Pinned archive [S90j](https://github.com/eliottcassidy2000/math/blob/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848/04-computation/fundamental_s90j.py), full source read. The source asserts the three-term tribonacci spectral zeta has all zeros on the imaginary axis. This is false: it applies a real cosine bound to complex arguments and replaces cos(i t theta) by cos(t theta). Below is a complete zero census for its actual exponential polynomial, distinct from the finite eta observer and from the Riemann hypothesis.

Write tau>1 for the tribonacci root, theta=arg(lambda) in the upper half plane, a=(3/2)log tau. As proved in [S90h](https://github.com/eliottcassidy2000/each-problem/commit/bc217c0dc23bd6579183a40bdd85b3af76cfc85b), theta/pi is genuinely transcendental. The spectral zeta, with principal logs of the three roots, is
Z(s)=tau^(-s)+2 tau^(s/2) cos(theta s).
Multiplication by the nonvanishing factor tau^(-s/2) gives
F(s)=exp(-a s)+2 cos(theta s).
Certified coarse bounds .91<a<.92, 2.17<theta<2.18 suffice for every estimate below (follow by rational interval evaluation as in S90h).

**Theorem.** Every zero is simple. All real zeros are positive, exactly two in each negative-cosine lobe ((pi/2+2k pi)/theta,(3pi/2+2k pi)/theta), k>=0, one on each side of its midpoint. There are no purely imaginary zeros. Every upper-half-plane zero is uniquely indexed by k>=1, with
[
s_k^0=\frac{-(2k-1)\pi i}{-a+i\theta},
\qquad |s_k-s_k^0|<0.15.
]
There is exactly one in each such disk; the lower half-plane zeros are their conjugates. In particular all complex zeros are in the left plane (Re<-.66); their real parts are unbounded below, so the archived claimed left-fence also fails. More sharply, as k grows,
s_k=s_k^0+exp(2i theta s_k^0)/(-a+i theta)+O(exp(-4theta Im s_k^0)).
The positive real zeros approach (pi/2+k pi)/theta with alternating exponentially small displacements. These are three genuinely different unbounded rays, not one critical line.

## Full proof, including finite starting rays
At a zero s=x+iy with y!=0, real and imaginary parts respectively give
|cos(theta x)| <= exp(-a x)/2,
|sin(theta x)| <= (a/(2theta)) exp(-a x).
The latter uses |sin(ay)|<=a|y| and |sinh(theta y)|>=theta|y|. Squaring and adding gives
x <= log(sqrt(1+(a/theta)^2)/2)/a < -.66.
Also exp(-a x)=2|cos(theta s)| <=2 cosh(theta y). If 0<|y|<=.3, this implies exp(-a x)<2.45 and x>-.99. Hence 1.432<|theta x|<2.159, giving |sin(theta x)|>.83, while the imaginary equation bounds it by 2.45*.92/(2*2.17)<.52. Contradiction. Thus every nonreal zero has |y|>.3. The coarse constants are strict with ample margin (elementary exponential/trigonometric Taylor bounds suffice).

For y>0 factor the dominant candidate exp(-i theta s). The exact equation is
exp(B s)=-[1+exp(2i theta s)], B=-a+i theta.
As |exp(2i theta s)|<1, the principal log of the bracket is defined. Because Im(Bs)=theta x-a y<0, it gives the fixed point equation
s=s_k^0+B^-1 log(1+exp(2i theta s)), k>=1.
On the convex half-plane y>=.3, the derivative of the correction has magnitude at most
2theta exp(-.6theta)/(|B|(1-exp(-.6theta)))<.76.
Consequently any two upper zeros with the same k coincide. Each s_k^0 has Im s_k^0> .51 and successive centers differ by 2pi/|B|. The radius-.15 disk about it is in y>.36, so the correction has magnitude <= -log(1-exp(-.72theta))/|B| < .13 < .15. Thus the disk is mapped into itself and the correction has derivative norm strictly below one there. Banach gives a unique fixed point for every k. The exponential equation is equivalent there, and the derivative of the fixed point equation does not vanish, so every such zero is simple. Its complex conjugate supplies the lower half plane. This accounts for every possible nonreal zero, including the first ones. The displayed asymptotic follows by expanding the analytic logarithm, first bounding |s_k-s_k^0|=O(exp(-2theta Im s_k^0)) directly in the fixed-point equation on the disk.

On the real axis x<=-log2/a implies F(x)>=0 with strict inequality (e^-ax>=2 and the boundary theta x not an odd pi). On the remaining x<=0 one has |theta x|<=theta log2/a<2pi/3, so cos(theta x)>-1/2 and exp(-ax)>=1. Thus no nonpositive real zeros. On a positive negative-cosine lobe both endpoints give positive F and its midpoint negative F, so one root on each half exists. At any such root |sin(theta x)|>=sqrt3/2 and F'=-a exp(-ax)-2theta sin(theta x) has strictly negative sign on the first half and strictly positive on the second. No multiple roots and no extra crossings are possible. Off negative lobes F>0. Taylor expansion about x_k^0=(pi/2+k pi)/theta gives x_k-x_k^0=(-1)^k exp(-a x_k^0)/(2theta)+O(exp(-2a x_k^0)). This finishes the census.

## Numerical illustration
Using actual tau and theta (not ln2 substitution), a=.914066795154..., theta=2.17623354549..., left fence for nonreal zeros -.66943655469..., asymptotic ray slope |Im/Re|=a/theta=.42002238.... First real zeros approximately .830358716, 2.132651626, 3.617398498, 5.050298798. First upper zeros approximately -1.196473604+.472918284i, -3.680990838+1.546620117i, -6.135540001+2.577064127i, -8.589748656+3.607886616i. Direct fixed-point and real-Newton replay of eight on each ray illustrates the estimates; the count is a theorem, not a scan.

The old source also conflates the projective order-four Cayley generator with Pauli Y (Pauli Y itself has projective order two); the actual normalized Cayley lift is a quarter rotation whose fourth power is -I in SU(2). This is kept distinct from the zero census and no quantum or cosmological analogy is asserted.

Three archive lenses: [separate Lucas and Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [common-depth characters](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251). The latter two distinguish the actual three-term exponential sum from the normalized cyclic-interval eta limit. The proved [one-tournament RH-equivalent criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/fc5e0fa233db7d30dddefcfebcd8a10d8351f91b) concerns an entirely different sequence of entire functions. The false three-term critical-line assertion cannot be used as evidence for RH.
