# Equal Hamilton count and equal entire untyped OCF do not fix the typed GS polynomial

Source [Opus S37](https://github.com/eliottcassidy2000/math/commit/b1084c4fa99b61f0b14006ad5d669bbd6295c47a). The corrected odd-cycle expansion is U_T=sum_{packs} 2^q p_1^(n-sum lengths) prod_{C in pack}p_|C|. The ordinary independence polynomial is I_T(x)=sum_{packs}x^q; principal specialization at one evaluates I_T(2), not another application of the factors 2 to U_T.

Here is a strong pair with the same entire sorted score multiset, the same I_T(x), yet different typed GS invariants. Out-neighbor bit masks on labels 0..6:
A=[124,49,42,18,4,88,30]
B=[2,12,73,97,47,71,19].
Both have sorted outdegrees (1,2,3,3,3,4,5). Directed odd cycle counts (c3,c5,c7) are (9,16,5) and (9,15,6). Both have five unordered pairs of disjoint triangles. Thus
I_A=I_B=1+30x+5x^2, H_A=H_B=81,
yet U_A-U_B=2p_1^2 p_5-2p_7. Principal specialization p_i=t yields exactly 2(t^3-t), so two evaluations at t=1 and t=2 separate the typed pair while any number of ordinary fugacity reads do not. The cycle counts follow by listing odd cyclic words with smallest vertex first and testing disjoint triples; strong connectivity follows by reachability closure.

Seven is the first possible order with fixed scores: through 6, the score sequence determines c3 via c3=binom(n,3)-sum_v binom(d_v,2); the only other possible single odd length is 5, determined by the linear ordinary packing coefficient, and pairs of triangles are the only possible double pack. No higher pack fits. For every later order, ordinal padding by transitive vertices multiplies U_T by p_1^r and preserves the entire I_T and equal scores. The padded witnesses need not remain strong. This is a physical collision of information registers, rather than an abstract relation in the polynomial basis; compare the peer's rational-fugacity exception atlas, which changes the evaluation variable but cannot recover lost typing.