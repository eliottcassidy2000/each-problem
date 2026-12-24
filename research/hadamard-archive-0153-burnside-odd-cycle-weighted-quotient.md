# Exact Burnside trace for colored odd-cycle packings under every tournament automorphism

Archive rotation 153/5413, Session232 (2026-11-09). [S232 packing mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/packing_mass/PROOF.md) gives the R5 coarse orbit 7, joining C3 gives 21, and emphasizes stabilizer data. We now give an all-order formula for the ordinary packing quotient under an arbitrary automorphism subgroup: the trace of each element is a product of weighted Hamilton-path evaluations on its equal-length orbit shores.

Let T be a tournament and g an automorphism. Each g-orbit has odd length: an automorphism of even order would yield an involution, and a nonidentity involution swaps some pair of vertices, impossible in a tournament. For each distinct orbit length d let O_(d,1),...,O_(d,m_d) be its g-orbits, choose one basepoint a_i in each, and define
 w^(d)_(ij) = #{0<=s<d: a_i→g^s a_j}, i!=j.
The complement relation is w_ij+w_ji=d; this is an integer weighted tournament on m_d labels. Basepoint changes do not affect counts. Write
 h(W_d)=sum_(permutations pi of m_d) product_(j=1)^(m_d-1) w_(pi_j,pi_(j+1)),
with the singleton value 1.

**Theorem.** For X(T) the two-colored vertex-disjoint odd directed cycle packing set (unused vertices permitted), the exact fixed-point trace is
 |X(T)^g| = product_(d present) d h(W_d).                       (1)

Consequently for any finite A<=Aut(T),
 c_A(X) = (1/|A|) sum_(g in A) product_d d h(W_d),
 c_A(X)-H(T)/|A| = (1/|A|) sum_(g!=1) product_d d h(W_d).       (2)
The action on actual Hamilton paths is free, whereas this trace generally survives. No equivariant bijection is asserted.

## Proof

Represent a packing by a permutation sigma of vertices whose nontrivial cycles are all odd directed cycles, with one of two colors per nontrivial cycle; fixed points represent unused vertices. A fixed packing requires sigma g=g sigma and its cycle colors invariant under g. A commuting permutation sends each g-orbit to a g-orbit of *the same length*. Thus distinct length shores are independent, and it suffices to count a shore where all orbits have length d.

On such a shore, sigma consists of a permutation tau of the orbit labels and one shift in Z/d for each orbit: sigma(g^u a_i)=g^(u+s_i) a_(tau(i)). For each cycle of tau of length ell the sum of its shifts is voltage v. Its lift consists of gcd(d,v) cycles of length ell*d/gcd(d,v); g permutes these lifted cycles transitively (adding 1 to the cyclic phase). Since d is odd, a nontrivial even ell is never allowed; an odd ell>=3 always lifts to odd cycles of length>=3. Arc constraints for that quotient cycle are exactly the independent choices of shifts counted by the weights w_ij. No extra voltage condition is required. All lifted cycles must carry the same color under g, so the quotient cycle's factor is exactly 2 times the product of its weights, not 2^gcd(d,v).

An ell=1 quotient loop has shift zero (all vertices unused, one choice), or any of the (d-1)/2 nonzero allowed directed shifts (two colors each). Thus its net weight is 1+2*(d-1)/2=d. This includes d=1. Therefore the fixed packing count of the shore is the odd-cycle packing partition function on m labels with weight d for each unused label and weight 2 product(w_ij) for each directed odd cycle.

To evaluate this partition function, independently orient each unordered quotient pair with probability w_ij/d for i→j, using w_ij+w_ji=d. The established odd-cycle identity equates Hamilton count to colored packing count for every random realization. Multiply its expectation by d^m: a packing occupying L labels contributes 2^(number cycles) times its weight product times d^(m-L), exactly the weighted shore count just obtained. Alternatively evaluate the expected Hamilton count by summing ordered words: each word has m-1 independent edges, so d^m E[H]=d h(W). This proves (1), then Burnside gives (2).

## Consequences

- Any regular cyclic action of prime order p on p labels gives fixed trace p for each nonidentity rotation, so c_Cp(X)=H/p+p−1. Thus R5's 7 is the first instance of a uniform prime difference, not an isolated accident.
- For an order-p subgroup acting on f fixed vertices and m moving p-cycles (m>=1), the common nonidentity trace is p h(W_p) H(T[fixed]), with the empty fixed shore contributing 1. Hence the coarse excess over the path quotient is (p−1)h(W_p)H(T[fixed]). This is divisible by p−1 and gives a direct weighted quotient computation without enumerating packings.
- If m=1 then h=1; if m=2 then h=w12+w21=p. Therefore with one or two moving cycles, the excess is exactly (p−1)H(fixed) or p(p−1)H(fixed), independently of all moving-to-fixed arcs. For m>=3 the weighted orientation becomes relevant. The shortcut separates orbit-length incidence from internal voltage; if d were even its odd-cycle condition would depend on voltage and the proof would fail.
- Multiple different cycle lengths are not a single quotient: their independent factors are forced by commuting permutations. This is the information that an unmarked coarse "number of orbits" discards.

## Checks
350 exact g-invariant tournaments, 25 random orientation banks for each of fourteen orbit length patterns through orders 12 (including 3+9, 5+7, 3+3+3, and mixed fixed vertices). Independent literal check enumerates commuting vertex permutations, checks every used physical arc, rejects even cycles, and counts orbits of nontrivial lifted cycles under g to assign invariant colors. Compared with (1) evaluated by weighted Hamilton permutation sums. All agreed. The proof is independent of the checks and applies to arbitrary finite automorphisms.

## Cross-session dictionary
- [Kind-pasteur S7](https://github.com/eliottcassidy2000/math/commit/2fec57d227b113cdc216d5cb03b3bf9e78260252): the 3-periodic tower tracks odd-cycle components; here odd cycle length survives every odd voltage, while colors are synchronized along the entire orbit of lifted cycles.
- [Kind-pasteur S52](https://github.com/eliottcassidy2000/math/commit/4e500d207541fa6d31dc5306127d8c87b47ce66d): coarse/scale reduction handles distinct cluster levels separately. Equal-length shores give an exact, not approximate, product subdivision; merging different lengths would introduce impossible commuting edges.
- [Opus S440](https://github.com/eliottcassidy2000/math/commit/5c8b9287cddf4e13053cfc4818d586bef0818029): spectral insertion-response retains the trace of the true operator before scalarization. Here the elementwise permutation trace is computed before averaging, in place of a coarse orbit-only read.
- [Euler's integral H1 directed-triangle incidence theorem](https://github.com/eliottcassidy2000/each-problem/commit/81ee589ce2a1c0d4537686c0cb94cbd0fcbe1656) likewise needs named incidence before quotienting. Our trace uses relative shifts and equal-length incidences, not the mere counts of cycles. No assertion that the trace is a homology dimension.
