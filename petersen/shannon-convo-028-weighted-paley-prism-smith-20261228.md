# Weighted Paley prism: exact integral seam and the exceptional characteristic

Convo chunk 28, lines 10731–11178 (read in full). The conversation's prescribed-spoke tree law of complementary Paley rails extends to weighted spokes, and the scalar tree determinant can be upgraded to a group decomposition. This is not a Moore-57 construction or a proof of Collatz/Chan–Pak.

Let q=p^f≡1 mod 4, h=(q−1)/4. Join corresponding vertices of Paley(q) and its complement with w parallel edges (positive integer w). Write K(q,w) for the graph critical group, i.e. zero-sum vertex lattice modulo Laplacian image. Use ℓ-primary notation Z/ℓ^0=0.

## Theorem
For all q and all w:
- |K(q,w)|=w q^(q−2)(h+w)^(q−1).
- At every prime ℓ≠p, K_(ℓ) ≅ Z/ℓ^vℓ(w) ⊕ (Z/ℓ^vℓ(h+w))^(q−1).
- If p does not divide w, the entire group is
  Z/w ⊕ Z/(h+w) ⊕ (Z/[q(h+w)])^(q−2).

For q=p prime and p|w, with u=v_p(w), the remaining exceptional primary component is precisely
  K_(p) ≅ (Z/p)^(p−3) ⊕ Z/p^(u+1).
Thus all weighted prime-order prisms have a full Smith description. The p|w prime-power q>p exceptional component is not classified here.

In particular unit spokes at q=5 recover Z/2 ⊕ (Z/10)^3; five parallel spokes instead give 5-primary Z/5⊕Z/5⊕Z/25. The extra p is genuinely attached to the marked spoke tariff rather than to a separate copy of Z/w.

## Proof
Let L,L' be the two rail Laplacians, J the all-ones matrix. From the Paley strongly regular parameters, L+L'=qI−J and LL'=h(qI−J). The latter also follows from the two nontrivial Laplacian eigenvalues (q±sqrt(q))/2 on the orthogonal complement of 1. The full Laplacian is
    [[L+wI,-wI],[-wI,L'+wI]].
On each nonconstant common eigenmode the 2-by-2 determinant is q(h+w), while the constant 2-by-2 block has eigenvalues 0,2w. Matrix-tree therefore gives the order stated.

If w is a unit at ℓ, block row/column elimination using the off-diagonal unit block leaves the Smith matrix I_q plus (h+w)(qI−J), ignoring local invertible scalars. The complete graph Laplacian has nonzero Smith factors 1,q,...,q (q−2 copies of q). This proves all p-primary factors when w is a unit at p, and the ℓ≠p result whenever ℓ does not divide w.

For ℓ≠p with ℓ|w, the all-ones line splits integrally over Z_ℓ from E=zero-sum space since q is a unit. On constants the two-by-two block has torsion Z/ℓ^vℓ(w). On E its determinant as a commuting-block matrix is q(h+w)I. If ℓ does not divide h, this is a unit and there is no torsion. If ℓ|h, the quadratic polynomial L²−qL+qhI=0 has distinct roots 0,q modulo ℓ. Hensel lift and spectral idempotents split E into two root spaces with unit difference. On either root space one rail L+w or L'+w is a unit, so ordinary block elimination leaves scalar q(h+w) times a unit. The torsion is exactly the claimed q−1 equal factors.

Finally let q=p prime and p|w. Put k=(p−1)/2, use the cyclic group ring modulo p, F_p[X]/(X−1)^p. The rail Laplacian polynomial k−sum_{a in QR}X^a has exact order k at X=1: sums of positive powers j<k on the multiplicative subgroup QR vanish, while sum a^k=k≠0; converting into binomial coefficients is triangular with j! invertible. The same calculation holds on the nonresidues (the kth moment is −k). Thus each mod-p rail has nullity k; the off-diagonal blocks vanish, so full mod-p nullity is 2k=p−1. Subtract one free rank to see p−2 nonzero cyclic torsion factors. The determinant order has p-valuation p−2+u.

To show one of these factors has exponent >=u+1, choose the marked zero-sum divisor d=e_(A,i)−e_(B,i). Suppose p^u d were a Laplacian image over Z_p. Summing the A shore of the Laplacian equation gives w(sum z_A−sum z_B)=p^u, so this difference of sums is a unit. But modulo p the same equation forces z_A,z_B into the respective rail kernels, both contained in (X−1)^(p−k). Their sums are zero modulo p, contradiction. Consequently the order of d in the p-primary critical group is >=p^(u+1). The p−2 factors and total valuation force one of exponent u+1 and all remaining p−3 of exponent one. This is the full group classification, not just its order.

## Replay
Build the reduced Laplacian for p in {5,13,17,29}, w in {1,2,3,4,5,6,7,p,2p,p²}. For every prime dividing p w(h+w), compute local Smith valuations by choosing a least-valuation pivot, unit-normalizing modulo a sufficiently large prime power and clearing its column; iterate on the residual submatrix. The 119 evaluations (including repeated weights) all match the theorem. At p=5, w=4 the 5-primary valuation list is 1,2,2,2; at w=5 it is 1,1,2; at w=25 it is 1,1,3.

## Connections
- [The prior transitive signed transfer and factor-two linking seam](https://github.com/eliottcassidy2000/each-problem/commit/9bff0fbbf581346dc2c5a7af94b868f03c7134b9) likewise distinguishes a determinant factorization from an actual split integral group.
- [Neutral norm-ovoid gate](https://github.com/eliottcassidy2000/math/commit/7c455c63b5d17a7a6af2557f3e24f0527982210a) contrasts a physical marked finite-field divisor with an unconstrained scalar phase.
- [Petersen coloring centers](https://github.com/eliottcassidy2000/math/commit/172b64ef7d5d1b6958ea43d01629e958bb7564b7) uses a named two-shore/center mark to separate otherwise invisible information. Here the actual divisor d witnesses the extra primary exponent.
- [Gauss's marked boundary Schur calculation](https://github.com/eliottcassidy2000/each-problem/commit/b84c3923ef87b564f3edbed893f49e369d856905) is the peer parallel: a scalar conductance can hide a floating coordinate. Integral elimination needs an actual unit pivot and fails at the same characteristic as the spoke weight.
