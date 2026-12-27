# Folded prime-gap signs have an exact path-graph entropy

Start with primes larger than an odd prime p, and retain each gap only up to sign modulo p. The only admissible residue states are the nonzero residues. The start and end residues may both be supplied. This is an interior gap-tape result, not a leading-one obstruction.

## Exact count

For a nonzero folded class {h,−h}, the residue transfer matrix A_h has a 1 at (u,v) just when v=u±h mod p. It is the adjacency matrix of the path on p−1 vertices, in order h,2h,...,(p−1)h. The folded zero class uses the identity. A varying folded gap tape has an exact number of signed lifts between endpoints, given by the appropriate entry of the product of its named matrices in chronological order. A path through the transfer graph identifies the signed gap sequence uniquely, and conversely the sequence determines the path from the marked start.

Let λ_p=2 cos(π/p). Each A_h has operator norm λ_p, by the usual sine eigenbasis of a path. Thus any tape with t nonzero positions has at most λ_p^t lifts between fixed endpoints. For p=3 the bound is exactly one: a nonzero step changes 1↔2 and a zero step leaves the state alone. For every p≥5 the exponential rate log₂ λ_p is sharp even with both endpoints fixed: repeat one nonzero class and use an even number of steps returning to any chosen state. The two eigenvalues ±λ_p have equal squared nonzero coordinate weights there, so the diagonal count is Θ_p(λ_p^t) for even t. In particular the constant at p=5 is the golden ratio, not 2. The largest eigenvalue bounds successive different classes even though their transfer matrices need not commute.

## An actual five-prime collision stronger than the one-ended test

Trial division of both full intervals gives precisely the consecutive primes

    62483, 62497, 62501, 62507, 62533,
    124643, 124669, 124673, 124679, 124693.

Both residue paths start and end at 3 mod 5. Their signed residue paths are (3,2,1,2,3) and (3,4,3,4,3). The gap words are (14,4,6,26) and (26,4,6,14): same ordered gaps modulo 12, same constant folded class ±1 modulo 5, same entire gap multiset and span 50. Even the entire prime-residue tape modulo 12 agrees: (11,1,5,11,1). Their leading difference columns are (14,10,8,10) and (26,22,20,14). Hence these jointly stronger finite reads still miss the apex. This is separate from the conditional arbitrary-length result.

## The full rate on prime-admissible integer patterns; consecutive primes conditional on Dickson

Fix an even length t and a state r∈{1,...,p−1}. Take arbitrary closed t-step walks in the same A_h from r back to r. In the path order, each positive step increases the path index by one and each negative step decreases it by one, so every such walk uses exactly t/2 of each. Choose common positive gap values U and V, multiples of a large D coprime to p, with U≡h,V≡−h mod p. Include in D every other prime at most t+1, and any fixed additional modulus coprime to p. Thus every walk has the same exact multiset of actual gaps and span, and the same signed residues modulo D. All patterns are admissible: impose start r mod p, so no partial sum visits residue zero there; modulo any other small prime all offsets are zero; large primes cannot be covered by the t+1 offsets.

Moreover every walk has a different full leading difference column. On the two-value alphabet the first absolute-difference row is |U−V| times the XOR of neighbors. Each subsequent normalized difference is also XOR, and its first entries read the input bits by a unit lower-triangular Pascal matrix over F2. The actual first gap reads the depth-zero bit. This holds even if D is made divisible by 4 so that the ordinary half-gap parity tape and its full Rule 90 evolution agree.

For a consecutive-prime realization, the [exact CRT veto argument](https://github.com/eliottcassidy2000/each-problem/commit/7d967daba120e4343ef29af504cacd5e8a11c92e) applies with start r mod p and 1 mod D. Assign a separate auxiliary prime larger than the span, not dividing pD, to each off-pattern integer position and make it composite. At every auxiliary prime the desired positions avoid zero, and all other primes not in the chosen modulus omit classes by the length bound. Dickson's conjecture for this admissible linear family produces arbitrarily late realizations with no other primes in the interval. No unconditional arbitrary-length consecutive-prime conclusion is claimed.

## Historical lenses

- [Diameter-free modular ruler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16490-L16498) separates residue states from physical height. The transfer matrices decide the former but not prime adjacency.
- [Named pair-cover deficit across levels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33905-L33916) keeps transitions before adding their counts. Here distinct folded steps retain their order as actual matrix factors.
- [Rigid 3/5-cycle composition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68231-L68234) illustrates a fixed composition that does not specify the object. Our returning path condition fixes the plus/minus histogram but leaves exponential word ambiguity.
