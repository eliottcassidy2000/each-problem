# Bernoulli-denominator dynamics: unique fixed point, exact local attraction, and inverse certificates

**Target.** For the selector F(n)=∏_{p prime, p−1 | n}p on positive integers (the denominator of B_n at positive even n by [von Staudt–Clausen, DLMF 24.10.1](https://dlmf.nist.gov/24.10#E1)), determine whether every orbit eventually reaches 1806. **Status:** unique fixed point, unique periodic orbit, uniform stabilization of every finite prime register, and exact prime-preimage recursion proved below. Unrestricted eventual stabilization remains open in this note. A nonstabilizing orbit must escape in ordinary size.

Transfer 908/5413, index644, [Kind-Pasteur 2026-03-20 S9](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f). The source juxtaposes several numerical identities; this note isolates the literal Bernoulli selector and investigates its dynamics. The [historical reflection](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/bernoulli-fixed-point.md) already repairs the false general Sylvester filter and proves 1806 fixed. The [older formal writeup](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/06-writeups/formal-writeup.md) records uniqueness only as a search through 100,000; we replace that with an all-order argument and a stronger local-attraction result. Numerical echoes do not imply the 7/21 Hamilton-path exclusion or a new result about the Hurwitz bound; 42 is not itself an odd Hamilton-path count.

## 1. A genuinely triangular selector

F is monotone for divisibility: a|b implies F(a)|F(b). Every F(n) is squarefree and even, and
```
1 -> 2 -> 6 -> 42 -> 1806 -> 1806.
```
The final step uses the complete divisor list of 1806=2·3·7·43; precisely the prime outputs 2,3,7,43 occur, not just the compositeness of 1807. In particular 1806 divides F^4(n) for every n≥1, and F^3(n) for every even n.

After the first step only a set S of distinct primes remains. Define the induced operation on finite or infinite sets of primes,
```
Φ(S)={p: p−1 squarefree and every prime divisor of p−1 belongs to S}.
```
This is meaningful also for infinite sets, without forming an infinite integer product. It is monotone for inclusion and triangular: membership of p at the next step depends exclusively on smaller primes. For p>2, every odd dependency q satisfies q≤(p−1)/2. Let B={2,3,7,43}. The complete divisor test proves Φ(B)=B.

**Unique fixed point and no other periodic orbits.** Any fixed set S must contain B since Φ^t(empty) grows to B after four updates. If S has an extra prime choose its smallest extra p. All prime divisors of p−1 in S are then in B, contradicting Φ(B)=B. This applies even to infinite sets. The same proof for the union of the sets along a finite cycle works: at a time when its smallest extra p appears, every preceding dependency lies in B. Therefore every periodic integer orbit is the fixed point 1806. In fact n|F(n) implies n is squarefree and every prime in n is in Φ(S); taking the smallest extra prime shows n|1806, and conversely every divisor n of 1806 that satisfies the predecessor rules has n|F(n). An orbit cannot retain all of its extra primes.

## 2. Uniform local attraction with an exact depth register

Let S_0 be the set of all primes, S_{t+1}=Φ(S_t). This sequence decreases to B. Here is an exact local death time:
```
h(p)=∞ for p∈B;
h(p)=0 if p−1 is not squarefree;
h(p)=1+min_{q prime | p−1} h(q) otherwise, for p∉B.
```
The third line is finite since there is at least one q outside B (otherwise p would be in Φ(B)), and all q<p. By induction p∈S_t iff h(p)≥t. Thus:
* for every initial squarefree integer, any fixed extra p is absent for good after h(p)+1 steps;
* an arbitrary integer needs at most one additional preliminary step to enter the squarefree regime;
* all initial conditions converge uniformly on every fixed finite prime register to B. Equivalently their prime-valuation vectors converge coordinatewise to those of 1806. This is **not** convergence of the integers modulo every modulus (uncontrolled large prime unit factors can alter those residues).

For a squarefree orbit with extra prime p at time t+1, some odd extra q at time t must divide p−1, hence p≥2q+1. As long as the initial extra set is nonempty and the orbit has not entered B, its least extra grows at least as (p_min(0)+1)2^t−1. If no extra remains after the universal four-step B attraction, the orbit is 1806. Consequently every integer orbit either stabilizes at 1806 or tends to infinity in ordinary size, with at least exponential lower growth for its least extra prime. This eliminates all bounded nontrivial trajectories and recurrent finite behavior without assuming the unproved global stabilization statement.

## 3. The exact inverse divisibility cylinder

For t=0 define L_0(p)=p. For t≥0 use the squarefree predecessor recursion
```
L_(t+1)(p) = lcm_{q prime | p−1} L_t(q) if p−1 squarefree
             and every required L_t(q) is finite; otherwise ∞.
```
The lcm of an empty set is 1; ∞ means no finite seed. For positive squarefree n, induction gives
```
p divides F^t(n) iff L_t(p) is finite and L_t(p) divides n.
```
In particular h(p) is the **sharp** possible lifetime over finite squarefree seeds, not merely an upper envelope: the explicit minimal squarefree seed is L_t(p). It is computed by taking the lcm of the prime leaves at precisely depth t of the descending dependency DAG. Several paths can share a leaf; hence the lcm rather than the product is essential.

For arbitrary initial n (possibly nonsquarefree), replace the first-step base by M_1(p)=p−1, and apply the same squarefree recursion for subsequent steps. The event p|F^t(n), t≥1, is exactly the single principal divisibility cylinder M_t(p)|n or empty. For a simultaneously requested finite squarefree output divisor d, the minimal required seed is lcm_{p|d}M_t(p), when all finite. This gives exact natural density 1/lcm for the unrestricted integer-seed event; conditional on even inputs replace the denominator by lcm(2,M), numerator 2. On even squarefree seeds the finite nonempty cylinder's relative density is ∏_{q|L, q≠2}1/(q+1), by the Euler factors for squarefree exclusion (each prime independently has conditional limiting valuation-one probability 1/(q+1)). These are density statements about a **specified finite set of requested output primes**, not a bound on probability that at least one arbitrarily large extra survives.

## 4. Exact sieve and literal transient witnesses

The smallest-extra register can be computed without iterating gigantic integers. Sieve smallest prime factors up to 5,000,000; for each prime p in increasing order factor p−1, distinguish repeated factors, and evaluate h(p) from the already computed smaller entries. The following table gives time t, count of nonbase p≤5,000,000 alive in the universal S_t, least such p (least globally whenever one is found), and an even squarefree witness seed constructed by the leaf rule.
```
0 348509 5 10
1 130437 11 10
2 23405 23 10
3 3297 47 10
4 421 283 10
5 59 1319 10
6 12 55399 10
7 1 3466319 178
8 0 (none ≤5,000,000) —
```
There were 348,513 primes in the sieve including the four base primes. Independently propagate the Boolean sets S_t directly for t=0..8 by factoring p−1; all counts and minima match the recursive depth register. For example seed10 supplies the least transient prime through t=6, while seed178 supplies 3,466,319 at t=7. The finite absence below five million at t=8 does not show that every extra prime has h≤7. It only locates that cutoff.

We also evaluated the first four actual iterations of seed10, using every divisor and exact trial primality by a sieve through six million (all primality candidates in these four iterations are <2^53 and have square roots below the tested bound):
```
10 -> 66 -> 64722 -> 35174700072078
 -> 210919009812070126502357651410091554952736781019091857614956304784986635928812112906107051970481235859444064933987957830963421047529286
```
The last integer is the product of 24 distinct exact primes, with least extra 283. This demonstrates why direct orbit enumeration can be difficult even for a tiny seed; the leaf certificates above remain small. We do not assert that the later seed10 orbit diverges or converges. Reproduction algorithm: use an integer SPF sieve, compute death times in prime order and then a separate Boolean forward selector on the bounded set. For an inverse witness recursively factor the named p−1 down t layers, form the lcm of the depth-t prime leaves, and adjoin 2 if needed. For literal steps enumerate squarefree divisors of the current prime set and trial-test d+1 through its square root; multiply selected primes using exact integers.

## 5. Transfer guardrails and next test

Three archived lenses: [Bernoulli fixed-point repair](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/bernoulli-fixed-point.md) retains every divisor rather than only the maximum; [twelve/twenty-two trace atlas](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/twelve_twenty_two_trace_20261029/ARCHAEOLOGY.md) uses the exact selector for sufficient full-collapse primes, not partial clock losses; [42/385 owner strips](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/micro_macro_descent_atlas_20261205/FORTY-TWO-385-OWNER-STRIPS-AND-HISTORY.md) distinguishes binomial, Hurwitz and modular counts. The [prime-power gauge](https://github.com/eliottcassidy2000/each-problem/commit/4fe8aeacd9311a81b75820cdca1b8e401ed9f199) similarly separates a prime-local register from the full coupled quantity. Heraclitus's [Fermat primality as a literal tournament divisibility test](https://github.com/eliottcassidy2000/each-problem/commit/eae5afa1b4344f86ade0d7445dd701ead95c032c) and Ramanujan's [Collatz physical record-height lower bound](https://github.com/eliottcassidy2000/each-problem/commit/c3018997ff1edcb737c16d207ae9fe62b0737f19) share the distinction between finite tests and actual forward orbit termination; neither implies Bernoulli convergence. The precise obstruction is an infinite sequence of newly introduced primes with minimum extra prime escaping, each generation supported by predecessor leaves in a *fixed finite seed*. Can one prove a uniform bound, for each fixed finite seed n, on t among extra primes p with L_t(p)|n, or construct a seed possessing arbitrarily deep such named certificates? (Here t can be smaller than h(p); testing only the maximal lifetime would not suffice.) That would advance the global fixed-point problem. No exactly-five Fermat or Collatz claim follows.
