# Transfer 107–109: when the first cyclotomic residue disagrees

- [107, opus S35c](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e): covering marked path components by odd cycles produces a factorial telescope. This source distinguishes the verified single-component identity from the then-pending general proof.
- [108, opus S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3): the generating-function proof completes the general marked-block telescope. A prescribed path component is contiguous in any Hamilton order containing its edges because its internal vertices already have both neighboring positions prescribed. Disjoint components are contracted into distinct blocks; their contiguity conditions do not interfere.
- [109, opus S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416): the marked transfer observer changes sign under converse, unlike the scalar path count. This is about the historical named transfer definition, not a claim about all versions of transfer matrices.

## Exact first disagreement at every odd prime

Let U_p(n) denote the [sharp minimum primitive-root valuation](https://github.com/eliottcassidy2000/each-problem/commit/1e20a008f2e9cb8af65346bd166bb421ddf36138) over order-n tournaments, with v(ζ−1)=1. For n≥3,

    min_(T,T') v(F_T(ζ)−F_T'(ζ)) = 2 + U_p(n−2).

Indeed the empty packing cancels. Every remaining basis column is (ζ−1)^2 times a basis column at order n−2; conversely the differences between the transitive board and the padded one-arc cores form the same triangular span, with diagonal 2, over the local ring. The first minimum is physically attained by choosing the least positive excess having that valuation, and comparing its physical core with the transitive board.

If M*(n) is the highest digit sum among record orders of the same parity as n, U_p(n)=n−M*(n). Among the orders n−1,n only n can add a record of that parity. Adjacent strict records alternate parity and their sums increase by one. Consequently the difference minimum is U_p(n)+2 at a strict digit record and U_p(n) at every other order n≥3. **The leading residue is common to every tournament exactly at digit-record orders.** At every other order two actual boards disagree in it. This does not claim all residues occur at every nonrecord order.

## The first ramified boundary, where a factorial contribution survives

Extend [Lagrange's first-window leading-residue law](https://github.com/eliottcassidy2000/math/blob/0fd060b2c712eab05f4df60cd1f8bbbc20a0d6ee/research/lagrange-cyclotomic-first-residue-window-and-apex-inversion-law.md). For odd p and n in {2p−3,2p−2}, n≥3, let j=n−p+1 and π=ζ−1. Write P_(p−1)(T) for the actual odd-cycle packing sum weighted by 2 per cycle, at excess p−1. Then

    F_T(ζ)/π^(p−1) ≡ j! P_(p−1)(T) + (j+1)(j−1)! (mod π).

Use A_m(1+π)=Σ_k k!S(m,k)π^(m−k). In a packing column the power is always n−k. For k≥p only k=n can contribute at valuation p−1: it occurs in the empty packing as n!, whose quotient modulo π is −n!/p≡(j−1)! by the cyclotomic relation and Wilson's theorem. For k<p, indices k<j have too high a power. For k>j any m≤p−1 of the correct parity is at most j, while m≥p reduces in the Stirling formula to m−(p−1)≤j. Thus these terms have an extra factor p and do not survive. At k=j there are exactly two nonzero contributions modulo p: m=j from the marked packing column and m=n from the empty packing. Both Stirling entries are 1 modulo p. Adding gives the displayed formula.

At n=2p−2 the constant vanishes; at n=2p−3 it does not. The latter is the additive offset the pre-boundary formula misses. Exact checks: 96 boards across p=3,5,7 and both boundary orders, using forward-edge subset DP and a separate literal cycle-packing census, with quotient comparisons in the cyclotomic ring modulo π^p.

This is a pointwise arithmetic result on actual boards. The three archived mechanisms are covering-factor telescoping, multi-component path contiguity, and converse-odd transfer, while the live apex law supplies the direct arithmetic comparison. The next question is higher-digit coverage and actual residue frequencies, not merely whether two boards disagree.
