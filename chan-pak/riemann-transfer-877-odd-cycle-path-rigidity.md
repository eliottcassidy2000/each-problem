# Transfer 877 — mac-mini S129: path-shaped odd-cycle overlap is exhausted

Source: [mac-mini S129](https://github.com/eliottcassidy2000/math/commit/b71dd99aa1008168aa26b34c419cb20d0434a004), particularly THM-1425 and its open HYP-8280, plus THM-1420. Three conclusions: exact all-order realization of the path/forest overlap graphs, the Jacobsthal clock at every modulus, and the affine orbit quotient for an arbitrary relabeling group.

## 1. Which paths are actual odd-cycle overlap graphs?

Let Omega(T) have one vertex per directed simple odd cycle (not only per support), adjacent iff the cycles share a site.

**Theorem.** The following are equivalent: Omega is a forest; Omega is triangle-free; Omega is K4-free; all strong components of T have order at most four. In that case Omega is a disjoint union of isolated vertices and isolated edges. Thus the entire overlap graph is a path P_m only at m=0,1,2. The corresponding heights are exactly 1,3,5. The formula H=J(m+1) remains correct for a path, but no longer suggests arbitrarily high path-shaped realizations.

Proof. Every directed cycle lies in a strong component. A strong tournament of size at least five has a directed 5-cycle, hence an induced strong five-site card. For completeness, start with a directed triangle (a tournament with no triangle is transitive). Grow a k-cycle by one: insert a mixed outside vertex at a consecutive transition from an in-neighbor to an out-neighbor of that vertex. If no outside vertex is mixed, the dominated outside shore must have an edge to the dominating outside shore, by strong connectivity (both shores nonempty). Close through these two vertices and any consecutive k-1 vertices of the old cycle. Repeat to length five. This is the same elementary pancyclic argument in [Ramanujan's active-size result](https://github.com/eliottcassidy2000/each-problem/commit/464d0520fadb1abd6b7d44a09690def806364430).

On the five-site card every outdegree lies between 1 and 3, with sum 10. The number of transitive triples is sum binom(degree,2), at most 7: move mass toward the endpoints of the interval, obtaining 1,1,2,3,3. There are thus at least three directed triangles and the 5-cycle. All four meet pairwise, giving an actual K4 in Omega(T). Conversely the only possible strong components of order<=4 are the singleton, directed triangle, and strong four-tournament. In a strong four-tournament the score list is 1,1,2,2; there are exactly two directed triangles, which intersect. The orientation is unique up to isomorphism: take a triangle and a fourth site with mixed contacts, with total scores as stated (the two contact types are converse and give isomorphic boards). Or use the two degree-one and two degree-two sites: the internal arcs order each pair and their cross degrees determine the 2x2 contact matrix. Therefore the overlap graph is K2 on that component. Different components have disjoint support. This proves all equivalences.

## 2. Exact enumeration and literal Fibonacci bridge

Every tournament's SCCs are totally ordered by their intercomponent arcs. For the forest-overlap family, each component is one of the three blocks of sizes 1,3,4, with heights 1,3,5. Hence if there are a triangle components and b four-site components, H=3^a 5^b by the ordered join product (also follows from OCF). The ordinary generating function for unlabeled tournaments in this family is

    1/(1-x-u*x^3-v*x^4),

where u and v mark a and b. For labeled tournaments the exponential generating function is

    1/(1-x-u*x^3/3-v*x^4).

The triangle's automorphism group has size 3, the strong four's automorphism group is trivial because its two score classes each have size two and no automorphism can exchange the endpoints of an arc. Thus for c=n-3a-4b>=0, the unlabeled count with these exact heights' two exponents is (a+b+c)!/(a!b!c!), and the labeled count is n! times that divided by 3^a. The exponents are determined by H within the family.

At u=v=1, the unlabeled denominator factors **(1-x-x^2)(1+x^2)**, giving the literal Fibonacci convolution sum_{j=0..floor(n/2)} (-1)^j F_{n-2j+1}. This replaces the unrealizable arbitrary path inside the overlap graph with a genuine all-order Fibonacci-related count of tournament classes.

For the single connected path P1, there are n-2 unlabeled boards and n!(n-2)/3 labeled (n>=3). For P2 there are n-3 unlabeled boards and n!(n-3) labeled (n>=4). For P0 the transitive board gives one class and n! labels. No larger P_m occurs.

Exact full labeled census from direct directed odd-cycle enumeration, checking pairwise intersection K3/K4 (33,867 boards through n=6):

| n | P0 | P1 | P2 | K3-free = K4-free |
|---:|---:|---:|---:|---:|
| 1 | 1 | 0 | 0 | 1 |
| 2 | 2 | 0 | 0 | 2 |
| 3 | 6 | 2 | 0 | 8 |
| 4 | 24 | 16 | 24 | 64 |
| 5 | 120 | 120 | 240 | 480 |
| 6 | 720 | 960 | 2160 | 3920 |

For example, the n=6 remainder 80 consists of two triangle blocks. Counts are obtained by enumerating every cycle once with its least site first, then testing if any 3 or 4 cycles pairwise meet. The classification is not merely an enumeration.

## 3. Exact Jacobsthal period, including the 3-adic defect

The archived path identity has the correct indexing J_{m+1}=(2^{m+1}-(-1)^{m+1})/3. Let modulus q=2^a h, h odd. For the sequence J_0=0,J_1=1,J_{k+2}=J_{k+1}+2J_k, the minimal preperiod is a and the eventual period is

    ord_(3h)(2)             if h>1;
    2                       if h=1,a>=2;
    1                       if h=1,a<=1.

Proof for h>1: if p is any eventual period, multiply J_{k+p}-J_k by 3 and evaluate on consecutive k. The differences being zero mod 3h imply h divides both 2^p-1 and (-1)^p-1 by adding/subtracting with factors 2 and -1. Since h>1 is odd, p is even. Substitution into the difference now gives 3h | 2^p-1. Conversely this condition is sufficient (and gives even p automatically). For the 2^a factor, the even p difference has valuation exactly k, since 2^p-1 is odd and the denominator 3 is a unit. Thus the earliest repeat tail is k=a. If h=1, for k>=a the sequence is just -(-1)^k/3 modulo 2^a, so the eventual period is 2 for a>=2 and 1 for a=1 or 0. At a>=2 any eventual period is even and v2 of the difference is k, while mod 2 the initial J0=0 precedes the constant odd tail. This covers all moduli.

In particular the 60 at 1001 is exact (order mod 3003 is 60); the "ord_q(2)" explanation needs the extra factor 3. At q=3 the period is 6, not 2, and q=9 has 18, not 6. Independently checked all q=1..1000 by iterating the state pair (J_k,J_{k+1}) until it repeats. This extends [S87's odd-modulus matrix order and exceptional Jordan block](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26).

## 4. Every affine-linear relabeling quotient

For any group G<=S_n on named vertices, write X=F2^{E(K_n)} in a fixed increasing order. The action is affine gx=P_g x+c_g, where c_g flags an oriented edge's reversed endpoint order under transport. Let Gamma_G be the span of all gx-x for all g and x. Its cosets are the finest cosets common to whole G-orbits; the maximal vector space of translation-quotient invariants is X/Gamma_G.

If E splits into r G-edge orbits O_i, let eps_i(g) be the parity of the number of reversed ordered edges in O_i under g. Then

    X/Gamma_G = F2^r / span{eps(g):g in G}.

Indeed span of (P_g-I)X identifies exactly all basis vectors inside each edge orbit, leaving the r orbit-sums. Taking x=0 gives c_g; subtracting c_g from each affine difference gives (P_g-I)x. Hence nothing else is lost. Each eps_i is a homomorphism to F2 since c is a cocycle and the orbit sum is invariant under permutations.

There is a direct signed-cycle read: eps_i(g) is the parity of the number of even-length vertex cycles of g whose antipodal pairs lie in O_i. Follow each g-orbit on unordered edges. The product of all order-sorting signs around its orbit is negative precisely when the terminal stabilizer swaps its two endpoints. For pairs from different vertex cycles this is impossible; for pairs from the same cycle it occurs precisely at antipodal separation in an even cycle. Each even vertex cycle contributes one such edge orbit. Thus the claimed parity follows. This is the arity-two analogue of [Nemenyi's alternating triple orientation test](https://github.com/eliottcassidy2000/each-problem/commit/ed8e9a37a599ef85c472a3bc75572cf101592446), but the question here is invariant quotients, not fixed-point existence.

For S_n (n>=2), one edge orbit and a transposition kill it. For A_n (n>=3), one edge orbit with all eps zero: exactly one parity coordinate survives. Every tournament automorphism has odd order (an involution reverses some edge), so Aut(T)<=A_n and each S_n orbit splits into two A_n orbits as archived. For the cyclic rotation group on n sites, the edge orbits are the circular distances. Odd n retains (n-1)/2 independent bits, while even n kills only the antipodal orbit, retaining n/2-1. More generally for any subgroup, the r-orbit homomorphism image suffices; orientation freedom and affine-linear invariant rank are not the same count.

## Archive connections and boundaries

- [S85's Zeckendorf--OCF fugacity bridge](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a): the formal hard-core path polynomial is valid, but the physical path family is now fully classified.
- [S89's Fibonacci/Jacobsthal size crossings](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e): the genuine recurrence is a forest-SCC class count rather than extrapolated maximum H.
- [S87's Jordan clock](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26): the odd 3h even/odd-period split and exact binary preperiod keep the primary defect.
- Ramanujan's strong-component pancyclic deletion and Nemenyi's alternating orientations are the two peer bridges used above. The Jacobsthal coincidence at 21 does not prove that 21 is forbidden. This does not solve Chan--Pak, Jacobian questions, Casas-Alvero or arbitrary large group invariant reconstruction.
