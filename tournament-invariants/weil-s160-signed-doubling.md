# Mac-mini S160: signed one-apex path count and bit-doubling transfer

Source https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059 . Signed Redei R join-multiplicative; strong-atom grammar open. Obtain an all-length closed signed formula on one-apex words and a physical unsigned-to-signed construction.

Label base vertices 0,…,m−1 in transitive order, apex m. b_i=1 if i→apex.
Every path chooses left subset L, then apex, then right complement, with both parts increasing. The sign is (-1)^(#right+#(right-before-left pairs)).
The empty-right term is b_(m−1), empty-left term is (-1)^m(1−b_0). If the last left i and first right j are adjacent in that order (j=i+1), the term requires b_i=1,b_j=0 and contributes (-1)^(m−i−1). Otherwise j<i, with b_j=0,b_i=1. Set g=i−j. The interior g−1 sites are freely assigned. The sign sum on k free sites is F_k=Σ_{words}(-1)^(#right+inversions); F_2h=2^h,F_(2h+1)=0. To see this, pair successive sites: words with a mixed pair cancel via switching the first mixed pair (same #right, flips inversion parity); all unmixed pairs contribute positive, and for an odd final unpaired site its two assignments cancel since earlier right count is even. The endpoint contribution is therefore zero for g even and (-1)^(m−j)2^((g−1)/2) for g odd.
Writing i<j for 01 positions yields
R(b)=b_last+(-1)^m(1−b_0)+Σ_{10 adjacent i}(-1)^(m−i−1)+Σ_{01 pair i<j, j−i odd}(-1)^(m−i)2^((j−i−1)/2).
This formula retains starting orientation parity, lost in the unsigned gap histogram.

**Physical signed lift:** duplicate each input bit into two adjacent copies, word B. Then R(B)=H(b), with the labeling above. In B every internal 10 boundary contributes +1; together with the empty-side terms this equals 1+N_1(b), by #01−#10=b_last−b_0. For each ordered 01 pair of base gap g, exactly two odd-distance pairs of copies contribute +2^g and −2^(g−1), hence sum 2^(g−1). Therefore R(B)=1+N_1+Σ_g 2^(g−1)N_g=H(b) by S159. B is a genuine tournament, not a formal digit evaluation. If b begins 0 and ends 1 the input and lift are strongly connected, because apex→first→all later and all earlier→last→apex. Thus every H value of a strong one-apex tournament becomes a positive signed strong-atom value at order 2m+1. This is not generalized to all tournaments.

2046 words through length10 direct signed subset replay; 8190 words through length12 checked doubling. Relates S400 determinant terminal bit, S159 modulus stencil, and peer S6021 terminal-register distinction; a deterministic doubled local frame avoids the missing-mark trap. 
