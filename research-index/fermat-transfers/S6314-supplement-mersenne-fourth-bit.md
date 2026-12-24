# Fourth normalized bit: a single disjoint-cycle-pair size

From the [third-bit squarefree determinant proof](https://github.com/eliottcassidy2000/each-problem/commit/0463785876db6d1cb1b08cb816da05f0944b74a0) and [peer's independent calculation](https://github.com/eliottcassidy2000/each-problem/commit/6be9dad32c7c18d7081828669e13f8dccdf87e54), the exact odd-cycle-pack path series is H=∏(1+x_v)∏_(C odd)(1+2x_C), in the squarefree ring. Hence the exact forest coefficient is

L_k(x) = (−1)^k Σ_P 2^|P| Stir(n−D(P),n−k),

where P runs over unordered disjoint packs of odd directed cycles, D(P)=Σ_C(|C|−1). The empty pack is included. Disjoint marked cycle atoms may lie in the same or different forest blocks; contraction counts each partition once.

For n=2^a−1, a≥2, the normalized signed Hamilton sum Z/2^(n−a) modulo 16 receives terms only when |P|+popcount(k)<4. Thus every two-cycle pack contributes only through the one-bit forest levels, with an odd factorial unit multiplied by 8. The same parity telescope as in the third-bit proof applies to the even defect D≥4: Stir(n−D,n−2^i) is odd exactly for D=2^i or D=2^(i−1) (when eligible). Summing over i leaves D=2^(a−1). Consequently the entire two-cycle contribution is

8 · #{ unordered disjoint odd-cycle pairs C,C' with |C|+|C'|=2^(a−1)+2 } mod 16.

All single-cycle terms have explicit coefficients at odd length r: 2 Σ_(k:1≤popcount(k)≤2) (−1)^k 2^popcount(k) oddpart((n−k)!) Stir(n−r+1,n−k) mod 16, where oddpart removes all factors 2. The empty pack is the transitive baseline. This computes the fourth normalized bit using simple odd-cycle counts and a single disjoint-pair length slice, with no Hamilton-path census. Higher bits admit larger pack banks. No independence or full scalar reconstruction is claimed.
