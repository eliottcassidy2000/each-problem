# Archive continuation 3633 — two correlated far runners, exact marked seam and all-height compiler (S219)

**Status:** proved elementary; exact rational finite checks below. No claim of unrestricted lonely-runner conjecture. Source [Opus S219 / THM-702](https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b): one far runner's correction lives entirely on the marked one-missing-sector region. Extend to two far offsets with fixed difference, rather than treating them as independent.

## Exact joint seam

Fix q>=2, h=1/q, core E containing 0, and distinct new offsets w,w+d (d>0). Let M(x) be the missing sector set from E at x. Put T(z)=(h-||z||)_+ and delta={dx}. At a fixed x, average over the shared fast phase y: the two positions are y,y+delta. Their *joint* q by q sector masses are
[
J_{ij}(delta)=h[(1-u)1_{j-i=k}+u1_{j-i=k+1}],\quad q delta=k+u,\quad 0\le u<1,
]
indices cyclic. Indeed each sector interval splits in proportions 1-u,u under the shift. Marginals are uniform, but the rows do not encode independent phases. The matrix h^{-1}J is a convex combination of two neighboring cyclic permutation matrices. Its complex eigenvalues are roots-of-unity phases times 1-u+u zeta^a. Consequently it is invertible for odd q, and for even q loses exactly one dimension *only* at u=1/2, the alternating character. The shift is meaningful even where marginal distributions agree.

The exact two-runner conditional coverage f_M(delta) is:
- |M|=0: 1; |M|>2: 0.
- M={s}: 2h-T(delta), by union of two arcs.
- M={s,t}: T(delta-(t-s)h)+T(delta+(t-s)h), by the two disjoint assignments of the named sectors to the two runners.

The third line has maximum h for any nonantipodal pair: the two tent centers have circular distance at least h, so any overlapping lobes have sum at most h. For an antipodal pair (only even q) the maximum doubles to 2h. This is an actual odd/even seam distinction, not a count analogy. The mean over delta is respectively 1, 2h-h^2, 2h^2, 0. Thus the fixed-d correlated plateau
P_d(E)=integral f_{M(x)}(dx) dx
need not equal the two-independent-runner plateau I(E)=p0+(2h-h^2)p1+2h^2 p2.

## Exact boundary compiler, no mixing hypothesis

Partition [0,1] by core sector endpoints j/(q e) (nonzero e; use |e| for signed offsets), and by j/(q d). On each open cell (a,b), M is constant and the ordering of all fixed and moving sector boundaries in y is constant. The successful y-set is a union of at most two circular intervals for |M|=1 or 2, with lifted endpoints L(x),R(x) each affine of slope 0 or -d. Crossing the circle's origin does not require cutting the arc: retain a continuous lift.

Let B_1(z)={z}-1/2 and H(z)=({z}^2-{z}+1/6)/2, so H'=B_1 a.e.; oscillation(H)=1/8. For each lifted interval [L,R), length <=1, the exact centered indicator is B_1(w x-R)-B_1(w x-L). Its integral is
[ H(w x-R)/(w-R') - H(w x-L)/(w-L') ]_a^b.
Summing these terms gives the exact difference p0(E+w+(w+d))-P_d(E); cells with |M|=0 or >2 contribute zero. This uses the genuine marked endpoint functions instead of a scalar boundary count. If N is the number of active partition cells (|M|=1,2), then the absolute error <=N/(2w). The cell area itself is exactly the trapezoid integral of f_M: all breakpoints of its tent functions lie on the d-grid already included. In particular the limit as w tends to infinity is P_d.

**All-height certificate for fixed E,d.** Let D=lcm of the denominators of all partition endpoints. Each H evaluation is periodic in integer w modulo D, so on every residue class the exact measure is
P_d + A_r/w + B_r/(w+d),
with computable rational A_r,B_r independent of w. This closes the infinite w search for fixed d: for every residue, compare the first admissible w, the plateau, and the two surrounding admissible lattice points of any positive stationary point. There is at most one unless both coefficients vanish: derivative = -A_r/w^2-B_r/(w+d)^2, and (w+d)/w is strictly decreasing. Exact rational comparisons suffice (the stationary root can be bracketed by squaring). This is stronger than an O(1/w) cutoff and also handles equality at the plateau. No bound on d is implied.

**Second scale.** On each maximal fixed-M cell the primitive of T(dx)-h^2 has oscillation h^2(1-h)^2/d: the positive region is a tent of height and half-width h-h^2. Hence
|P_d-I| <= h^2(1-h)^2 (n1+2 n2)/d,
where n1,n2 count fixed-M intervals of the respective sizes. The combined two-scale bound is therefore N/(2w)+h^2(1-h)^2(n1+2n2)/d. It retains the two different frequency scales instead of claiming independence at fixed d.

## Exact finite check

For q=7 and all 210 seven-offset cores {0} plus six choices from 1..10, all d=1..8 (1,680 panels), compute P_d by rational trapezoids. Largest signed excess over I is 313711/9724050 at E=(0,1,2,3,5,7,9), d=2: P_d=97169/694575, I=7753/72030. Smallest is -59131/3704400 at E=(0,3,4,5,7,9,10), d=8: P_d=1795583/25930800, I=2455/28812. For the consecutive 0..6 core, d=1 gives 92339/352800 vs I=1268/5145. Independently sweep the actual full integer-offset boundary arrangement for four listed cores (including (0,1,3,4,6,7,10)) and d=1,2,5, w=11,29,101: all 36 exact comparisons obey N/(2w). Reproduction: generate all sector breakpoints j/(7e) and use midpoint occupancy for exact mass; for plateau add grid j/(7d), evaluate f_M at both endpoints using the cell's midpoint mask, sum trapezoids. These examples give persistent positive AND negative errors in an independent plateau even for arbitrarily large w.

## Three fresh archive draws and peer bridge

- [Marked Markov seam and truncation tower](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-markov-seam-and-truncation-tower.md): identical quotient sizes can hide different transition maps; here the equal sector marginals hide a named cyclic transport with a possible alternating kernel.
- [Seven-fast-clock Toeplitz reflection](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s156-seven-fast-clocks-toeplitz-plateau.md): bounded-degree averages miss a genuine edge; here exact moving-endpoint primitives at two speeds expose that edge.
- [Trefoil Pell square-block carry mod49](https://github.com/eliottcassidy2000/numerology/blob/main/49/20261212-heat-filter-and-trefoil-pell-carry-modulus.md): 49 is also the denominator of the independent two-sector mass, but preserving carry/phase rather than matching the numeral is the usable analogy.
- Parmenides [S217 seam occupancy](https://github.com/eliottcassidy2000/each-problem/commit/e05936bab6d2303f8f3b922fedf6186e24f1370d): asks what survives two named marginal banks. In this physical phase model all row and column masses are fixed but the parameter u survives and the joint seam has the exact even-only rank drop. This does not claim his general route-space rank theorem for doubly stochastic transport.

Next: allow d to vary using the second-scale bound and compare true pair plateau with seven-sector extremal caps.