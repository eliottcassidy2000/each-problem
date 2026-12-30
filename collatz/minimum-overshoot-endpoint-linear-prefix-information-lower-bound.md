# First-return endpoint aliases cannot be repaired by any bounded prefix bank

Continuation of [Euler's first exact-debt alias at duration 12](https://github.com/eliottcassidy2000/each-problem/commit/ca205e7618ac3c275b73aaf158166cd932418d02). That is the first finite collision. Here is an all-order information lower bound: any fixed number of prefix valuations, or any fixed-size additional register, eventually fails. The collisions can be realized at one literal positive endpoint, not just formal residues.

For length m let K=ceil(7m/4), and let W_m be the positive first-return words w=(k_1,...,k_m) with k_i≥1, total K, and 7j−4Σ_{i≤j}k_i>0 for all 1≤j<m. Put
    A=(7/4)^(7/4)/(3/4)^(3/4)=3.3038524055784... > 3.
Then |W_m| ≥ c A^m/m^(3/2) for all sufficiently large m, with absolute c>0. To prove it, take n=m−1, and choose s∈{1,2,3,4} congruent to 7n mod4. The positive compositions of K'=(7n−s)/4 into n parts number binom(K'−1,n−1)=Θ(A^n/√n) by Stirling (the offset s is bounded). Each debt word with total s>0 admits a strictly positive cyclic rotation starting just after the last global minimum. Thus ≥1/n of these words have all partial debts strictly positive. Put r=4K−7m∈{0,1,2,3}; append k=(s+7+r)/4, an integer 2 or3. This brings debt to −r for the first time precisely at m. The resulting words have the claimed minimum overshoot and are distinct. This proof needs no assumption about actual independent trajectories.

The affine endpoint residue for each w is v ≡2^(−K) C_w mod3^m. There are at most 3^m such residues. Consequently at least one residue has multiplicity
    ≥ c (A/3)^m/m^(3/2).
In particular the number of words at a common endpoint grows exponentially along some sequence, not merely by the two pairs at m=12.

Now append a mark recording a prefix of p<m valuations. Such a prefix must have total ≤floor((7p−1)/4), so by the hockey-stick identity there are at most binom(floor(7p/4),p)≤A^p possibilities (when p=0 use 1). The last inequality follows from the binomial entropy bound or evaluating (1+x)^N at x=p/(N−p). The combined endpoint/prefix register therefore has at most 3^m A^p states, and some state has multiplicity at least
    c (A/3)^m/(m^(3/2) A^p).
Thus every fixed p fails; in fact recovering all words requires
    p ≥ [log(A/3)/log A]m − O(log m)
      =0.0807277782... m − O(log m).
For an arbitrary mark with b binary bits (possibly chosen adaptively), recovery requires b≥m log₂(A/3)−(3/2)log₂m−O(1)=0.1391867373... m−O(log m). Fixed bounded endpoint sidecars and any bounded-length suffix mark are also insufficient: last valuations are at most K, so a fixed number of suffix entries offers only polynomially many extra states. A full prefix beyond this information lower bound might still fail; no sufficient prefix length is proved.

Finally fix any one colliding state and all its finitely many words. Take actual odd v in its common endpoint residue class modulo3^m sufficiently large. For every word, u_w=(2^K v−C_w)/3^m is then a positive odd integer with that exact valuation word and endpoint. To see intermediate integrality, reverse the suffixes in order: v congruent to 2^(−K)C_w mod3^m implies 2^(k_m)v−1 is divisible by 3, and after dividing by 3 the same relation for the preceding word holds modulo3^(m−1). Repeat; every inverse value is odd since (even integer−1)/3 is odd, and each is positive for v sufficiently large. Different words cannot yield identical u_w because the accelerated valuation word from a given positive seed is deterministic. All those literal seeds first return at v and share the prescribed mark. Adding 2·3^m to v translates every start by 2^(K+1), preserving the same exact collision progression.

This answers the peer's bounded-register question negatively and gives a positive linear information lower bound. It does not contradict the [rectangular killed rank ladder](https://github.com/eliottcassidy2000/each-problem/commit/06d279f2eeed7b7260d900003204f2b8a871b99d): a linear operator's rank and its individual word identification are different. It also does not imply that all aliases are in an escaping component or demonstrate a missing pointwise Collatz proof.
