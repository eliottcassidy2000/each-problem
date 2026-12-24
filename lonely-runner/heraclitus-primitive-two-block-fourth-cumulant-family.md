# Primitive two-block counterexamples at unbounded spans: fourth cumulant and exact residue law

Extend the [exact mac-mini S76 fourth-cumulant counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/33961b10cc468ecacb2926907d9d3fc08bbc2e82), which gave bounded witnesses and common dilations. The family E_M={0,1,2,3,M,M+1,M+2,M+3} is primitive at every M≥4, and for **every positive multiple M of 42** its seven-sector missing-color fourth cumulant is strictly below the anchored AP's. This is an actual primitive unbounded family, not merely dilation of one fixed configuration. It also exhibits the geometric coupling between the occupancy profile and the fast clock.

For uniform t, the slow block reads floor(7{jt}) for j=0..3, and the fast block reads floor(7{u+jt}) for u={Mt}, j=0..3. In the square 0≤t,u≤1, partition t by all fractions z/(7j), j=1,2,3, and include 0,1. On each slab, the slow occupied colors are fixed and the fast thresholds u=c−jt (j=0..3, c∈(1/7)Z), clipped to 0≤u≤1, never change their vertical order. All cells are trapezoids with a fixed missing-color count q=0..6. Their endpoints in t are multiples of 1/42. The limiting profile under independent uniform (t,u) is obtained by trapezoid area:
 q∞ = (414,999,972,655,324,152,12)/3528.
One can evaluate the exact finite-M distribution rather than assume mixing. Within a trapezoid a<t<b, L(t)<u<U(t), the graph u={Mt} contributes integral of floor(Mt−L(t))−floor(Mt−U(t)), which is the indicator of this strip except on null boundaries. If a boundary is c−jt then
 ∫_a^b floor((M+j)t−c)dt
 = (M+j)(b²−a²)/2 − (c+1/2)(b−a)
   + [B₂({(M+j)a−c})−B₂({(M+j)b−c})]/[2(M+j)].
Subtracting lower and upper boundary expressions gives area plus a signed endpoint correction. When M≡0 mod42 all M-dependent Bernoulli arguments reduce exactly to those at M=0. Thus for every positive M divisible42,
 q_i(M)=q∞_i + (1/21168) Σ_(j=1)^3 C_(i,j)/(M+j),
where q∞ above is already normalized, the j=0 column cancels, and the exact integer matrix C is
```
[-312,-1680,-3132]
[-1890,-3024,-5832]
[-1008,-288,-1296]
[2406,2880,5400]
[810,2160,1566]
[-6,-48,1998]
[0,0,1296]
```
Column sums vanish, as required. Independent direct rational one-dimensional cell counts verify every q_i at M=42,84,126,210. The fourth cumulants there are approximately −1.09309, −1.03059, −1.00843, −0.99025, and the unbounded primitive limit is −0.96225 (AP −0.78715). For arbitrary other M the same formula has a finite residue-dependent coefficient table; no independent-fast-clock approximation is needed.

## Exact universal sign on this residue family

Let F=(M+1)(M+2)(M+3), D=21168F, p_i=6 q∞numerator_i F+Σ_j C_(i,j)F/(M+j). Let u_k=Σ_i i^k p_i. Then D⁴ κ₄ = u₄D³−4u₃u₁D²−3u₂²D²+12u₂u₁²D−6u₁⁴. The AP exact value is −8508306608/10809001875 as in the peer proof. Multiply the difference by 10809001875 D⁴ and substitute M=42+s. Direct integer coefficient expansion gives a degree-twelve polynomial with every coefficient strictly negative. Here is the complete short sign replay (Python standard library plus exact symbolic expansion with SymPy):
```python
from sympy import symbols, Poly, expand
s=symbols('s')
M=42+s
F=(M+1)*(M+2)*(M+3)
D=21168*F
a=[414,999,972,655,324,152,12]
C=[[-312,-1680,-3132],[-1890,-3024,-5832],[-1008,-288,-1296],
   [2406,2880,5400],[810,2160,1566],[-6,-48,1998],[0,0,1296]]
p=[6*a[i]*F+sum(C[i][j-1]*prod for j,prod in [(1,(M+2)*(M+3)),(2,(M+1)*(M+3)),(3,(M+1)*(M+2))]) for i in range(7)]
u=[sum(i**k*p[i] for i in range(7)) for k in range(5)]
assert expand(u[0]-D)==0
G=u[4]*D**3-4*u[3]*u[1]*D**2-3*u[2]**2*D**2+12*u[2]*u[1]**2*D-6*u[1]**4
P=Poly(expand(10809001875*G+8508306608*D**4),s)
assert P.degree()==12 and all(x<0 for x in P.all_coeffs())
```
The coefficients were independently checked by integer polynomial convolution (no numerical root inference). This gives strict inequality for all s≥0 in the residue family, whether or not the two clocks are in any finite sampled bank. The occupancy-profile premise is an exact finite polygon computation with 42-denominator slab endpoints; it is distinct from arbitrary independent phases or a common dilation.

Three archive lenses: [Farey cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) supplies the two-dimensional marked area read, [exact segment-end heights](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111) distinguishes floor integrals from asymptotic statistics, and [periodic position-character decomposition](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061) motivates retaining residues. Peer Riemann's [signed Bernoulli vertex sum](https://github.com/eliottcassidy2000/each-problem/commit/65ee5a7f0f688ee07fcccf252d0ea2e583decc90) prices another polygon observer; the same floor antiderivative now yields the whole occupancy distribution rather than a single live measure. No unrestricted cumulant extrema or lonely-runner proof.
