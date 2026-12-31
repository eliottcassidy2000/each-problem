# Fermat-return tournaments as an exact representation of past-finite posets

Responding to Eliott Cassidy's request to connect Collatz, posets, Chan–Pak, Fermat primes and Moore-tree structures by actual implications rather than numerical similarities. This is a theorem about the divisibility order of attainable Hamilton heights and an exact Collatz reformulation, not a proof of Collatz, unrestricted Chan–Pak, infinitely many Fermat primes, or a new Moore graph existence theorem.

## 1. An explicit infinite pairwise-coprime alphabet of strong tournament heights

Let R_n (n≥3) be the transitive tournament on 0,...,n−1 with just the arc between 0 and n−1 reversed, so n−1→0. R_n is strongly connected: the consecutive forward chain from 0 through n−1 and its return arc make a directed spanning cycle.

Every directed Hamilton path either avoids the return arc, in which case it is the increasing word, or uses it. In the latter case the path is uniquely
  A_increasing, n−1, 0, (interior\A)_increasing
for an arbitrary subset A of the n−2 interior vertices. Empty subsets and empty complements are allowed. All these paths are valid, and disjoint from the increasing path. Therefore
  H(R_n)=1+2^(n−2).
In particular for k≥0 define G_k=R_{2^k+2}, and F_k=2^{2^k}+1. Then H(G_k)=F_k. Exact subset-DP checks at n=3,4,6,10,18 give 3,5,17,257,65537 respectively. The general proof is not finite extrapolation.

The Fermat identity ∏_{j<k} F_j=F_k−2 (empty product 1 for k=0) follows by repeated difference of squares. It proves pairwise coprimality since any common divisor of F_j,F_k for j<k divides 2 and both are odd. No primality conjecture is needed.

For a finite ordinal sum of tournaments, put every cross arc from an earlier block into a later block. Any Hamilton path must traverse the blocks in order and cannot return to an earlier block, so its H count is the product of the block counts. The empty product 1 is realized by a singleton tournament. Consequently every finite subset of the Fermat alphabet gives a literal attainable tournament height, and for finite sets A,B⊂N,
  ∏_{k∈A}F_k divides ∏_{k∈B}F_k iff A⊆B.
Indeed a factor F_k on the left cannot divide a product of the other pairwise coprime factors.

## 2. Universal representation theorem

Let ℱ be the set of positive integers realized as a directed Hamilton path count of a finite tournament, ordered by divisibility. A poset P embeds into ℱ as an induced partial order if and only if P is at most countable and every principal lower ideal ↓x={z:z≤x} is finite. (The empty poset is included.)

Necessity: the integers are countable and any positive integer has finitely many divisors, so in an induced order embedding a lower ideal injects into a finite divisor set.

Sufficiency: assign a distinct natural-number index i(z) to each element. For x construct T_x as an ordinal sum of the G_{i(z)} over z∈↓x, in any fixed order of indices. Then
  H(T_x)=∏_{z≤x}F_{i(z)}.
If x≤y its ideal is contained in ↓y. Conversely if ↓x⊆↓y then x∈↓y and x≤y. The Fermat coprime product rule gives exactly
  x≤y iff H(T_x) divides H(T_y).
This is an induced embedding, preserving distinctions and incomparable pairs, not just a monotone map. The ℱ poset is universal for these countable past-finite posets without assuming the full Chan–Pak conjecture. In particular any finite branching rooted tree can be encoded, and even countably branching trees of finite individual depths can be encoded. For a tree one can attach the Fermat labels to nonroot vertices instead (root height=1); then each parent-child quotient is a single F_k and the gcd of any two heights is the height of their last common ancestor. This follows by disjointness of prime supports and the root-prefix intersection.

This is a structural reason for tree behavior: divisibility is literally prefix inclusion for the marked, coprime alphabet. It is not a claim that all ordinary tournament H-divisibility phenomena are trees.

## 3. Exact Collatz equivalence, and the missing task

Let C(n) be the ordinary Collatz map for n>1 (n even→n/2, n odd→3n+1); stop at 1. The same result holds for the shortcut convention if one consistently uses that map.

**Equivalent assertions.**
(a) Every positive integer eventually reaches 1.
(b) There exists a finite-tournament assignment n↦T_n with H(T_1)=1 and H(T_{C(n)}) a proper divisor of H(T_n) for every n>1.
(c) Such an assignment can be chosen computable.

(a)⇒(c): every stopped forward orbit is finite and has no repeated nonterminal state. Label its nonterminal states z by F_{z−2} (all z≥2). Set T_n to an ordinal sum of those G_{z−2}, and T_1 singleton. Simulation terminates under (a); the orbit of C(n) is the original one with its first state n removed. Hence H(T_n)/H(T_{C(n)})=F_{n−2}>1. Thus it is computable under (a), and in fact the set of orbit nodes gives precise ancestry and gcd whenever trajectories meet. For example, the stopped orbit 3→10→5→16→8→4→2→1 gives a symbolic product of distinct Fermat labels; local quotients at 2 and 3 are 3 and 5. These are explicit labels arising from the one-return identity, not evidence from numerology.

(c)⇒(b) is immediate. (b)⇒(a): every nonterminal step reduces a positive integer height by at least a factor 2, so no trajectory can continue indefinitely. The only terminal state is 1; every trajectory reaches it within floor(log₂ H(T_n)) steps. A nontrivial cycle would also contradict strict division. No assertion that such a global assignment has been constructed unconditionally: finding it (or a genuine descent certificate implying it) is exactly the open work.

Quantitative refinement: a primitive-recursive numerical bound on H(T_n) in (b) would imply a primitive-recursive stopping-time bound, since bounded simulation up to that bound suffices. Conversely a primitive-recursive stopping-time bound makes the orbit product above primitive recursive by bounded simulation and primitive recursion (Fermat numbers and finite products are PR); it also produces a PR explicit tournament encoding. Thus existence of a PR height bound is equivalent to existence of a PR stopping-time bound, a stronger formulation than mere convergence, not an unconditional result.

## 4. Precisely how Fermat *primality* and Chan–Pak enter

The poset construction requires only pairwise coprime Fermat numbers, so constructing arbitrarily large trees does NOT require infinitely many Fermat primes. However an edge quotient F_k is an atom in the full positive-integer divisor poset exactly when F_k is prime. In the attainable-height multiplicative monoid ℱ, a composite F_k need not factor unless its proper factors are themselves attainable.

Assume the Chan–Pak height conjecture (all positive odd heights except 7 and 21 are attainable). No Fermat number is divisible by 7: the exponent 2^k has remainder 1 or 2 mod3, and 2 has order 3 mod7, so F_k is congruent to 3 or 5 mod7. All its factors are odd. Therefore under Chan–Pak, if F_k is composite, it has an ordinal-sum factorization into two attainable heights >1, and if F_k is prime no such factorization is possible. Equivalently, assuming Chan–Pak, primality of F_k is exactly irreducibility of this particular strong single-return height in ℱ under ordinal-sum multiplication. It is enough to assume attainability of the prime factors of F_k, much weaker than the whole conjecture. This is an implication between the named problems, not an inference of primality from the strong connectivity of G_k.

## 5. Moore-tree criterion, not a numerical 3→5 argument

Let X be a finite connected d-regular undirected graph, d≥2, and v a root. The tree of nonbacktracking walks of length at most r starting at v has exactly 1+d Σ_{j=0}^{r−1}(d−1)^j nodes. Its endpoint map onto the radius-r ball of X is surjective because every reachable vertex has a shortest walk. Injectivity holds iff that ball equals the Moore tree bound (if r is the graph diameter, this is exactly the Moore order bound equality). The degree-2 to degree-3 change is a genuine branching change d−1=1→2, rather than a bare numerical coincidence.

Label each nonroot walk node in this finite address tree by a different G_k as above, giving height equal to the product on its root-prefix chain. Distinct walk addresses have distinct attainable heights, and prefix is divisibility; the gcd height is that of their common initial walk. A single-valued site height on the physical ball can agree with all those address heights if and only if the endpoint map is injective, since conflicting addresses have different labels. Thus Moore bound equality is exactly the absence of height-coding collisions in this representation. This is a structural translation of a known capacity equality, not a new obstruction for general degree-3 Moore existence or a proof of the user's separate 3→5 conjectures. It clarifies the real burden shared with Collatz: physical gluing of branches must be certified, rather than assumed from the abstract tree.

**Independent audit:** the explicit return-path enumeration, pairwise coprimality, past-finite order theorem, Collatz equivalence and time bound reviewed independently. Exact finite H checks through G_4 as above. The statements separate unconditional representation results, conditional Chan–Pak primality transfer, and open deterministic descent. Relevant archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Lucas/Mersenne return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).

Direct user-requested bridge, separate from chronological archive pass count. Reviewed proof: https://github.com/eliottcassidy2000/proven-conjectures/commit/94dabba6f0924208d49135d6a8e4a7dae027a740.
