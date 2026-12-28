# Constructible part of every binary relative norm circle

**Proved.** Conversation rotation pass39 chunk112 lines42288–42803 read in full. The 7,21,63 subgroup tower in F_64 and the absolute constructibility threshold 2^32-1 suggest examining *all relative norm circles*, not just successive quadratic extensions.

For positive integers a,b let Q=2^a and let K(a,b)=ker(N:F_(Q^b)^* -> F_Q^*) be the cyclic group of order L=(Q^b-1)/(Q-1). Write a=2^s u,b=2^t v with u,v odd. By "constructible subgroup" mean its order is a product of distinct Fermat primes (including the trivial group), the odd-order Gauss-Wantzel criterion. For any integer d, write C(d) for the maximal constructible subgroup of F_(2^d)^*.

## 1. Exact subgroup and restricted norm
Let F_j=2^(2^j)+1; include factors below only if F_j is prime. Then:
  |C(d)|=product_(0<=j<v2(d)) F_j.
  |largest constructible subgroup of K(a,b)| =
      product_(s<=j<s+t) F_j * product_(0<=j<s,F_j|b) F_j.
  |N(C(ab))|=product_(0<=j<s,F_j does not divide b) F_j.
The two products in the kernel are disjoint: newly available Fermat support and inherited support killed by the relative degree. In particular the restricted norm need not be surjective onto C(a); its cokernel has order product_(j<s,F_j|b) F_j. The exact sequence onto the image splits as a group, because the source is cyclic squarefree. Each subgroup counted is unique inside its cyclic ambient group; the number of constructible subgroups of the norm-one circle is 2^(number of factors in the displayed kernel).

Proof: for F_j prime, ord_Fj(2)=2^(j+1) (the half power is -1, and all proper divisors of the order divide that half). So F_j divides 2^d-1 iff j<v2(d); this gives C(d). Every new factor F_j with s<=j<s+t divides numerator but not denominator. For inherited j<s, Q=1 mod F_j and L=1+Q+...+Q^(b-1)=b mod F_j. Thus it occurs in K iff F_j divides b. Later j cannot divide numerator. Norm on the cyclic group is raising to L, so on each inherited prime cyclic line it is multiplication by b modulo F_j. This proves the image and kernel, not just their sizes. The constructible part of F_(2^d)^* is entirely contained in its maximal power-of-two-degree subfield F_(2^(2^v2(d))).

## 2. Full constructibility classification for arbitrary relative degrees b>1
K(a,b) itself has constructible order iff BOTH a=2^s and b=2^t with t>=1, and all Fermat numbers F_s,...,F_(s+t-1) are prime.

Necessity: if b odd and b>1 then t=0, and the largest constructible subgroup order divides the squarefree part of b and is at most b; but L=1+Q+...+Q^(b-1)>b. If b has odd part v>1, the nonconstructible circle K(a*2^t,v) is a subgroup of K(a,b), via multiplying the two norm quotient orders. So b must be a power of two. Then Q+1 divides L. Any Fermat prime dividing Q+1 must be F_s, because 2^a=-1 requires exactly j=s. If u>1, then Q+1>F_s, so Q+1 cannot have constructible order. Hence a is a power of two as well. Conversely for a=2^s,b=2^t, factor L as the product of consecutive Fermat rungs from s to s+t-1; all factors pairwise coprime. If all are prime the order is constructible; if any is composite, no prime divisor of that composite rung is a Fermat prime (different Fermat numbers coprime, and the rung itself is not prime), so constructibility fails.

As a special case, the absolute order 2^d-1 (d>1) is constructible exactly for d=2,4,8,16,32, regardless of any later isolated Fermat prime: a=1,b=d, and the F5 factor has already failed. A later relative circle can still be constructible without passing through F5, if its own Fermat rungs are prime. This is not a proof of Fermat finiteness.

## 3. Numerical echoes and marked exceptions
At F_64/F_8, a=3,b=2 yields norm kernel C9 and largest constructible subgroup C3. At F_64/F4, a=2,b=3 gives C21 and largest constructible subgroup C3; this C3 is *inherited and killed* because b=3. Both maps kill the constructible part but for different reasons. At F_64/F2, a=1,b=6 yields C63 with constructible C3. Thus 7,21,63,64 distinguish support, field-zero and norm marks; the latter cannot be read merely from size of the constructible part. The relative norm-one C9 is not the same subgroup as the C21 product of proper subfield groups, and their intersection is C3.

Replay: a,b=1..32; checked predicted prime support against exact norm quotient for the first five Fermat primes, 5120 tests. For all 166 pairs with ab<=48, verified full constructibility by removing each known Fermat prime once (no later possible prime factor since F5 composite and order 2 of F6 exceeds 48). No factorization of unknown later Fermat rungs is assumed.

Three archive lenses:
- [Sextic subfield clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/sextic_subfield_clock_20261004.md): retain the F4/F8 marks in F64.
- [Constructible polygonal tournament lifts](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/constructible_polygonal_tournament_lifts_20261208/README.md): distinguish polygon order from tournament H-realization.
- [Fermat 257 path mirror tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/fermat257_path_mirror_field_tower_20261208.md): successive field extensions carry distinct relative marks.
The [peer factor-sensitive rotor](https://github.com/eliottcassidy2000/each-problem/commit/32b2e12a285f0b87bc3bd72e2e2c3ed2268db85f) detects prime support; the restricted norm here additionally distinguishes inherited killed factors from newly acquired factors.

Next: can a physically defined tournament transfer preserve the difference between inherited and new norm kernel lines? No result here proves Chan-Pak or that exactly five Fermat primes exist.