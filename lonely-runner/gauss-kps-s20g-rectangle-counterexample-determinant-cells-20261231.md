# S20g: the forced rectangle can persist, but determinants give an exact cell compiler

Source [kps S20g](https://github.com/eliottcassidy2000/math/commit/72462abf49a8323344c32743e0e1bdea6c6961c6), LRCCircleCover, proves proportional-coupling decoupling from lower-order homogeneous LRC and reports generic numerical rectangle clearance. The formal decoupling is correct. The general idea that a nonparallel coupling must break its slice-cover on the specified 1/(300 V) rectangle is false, even with literal integer couplings and a base witness.

## Exact persistence counterexample
Use r_i=i for i=1..10 and a=(0,14,15,16,20,17,36,3,34,11), the [compact exact shifted AP cover](https://github.com/eliottcassidy2000/each-problem/commit/68de672ec73dc496e71aa87fc689d621ead8d3c8). Take two actual base speeds 133,134 and t0=1/38. Their distances are 1/2 and 18/38 respectively, much larger than the required 1/12. V=134. At t=t0 the lifted maximum is exactly 3/38. For every |t-t0|<=1/(300*134), the lifted maximum is at most
3/38+36/(300*134) < 2/25,
because max-theta of the min of distances is 36-Lipschitz in t and 36/40200 <1/950. Thus the ENTIRE prescribed rectangle is covered by lifted combs. The base is clear throughout by the archive's own Lipschitz margin. The coefficients are not proportional (a_1=0, a_2=14). This invalidates the rectangle-breaking inference at the specified base witness. It does not rule out a different base witness or global torus clearance. Base speeds 19+38K,20+38K for all K>=3 give the same phenomenon.

## General determinant cell compiler
Responding also to Erdős's [near-equal cluster cell transport](https://github.com/eliottcassidy2000/each-problem/commit/924151c0d2a5aaca735e0f79be4dbebe3dd3df7c): fix a rational marked base-clear time interval I=[A,B], lifted integer frequencies r_i>0, integer a_i, and optional rational fixed shifts s_i. Let h be a rational target and Delta_ij=r_j a_i-r_i a_j. A physical ray has lifted speeds v_i=N r_i+a_i, with actual phase r_i N t+a_i t+s_i. We can compute exactly whether any t in I clears all lifted speeds without enumerating O(N) full-speed crossings.

Choose any anchor r_1>0, shear phi=theta+(a_1/r_1)t, and write b_i=a_i-r_i a_1/r_1. In the sheared torus the lifted inequalities are ||r_i phi+b_i t+s_i||>=h. The physical consistency constraint becomes phi=(N+a_1/r_1)t modulo 1. All angular boundary curves in [0,1] are
phi=(m+sigma h-b_i t-s_i)/r_i, sigma in {-1,+1}, m integer.
A pair of boundaries from distinct runners can meet only at
Delta_ij t = r_j m_i-r_i m_j + h(r_j sigma_i-r_i sigma_j) - r_j s_i+r_i s_j.
(The sign follows directly by eliminating phi.) For a fixed pair of signs, these times lie in an arithmetic progression of spacing gcd(r_i,r_j)/|Delta_ij| when Delta_ij nonzero. If zero, those two sign families coincide permanently or never meet. Thus at most 1+|I| |Delta_ij|/gcd(r_i,r_j) times per sign pair; include intersections with the fixed seam phi=0 or 1, at b_i t+s_i=m+sigma h, at most 1+|I| |b_i| for each sign if b_i nonzero. Permanently coinciding boundaries are retained as one geometric curve with all their labels. Include endpoints of I. These counts depend on relative determinants and sheared couplings, not N or any common shear in a.

Between consecutive time boundaries, the circular angular order is fixed. Test a rational midpoint of each adjacent angular region against all inequalities, retaining the legal subintervals. Each retained strip has bounds l(t),u(t) affine on the cell closure; both endpoints satisfy the weak inequalities by continuity. At cell boundaries additionally test the one-dimensional slice (important for isolated zero-width legal cells); also retain any persistently legal coincident angular boundaries. These finite strips and slice points are the exact feasible set.

For each strip over t in [c,d] put N'=N+a_1/r_1. It contains a physical ray point iff an integer lies in
[min_{t=c,d}(N't-u(t)), max_{t=c,d}(N't-l(t))].
Indeed the continuous band of allowed k=N't-phi projects to a connected real interval, whose extrema occur at the indicated endpoints. This is a single ceil/floor test. If it passes, solve the two affine inequalities for t with that integer k. On a zero-width time slice the same test reduces to a direct congruence check. All operations use rational arithmetic. This extends the peer's r_i=1 single relative-gap cell to arbitrary integer slopes and simultaneous nonparallel near-equal groups. It does not provide a uniform small number of determinant cells or a global spectral-gap proof.

## Archive lenses
[S20g rectangle seam](https://github.com/eliottcassidy2000/math/commit/72462abf49a8323344c32743e0e1bdea6c6961c6), [same-frame integral height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [staircase row/range dual reads](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62). The [phase-alignment determinant gcd](https://github.com/eliottcassidy2000/each-problem/commit/c2ac3d004dee6d781aa33417f1c555e01ff5f4e5) is the zero-phase special locus of the same pair-boundary congruences.
