# Fermat primality as a divisor-poset collision; exact conditional Chan–Pak transfer

This is a structural theorem, not a proof that only five Fermat numbers are prime. Let F_n=2^(2^n)+1. The comparison uses the [proved strong-atom Chan–Pak equivalence](https://github.com/eliottcassidy2000/proven-conjectures/blob/main/reviewed/chan-pak-prime-atom-equivalence.md), the [actual SCC product grammar](https://github.com/eliottcassidy2000/each-problem/commit/3588fbf6ffce0ef2650d1aa3b09e5956f786acfd), and the physical Collatz record-tree distinction in the [reviewed smaller-ancestor theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6).

## An unconditional poset theorem

The divisor lattice D(F_n), ordered by divisibility with bottom 1, is a rooted tree (its upward Hasse edges give every node other than 1 exactly one parent) iff F_n is prime.

For an arbitrary integer N>1 the divisor lattice is the product of chains of lengths v_p(N)+1. Its Hasse diagram is a tree iff N is a prime power; two distinct primes p,q give the diamond 1,p,q,pq. The additional arithmetic fact needed here is that no Fermat number is a proper prime power. Indeed if F_n=x^k for odd x>1 and k>1, a prime odd divisor l of k gives F_n=y^l, so 2^(2^n)=(y−1)(1+y+...+y^(l−1)), with the second factor odd and >1, impossible. If k has no odd prime factor, F_n=y²; then (y−1)(y+1)=2^(2^n), forcing two positive powers of two differing by 2, hence y=3 and 2^n=3, impossible. This proves the criterion including n=0,1. No estimate about prime factors or numerical patterns is used.

Also 7 never divides F_n: 2 has multiplicative order 3 mod7 and 2^n is 1 or 2 mod3, so F_n is 3 or 5 mod7. Thus all positive divisors of every Fermat number lie in the candidate Chan–Pak monoid, including every prime divisor.

## Conditional Hamilton reformulation

Let M be the realized monoid of positive Hamilton path counts. Suppose EVERY prime factor of one named F_n belongs to M (a weaker hypothesis than full Chan–Pak). All divisors then lie in M by ordered joins. Build the numerical quotient of the strong-component refinement poset: vertices d|F_n, with a directed edge d→dp for every prime p|F_n with dp|F_n. Each edge is physically realizable by adjoining a strong tournament of Hamilton count p to an ordered SCC list, because prime count forces a single nontrivial SCC. The numerical quotient is precisely D(F_n), hence a tree iff F_n is prime. Equivalently, under the same local realization hypothesis, F_n is prime iff every tournament with Hamilton count F_n has exactly one nontrivial SCC. If composite, an ordered join of realizations of its prime factors is a witnessed violation; if prime, multiplicativity proves the assertion. Empty realizability is explicitly excluded by the hypothesis.

This joint theorem requires neither a universal integer-to-Collatz map nor a numerical 3→5 identity. Chan–Pak would supply the missing realization of every prime divisor; it would NOT decide whether the resulting graph has a diamond.

## The higher-order principle and its limits

The general parent-map principle is: a finite acyclic reachability structure with one designated parent per nonroot vertex is a forest; it cannot contain two distinct upward routes reconverging at a vertex. To obtain that property in a quotient, one must preserve ancestry or prove exact no-collision. In the Collatz root basin the deterministic forward map and hitting-time rank give the parent map. This does not certify that all positive integers enter the basin, and eliminating nontrivial finite cycles does not exclude infinite escaping forward rays. In the multiplicative Fermat poset, by contrast, factor multiplication intentionally creates commuting diamonds when distinct primes coexist. The same obstruction speaks in opposite directions, rather than identifying these two trees.

For a degree-d graph of girth at least 5, breadth-two paths from a fixed root have distinct endpoints: two different length≤2 shortest paths reconverging make a triangle or four-cycle. Consequently the named level counts 1,d,d(d−1) are forced, giving the Moore bound d²+1. The degree-two and degree-three examples have 5 and 10 sites respectively; the 3→5 tree-like motif does not prove arithmetic descent. This is the same no-reconvergence principle on a bounded local metric ball, while Collatz requires global rank and Fermat tests a divisor quotient.

Three archive links: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [two-boundary ordered support](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be).
