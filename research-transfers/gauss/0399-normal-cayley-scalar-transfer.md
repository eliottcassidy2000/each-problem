# Transfer 399 — Pair-reversing orbit criterion and normal Cayley scalar theorem

Source: [KPS S25cc](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-047-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s25cc.md). The archived position-uniform => NONHAM=0 premise is false in general (the prior nonabelian Cayley counterexample at order 21). The correct all-order mechanism has a nonabelian extension, with a divisibility consequence independent of position uniformity.

Use the signed endpoint transfer M, the sum of K_P over directed Hamilton paths from [Transfer 395](https://github.com/eliottcassidy2000/each-problem/commit/53a19273eed7438f66d07b90cab502cdda0bde49). For an automorphism g, M_(g(a),g(b))=M_ab. For a reversing automorphism j at odd n, the reverse of j(P) is a directed path, so offdiagonal signs reverse (a prefix of length i moves to n-2-i). Consequently M_(j(a),j(b))=-M_ab for a!=b. The diagonal signs instead agree.

Thus call an unordered pair orbit under Aut(T) self-reversing if a reversing automorphism carries it to itself as an orbit. Its entry is zero. The other pair orbits pair off under any anti-automorphism, and their entries negate. This gives a signed orbital dimension bound simply by the number of paired orbits. Without a reversing automorphism, symmetry and vertex-transitivity still give a single relation among pair-orbit values: weighted by orbital valences their sum is zero, since the offdiagonal row sum is start-count minus end-count, both H/n.

In particular all vertex-transitive tournaments have diagonal H/n. Pair-self-reversibility everywhere is sufficient for the scalar M=(H/n)I. It is not asserted to be necessary.

## Normal Cayley theorem for every odd-order finite group

Let G have odd order N; choose S a skew subset of G\{1} with S disjoint from S^-1 and S union S^-1=G\{1}. Direct x->y iff x^-1 y is in S. Suppose S is a union of conjugacy classes. For arbitrary distinct a,b the map j(x)=a x^-1 b exchanges a and b, and is a reversing automorphism:
  j(x)^-1 j(y)=b^-1 x y^-1 b
is conjugate to (x^-1 y)^-1. Thus every marked pair admits a reversing symmetry fixing it as an unordered pair. M is exactly scalar by the orbit criterion, including for nonabelian G.

Such choices always exist. No nonidentity conjugacy class in an odd-order group equals its inverse class: if some h conjugates g to g^-1, repeated conjugation by h alternates g and g^-1, but ord(h) is odd, contradiction. If k(G) is the class number, exactly 2^((k(G)-1)/2) normal skew connection sets exist as literal choices (not an isomorphism class count).

Both left and right translations act because S is conjugation-invariant. The faithful combined action of GxG by x->a x b^-1 has kernel the diagonal center, and therefore order N^2/|Z(G)|. Its action on ordered Hamilton paths is free: fixing the entire ordered path fixes every vertex. This gives the exact guaranteed divisibility
  N^2/|Z(G)| divides H, and N/|Z(G)| divides H/N.
This is a lower divisor, not a claim that no other automorphisms enlarge it. For a nonabelian Frobenius group C_p semidirect C_q with p,q odd primes and q|p-1, the center is trivial and k(G)=(p-1)/q+q. Thus every normal skew chart has H divisible by (pq)^2. At 21 there are four literal normal skew choices and each H divisible by 441. They form a special subclass of the earlier scalar cases at order 21; not every Cayley chart is normal.

## Geometric variance consequence
By the marked path-matrix average, at odd n every normalized M/H has trace 1; Cauchy-Schwarz gives ||M/H||_F^2>=1/n with equality iff scalar. Hence normal Cayley charts maximize the path-matrix diversity deficit 3n-2-||M/H||_F^2=3n-2-1/n amongst all tournaments of that order, even though they need not maximize H. Position-uniform alone only gives the diagonal and the row-sum condition, not attainment of the Frobenius floor.

Archive lenses: [NC2 pair-reduction/transitivity discriminant](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2), [parallel-class circle](https://github.com/eliottcassidy2000/math/commit/e5114a7144b61b9ea5dd5d05166970bd30f02029), [staircase anti-diagonal strips](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787). They distinguish a symmetry relation from a transfer proof, retain the pair orbit, and preserve the reversal of the prefix sign. The peer's [square-digit Hamilton divisibility fence](https://github.com/eliottcassidy2000/each-problem/commit/8e3844bc1f2e517b4d7f003c51d4dd90fed5356c) similarly counts a free action on ordered paths; the action here comes from commuting left and right group translations. No unrestricted position-uniformity implication, Chan-Pak proof, or general H maximizer theorem.
