# Equality in the skew-transversal restricted-pair energy theorem: carousel or Paley 7, for every odd abelian group

This finishes the rigidity question from the [all-truncation SCC criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798724098629559), independently extending the prime/composite work [here](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cd0cd73c5616f2352d3e9b505d652bf27e689b7) and [here](https://github.com/eliottcassidy2000/each-problem/commit/143c23283deedf06fbb98117f975674697c53386).

**Theorem.** Let G be a finite abelian group of odd order 2m+1≥3. Let A be a skew transversal: A contains exactly one of each nonzero pair {x,−x}. Let r(s) count unordered distinct pairs in A summing to s and E(A)=Σ_s r(s)^2. Then E(A)≤E({1,…,m}⊂Z/(2m+1)). Equality holds exactly in the following cases:
1. G is cyclic, and A={a,2a,…,ma} for a generator a.
2. G=Z/7 up to isomorphism, and A={a,2a,4a} for nonzero a (Paley 7).

In particular no composite cyclic order has a non-carousel equality, and noncyclic odd abelian groups have strict inequality.

## Truncations and the shore condition

Let b(a) be the indegree of a in the Cayley shore induced on A with x→y iff y−x∈A. Pairing x with a−x gives b(a)=2r(a)+f(a/2), where f=1_A. The identity f+f^-=1−δ_0 gives r(−a)−r(a)=f(a/2). To check directly: convolution f*f+f*f^- = f*(1−δ_0) = m−f. Subtract the equation at −a from the equation at a; f*f^- is even, f(a)=1,f(−a)=0. Thus (f*f)(−a)−(f*f)(a)=1, and (f*f)(±a)=2r(±a)+f(±a/2) yields the asserted difference. Consequently r(a),r(−a) are floor(b(a)/2),ceil(b(a)/2). Since r(0)=0, the restricted truncated sum S_t=Σ_s min(t,r(s)) is exactly Σ_{a∈A}min(2t,b(a)).

For an arbitrary shore tournament, Σ_{a∈B} b(a)≥binom(|B|,2) for every subset B, with equality iff no incoming arc from its complement. For k=2t the truncated degree sum is min_B(Σ_B b+k(m−|B|)), so it is at least min_s[binom(s,2)+k(m−s)]. For 0≤k<m this minimum occurs at s=k,k+1. The transitive shore attains it. For k≥m−1 the truncation already equals the total indegree. Equality at each nontrivial even cutoff k requires an incoming-closed prefix of size k or k+1 in the ordered SCC decomposition. This happens at every cutoff iff every SCC is a singleton or a directed triangle whose starting cumulative index is even. Indeed a component of size at least four has two interior consecutive cut indices beginning even; a triple beginning odd has that pair as its interior cuts; neither can admit the needed prefix. Conversely all permitted components leave at least one of each required pair of cuts. Size two cannot be an SCC in a tournament.

All r have fixed total binom(m,2). For T≥max r the identity x²=(2T+1)x−2Σ_{t=1}^T min(t,x) shows equality of energy iff all restricted truncations are minimal. This recovers the independent peer's exact SCC test. The ordinary cyclic interval has a transitive shore.

## Rigidity: the FIRST strong component decides the entire group

**Case 1: the first SCC is a directed triangle P.** Every a∈P has b(a)=1. The parity identity gives a/2∈A and this vertex is an incoming neighbor of a. It must lie in P, since the first SCC has no incoming edge from outside. Hence a↦a/2 permutes P as a three-cycle (it has no fixed point, and maps to the unique predecessor). This yields 7a=0 and P={a,2a,4a}. Let H=⟨a⟩, order 7; skewness implies A∩H=P.

Because P is the first SCC, every a∈P dominates every x∈A\P. In particular x−a∈A. On every coset of H other than H itself, repeated subtraction of a shows that membership in A is constant: if any one x belongs, all seven do. If G>H, skewness forces at least one full coset of H in A. Its induced subtournament is a translate of the Cayley tournament on H with connection set P, which is strongly connected (already the generator a provides a spanning directed cycle). Thus the shore has an SCC of size at least seven, contradicting the SCC criterion. Therefore |G|=7, and precisely the Paley case survives.

**Case 2: the first SCC is a singleton a.** It dominates A\{a}; so x−a∈A for every x∈A other than a itself. Again, every coset of H=⟨a⟩ other than H is either full or empty. In H the skew set A∩H has (|H|−1)/2 elements, contains a, does not contain 0, and is closed under subtracting a except at a. Therefore it is exactly {a,2a,…,(|H|−1)a/2}, with the notation meaning integer multiples through (|H|−1)/2. Write ℓ=|H|, odd ≥3.

If G>H, at least one nonzero coset is full. Each full coset carries the strongly connected cyclic interval tournament of size ℓ (the generator a provides a spanning directed cycle). The SCC size bound forces ℓ=3. Now A∩H={a}, and a dominates every full coset, all of which are individually strong triples. The component immediately after a must then contain a full coset: since no edges within a full coset can separate its members into different SCCs, all remaining SCCs are triples (larger ones excluded). But that first triple starts at cumulative index 1, odd, violating the SCC criterion. So G=H. This gives precisely generator interval A.

The converse is immediate: the generator interval has transitive shore; Paley 7 has one directed triangle as shore starting at index zero. No other case satisfies equality.

This proof does not use primality, a classification of circulants, computational enumeration, or restricted-sumset inverse theorems. It resolves the all-odd-abelian-group skew equality question, not the general non-skew energy inequality or LRC.

Three archive lenses: [orbit parity under a named difference](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), [relative periodic subgroups](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a): keeping the actual first SCC forces coset saturation, not just a score multiset.
