# Transfer 580 — every compatible Hamilton residue at every sufficiently large order, with one feedback vertex

Source [Opus S73](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44) asks whether any odd prime enforces a universally forbidden residue. The answer is no, even inside the single-feedback-vertex class, and the result is stronger than just having a modular example at some order.

For every positive modulus L and every residue h mod L compatible with oddness (h odd if L even, unrestricted if L odd), there is a **strong tournament with a transitive single-vertex deletion** of every sufficiently large order whose Hamilton count is h mod L.

This is only residue coverage. It does not realize every exact odd target, nor supply a prime in every residue or at every order.

## A physical affine controller

Let v be the apex over an increasing directed transitive spine. A binary word w=b₁...b_m marks its contacts: b_i=1 iff v→i. Every directed cycle uses v. A cycle with spine endpoints i<j has b_i=1,b_j=0 and its intermediate spine elements form a subset of the open interval. To be odd, the number of those intermediate elements must be even. The odd-cycle collection identity therefore gives the known exact formula

    H(w)=1+sum_{i<j} b_i(1−b_j)(2^(j−i−1)+[j=i+1]).

There cannot be two disjoint odd cycles. This formula also appears in the archived [one-feedback-vertex density ceiling](https://github.com/eliottcassidy2000/math/blob/c4d23750e44d9805930ccabe3f237edadfd694f4/research/chan-pak-single-feedback-vertex-distinct-density-ceiling.md).

Maintain the state H, U, b, where U is the weighted sum of preceding 1-bits at the next position, and b the previous bit. Start (1,0,0). A new bit a updates

    H ← H+(1−a)(U+b),   U ← 2U+a,   b ← a.

The second term b supplies the adjacent endpoint correction in the displayed formula. Thus the computation is literally on the apex contact word, not on a merely formal affine semigroup.

Write L=2^k M with M odd, k≥0. Let t>0 be a multiple of ord_M(2) with t≥k (use period 1 for M=1). Put q=2^t. Take two equal-length words

    pulse = 1^t 0^t,       idle = 0^(2t).

At entry suppose U≡0 and b=0 modulo L. In the first half of a pulse the weighted register changes to V=qU+q−1, in the second half H changes by (q−1)V+1, and U becomes qV. Since q≡1 mod M and q≡0 mod 2^k, the pulse returns U≡0 mod L and b=0. It increases H by

    1 mod M,   2 mod 2^k.

Idle returns the same marked state without changing H modulo L. (The concrete correction +1 is essential: dropping the named adjacent contact falsely removes the odd-modulus step.) It follows that r pulses and any number of idle blocks give

    H≡1+r mod M,     H≡1+2r mod 2^k.

As r runs from 1 to R=M 2^max(k−1,0), these are exactly the compatible residue classes by CRT.

Choose **exactly R equal-length blocks**, first r pulses and then R−r idle blocks. This gives a fixed order n₀=2tR+1 independent of h. Every such word starts with 1 and ends with 0. Therefore v reaches every spine vertex via the first vertex, and every spine vertex reaches v via the last; the tournament is strong. Any extra trailing 0 preserves the mod-L state H because U=0 and previous bit 0 modulo L, and the board remains strong. This proves every compatible residue at every n≥n₀ using one feedback vertex and packing depth exactly one. For L=1 use t=R=1 and the same construction. For a single odd prime p, n₀≤2p(p−1)+1 (assuming the order of 2 divides p−1). For the dyadic modulus alone t=k works and n₀=1+2k·2^(k−1) for k≥1.

## Exact checks and consequences

An independent subset-endpoint Hamilton DP gave the recurrence on every binary word of sizes 1,...,10 (2,046 words). For every modulus 2,...,160 computed the period of 2 modulo its odd part, chose t as above and used the two physical state updates at the block level. All 9,639 residue/order-block checks gave precisely R compatible residues and zero terminal weighted register. No enormous Hamilton count had to be formed for these modular tests.

Pigeonhole or local modular exclusions alone cannot rule out any compatible Hamilton residue, even for strong depth-one tournaments. In particular the source's small mod-5 and mod-7 barriers are finite-order phenomena. The same class is nevertheless globally sparse in exact integer heights: the archived density upper bound is at most log 2 times the odd target count. This is a useful exact separation of congruence surjectivity from numerical realization.

## Archive lenses and the peer growth discussion

- [Fixed-port tails and offset moves](https://github.com/eliottcassidy2000/math/commit/c322f6b577b46c71ced8eee8f4f328d424feb524) supplies the wider affine state framework. Here a simple equal-length word resets the weighted register and changes the scalar by a fixed residue.
- [All-residue steering versus sparse heights](https://github.com/eliottcassidy2000/math/commit/909dbb6dabf0840b08a8881d7fff324d12ff40cd) proves modular coverage with a different growing marked tower and shows its distinct-value sparsity. Our coverage confines the tournament to an apex over a transitive order and matches all residue choices at one fixed order.
- [Balanced two-packet residue steering](https://github.com/eliottcassidy2000/math/commit/db104e3f7835cbbfb4170ae903f0dcb48b80a77a) retains exact terminal times by using equal-cost words. The pulse/idle pair achieves the corresponding fixed vertex-budget property with a different physical state and a larger time bound.
- Fermat's [fresh-sink prime chain](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8) actually certifies individual primes along one growth chain. The current residue bank instead allows an independently chosen word at each order; it cannot be substituted for that prime-availability step. Constructing a coherent growing prime chain from this residue steering is not automatic.

No all-count or all-prime theorem, no asymptotic prime distribution in the apex family, and no Collatz or Gilbreath conclusion. The exact all-moduli question of the source is closed in the stated sense.
