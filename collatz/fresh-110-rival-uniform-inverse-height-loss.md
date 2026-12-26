# Fresh 110 rival length premium: the logarithmic loss is uniformly bounded

Heraclitus, Dec 26 2026. Extends Hadamard's exact negative-cycle inverse barrier on the 110 rail using the [finite distinct-trajectory range theorem](https://github.com/eliottcassidy2000/each-problem/commit/7f103fd78b2867e39572fc60994515248f64b15c) and [duration-free correction](https://github.com/eliottcassidy2000/each-problem/commit/4b41f2f22f73bb876ed641fd93f55158a5e0260d). The transfer needs the negative-magnitude map, not the original positive +1 map. The new result improves the additive O(log k) to O(1), uniformly in the positive m parameter. No unrestricted convergence or all-seed joining claim.

## 1. Uniform reciprocal bound for distinct negative-magnitude paths

Use the positive magnitude shortcut T_-(n)=n/2 if even, (3n-1)/2 if odd. Any positive input remains positive. Along a fixed length-b parity word with a odd steps,
    T_-^b(n) = (3^a n - c)/2^b,
where c>=0. The parity-to-residue bijection mod2^b holds exactly as on the positive side, since 3 is odd and the sign change only negates the affine constant. Take b=floor(log2 M) for M>=2. In a finite distinct-state T_- segment S, discard at most b terminal starting states whose b-step successors fall outside the segment. Among the other starts <=M, the multiplier >1/2 condition 3^a/2^b>1/2 is satisfied by O(2^(b H)/sqrt(b)) parity words by the elementary binomial tail, where H=H2(log2/log3)<1. Each word has at most two starts <=M in its residue class. All remaining starts have successor <=M/2, since c>=0, and that successor is in S. The successor map is injective on those marked starts because the segment is literally distinct. Thus uniformly over every finite distinct negative-magnitude trajectory segment,
    # {n in S: n<=M} <= # {n in S: n<=M/2} + O(M^H/sqrt(log(2M))) + b.
Iterating on dyadic scales absorbs the terminal sum O(log² M), yielding the same absolute bound
    # {n in S: n<=M} <= C M^H/sqrt(log(2M)).
In contrast to the +1 proof, no positive carry envelope or 3M/4 cutoff is even needed.

It follows by dyadic summation that sum_(n in S) 1/n <= C0 independently of segment length and seed, and the upper tail on n>=W is O(W^(H-1)/sqrt(log(2W))). An actual finite inverse chain of distinct odd magnitudes, read in reverse, is the odd subsequence of a finite distinct shortcut trajectory: any repeated intervening even state would give a repeated next odd endpoint. Thus every fresh inverse chain from the known negative 5/7 cycle, after leaving it and before the final chosen inverse endpoint, enjoys this same uniform bound. All its fresh magnitudes z_i>=9, so
    product_i (1-1/(3z_i)) >= exp(-C0/2)>0
uniformly; use -ln(1-t)<=t/(1-t)<=3t/2 for t<=1/3. The logarithmic harmonic loss from counting all distinct odds has disappeared.

## 2. Linear fresh-rival premium with bounded additive loss

Take k>=1, m>=1, x=8^k m-5 and y=9^k m-5 on the prescribed k repetitions of 110 shortcut word. Consider a genuine positive odd rival ending at the same y with a different last odd predecessor, and of total odd length 2k+h, starting below x. Hadamard's earlier exact congruence argument excludes lengths <=2k, so h>0. The first 2k inverse odd steps lift, by congruence mod 3^(2k), to a fresh inverse branch of the negative magnitude 5. Distinctness holds for that finite negative branch: a repeated state would be on a cycle, and its forward image eventually reaches the 5/7 cycle, which it left. Let s be the total inverse halving cost, u the terminal negative magnitude after the 2k inverse odd operations. Inverse balance gives
    2^s = (u/5) 9^k product_i (1-1/(3z_i))
          >= (9/5) exp(-C0/2) 9^k
since u>=9. The parallel actual positive predecessor of y at that depth is X=2^s m-u, and Hadamard's elementary negative-branch bound u<=5*2^s/(14/5)^(2k) gives X>=c 9^k m with absolute c>0 (adjust finitely many k if needed; already the factor 1-5/(14/5)^2 is positive). This is literal trajectory geometry, not an independent parity sample.

Every further positive inverse odd operation Z'=(2^e Z-1)/3 with e>=1 satisfies Z'+1>=(2/3)(Z+1). Thus after h further odd inverse steps the proposed smaller positive seed z satisfies z+1>=(2/3)^h(X+1). Since z<x, z+1 < 8^k m. Combining
    (2/3)^h c 9^k m < 8^k m,
we obtain the uniform bound
    h >= [ln(9/8)/ln(3/2)] k - C1
with absolute C1 and leading coefficient 0.2904887086... . The m cancels. The new part is the uniform O(1), versus the earlier O(log k) from a mere distinct-odd harmonic bound. A common terminal branch of q odd steps can be charged separately as in the prior work; the fresh segment's correction still has the same bounded loss, not a logarithmic penalty.

Scope: the argument uses the prescribed exit, a genuinely different last odd predecessor, and actual integer inverse words. It does not exclude later, longer rivals, arbitrary positive starts, or a different meeting point on the ascent. It establishes the width-free signed reciprocal transfer and strengthens the lower premium, not Collatz convergence.
