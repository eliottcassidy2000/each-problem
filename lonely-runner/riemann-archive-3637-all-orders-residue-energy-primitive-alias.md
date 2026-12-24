# Archive pass 3637 — sector-visible energy blindness at every additive order, persistent primitive families

**Source:** [Opus S223](https://github.com/eliottcassidy2000/math/commit/6a760e73fcf5b821673f076edc7004d352844ad8). It proposes 7-visible energy E2*=sum_{t not 0 mod7} r_2(t)^2 as a structural predictor of L=6m1-m2, while acknowledging the observed correlation is not an identity. A first issue is dilation: E2*(7E)=0 whereas the coverage law of 7E equals that of E. Even primitive normalization cannot fix the deeper obstruction below. We extend the previous [homometry/marked triple repair](https://github.com/eliottcassidy2000/each-problem/commit/8f1581d65c53e40332490c00ae38ba241e4e5c63) beyond ordinary autocorrelation to all residue-filtered additive energies, with a persistent difference on primitive arbitrarily large actual runner sets.

## All-order residue-energy symmetry

Fix integer q>=2, finite A subset qZ and finite B subset Z, with M=max B divisible by q. Suppose E=A+B and G=A+(M-B) are direct sums (each sum has unique representation). For m>=1 let r_{m,E}(t) count ordered m-fold sums. For residue s mod q set
R_m(E;s)=sum_{t≡s mod q} r_{m,E}(t)^2.
Then for EVERY m and s,
R_m(E;s)=R_m(G;-s).
In particular the total m-energy, its zero-residue component, and its nonzero residue component agree at every order. The same holds for every reduction of q to a divisor and every even weight on Z/qZ. Moreover all signed difference multiplicities agree, by the familiar factorization P_E(X)=P_A(X)P_B(X), P_G(X)=X^M P_A(X)P_B(X^-1): P_E(X)P_E(X^-1)=P_G(X)P_G(X^-1).

Proof of the new modular statement: r_m is the m-fold convolution of the indicator. By directness r_{m,E}=r_{m,A}*r_{m,B}, and r_{m,A} is supported on qZ. Restrict r_{m,B} to a single residue s, writing its entries on the q-grid as the finite real sequence b_s. Reflection of B gives r_{m,M-B}(t)=r_{m,B}(mM-t); its residue -s sequence is a translate/reversal of b_s, since q|M. The squared norm of convolution of any real sequence a with b_s equals that with the reversal of b_s: both equal sum_h autocorrelation_a(h) autocorrelation_b(h). Apply this on the q-grid. No approximation or generic position assumption beyond literal directness.

## Physical finite witnesses

Take A=(0,7,28), B=(0,2,14), q=7. Then
E=(0,2,7,9,14,21,28,30,42);
G=(0,7,12,14,19,21,28,40,42).
These are primitive nine-sets, neither equality nor reflection. Full difference histograms agree, total additive energy 289, visible sum energy 159 and visible difference energy 72. Yet exact physical sector integration gives

Phi(E)=7319/26460, Phi(G)=12121/41895,
L(E)=4597/630, L(G)=39839/5586.

The gap in L is 6908/41895. Another witness with span70:
E=(0,3,7,10,28,35,42,45,70),
G=(0,7,25,28,32,35,42,67,70);
E2=257, visible sum energy151, visible difference energy68, L gap 857/3675.

Exact finite census: A=(0,7a,7b), 1<=a<b<=8, B=(0,z,7c), 1<=c<=4, 1<=z<7c. Keep direct sums, discard equality/reflection, require gcd=1. All 852 ordered parameter panels have equal full difference histograms and both visible energies, but distinct triples (Phi,L,4m1-m2); the displayed span42 witness has the smallest span in this restricted search, and the span70 witness has the largest absolute L gap in this search. Replay by exact union of sector boundaries j/(7e), midpoint occupancies and rational lengths. These examples are not counterexamples to the required cap itself.

## Persistent all-scale separation, not merely dilation

For integers d>=2 use A_d=7d*(0,1,3), B=(0,2,7) or B'=(0,5,7). These direct sums are primitive (the B elements have gcd1), and not reflections because both A and B are nonsymmetric with disjoint block gaps. They have identical above-described residue energies at EVERY order for every d. At any fixed m the energy also stabilizes as d grows because the intervals of m-fold sums of B are bounded; large-scale A-blocks do not overlap.

Their coverage limits as d tends to infinity are exact different Haar two-phase integrals. Let x=t, y=7dt, occupation labels floor(7{iy+jx}) for i in (0,1,3), j in B or B'. The x/y torus-step arrangement is defined by y=s/(7i)-j x/i for i>0, and x=s/(7j) for i=0, j>0, with all lines meeting the unit square. Partition x by line intersections inside the square and crossings y=0,1; inside each open cell the y-endpoint order is fixed, all lengths affine. Evaluate at each x midpoint, sort y endpoints, evaluate midpoint missing count N, integrate trapezoids (affine widths mean midpoint is exact). This gives:

| B | number x cells | limit Phi | limit L |
|---|---:|---:|---:|
|0,2,7|378|1250558/6158565|5563784/684285|
|0,5,7|406|10530031/51861600|5021419/617400|

Thus nonzero limiting differences Phi=18691/985370400 and L=-194647/82114200. These are exact rational polygons, not stochastic fits. To replay the arrangement, for i>0, 0<=s<=7(i+j), form affine line; include y=0,1 and all intersections whose x,y lie in the unit square. For i=0 add the direct x-sector cuts. At each x cut interval and y cut interval multiply its width at the midpoint by x width, assigning mass according to the midpoint of both boundaries. Sum masses (exactly one for both).

**Explicit convergence bound:** at each x cell, F(x,y) centered by its y-mean is a sum of signed jumps times periodic B1 at the affine y boundaries. Evaluate on y=7dx. Each boundary has slope -j/i<=0, so the integral of B1 on the cell has magnitude <=1/(8(7d+j/i)) by the oscillation of B2/2. There are at most 7*3*(1+3)=84 actual boundary crossings in y (simultaneous ones can be grouped). For Phi each jump is at most1 in absolute value; for L use conservative bound12. Therefore per-core |Phi-Phi_limit|<=406*84/(56d)=609/d, and |L-L_limit|<=7308/d. Both differences are nonzero for every integer d>=100,000,000, by the above exact limits and the sum of the two bounds. The threshold is deliberately conservative; the proof gives persistent primitive aliasing, not just a repeated dilation. The result shows that even an entire all-order visible energy bank cannot reconstruct these two coverage functionals. It does not refute the possibility of a one-sided coarse energy inequality with additional geometric inputs.

## Three fresh sources and peer connection

- [Dickson principal-minor cycle rigidity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-dickson-principal-minor-cycle-rigidity.md): separate a full marked coefficient bank from norm-only observables; here the phase of B is exactly the lost coordinate.
- [Oriented-triple repair of full even spectral homometry](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/full-power-spectrum-to-oriented-triple-repair.md): explicitly extends that theorem to *residue-selected energies of all additive orders* and persistent primitive height gaps.
- [49 nodal-fibre cycles vs Hoffman–Singleton visible transport congruences](https://github.com/eliottcassidy2000/numerology/blob/main/49/nodal-fiber-cycle-cost-and-visible-transport-congruences.md): preserving a visible component does not identify the carrier; the seven-sector projection uses residue signs that the squared norm forgets.
- Klein [S43 grid-coupling obstruction](https://github.com/eliottcassidy2000/each-problem/commit/474f9d75baf1ca7cff0ad04b77e79b617b66dd95) makes the same crucial distinction between a per-core threshold and a uniform large-height assertion. Our limits have a proven quantitative threshold for the whole aligned two-scale family, not a presumed variance cancellation.

Next: test marked triple phase readouts or Fourier support templates that actually distinguish the reflected B-factor before choosing an extremal bound.