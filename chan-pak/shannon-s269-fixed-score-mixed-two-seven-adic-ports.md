# S269 continuation — a physical mixed 2/7-adic controller at fixed scores

2026-12-24. Exact constructive residue and valuation theorem for strong rigid tournaments. This does not solve exact integer landing or claim triangle minimality outside the original Moon architecture.

## Source

Pinned [S269](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S269.md), [dyadic switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/chanpak/PROOF.md). Its fixed-score Moon interval chains represent all odd residues mod 2^k but have no factor 7 because powers of 2 mod 7 never equal −1. The explicit open target is a positive non-Moon seam that permits factors of 7 while retaining the digit decoder.

The [S268 wrapper](https://github.com/eliottcassidy2000/each-problem/commit/1035037192355a3f3154505aefadea10fccc8ce6) provides a physical modular separation. Credit the subsequent [Ramanujan zero-padding solution for those four CA cells](https://github.com/eliottcassidy2000/math/blob/61aafbd13050c594d705155f27bab4d9a8797e3a/research/ramanujan-tournament-strong-ca-zero-padding-scalar-separation.md) and [independent logarithmic-bound proof](https://github.com/eliottcassidy2000/each-problem/commit/1e7a7cd8b7bc85bc5f3073375132d104bcc28ee9). Their zero-padding result is specific to that family; the present construction uses two distinct guard types and a different modular isolation.

## 1. Physical port guards

As before M(T)=sum_{S⊆V}H(T[S])H(T[V\S]), H(empty)=1. Ordinal composition multiplies H and M; a singleton has H=1,M=2. For U(T) obtained by bracketing T with source/sink and reversing their extreme arc, H(U)=H(T)+M(T). Proof is the two named path cover around the unique return, as in S268.

Use lexicographic pair bits with bit 1 meaning i→j for i<j. Explicit two guards:

| guard | order | mask | H | M | score vector | Aut order |
|---|---:|---:|---:|---:|---|---:|
| A |7|555822|77|1108|(4,3,5,1,2,3,3)|1|
| B |5|8|9|84|(1,1,2,3,3)|1|

Both are strong. The counts were calculated by exact subset DP (H(S)=sum endpoint path counts), and strongness by reachability. To verify rigidity, only six score-preserving permutations for A and four for B need to be tested; only identity preserves all arcs. A has v7(H)=1 and v7(M)=0, B has v7(H)=0 and v7(M)=1. Both M divisible by four. A was found by deterministic seeded mask sampling at order 7; no minimality claim. B is the inherited invisible five-site bit, now used for a different physical prime guard.

## 2. Exact valuation with independent dyadic read

Fix a>=0, k>=3; use S269's complete Moon bank T of order n_k=k²−k+7. For a fixed positive beta>=a+1, join A^a⊕B^beta⊕T, inserting p singleton spectators in one internal gap between the final B and T, where

    p=max(0,k−2a−2beta−1).

Then wrap the whole ordinal object by U. Its scalar is

    H' = 77^a 9^beta H(T)
           + 2^p 1108^a 84^beta M(T).

Because H(T) is prime to 7 and M(T) is even (complement pairs S and V\S are distinct for nonempty V), we have exactly

    v7(H')=a,
    H'/7^a ≡ 11^a9^beta H(T) (mod 2^k),
    H'/7^a ≡ 11^a9^beta H(T) (mod 7^(beta−a)).

Here the first term has exact valuation a and the second at least beta>a; dividing by odd 7^a does not weaken its dyadic divisibility. The choice of p suffices because each guard M contributes at least two dyadic valuations and M(T) contributes at least one.

Thus choosing beta=a+1 and using the original k−1 digit decisions represents every normalized odd residue modulo 2^k at exact v7=a, or equivalently every odd residue of H' at that exact valuation. The order is n_k+7a+5(a+1)+p+2, O(k²+a). No integer count 7 or 21 is realized.

## 3. Full simultaneous unit residues at 7^b

Fix b>=1, beta=a+b. Extend T's Moon part list by an independent bank of length phi(7^b)−1, each slot using the SAME level j>=max(3,k) with j≡3 mod21. Its two equal-cost choices are (2j) and (j,j), of counts A_j=1+2^(2j−1), B_j=(1+2^(j−1))². Both counts equal 1 mod 2^k.

The ratio R=B_j/A_j is a primitive unit modulo every 7^b. Indeed 2 has period 21 mod49, so A_j≡33 and B_j≡25 mod49. R≡26 mod49, R mod7=5 has order six, and R^6≡29 mod49, giving v7(R^6−1)=1. The binomial lifting formula v7(u^7−1)=v7(u−1)+1 for u≡1 mod7 now proves order six times 7^(b−1), with no dependence on higher digits of j. All Moon slot counts remain 7-units.

Set m=6·7^(b−1). First choose the original k−1 switches to realize the requested odd normalized residue modulo 2^k after multiplication by 11^a9^beta (new slots are neutral modulo 2^k). Then select exactly e of the m−1 additional slots to use B_j, where 0<=e<m is the discrete log of the target unit residue modulo 7^b relative to the base factor 11^a9^beta H(T_0) A_j^(m−1). E.g. try successive powers of R; this is a finite constructive decoder. Use any fixed canonical selection of the first e slots. Wrapping with the same p as above then realizes

    v7(H')=a,
    H'/7^a ≡ specified odd r (mod 2^k),
    H'/7^a ≡ specified 7-unit u (mod 7^b).

The order is exactly n_k+2j(m−1)+7a+5(a+b)+p+2. The residue pair distinguishes all selected 2^(k−1)m graphs; we make no larger count claim for the complete switch-word bank. This order is O(k² + k·7^b + a+b) if j is the least such level; exponential in b, explicitly not a sharp seven-adic architecture.

## 4. Why the constructions remain strong, rigid and fixed-score

The reversed extreme seam makes U strong. Each nontrivial old block is strong and rigid, with at least one in- and out-neighbor inside it, and every singleton spectator sits strictly between two nontrivial blocks. The new source is uniquely identifiable as indegree one and new sink as outdegree one. Deleting them reveals the intrinsic ordered SCC chain, rigidity and actual Moon word. Every chosen switch has the same total size and the same sorted score sequence by the inherited Moon theorem. Contributions to scores from the other blocks and the wrapper depend only on position and sizes. Thus all target pairs use a single sorted score sequence for fixed a,b,k. The triangle count is also fixed: old triangles are just the within-block triangles; the wrapper adds exactly one triangle through both new endpoints and each old vertex, and no others. The count is not asserted minimal.

## Controls, cross-links, remaining gap

Exact subset-DP and automorphism replay for the two guards; checked all mixed arithmetic residue pairs for k=3..8, b=1..3, a=0..3 (344,736 pair evaluations), and 2,052 primitive-clock power evaluations. These checks verify the constructed registers, not a brute-force enumeration of the very large final graphs. The combinatorial wrapper counts and valuation proof supply the exact theorem.

Archive lenses:
- [Oracle S7 extended examples / H=27 phase transition](https://github.com/eliottcassidy2000/math/commit/1e345e50fe1f8735f1700d7fcf044eb11c3a4e63): separates a small-order forbidden list from the actual global forbidden counts. Our masks do not realize forbidden integers 7,21 despite exact 7-valuations.
- [Klein S157 voltage lift and 7-adic descent](https://github.com/eliottcassidy2000/math/commit/7ee53866d26b08e6868293181511f58eeed93137): the defective lift has a distinct prime-depth register. Here the prime guard explicitly fixes this depth before the digit inverse.
- [S88 far-peel Farey certificate](https://github.com/eliottcassidy2000/math/commit/741ee0b3f4f0f694fcdfe027d8f74a455ad881c3): the named denominator condition and threshold separate a finite physical operation from a general coverage claim.
- [Gauss mixed-power sharp digit cap](https://github.com/eliottcassidy2000/each-problem/commit/ff26e89218927daf89f3b7a31f87bc3719370484) distinguishes number coverage and actual tournament realization. In this proof the digit switches are positive actual graphs but only control specified local residues.

Next: replace the repeated primitive switch bank by logarithmic-cost 7-adic digits and bound the actual scalar height. Exact integer landing still does not follow from simultaneous local control.
