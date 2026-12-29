# S36 transfer: the labelled odd-card decoder has an exact mixed mod-eight fault law

Source [opus S36, through-root cycle clique and odd-cycle specialization](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1). Work from the established [even/odd labelled panel decoder](https://github.com/eliottcassidy2000/math/blob/f2245ac814905f3305a332b341d46fa96684b2ac/05-knowledge/results/chanpak_even_odd_order_bucket_arrangement_20261209.md), not its already known square-root formula as a new result. The following extension concerns corrupted scalar reports at named odd cards; the altered panel need not come from another actual tournament.

Let V be even, H_A the directed Hamilton path count on the induced A-card, x_A the squarefree monomial and P=Σ_v x_v+2Σ_{odd |A|≥3} c(A)x_A, where c(A) counts spanning odd directed cycles modulo rotation. Then F=exp(P)=E+O with E=cosh(P), O=sinh(P). The decoder is E=sqrt(1+O²). In the squarefree ring every odd card report can be altered by an arbitrary integer δ_B. Use the integral partition expansion for evaluation.

## All orders: local fault interaction

For a family J of distinct erroneous odd cards, the coefficient of ∏_{B∈J}δ_B in the full-card decoder difference is zero when any two cards overlap. If they are pairwise disjoint, put R=V\union(J), j=|J|. Its coefficient is [x_R] f^{(j)}(O), f(z)=sqrt(1+z²). Taylor's formula is exact here since x_B²=0; the j! permutations cancel the denominator.

Set γ_l=(2l)! binom(1/2,l)=(-1)^{l-1}(2l-1)!!(2l-3)!! for l≥1, γ_0=1. Every γ_l is odd. The coefficient of x_R in f^{(j)}(O) is
    Σ_{π partition of R into odd blocks} γ_{(|π|+j)/2} ∏_{A∈π} H_A .
The parity restriction is automatic since |V| is even. All H_A are odd, so this coefficient modulo 2 is merely the number of odd-block partitions of R modulo 2. That number is odd for every even |R| (including zero) and |R|=1; it is even for odd |R|≥3. Proof by the block containing the least element: b_0=1, b_n=Σ_{r odd} binom(n−1,r−1)b_{n−r}; for even n the only odd-index nonzero term is n−r=1, giving n−1 odd, and for odd n≥3 summing the even binomial entries gives 2^(n−2). Induction proves the rule.

Thus an overlapping error cannot enter a mixed Taylor coefficient at all; a pair of disjoint errors always has odd mixed coefficient, irrespective of the tournament.

## The sharper single-card derivative modulo four

For one fault, f'(O)=O/E=tanh(P). Let t_j be the j-th derivative of tanh at zero. Even t_j vanish, t_1=1, t_3=−2, and t_j≡0 mod4 for odd j≥5: differentiate tanh'=1−tanh², using the Leibniz binomial recurrence, and note t_5=16. For j≥7 the only possible nonzero products mod4 would use indices 1 and 1, or 1 and 3; two 3's already produce a factor 4. This proves the inductive divisibility.

The coefficient [x_R] tanh(P) is a sum over partitions of R into singleton or odd-cycle support blocks, weighted by t_{#blocks} and an extra factor 2c(A) per nontrivial block. Hence it equals modulo 4:
    1                          if |R|=1,
    2(c(R)−1)                  if |R|=3,
    2c(R)                      if |R|≥5 odd.
In the last line all 3-block partitions contain a nontrivial atom and thus vanish modulo four; ≥5-block terms vanish by the tangent-number recurrence. The 1-block term is literal, not an aggregate count.

## Exact mod-eight decoder error for parity-preserving faulty reports

Write δ_B=2a_B for each altered odd report. For R_B=V\B, put
    q_B = 1 if |R_B|=1,
          2(c(R_B)−1) if |R_B|=3,
          2c(R_B) if |R_B|≥5.
Then
    H'_V−H_V ≡ 2Σ_B a_B q_B + 4Σ_{B<C, B∩C=∅} a_B a_C (mod 8).
All triples and higher fault interactions vanish mod8. Disjoint pairs have odd mixed coefficients by the first lemma, and the single-card derivatives have the required mod4 accuracy by the second lemma. This is an exact all-order rule; it does not restrict the underlying tournament or require approximate independence of faults.

For example on four vertices, H_V=Σ_v H_{V−v}−3, so faults restricted to 3-cards have no interactions and the formula yields their ordinary sum. On six vertices, faults on complementary triangles contribute the 4a_B a_C term; overlapping triangle faults contribute zero. A 3-card fault has single coefficient 2(c(complement)−1), in agreement with the archived `−4t+4p` term (an even change of a triangle report changes its cyclic indicator by a_B), when the other report values are held fixed.

This transfers the through-root clique idea to a fault-intersection calculus: same-root errors collide exactly, while independently located errors can still interact by a signed complementary cycle read. It is not an actual error-correcting algorithm for unknown orientations or a Chan–Pak spectrum proof. The labelled physical triple panel in the archive determines all actual odd-card counts, so not every formal corruption should be interpreted as a new realizable tournament.
