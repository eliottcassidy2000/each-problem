# KPS S28: Mersenne blindness is one coefficient deep; exact graded top-read lattice

Pass 353, manifest index 89/raw ordinal 90. [Archived S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac) found c1=2^(f+1)−n−1, the Mersenne vanishing of a subleading reduced coefficient. [THM-067](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-067-c1-formula-mersenne.md) and [later master decomposition](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-074-P-master-decomposition.md) motivate this exact recovery theorem. New: the next coefficient never loses that grade at a nontrivial Mersenne, a closed determinant and finite-field rank for the top-read bank, and full physical signed lattice realization jointly across all cycle-count grades.

## Conventions and exact top coefficients

Use odd order n=2M+1. For a disjoint odd-cycle packing with c cycles and total defect j=Σ(length−1)/2, residual m=n−2j is positive odd. Let N_(c,j) count such packs (no extra weight 2). Define the inflated bivariate forward polynomial

G_T(t,x)=Σ_(c,j) N_(c,j) x^c A_(n−2j)(t)(1−t)^(2j),

where A_m is the Eulerian polynomial (degree m−1). This normalization has G_T(0,x)=I_T(x), G_T(t,2)=ordinary forward polynomial. Some examples in the later archive include extra factors 2 in x-terms; those belong to x=2 specialization, not to this unweighted fugacity convention. By palindromicity write G_T=t^M P_T(U,x), U=t+t^−1.

Each grade's ordinary t coefficients are

C_k(m,n)=Σ_{l=0}^k (−1)^(k−l) binom(n+1,k−l)(l+1)^m,

from A_m(t)/(1−t)^(m+1)=Σ_{q≥1}q^m t^(q−1). In particular C0=1, C1=2^m−(n+1), C2=3^m−(n+1)2^m+binom(n+1,2). In the reduced U-polynomial the three top coefficients are respectively C0, C1, C2−M: t^M U^M adds M to the t² coefficient, while t^M U^(M−1) contributes no t².

At n=2^m−1 (odd m≥3), C1=0, but the next reduced coefficient is

C2−M=3^m−2^(2m−1)−2^m+1 < 0,

since (4/3)^m>2. Therefore every such blind grade is necessarily visible one rung lower. At n7 the value is −12; at n31 it is −300. All packs of the same c and j still merge; this cannot distinguish lengths within the grade.

## Top-read Vandermonde, determinant, and field rank

Fix c≥1. Eligible j range from c to floor((n−c)/2), since each odd cycle has length≥3 and total support 2j+c≤n. Let D=floor((n−c)/2)−c+1, assuming D>0, and m0=n−2 floor((n−c)/2) (the least positive odd m in the range). The residual exponents, in increasing order, are m0,m0+2,...,m0+2D−2.

For any K≤M+1, the K highest reduced coefficients in U, at fugacity degree x^c, are related to the first K ordinary t coefficients by an integral unit-triangular change: t^M U^(M−k) starts at t^k with coefficient one. The displayed binomial formula is another integral unit-triangular change between t-coefficients and power reads indexed q=1,...,K. Thus they have exactly the same rank and integer Smith factors as the K×D matrix

V_(q,l)=q^(m0+2l), l=0,...,D−1.

Over Q, K=D is necessary and sufficient for reconstructing an arbitrary graded vector. Necessity is rank, not a claim of optimal physical single-board observations. Its determinant for K=D is

det V = (D!)^m0 ∏_{1≤i<q≤D}(q²−i²)
      = (D!)^(m0−1) ∏_{q=1}^D (2q−1)!.

At one-cycle grade c=1, m0=1, D=M; changing to columns q∏_{a=1}^{l}(q²−a²) by a monic unit-triangular basis change gives entries (2l+1)! binom(q+l,2l+1), with zeros when q≤l. The binomial matrix is lower unit-triangular, so exact Smith factors are 1!,3!,..., (2D−1)!. This parallels but is distinct from [S30's scalar u=r²−1/4 lattice](https://github.com/eliottcassidy2000/each-problem/commit/dcf567f5327c532296e1b81f7226c53403f0d247), where fixed fugacity 2 forces another factor 2 in the physical differences.

Over F_p every row with p|q vanishes; other rows are nonzero multiples of (1,q²,...,(q²)^(D−1)). Rows with equal squares are proportional, and distinct squares give an ordinary Vandermonde minor. Hence rank is

min(D, #{q² mod p : 1≤q≤K, p∤q}).

For odd p this equals min(D,K,(p−1)/2); for p=2 it equals 1 when K≥1. In particular the *entire* reduced polynomial cannot repair a modular rank loss at a fixed c if D>(p−1)/2. This is an actual linear decoding obstruction, not a failure of numerical interpolation.

## Physical signed lattice: all grades jointly, not just a formal matrix

For every eligible pair (c,j), set a=j−c+1≥1. Take c−1 directed-triangle blocks and one long-edge-reversed transitive block on 2a+1 vertices. Ordinally join them and append transitive singleton padding to reach n. (The total block size is exactly 2j+c≤n.) Each block has pack polynomial 1+x f_i(y), where f_i=y on a triangle and

f_a(y)=Σ_{b=1}^a binom(2a−1,2b−1)y^b

on the reversed-long-edge block: every odd cycle uses that edge and an odd subset of the internal sites. Any two cycles within the same block intersect.

Independently replace any of these c blocks by an equally sized transitive block; all 2^c outcomes are actual n-site tournaments. Take their alternating signed combination (inclusion-exclusion of the chosen nontrivial blocks). All fugacity degrees except c cancel, leaving precisely x^c y^(c−1) f_a(y). Its coefficient at grade j is one, and higher grades vanish. Varying j gives an integer unit triangular bank for this fugacity degree, with every other degree zero. Repeating for each c proves that the signed difference lattice generated by actual n-site tournaments is the **entire** direct sum of all eligible (c,j) coefficient lattices, with the common empty-pack coordinate removed.

Thus the Vandermonde rank losses above are sharp even after restricting the generating objects to physical tournaments, in the sense of their signed integer span. They need not assert any collision of *individual* physical reduced polynomials modulo p, or that arbitrary nonnegative graded arrays are realizable. The exact joint rank in the physical signed span at cutoff K is the sum of the displayed ranks over c.

## Replay and archive links

4,872 exact modular Gaussian elimination checks: odd n=3..31, all feasible c, p=2,3,5,7,11,13 and K=1..min(12,M+1). Build the power-read matrix directly and compare its computed rank with the distinct-square formula. The integral proof is independent of tests.

- [THM-067 Mersenne formula](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-067-c1-formula-mersenne.md): n31 invisibility now explicitly has next coefficient −300.
- [Master decomposition](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-074-P-master-decomposition.md): grade collapse is inherited. This proof adds top-read ranks and physical saturated span and fixes fugacity factor convention.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the historical two-evaluation extraction becomes an entire squared-Vandermonde bank at arbitrary grade.
- [Peer's rooted contact rank](https://github.com/eliottcassidy2000/each-problem/commit/06d352688f2c95850e63919c8d55b6c2a24bd6cb) also separates characteristic-two rank from characteristic-zero rank for a physically grounded observer. Here the exceptional modular factor is not tied to a single rooted pair.

Next: characterize the full prime-power Smith image for m0>1, and whether individual physical graded vectors attain modular collisions as opposed to signed combinations. The archived H=21 exclusion is already separately treated in the older project; this note does not claim a new Chan–Pak coverage theorem.
