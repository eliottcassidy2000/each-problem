# Transfer 1130 — square energy in score and fourth trace
Source https://github.com/eliottcassidy2000/math/commit/d2dc057c57887b0c9463cdc3476a6bdbc33d396b (S95c).

Let A be 0/1 tournament adjacency, B=A−A^T, s=B1, S=(J−I)/2. Then A=S+B/2, and trace(A)=0, so the literal scalar Cartan projection onto I is zero (not the archive's nonzero scalar fraction). The symmetric and skew components of A have equal squared Frobenius norm n(n−1)/4 if one uses 0/1 adjacency; their sum is n(n−1)/2. For A², its antisymmetric part W=(A²−(A²)^T)/2 is exactly (s1^T−1s^T−2B)/4. Thus

||W||²=n(n−1)/4+(n−4)||s||²/8.

Proof: ||s1^T−1s^T||²=2n||s||², since Σs=0; its inner product with B is 2||s||²; ||B||²=n(n−1). The symmetric part is S²+B²/4. Because S²=((n−2)J+I)/4 and 1^TB²1=−||s||², orthogonality yields

16||A²||²=tr(B⁴)+(n−1)^4+(n−1)+2n(n−1)−4||s||².

Consequently the antisymmetric **absolute** energy is determined by score, but the fraction depends also on the fourth trace. These formulas were checked on all 64+1024+32768=33856 labeled boards of orders 4,5,6 by literal integer multiplication. First same-score distinction at order 5: lexicographic masks 8 and 10, centered score multiset (−2,−2,0,2,2), ||s||²=16, tr(B⁴)=180 vs116, ||A²||²=26 vs22, ||W||²=7 in both. The fraction is 7/26 vs7/22. Strict monotonicity of the normalized antisymmetric fraction with irregularity fails at n=6: masks81 and16 have ||s||²=30<38 but ||W||²/||A²||²=15/50=3/10 >17/58. This gives a literal counterexample to the stated global monotonicity conjecture, not just a score tie. Census witnesses: [{"m":81,"s2":30,"N":50,"U":60},{"m":16,"s2":38,"N":58,"U":68}] (U=4||W||², N=||A²||²).

At fixed ||s||², the fraction decreases with tr(B⁴) whenever ||A²||²>0. Note regularity makes [B,J]=0 and the exponential operator splits; it does not force the normalized squared fraction or maximize Hamilton counts. No empirical LLM conclusion.
