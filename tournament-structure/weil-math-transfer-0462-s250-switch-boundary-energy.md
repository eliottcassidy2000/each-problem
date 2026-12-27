# Transfer 462 / 5415 (S250): exact switch-boundary energy by component count

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session250_sixteen_20261110 (geometry/SWITCHING_BOUNDARY_RECURRENCE.md, orbits/AFFINE_BURNSIDE_BOUNDARY.md, constructive/PROOF.md, sequences/PROOF.md); S250's boundary support theorem and uniform minimal switch annihilator are inherited. Here we compute the exact normalized spectral energy on each switch-boundary grade, rather than just its possible eigenvalues.

Let T be uniform on labeled n-vertex tournaments, n>=2; let s be a uniform cut switch modulo simultaneous sign reversal. Put kappa(T)=2^(n-1)H(T)/n!. For each even support S, define fhat_T(S) as the switch Fourier coefficient of kappa(T^s). Define E_(n,j) = E_T sum_(|S|=2j) fhat_T(S)^2.

## Exact sector formula
E_(n,0)=1. For j>=1,
E_(n,j) = (2^j/j!) sum_(m>=j, 2m+j<=n) binom(m-1,j-1) (n-2m)_j/(n)_(2m),
where (x)_r is falling factorial. Terms vanish for j>floor(n/3).

Proof: the inherited edge-Walsh cancellation leaves exactly forests of j disjoint simple paths of positive EVEN edge lengths, total e=2m. Each forest contributes +/- 2^j (n-e)!/n! to normalized kappa, by contracting its j blocks and reversing each independently. Its switch character is the 2j named endpoints. Distinct forests are distinct edge monomials and therefore orthogonal on the independent uniformly random tournament signs, even when their endpoint sets agree. The sum of expected squared boundary coefficients counts each forest once. For fixed e,j there are binom(m-1,j-1) ordered compositions of m into j positive integers. Allocate an ordered list of e+j distinct vertices into those path components, divide by 2^j for individual path reversals and by j! for component order. Multiplying by the squared coefficient gives the displayed formula.

Consequently for independent switch-word t steps (uniform vertex star at each step), the normalized covariance averaged over uniform T and s is exactly sum_(j>=0) (1-4j/n)^t E_(n,j). This separates an actual signed packet observable from the unconditional distribution of H. The switch mean of every packet is 1; no hidden constant sector remains.

## Fixed-mode asymptotic and a uniform-in-length tail ratio
Let a_m denote the summand in the formula. For consecutive nonzero terms the exact ratio is
a_(m+1)/a_m = m/(m-j+1) * (n-2m-j)_2/((n-2m)_2)^2
<= j/((n-2m)(n-2m-1)) <= j/((j+2)(j+1)) <1.
The first inequality uses m/(m-j+1)<=j and the second the existence of the next term. For fixed j the first ratio at m=j is O_j(n^-2); all later ratios are bounded by the displayed constant. Thus the longer paths collectively contribute O_j(n^-2) relative to the shortest possible j disjoint two-edge paths. In particular,
E_(n,j)=(2^j/j!) (n-2j)_j/(n)_(2j) [1+O_j(n^-2)]
~ (2^j/j!) n^-j.
This is a fixed-j statement, not a bound summing all j at growing n.

## Independent exact packet check
For n=2,...,6 gauge all arcs at vertex0 to point outward, giving 2^binom(n-1,2) representatives. Independently enumerate every switch and count H by literal endpoint-subset DP; transform the length-2^(n-1) packet vectors with integer Walsh transform. Group by endpoint support, attaching the omitted vertex iff the representative character weight is odd. The sum of squared Walsh values, averaged over packets, is E_(n,j)(n!)^2. Exact results, listed by grade until last nonzero:
n2: 4
n3: 36,12
n4: 576,192
n5: 14400,4560
n6: 518400,144000,5760.
All 33,866 labeled boards checked. (2+8+64+1024+32768=33866.) The proof gives all n.

## Connection ledger
- S250 07-reflections/the-cut-side-is-classical-clebsch-and-the-permutohedron.md: the folded switch orbit and its actual boundary character, not the sixteen unrelated digraph classes.
- THM-259-walsh-degree-formula.md: edge-degree carrier; aggregate only after retaining endpoint sets.
- S249 heat/README.md: two grades (edge length, nonisolated vertex count) yield this third read through j=vertex-count minus edge-count.
- Peer e8ab7d55329d7106b13aaf4460a0037036468fab: relative rotation period is a marked group observable rather than mere class count; here relative switch noise is read before forgetting named forests.
- Scope: averaged spectral energies, not individual packet inverse classification, Hamilton extremality, or Chan–Pak coverage.
