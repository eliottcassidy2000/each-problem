# Transfer 2271: explicit multi-far Weyl coupling with rectangular short-relation exclusion

Source: [kind-pasteur S12b, actual frozen broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1156-from-kind-pasteur-2026-06-19-kind-pasteur-s12b-lrc14-far.md). It gives a one-far Weyl limit, an empirical rate constant, and explicitly asks for the multi-far extension. Here is a uniform full named-law estimate with an exact analytic rate, under a literal finite short-relation condition. It does not need the mixed-radix hypothesis of [S12 transfer](https://github.com/eliottcassidy2000/each-problem/commit/b5b3adbc9971b924b6f66484aa00b99af1b56c67).

Let p>=2, let B be any bounded bank of integer base velocities including 0, and let w_1,...,w_r be additional integer velocities. For integers D_0,...,D_r>=1 assume there is NO nonzero integer vector n satisfying

    n_0 + sum_(i=1)^r n_i w_i = 0,  |n_i| <= 2(D_i-1) (all i).

Then the entire named sector law of (eX for e in B, w_i X), X uniform modulo 1, differs in TV from the law of (eU for e in B, V_i), with U,V_1,...,V_r independent uniform phases, by at most

    min(1, (3p/4)[ sum_(e in B) |e|/D_0 + sum_(i=1)^r 1/D_i ]).

Notably this test is a finite box search and is meaningful for arbitrary far ratios, not only superincreasing sequences. A shared D gives an O(1/D) bound. It does not apply if far velocities have short relations; then a lower-dimensional carrier is required.

## Proof: positive finite-bandwidth smoothing, exact independence after smoothing

For D>=1 let J_D(t)=|sum_(j=0)^(D-1) exp(2pi i j t)|^4 / Z_D, where Z_D=(2D^3+D)/3. This is a positive probability kernel, degree 2(D-1) by the triangular Fourier coefficients. It is the same Jackson kernel as [Weil's clearance transfer 211](https://github.com/eliottcassidy2000/each-problem/commit/b1b7d6badd481353978936ef7a5442f5fa0b41d6) but will smooth the actual line law, not a scalar clearance maximum.

For x=||t||<=1/2 the geometric sum has modulus <=min(D,1/(2x)). Splitting at x=1/(2D) gives

    integral ||t|| |sum exp(...)|^4 dt
      <= 2 int_0^(1/(2D)) x D^4 dx
         + 2 int_(1/(2D))^(1/2) x/(16x^4) dx
      = D^2/2-1/4.

Dividing by Z_D proves E||eta||<=3/(4D) for eta with density J_D (also D=1). The constant improves the coarse first moment bound 35/(32D) of that transfer.

Start with the actual vector X*(1,w_1,...,w_r) modulo 1. Add independent eta_i of densities J_(D_i) coordinatewise, independently of X. The original vector's Fourier coefficient at n is zero unless n is a relation. Every smoothed coefficient at n outside the indicated box is zero by bandwidth; every nonzero one inside is zero by the hypothesis. Therefore the resulting vector is EXACTLY Haar on the product torus, by uniqueness of Fourier coefficients.

For e in B, the physical and smoothed phases differ by e eta_0. Conditional on eta_0, eX is uniform when e nonzero. The probability its sector differs is at most min(1,p ||e eta_0||) <= p|e| ||eta_0||, since a directed displacement of size delta crosses only the p intervals of length delta immediately preceding or following sector boundaries. For e=0 it never differs. Likewise each far coordinate changes sector with probability <=p E||eta_i|| when w_i nonzero; if w_i=0, the bandwidth assumption forces D_i=1 and trivially p*3/4>=1. Union and the first moment estimates finish the TV bound.

The anisotropic box is intentional: a large base needs a larger D_0, even if fewer levels of bandwidth suffice for individual far velocities. The exact degree excludes all spurious low-frequency relations, not just pair resonances.

## Multi-element signed cover limit

Let P_j(B) be the actual probability the base misses exactly j designated sectors (e.g. sectors 1,...,p-1 when the zero clock already visits sector 0). The exactly independent fill probability from r independent draws is

    f_r(j) = sum_(l=0)^j (-1)^l binom(j,l)(1-l/p)^r.

This is inclusion-exclusion on the designated missing labels. Hence the physical full-cover mass differs from sum_j P_j(B) f_r(j) by at most the TV bound above. For r=1 this is exactly the source's P_0+P_1/p limit; r>1 retains all marked missing counts, rather than just a sum of individual gains. If a specified family of bases has a computed strict independent-fill margin, the displayed inequality and exact finite relation test certify membership below that threshold. It is not a proof that the margin holds for every base or that every wide bank has this relation-free property.

Three structural connections: [shared x](https://github.com/eliottcassidy2000/math/commit/92d39dc61f33418104df6e5d8e8f2a7805ccb2dc), [common rotations](https://github.com/eliottcassidy2000/math/commit/53c1325c62130d035777119974e947bc6cf21a78), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Unlike an absolute uncut lattice sum this produces exact product Haar at a finite bandlimit and then pays only the named boundary movement. The full LRC(14) wide-set argument remains open.
