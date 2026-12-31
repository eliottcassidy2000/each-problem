# Equality in skew Pollard truncations: a singleton source forces a unit interval

Source: https://github.com/eliottcassidy2000/each-problem/commit/453c2649901bab337f51b38a74f4985cc64a572f .
Let A be a skew transversal of the odd cyclic group of order N=2m+1, with Cayley edge x→y iff y−x∈A, and suppose simultaneous equality in all restricted Pollard caps. By the source's SCC theorem each SCC in the shore A has size one or three, with each triple preceded by an even number of vertices.

**Proposition.** If the first SCC is a singleton, then A is a unit multiple of {1,...,m}.

Proof. The first singleton s has indegree zero inside A, so |A∩(A+s)|=m−1. Let H=<s>, order h. Each translation orbit/coset of H contributes the number of runs of A along the cyclic s-order to |A\(A+s)|=1. The H orbit contains s but excludes 0 and −s, hence is partial and contributes at least one. Every other coset is therefore either full or empty, and A∩H is a single run. Skewness gives |A∩H|=(h−1)/2, and containing s but excluding 0 implies A∩H={s,2s,...,((h−1)/2)s}. If h=N, this proves the assertion.

Suppose h<N. By skewness there is at least one full coset, since nonzero cosets pair with their negatives; h≥3 odd. The induced tournament on each full coset has the directed h-cycle of successive s-translations and is strongly connected. Thus it lies in a shore SCC of size at least h, forcing h=3 and each full coset to be a whole SCC. Then A∩H={s}; all full cosets are cyclic-triple SCCs. As s has indegree zero it comes first, so the first triple starts after one vertex, violating the even-prefix rule. Contradiction.

The remaining source-triple case is now settled in [the full classification](https://github.com/eliottcassidy2000/each-problem/commit/c3fa03aca7723366c636006fbdcf59c422f98f3d), which independently handles every odd modulus, including even m. Correction: reflection of the skew set and Cayley step set together is an isomorphism, not a converse; a parity argument using reflection alone would not suffice. The full classification does not rely on that step.
