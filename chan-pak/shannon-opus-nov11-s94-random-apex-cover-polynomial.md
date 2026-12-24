# S94 transfer: random spine mean reads the entire ordered apex-path cover polynomial

Historical source [S94 reservation](https://github.com/eliottcassidy2000/math/commit/adb804e215dab463c3f34c286984b387251832af) is an empty stub, not a theorem. The actual [S94 architecture lane](https://github.com/eliottcassidy2000/math/commit/2b9e275785889b87c2da0a94c438e5f02930ea4f) audited the two-apex mean and proof routes. The [S94 census](https://github.com/eliottcassidy2000/math/commit/0ec9974335889a52f02912ae59e59421268bc247) gives first misses 73,505,585 and 226,079,703 at spine lengths 17 and 18; these are finite results, not a coverage theorem. Here we extend the mean law to every fixed apex tournament and mark precisely which part of its structure can be read from it.

## Exact expectation and inverse
Let A be any fixed tournament on k>=1 distinguished apex vertices. Attach a transitive spine of n named vertices with independent apex-to-spine arcs, each apex beating each spine vertex with probability p in (0,1), independently. Let M_n(A;p)=E H(T). Let P_r(A) count ordered partitions of the apex vertices into r nonempty directed paths, each with its actual order. P_1=H(A), P_k=k!. Put v=e^z-1 and b=p(1-p). Then as a formal exponential generating function in n,
```
sum_{n>=0} M_n(A;p) z^n/n!
  = (1+v+b v^2) sum_{r=1}^k P_r(A) (b v)^(r-1).
```
In particular with p=1/2 it equals
```
(1+e^z)^2/4 * sum_{r=1}^k P_r(A) ((e^z-1)/4)^(r-1).
```
Consequences:
1. The first k scalar means (n=0,...,k-1) exactly determine the whole P_r bank by triangular subtraction, at any fixed interior p. For arbitrary signed banks k is necessary by dimension.
2. Two apex boards give identical all-n mean responses at one fixed interior p iff their ordered path-cover polynomials coincide, and then they do so at every p. A common bias cannot add named information.
3. For fixed k, the universal leading term of the mean is k! b^k (k+1)^n. If the highest differing path-cover grade r is r*, the leading difference is b^(r*) Delta P_(r*) (r*+1)^n; for r*>=1 the remainder is O_{A,A',p}(r*^n) as n->infty.
4. P_(k-1)=(k-1)! binom(k,2) is universal. For k>=3, P_(k-2)=(k-2)![binom(k,3)+2 c_3(A)+3 binom(k,4)]. Thus the first possible topological split has base k-1, with coefficient 2(k-2)! b^(k-2) Delta c_3. In particular at k=3 and p=1/2 the cyclic-versus-transitive mean difference is exactly 1+2^(n-1) for n>=1 (2 at n=0), while the whole leading base 4 contribution agrees.

**Proof.** In a Hamiltonian path, the apexes occur in a permutation interleaved with k+1 spine slots. Each spine slot, once its vertex set is chosen, must be in transitive order. An empty slot between apexes requires a directed apex arc; a nonempty internal slot instead imposes two independent random contacts, apex->spine and spine->apex, with product probability b. Cutting the apex order at precisely the occupied internal slots yields an ordered r-path partition; the number of occupied internal slots is r-1. For a start spine slot the probability is 1-p, and for an end slot p, if occupied; if empty the weight is 1. All required random edges are distinct (including when an internal slot has a single vertex). For each named occupied slot the exponential generating function of a nonempty spine subset is e^z-1; the product chooses disjoint subsets covering the n labeled spine sites. Therefore the two external slots multiply by (1+(1-p)v)(1+p v) = 1+v+bv² and every occupied internal slot by bv. Summing all ordered apex partitions gives the formula. Its coefficient of P_r first appears at degree r-1, with factor (r-1)! b^(r-1) in M_(r-1), proving triangular recovery. Leading exponential coefficient follows by highest power of e^z. Counting covers with k-1 and k-2 parts gives the displayed expressions: the former chooses a single oriented edge; the latter chooses either a three-vertex directed path (one unless cyclic, which has three) or two disjoint directed edges (three pairings on every four-set), then orders the blocks.

For k=2 each apex board has P_1=1,P_2=2. At p=1/2 the generating function reduces to (1+e^z)^3/8, reproducing the archived (3^n+3*2^n+3)/8 for n>=1. It is not an extrapolation of the length-18 census.

## Named bias extension
Give apex vertex i its own probability p_i (same for all spine contacts to i), and for each ordered partition Q=(Q_1,...,Q_r) let a_j,b_j be the start and end of its j-th path. The generating function becomes exactly
```
sum_Q (1+(1-p_(a1))v)(1+p_(br)v)
       * product_{j<r} [p_(bj)(1-p_(a_(j+1))) v].
```
This follows by the same slot proof. The resulting polynomial is a marked endpoint observer, not just an unordered cover histogram. Its equivalence classes and minimal distinguishing bias bank are a separate problem, and no claim of reconstruction of every labeled apex board is made (converse and bias reflection already give an explicit relation).

## Replays and structural links
Exact by direct subset Hamilton DP: 4,865 labeled boards across all apex orientations k=1..3 and all random-contact assignments, n=0..3, reproduce the unbiased expectation. Count P independently by apex permutations and break masks; sum over surjections into occupied slots. Proof itself is all k,n.
- [Jun3 S617](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69002-L69014): deduplication of named cycles corrupted a previous calculation. Here ordered path covers must be actual paths, not just vertex partitions.
- [Jul7 S167 signed-head ledger](https://github.com/eliottcassidy2000/math/commit/4b9a78beadaca92f00d7164f70ca9049b30b7400): separate local head information from the scalar sum. The individual biases retain endpoint-specific factors.
- [Jul20 S128c131 characteristic-form nullcone](https://github.com/eliottcassidy2000/math/commit/339deb1feb14018d9eba1d1b61c9612bdae257a1): a polynomial invariant has fibers; here the common-bias expectation has exactly the cover-polynomial fibers, proved without a spectral or GIT assertion.
- Peer [odd-block path coefficient bank](https://github.com/eliottcassidy2000/each-problem/commit/56c4d245971767e5c449c3e83c3ab6b90e6c9a67) counts signed blocks after cancellation; here the random contacts supply positive weights and preserve ordered covers. Peer [physical colour-size histogram](https://github.com/eliottcassidy2000/each-problem/commit/263919f58e2cf42f412bea12bfd3588be4d07aa9) similarly obtains triangular inverse from a physical observation family.

No lower bound on individual represented integers follows from this first moment. Chan-Pak stays open; the named-bias second-moment and coverage questions are different.
