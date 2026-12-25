# The moving-target obstruction after reading duration modulo a clock

At fixed target, the whole-lattice negative-binomial product is already Plasma's [Joint law of duration and mark](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/odd_first_visits.tex#L731-L858), not a new result of the [previous modulus note](https://github.com/eliottcassidy2000/each-problem/commit/740744a0256f5734f035eb1f982a15e1d669bea3). The new fixed-target conclusion there is the sharp small/critical/large modulus transition. Here we give the exact uniform-in-target error for any fixed modulus, and show that moduli growing arbitrarily slowly already retain the source's full uniform error. This is conditional on the pinned source comparison, not a proof that escaping components exist.

## Named time offset

Use the source's chosen odd ray z_(C,i) on each escaping component C, its level L(x), terminal product D_inf(x), and level measures V_(C,j) of mass a_(C,j). Let A_C(m) be the shortcut time from z_(C,0) to z_(C,m). For each odd x in C define
```
u_C(x) = t_(z_(C,m))(x) − A_C(m)
```
using any sufficiently late m. This is a signed integer well defined by additivity of first-visit times along the ray. Once x joins the ray and visits z_(C,m), the same equality holds even if that chosen m is earlier than the one defining u_C(x).

For modulus M>=1 let V_(C,j,r)^M be the submeasure of V_(C,j) on sources with u_C(x)=r mod M. Denote by eta_(n,y,r)^M the source's depth-n reciprocal mark law restricted to first shortcut duration r mod M, and by q_n^M(r) the fair negative-binomial kernel folded onto residues. Set
```
R_n^M(y) = sum_(r mod M) ||eta_(n,y,r)^M − kappa q_n^M(r) mu_y||_I ,
```
with the source interval norm including singleton, open, and closed tests.

## Exact fixed-modulus uniform error

For fixed M,
```
lim_(n→infty) sup_(odd y) R_n^M(y)
 = sup_(escaping C,j) sum_(r mod M) ||V_(C,j,r)^M − (kappa/M) sigma_C||_I .
```
As throughout the source the right side is zero if there is no escaping component. The corresponding scalar mass-only identity follows by replacing interval norms everywhere by the absolute value of total mass.

Proof. For a ray target y=z_(C,m), set j=m−n. Rotate the residue labels by −A_C(m), and dilate the mark by zeta_y=D_inf(y) exactly as in Plasma. The resulting r-th measure is a submeasure of V_(C,j,r)^M, by the same first-visit inclusion on each named source and the time offset identity. Its omitted mass summed over residues is exactly a_(C,j)−F_n(y). The target comparison theorem makes this o(1) uniformly as y→infty, independently of n. The dilated limiting target measure differs from sigma_C in total variation by d_C−d(y), also uniformly small. Both arguments work even if the underlying laws are discrete and near an interval endpoint, since they use a submeasure and a common dilation. Off the chosen rays the source gives F_n(y)+kappa d(y)=o(1) uniformly at large y.

For fixed M the distribution q_n^M approaches the uniform measure in total variation (e.g. Fourier transform of a geometric waiting time has modulus strictly below one at all nontrivial M-th roots of unity). This is unaffected by the rotation by −A_C(m). Thus the large-target error differs from the corresponding expression on a level by o(1), using the reverse triangle inequality for the sum of interval norms. The finitely many smaller targets have error tending to zero by Plasma's whole-lattice theorem and projection. This proves the upper bound. For each fixed pair (C,j), take y=z_(C,n+j) as n grows; it eventually exists, tends to infinity, and gives that pair's expression, proving the lower bound. M=1 yields exactly the source odd-depth error formula. For example, the fixed-M error need not use the entire duration total variation; it measures the actual offset-residue deck of each level, not a random reweighting of the mark.

## Any unbounded modulus preserves the full moving-target obstruction

If M=M_n→infty, with no rate restriction, then
```
lim_(n→infty) sup_(odd y) R_n^(M_n)(y)
 = sup_(escaping C,j) (a_(C,j)+kappa d_C).
```
Projection can't increase the whole-duration interval sum, so the upper bound is Plasma's whole-lattice theorem. For the lower bound take y=z_(C,n+j) and keep finitely many sources representing all but epsilon of a_(C,j). Their shortcut durations now occupy at most that fixed number of residues, independently of n. For the fair kernel, max_r q_n^M(r)<=1/M+O(n^(-1/2)): over disjoint consecutive M-blocks, compare the chosen slot's mass to the block average, and bound the sum of block ranges by the total variation of the unimodal mass function, 2 max_t q_n(t). Hence the reference mass in these finitely many residues tends to zero even if M_n is much smaller than sqrt(n). Test on the whole mark line, with positive sign on those residues and negative elsewhere, exactly as in the source full-duration lower bound. Since F_n(y)→a_(C,j) and d(y)→d_C, this gives a_(C,j)+kappa d_C−2epsilon. Then let epsilon tend to zero and take the supremum. Thus even a modulus at which *fixed-target* durations are equidistributed is sufficient to retain the *moving-target* obstruction, provided the modulus itself tends to infinity.

Archive parallels: [primitive first-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) separates the named first-return atom from a tail; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keep source-specific contributions before summing; [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) illustrates why a family of fixed readouts and an increasing family need not expose the same obstruction. This aligns with the distinct [marked Gaussian under a physical cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d) while leaving its suffix-time moment issue untouched.
