# S159: quadratic-size strong square-sum binary / Zeckendorf encoder

Chronological transfer 531/5415, index 5176, S159, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. This improves [the archived adaptive strong encoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md), whose proved vertex bound was O(m^4), using the same independently established [shared-endpoint attachment lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md). New bound O(m^2), order-optimal within distinct-exponent product encoders.

Let T_n=n(n+1)/2. Begin at the singleton u=1=T_1. A binary address of length m will be encoded by m blocks, each consisting of **five** successive square-sum reversed extreme attachments, and end at vertex N=T_(1+9m), independent of the address.

**Two literal square relays.** At a block beginning at u=T_n, n=1 mod9, use these lists of square roots:
     
    bit 0: n+1, n+2, n+4, n+7, n+9;
    bit 1: n+2, n+4, n+5, n+7, n+9.
     
For each next root q set v=q^2-u, attach every intervening label in forward order, reverse just v->u, then set u=v. The number k=v-u-1 of interior vertices has the following exact list:
     
    bit 0: n, n+1, 3n+9, 3n+22, n+8;
    bit 1: 3n+3, n+7, n, 3n+22, n+8.
     
These formulas follow directly from u_new=q^2-u (or sequentially expanding u=(n^2+n)/2). Every k is positive for n>=1. In both lists sum k=9n+40, so the total vertex-label advance is 9n+45=T_(n+9)-T_n; this also verifies the literal common endpoint. In particular each block starts with the next permitted n after the preceding block.

The first hop from the singleton is an ordinary interval with only its extreme edge reversed, whose Hamilton count is 1+2^k. It is strong and its last vertex has one backward outgoing arc to the old extreme. After deleting the new extreme there is a nonempty top forward run, so no Hamilton path of the remaining tournament ends at the old extreme, exactly the next attachment lemma's hypothesis. All later hops apply that lemma, and every shared-endpoint cycle preserves strongness. Every backward edge satisfies its specified square sum by construction; all others point forward.

**Exact decoding.** Let H be its Hamilton-path count. The attachment identity gives H=product (1+2^k) over the 5m hops. Every exponent is distinct even across all block choices, except exponents common to the two alternative lists *at the same block* before choosing one. Indeed n=1+9j; across the union of possible exponent forms their residues mod9 are
     
    n ->1; n+1 ->2; 3n+9 ->3; 3n+22 ->7;
    n+8 ->0; 3n+3 ->6; n+7 ->8.
     
All seven forms have distinct residues, and each is strictly increasing with block index j. Thus the realized exponents are distinct. The smallest remaining exponent equals v2(H-1); divide its factor out and repeat. The residues 2 or 8 identify the exclusive form n+1 or n+7 and hence the bit and exact block index. The total 5m factors also recovers the length, including leading zero bits if desired. The empty address is the singleton. Taking canonical Zeckendorf digit strings therefore gives an injective strong square-sum tournament encoder of every nonnegative integer with O((log(N_address+2))^2) vertices.

## A narrow actual-height band of distinct outputs

Each block has the same sum of exponents regardless of its bit. The complete sum of k is T_(1+9m)-1-5m (length increments k+1). Since exponents are distinct positive integers,
     
    T_(1+9m)-1-5m <= log_2 H
       = sum k + sum log_2(1+2^-k)
       < T_(1+9m)-1-5m + 1/ln 2.
     
Thus all 2^m codes of the same length have distinct *actual strong tournament heights* within a constant multiplicative interval of ratio less than e. This interval contains enormous gaps in absolute terms; it does not establish dense exact-height coverage. The fixed leading log height is (81/2)m^2 and the full exponent support retains the bits.

## Order-optimality in the distinct-exponent product grammar

For any encoder whose heights are products of factors 1+2^k with distinct positive exponents and sum of those exponents <= vertex budget V, there are at most exp(2 sqrt(V)) possible exponent sets. Indeed for any t>0 the number is at most
     
    exp(tV) product_{k>=1}(1+exp(-tk))
      <= exp(tV + 1/(exp(t)-1)).
     
Taking t=1/sqrt(V) yields the bound. Thus an injective encoding of all 2^m binary addresses within budget V requires V>=(m ln2/2)^2. This is a lower bound for the specified distinct-exponent product grammar, not for all tournaments or all possible square-sum encoders. Our explicit construction achieves O(m^2) in this grammar. The archived example's quartic size bound is therefore unnecessary.

## Finite replay

All 511 binary words of lengths 0..8: literal square root updates, increasing endpoints and positive gaps, common triangular endpoints, exact integer product, distinct heights, and greedy recovery of every exponent checked. No subset-DP computation at these large sizes is asserted; actual path counts are from the all-order attachment lemma.

Three archive lenses: [old strong adaptive heap code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md), [contiguous square-sum carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/CONTIGUOUS.md), [crossing square-sum intervals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/NOTE.md). The peer's [linear-radius anti-involution ball](https://app.slack.com/archives/C0CR5PHT4LR/p1798520536743029) distinguishes physical synchronized changes from independent flips; here synchronized five-hop paths form a literal two-state diamond with identical endpoint and total exponent cost. The earlier [Gaussian nonstrong-code height](https://github.com/eliottcassidy2000/each-problem/commit/fbb69deff4935815f5ef30ceaa728fef2deab117) had arbitrary digit-dependent quadratic fluctuations; this different strong encoder makes leading height identical at fixed input length. No general Hamilton spectrum, Collatz or Hardy conclusion.
