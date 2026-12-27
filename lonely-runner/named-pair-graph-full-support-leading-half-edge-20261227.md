# Exact full-support resonance certificates on a named pair graph

Extends the [full-support live-resonance count](https://github.com/eliottcassidy2000/each-problem/commit/eb5bec510412414ea61a6c92b6e1e75c2e2c2f93) to an arbitrary named graph of permitted primitive pair relations. Unlike a census of the whole modular kernel, this decides whether a smaller chosen pair bank itself supplies a live vector. It also refines the [weighted forest Smith law](https://github.com/eliottcassidy2000/each-problem/commit/cd847ce7f5f296b2d861ca4657ce8785f1b4c7da) by retaining leading nonzero-coordinate information instead of just invariant factors.

Let v_i positive integer speeds; G any graph on their names. For edge ij let L_e=lcm(v_i,v_j) and primitive relation column p_e=(L_e/v_i)e_i-(L_e/v_j)e_j. Every integer combination is an actual integral resonance sum v_i k_i=0. A live vector mod m has k_i !=0 mod m for every i. We give a constructive necessary and sufficient criterion for the image of the pair bank modulo every m>=2.

For each p^a||m write a_i=v_p(v_i), u_i=v_i/p^a_i. Let
t_i=min(a, min_{ij in G}(max(a_i,a_j)-a_i)),
where empty min is a. Call vertex i *active at p* if t_i<a; otherwise its coordinate is identically zero mod p^a. Construct its leading graph:
- For each edge, mark endpoint i if active and max(a_i,a_j)-a_i=t_i. Likewise j.
- If both endpoints marked, retain the edge in the leading graph. If exactly one marked, retain a half-edge rooted at that endpoint. Ignore unmarked edges.
- Consider components of the two-ended graph on all active vertices, including isolated sites. A component is rooted if it has any half-edge.

At every odd prime, **all active vertices can be made simultaneously nonzero**. At p=2 the only obstruction is an unrooted odd-size component all of whose vertices have t_i=a-1. Call these rigid odd components. On each, at least one vertex must have coordinate zero at 2^a, and ANY chosen one may be the only zero. Every other active coordinate can simultaneously be nonzero.

Hence for a general modulus m, a live vector in the chosen pair bank exists iff:
1. Every vertex is active for at least one prime power of m.
2. For every rigid odd component at p=2, some vertex in it is active at an odd prime dividing m.
The second condition is vacuous for m odd. CRT combines the actual edge coefficients, so the resulting vector is represented by integer combinations of precisely the given pair relations. No other edge is needed. This decides support, not the sign of Fourier debt.

## Proof
Multiply the i-th output coordinate by unit u_i and divide by p^t_i for active rows, then reduce mod p. This is well-defined. The reduced column at marked endpoint i has common edge scalar L_e/p^max(a_i,a_j) mod p, with opposite signs at the two ends. Thus after scaling columns the leading map is exactly an incidence matrix with half-edges. The image on an unrooted component is the sum-zero hyperplane (span a tree), and on a rooted component it is the full coordinate space (add one half-edge). Each active singleton necessarily has a half-edge by definition of t_i.

For odd p, a sum-zero vector on any component of size >=2 can have all coordinates nonzero: use pairs 1,-1 and, for odd size, one triple 1,1,-2. Full image is trivial. Choose these leading values; all of them lift to nonzero actual coordinates. For p=2, rooted components and unrooted even components can use all ones; an unrooted odd component requires at least one zero leading bit and can choose exactly one at an arbitrary vertex. If it contains a vertex i with t_i<=a-2, choose i as that zero. Lift a leading preimage to full p^a coefficients. If coordinate i has its next bit zero, add 2 times any leading incident edge coefficient, toggling its next bit because that row's coefficient is a unit after division. This preserves all nonzero leading bits. It cannot toggle the next bit of a zero chosen in another leading component: that would require the edge leading at both endpoints, which would join the two components. Thus do this independently in every nonrigid odd component. The rigid ones have no next bit and one literal zero is unavoidable there. Necessity of the composite criterion is now immediate; sufficiency chooses the unavoidable zero in a vertex active at an odd prime and uses CRT across the edge-label spaces.

A special case: if all v_i units mod p, the leading graph is simply G with no half-edges. For p odd, isolated vertices exactly obstruct full support. For modulus 2, every component must be even. For 2^a with a>=2, each nonsingleton component works even at odd size by a next bit patch. For example an odd triangle has no full-support vector modulo2 but does modulo4. This illustrates why a count of kernel dimensions or a Smith histogram cannot by itself certify a nonzero coordinate pattern.

## Exact finite control
4000 deterministic pseudorandom tests with 2..5 vertices, speeds 1..40, at most five edges, modulus 2..13. For each brute force all edge residues (early stop on first live vector), compare to the criterion; all agree. The proof handles arbitrary graph and modulus.

Archive links:
- [Satake phase-forest determinantal divisors](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/satake_phase_forest_determinantal_divisors_and_gcd_of_trees_20261214.md) computes the full image lattice via rooted forest minors. Our outcome is different: existence of one fully nonzero image point, not complete image equality.
- [Unequal seam digit-forest Smith](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euler-unequal-seam-digit-forest-smith.md) identifies unpinned components at each level. Here the first surviving row level t_i can differ by name, so half-edges encode unequal precision.
- [Gilbreath three-mask K4 Smith obstruction](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-gilbreath-holonomy-three-mask-k4-smith-obstruction.md) distinguishes compatibility from an actual global witness. Our next-bit patch is a concrete marked repair with no cross-component damage.
