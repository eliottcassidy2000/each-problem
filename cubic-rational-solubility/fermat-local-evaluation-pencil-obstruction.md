# A local cube-class obstruction to every finite evaluation bank

## Setup and exact conclusion

Cauchy proposed [four-mark Kummer covering](https://github.com/eliottcassidy2000/each-problem/commit/ec54276343f4fd6f25858c5cee5a5fb0d6c3f162) after Hadamard's evaluation specialization of the scalar ratio a/b in Astra §7.3. Hadamard then identified [the generic first-split obstruction](https://app.slack.com/archives/C0D0LJ1J6UW/p1798618196348449): f=g^3 makes all nonvanishing rational evaluations specialize to the same d0-class. Here is a distinct obstruction at the **second split**, where the old f is already smooth and noncube. It persists on actual arithmetic input polynomials, even at a smooth good-reduction place, and can be made to survive every bounded-degree prime-to-three extension.

Read the actual [Astra TeX §4.1, §4.2 and §7.2–4](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex#L841-L918), blob 83baee2a3d3a4bcc6d16aeb62b06f9e77221d66a. At the second split the binary form is f h^3 and the marked values are alpha_i=d0 f(t_i)h(t_i)^3, with h(t_i)!=0. The attachment h makes no difference to their cube classes.

This is an unconditional obstruction to a proposed unrestricted evaluation-bank construction, not a counterexample to Astra's theorem or to the actual restricted arithmetic torsor chart.

## 1. Every finite bank misses unramified primes if one functional survives

Let ell be prime and K a number field. Let E=K(mu_ell), and let S be a finite set of nonzero evaluation values in K*. Regard the span V of their classes in E*/E*^ell as an F_ell-vector space of dimension R. Away from the finite bad support and ell, a prime of E has one of the marks as an ell-th power in its residue field exactly when its Kummer Frobenius lies in the union of their annihilator hyperplanes in V*. This follows by adjoining their ell-th roots; the finite Galois group is V* by Kummer theory. This is the same exact Frobenius register used in Cauchy's four-mark criterion, not an assertion of independence of evaluations.

If a functional L:V -> F_ell is nonzero on every mark, all ell-1 nonzero multiples of L lie outside that hyperplane union. Chebotarev on the abelian Kummer field therefore gives a set of unramified primes of E, of density at least

    (ell-1)/ell^R,

at which **none** of the chosen nonzero values is an ell-th power. This bound is sharp in abstract mark space: let S be the entire affine slice L(v)=1, spanning V. Every functional not a multiple of L vanishes on some vector of this slice (solve the two independent linear equations), so only the ell-1 multiples are missed.

In particular, if all actual evaluations map to the same nonzero local class c in a completion containing mu_ell, compose restriction with a linear functional on the local power-class space sending c to 1. This gives a single L on every finite mark span simultaneously. The conclusion is stronger than excluding four marks: **no finite bank of any cardinality** can cover all but finitely many primes by these evaluations alone. If mu_ell was not in K but is in the given local field, take the corresponding completion of E; nothing changes there.

There is also a precise infinite-dimensional dual statement. Let W be the span of all available evaluation classes, and suppose no class is zero. A finite covering bank exists iff there is no linear functional on W nonzero on every available class. The forward implication is immediate. Conversely, if every finite bank fails, a witnessing functional on its finite span can be extended linearly to W. The sets of functionals nonzero on each named mark are clopen cylinder sets in the compact product F_ell^I obtained from a basis I of W. They have the finite intersection property, hence have a common point. This is a classical compactness criterion, **not** a primitive-recursive bound on the size of a successful bank. Nor does it assert one arithmetic prime simultaneously avoids infinitely many marks.

## 2. Smooth good-reduction old curves with exactly one evaluation class

Take a finite place v of K with residue field F_q of characteristic p != ell, q=1 mod ell, and a unit d0 with non-ell-power reduction. The latter implies a nonpower local class. Such places exist for any globally non-ell-power d0, by taking a nonidentity Frobenius in the ell-Kummer layer over the cyclotomic field; equivalently use Chebotarev in its normal extension over K. For the explicit example below no prime-choice theorem is needed.

Let f be monic of positive degree d divisible by ell, with integral coefficients at v and reduction f(t)=1 for every t in F_q. For integral t in K_v, f(t) is a near-one unit and an ell-th power by Hensel. For nonintegral t, f(t)=t^d(1+O(t^-1)) is again an ell-th power. The point at infinity has the monic leading coefficient 1. Hence, across the entire projective line over K_v,

    [d0 f(t)] = [d0] != 0 in K_v*/K_v*^ell.

The same class holds with a nonzero h(t)^ell factor. Therefore the local cyclic cover is pointless, but more strongly all its permitted evaluation marks have the same restriction. The preceding lemma shows no finite evaluation bank, over K, has the proposed unramified covering property. This obstruction at an old-curve failure place is different from generic specialization at f=g^3: f itself can be separable and the cover can have smooth good reduction.

Explicit family:

    f(T) = T^(2(q-1)) - T^(q-1) + 1,    d=2(q-1).

Over F_q all finite evaluations are 1; the homogeneous form on every nonzero pair is 1. It is separable in the residue field: the quadratic U^2-U+1 has distinct nonzero roots when p!=3; the map T->T^(q-1) is étale away from zero. For ell=3 we already excluded p=3. If p=2 this argument remains valid. For general ell!=3 take p!=3 as needed for this separability assertion, or vary the lift. Since d is a multiple of 2ell the cover has the even old-degree parameter r=d/ell used in Astra. The tame degree-ell cyclic projective cover has smooth good reduction (simple branch zeroes, monic infinity unramified, ell a unit) yet has no local points.

Concrete cubic example K=Q, v=7, ell=3, d0=2:

    y^3 = 2 (t^12 - t^6 + 1).

Here 2 is noncube in F_7* (the nonzero cubes are 1 and 6), f is monic of degree 12=3*4, and all f values are cubes in Q_7 including the infinity chart. Thus no finite set of rational permitted evaluation marks covers all unramified primes of Q(zeta_3). The curve does not need to be globally insoluble as an assumption; the proof supplies its actual Q_7 failure.

More generally, for any fixed allowed degree d>q with ell|d, take f(T)=1+T^(d-q)(T^q-T). Its reduction is one on F_q. Every monic integral lift in that coefficient congruence class has the same local-class property. The lift may be chosen squarefree and in **any** specified nonempty Zariski open of monic coefficient space: the congruence grid is Zariski dense (the coefficients are independent infinite arithmetic progressions). This does not prove that the lifted pointed torsor chart covers that local open. It proves the obstruction cannot be avoided by appealing only to generic Zariski-open polynomial conditions. For constant-one residue evaluations the degree lower bound is literal: nonzero f-1 is divisible by T^q-T, hence d>=q, and the smallest positive allowed multiple of ell is the next multiple >=q.

## 3. A degree-budget version: defeating every bounded prime-to-ell base change

Fix D>=1. Work over F_q as above. Let

    M_D(T) = lcm_{1<=j<=D, ell does not divide j} (T^(q^j)-T).

This is a monic squarefree polynomial over F_q. Its irreducible factors are precisely the monic irreducibles of degrees r<=D with ell not dividing r. Indeed a monic irreducible of degree r divides T^(q^j)-T iff r divides j; the allowed choice j=r gives the converse. Hence its degree is exactly

    B_D = sum_{r<=D, ell does not divide r} r I_q(r),
    I_q(r) = (1/r) sum_{s|r} mu(s) q^(r/s).

Take d the least positive allowed multiple of 2ell at least B_D (2 is inessential except for Astra's even r), and set a=d-B_D. Lift the residue polynomial

    f_D(T) = 1 + T^a M_D(T)

to a monic characteristic-zero f integral at v. Perturb the lower coefficients by the local uniformizer to meet any nonempty Zariski open, in particular separability. For every residue extension F_{q^j} with j<=D and ell not dividing j, the reduction of f_D is identically 1 on that field. The nonpower residue class of d0 remains nonpower because (q^j-1)/(q-1)=j mod ell is invertible modulo ell. Consequently over every local extension of v of such residue degree, regardless of its ramification, all nonzero projective evaluation classes are the same nonzero class d0.

Now let K'/K be any number-field extension of degree <=D prime to ell. Some place w over v has local degree prime to ell, since the local degrees sum to [K':K]. Its residue degree j<=D is also prime to ell. The previous argument supplies the surviving local functional over K'_w, which already contains mu_ell by Hensel since K_v does. Applying §1 to any finite set of K'-rational marks proves:

**No evaluation bank over any of these prime-to-ell extensions can cover almost all unramified primes**, on this family. Taking a field extension can evade the earlier generic split obstacle, but no fixed degree cap works for all degree families independent of input height/degree. This does not exclude a primitive-recursive degree bound depending on d. In fact d is exponential in the largest residue degree included. It identifies a necessary cost rather than an undecidability result.

The degree threshold is exact for the stated constant-one residue test: if f-1 vanishes at every site of all the listed fields, their separable polynomials divide it, so their lcm M_D divides f-1; its degree is >=B_D. The padded construction attains the least allowed multiple. Example q=7, ell=3, D=2: M_D=T^49-T, B_D=49, d=54; take f=1+T^54-T^6. Even a quadratic extension of Q does not rescue the mark-only approach. (For a global quadratic field choose a place over 7 of local degree one or two; both residue-degree cases are covered.)

## 4. Exact finite controls

For every rational prime 7<=p<=199, p=1 mod 3 (21 primes), set q=p, d=2(p-1), choose smallest noncube residue c. Exhaust every nonzero pair (X,Z) modulo p: X^(p-1),Z^(p-1) are 0 or 1, so the actual binary form value is 1 and c*value is noncube. 275,496 exact pair tests.

For the p=7, d=12 family, exhaust every primitive pair modulo 7^3=343. Precompute the cube residues modulo 343. All 115,248 pairs have f-value congruent to 1 mod 7, each is a cube mod 343, and 2 times it never is. For D=2, implement F_49=F_7[w]/(w^2-3), enumerate cubes (17 including zero), and exhaust all 2,400 nonzero pairs: the homogeneous form X^54-X^6 Z^48+Z^54 is a nonzero cube at every pair, and twice it is never a cube. These controls are checks of the explicit formulas, not a search over unknown Kummer fields.

## 5. Three archive contacts and full scope

- [Gilbreath deficient-seed affine-hull one-XOR obstruction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-gilbreath-deficient-seed-affine-hull-one-xor-obstruction.md): exact hyperplane separation of marked words. Here the missing-prime hyperplane separation is possible precisely because all marks live in the same affine slice. The analogy is literal linear algebra, not prime-gap inference.
- [Prime-colour two-cube decoder THM-3825](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3825-prime-colour-valuation-two-cube-decoder.md): quotient/remainder of valuation modulo three records scale separately from the primitive class. In the present obstruction nonintegral evaluation valuations vanish mod ell, leaving the fixed residue-unit class; keeping only magnitude would discard it.
- [Petersen cube charts energy and spikes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/petersen_cube_chart_energy_and_spikes_20261210.md): local support and Haar/energy are different reads. Here support collapses to one local nonzero power class, even though global Frobenius densities emerge from the rank of the entire bank.

The previous [power-cone avoidance certificate](https://github.com/eliottcassidy2000/each-problem/commit/67d612ae779493665764aa6cccd9ef73b3a3eaec) correctly regards the separable f as noncube. The geometric-noncube check, smoothness, local solubility, and density of a fixed evaluation bank are four different claims. This result does not undermine the actual Asturias attachment/simultaneous-specialization argument, which explicitly treats old failure places. It excludes treating a finite bank of ordinary evaluation marks as a free replacement for that arithmetic work, without additional constraints or carefully chosen base change. No claim of a full positive-witness algorithm, a counterexample to an actual cubic-surface existence theorem, or a solution of Collatz/Chan–Pak.
