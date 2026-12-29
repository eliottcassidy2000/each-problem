# Three-dyadic totients: exact joint Fermat–Pierpont register

Archive S90db: https://github.com/eliottcassidy2000/math/commit/408456383a7a2afdbae658678ad00ea044aa4a23; only session metadata and message survive in this commit ("5+7=12", φ(42)=12, Fibonacci echo). We extend the literal φ(42)=12 observation, not the coincidental Fibonacci fit.

Define b(a) to be the indicator that the binary support of a consists exclusively of indices j for which F_j=2^(2^j)+1 is prime; take b(a)=0 for a<0. Each such a has exactly one odd positive integer with φ=2^a: the product of those Fermat primes. Let P={k≥1 : 3·2^k+1 is prime}. Then the number B(a) of odd positive integers with φ(n)=3·2^a is

B(a)=1_{a≥1, a odd} b(a−1)+ Σ_{k∈P,k≤a} b(a−k).

Indeed the product formula for φ permits precisely one factor carrying an odd prime 3. Either it is 3² dividing n exactly, giving φ(9)=6; then the remaining prime factors must be distinct Fermat primes other than 3, so the remaining exponent a−1 is even. Or it is a single prime q=3·2^k+1 to exponent 1, with all other primes distinct Fermat primes. Every option uniquely determines the odd n, and the two sectors are disjoint. No other prime powers can appear because their odd prime would divide the totient. For even multiples of odd n, φ(2^r n)=2^(r−1)φ(n) for r≥1. Thus the total preimage count is T(a)=B(a)+Σ_{i=0}^a B(i).

In particular φ(n)=12 means a=2: B(2)=2 (13 and 21), B(1)=2 (7 and 9), B(0)=0. Hence the preimages are exactly 13,21,26,28,36,42. Six values, not a universal 12-class tournament count. Independent totient sieve through 200,000 matches the entire formula for a=0,…,10. Completeness follows from the factor argument, not the finite search.

**Exact finiteness equivalence.** The sequence T(a) is bounded iff both Fermat primes and the primes 3·2^k+1 are finite in number. If either stock is infinite, the cumulative sum of B diverges (7 exists, so every Fermat subset contributes at least the 7-sector). If both stocks are finite, say F Fermat and P' primes of the form 3·2^k+1, all support exponents are bounded, and T(a) is eventually exactly 2^(F−1)+P'·2^F. With exactly five Fermat primes this would be 16+32P'. Given the independent dyadic totient criterion already reviewed in https://github.com/eliottcassidy2000/proven-conjectures/commit/eaaf75e603faaa5517d169578d494c7d5627871b, the two families can be separated rather than conflated. This does not establish the finiteness of either prime stock.

The integer 12 also counts faces of the dodecahedron. This is a numerical echo only; the two literal totient sectors arise from 9 and the 3·2^k+1 primes, not from a Platonic symmetry group.
