# S78 scissors-bifurcation: the weighted k-nacci gap is a rooted (k+1)-ary tree series

The full final original S78 script `scissors_bifurcation.py` (27,339 characters) was read. It numerically uses the polynomial x^(k+1)-(w+1)x^k+w to estimate the recurrence attractor near w+1. The multiplied equation has an extraneous root 1; the resulting branch issue has an exact tree-theoretic description, complementing the earlier [critical continuum scaling](https://github.com/eliottcassidy2000/each-problem/commit/7e7ed120eff29aa50f0aedfc2bbee8ca25ab1feb).

Let k>=1,w>0 and r be the unique positive root r^k=w(1+r+...+r^(k-1)). Write s=1+w, z=w/s^(k+1), x=(s-r)/s. The multiplied equation is x=z(1-x)^(-k). The analytic branch X(z) starting at zero has the exact expansion
    X(z)=sum_(m>=1) a_m z^m,
    a_m=(1/m) binom((k+1)m-2,m-1).
This is Lagrange inversion. More intrinsically, let C=1+z C^(k+1) be the full ordered (k+1)-ary tree series, with empty tree allowed and z marking internal vertices. Then X=1-1/C=z C^k. Thus a_m counts a rooted (k+1)-ary tree with one prescribed child slot forced empty at its root, all other slots unrestricted. The k=2 and k=4 models are literally ternary and quinary trees, with different marked root degrees, not merely recurrence roots close to 2 or 3.

The exact radius is z_c=k^k/(k+1)^(k+1). Indeed x(1-x)^k increases on [0,1/(k+1)] to z_c and decreases afterwards. The coefficient asymptotic from Stirling is
    a_m ~ sqrt(k)/(sqrt(2 pi)*(k+1)^(3/2)) * z_c^(-m) m^(-3/2).
The series also converges at the radius to 1/(k+1).

The input parameter z(w) is maximized at w=1/k and equals z_c there. The spurious root r=1 corresponds to x=w/(1+w). For w>1/k, the actual recurrence root has r>1, so x is strictly below the spurious root; the analytic small branch is the actual gap. For w<1/k, r<1, hence x>w/(1+w); it is instead the analytic small branch that returns the *spurious* r=1. At w=1/k the branches coincide and the original root is 1. Thus the tree series gives precisely the correct large-root branch above the threshold, not across it.

For fixed w>0 and large k, expansion of the original gap is exact to two leading terms:
    s-r = w/s^k + k*w^2/s^(2k+1) + R_k,
    0 <= R_k <= s*(2e(k+1))^2*z^3/(1-2e(k+1)z)
when 2e(k+1)z<1 and w>1/k. The bound follows from a_m <= (2e(k+1))^(m-1) for m>=2 using binomial coefficient bounds. Therefore the gap has a positive, exponentially convergent tree expansion; a numerical Newton iteration initialized near 2 or 3 is unnecessary and can select the wrong branch.

The archived claim that odd-prime squares intrinsically bifurcate is not supported by this calculation. The source also misidentifies the QR relation mod5 as a tournament (it is symmetric), incorrectly treats I(-1) as ordinary Euler characteristic (it is 1-chi=-reduced chi), and confuses isolated odd-cycle supports with distinct directed cycles. Its numerical equalities between Coxeter numbers and triangle totals do not establish a shared proof mechanism. The fixed-weight gap and the marked-tree lift are rigorous, separate from any unrestricted Chan–Pak bound.

Source: [S78 commit](https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b), final script read in full, completing the five-script source pass.
