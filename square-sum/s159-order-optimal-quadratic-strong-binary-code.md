# S159: quadratic strong square-sum binary code via four-step rejoining

Source [S159](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md) gives a strong square-sum digit code of size O(m^4) for m digits. We replace it by an exactly rejoining block code of size Theta(m²), with a matching order lower bound within product-of-attachment-factor codes. It works for arbitrary binary strings, so also for the Zeckendorf normal form. No cofinite count spectrum assertion follows.

Use archive S158's attachment lemma: from top u with the certified zero-endpoint property, append k interior vertices and new top v=u+k+1 with only v->u reversed. When u+v is a square this is a legal square-sum attachment; H multiplies by 1+2^k and the property persists. Each attachment also preserves strongness when k>=1 because its cycle intersects the old strong core.

Start at u=28=T_7, using S158's 265-path core and contiguous attachments n=4,5,6. This is strong and has H0=265*17*33*65. For q=8,16,24,... the current top is u=q(q-1)/2. Write one bit as four square-root choices, each updating v=root²-u and k=v-u-1:

    bit 0: roots q, q+2, q+5, q+7
    bit 1: roots q+1, q+3, q+4, q+6.

Direct expansion gives these interior lengths in chronological order:

    bit 0: q-1, 3q+3, 3q+16, q+6
    bit 1: 3q, q+6, q-1, 3q+19.

All positive since q>=8. Both sums are 8q+24, so both four-step blocks finish at u+8q+28=(q+8)(q+7)/2. Thus each bit resets the exact same physical boundary, regardless of earlier digits. Unlike the old strictly increasing k strategy, within a block the lengths need not increase; globally they remain distinct because the residue classes below separate them.

## Exact recovery and height cost

The literal count is H0 times the product of (1+2^k) from every block. Low lengths q-1,q+6 are respectively 7,6 mod8 and independent of the bit. All high lengths are 0 or3 mod8. In mod24, the high offsets are {3,16} for bit0 and {0,19} for bit1, since 3q is a multiple of24. Thus high lengths separate not only from all low ones but from one another across blocks, and identify the bit and its exact q-address. Within each string every exponent occurs just once; the archive's greedy valuation decoder recovers the entire multiset by repeatedly subtracting 1, taking v2, and dividing by the corresponding factor. This proves injection on all finite binary strings (including variable lengths, by recovered factor count).

For m bits the final order is exactly

    u_m = 8(m+1)(8(m+1)-1)/2 = 32(m+1)^2-4(m+1).

The logarithmic height is log2 H0 + sum of lengths + bounded additive correction (<1/ln2 for all these distinct positive exponents). Sum of lengths = u_m-28-4m, so log2 H differs from this fixed quadratic by less than one bit plus the fixed base shift. Both binary strings of equal length therefore encode different counts in a very thin multiplicative window at identically the same order. Since every use of a square root r satisfies u+v=r², all backward arcs have square-sum endpoints.

For Zeckendorf input N the word length is O(log(N+2)), yielding O(log²(N+2)) vertices rather than S159's O(log⁴(N+2)). Retaining the leading 1 or using the empty word for zero gives the exact unique natural-number encoding.

## Optimal order within attachment-factor codes

Suppose any code from a fixed seed uses factors 1+2^k with k>=1 on at most U new vertices total, allowing repeated factors and arbitrary order. Its output count is determined by a multiset of positive k with sum<=U. For any a>0 the number of these multisets is bounded by

    exp(aU) prod_{k>=1}(1-exp(-ak))^-1 <= exp(aU+2/a).

Indeed log of the product = sum_{h>=1} 1/[h(exp(ah)-1)] <= (1/a)sum 1/h² <2/a. Set a=sqrt(2/U); the number is at most exp(2sqrt(2U)). To encode all 2^m distinct m-digit strings injectively therefore requires U >= m²(log 2)²/8. Thus quadratic order is optimal up to constants in this named construction class, even if repeated lengths are permitted. No lower bound is claimed for arbitrary strong tournament encodings.

Audit: 20,000 exact integer four-step block replays (10,000 q addresses, both bits) verify all four lengths, positivity and identical closing top. The proof establishes all words, without enumerating exponential paths. The initial count and attachment lemma are explicitly inherited from S158. S158's unconstrained dyadic product code has quadratic address cost; this construction makes it strong with rejoining, without assuming all its residues remain covered. The earlier S159 adaptive increasing-exponent code is credited; this is a different order-optimal encoding.

Connections: the paired root choices are an exact square-sum version of S119's adjacent-pair carry, S143's complement arc register, and S148's Pell birth plateaus. The KPS S20 injective dyadic cone independently prices distinct output counts rather than presentations; the present quadratic lower bound prices vertex resources. The wider quotient-library bound of peer S175 is another representation resource theorem, not a shortcut to any universal spectrum result.
