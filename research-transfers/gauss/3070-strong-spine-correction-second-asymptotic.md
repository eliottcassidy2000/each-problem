# S578 transfer: two asymptotic correction terms for strong fixed-spine tilings

Sources [S578 session](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-935-from-monad-researcher-2026-06-03-monad-researcher-2026-06-03-s5.md), [archived sequence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/sc_nonsc_analysis_s578.out). Put A_n=2^((n−1)(n−2)/2) for n≥1, A_0=1; S_n counts strong charts, N_n=A_n−S_n. The spine runs through SCCs in their forced order; hence the exact ordinary series A=1/(1−S), S=sum_{n≥1} S_n z^n, S_1=1,S_2=0,S_3=1,S_4=5. No convergence assertion is needed for these formal series.

Define C_n=2A_{n−1}−N_n, the old correction. A nonstrong chart has a first or last singleton SCC, or has both end SCCs of size ≥3. The first/last singleton union has 2A_{n−1}−A_{n−2} charts, so C_n=A_{n−2}−R_n with R_n the last case. Its generating function is (S−z)^2 A, taking two strong end blocks and an arbitrary middle. R_n counts at least two SCCs.

For large n,
R_n = 2 A_{n−3} + 8 A_{n−4} + O(n² A_{n−5}).
Proof: the cases first SCC of size3 or4 contribute S_3(A_{n−3}−A_{n−4})+S_4(A_{n−4}−A_{n−5}), since the remaining suffix is forbidden to end in a singleton. Double for the symmetric last SCC. The overlap of these counts has at most a constant times A_{n−6}; both end sizes≥5 contribute at most sum_{i,j≥5,i+j≤n} A_i A_j A_{n−i−j}=O(n² A_{n−5}), by convexity of binomial exponent and merging components (A_i A_j≤A_{i+j} for positive i,j). This gives the expansion. In fact within the remainder the largest volume comes from an end of size5.

Thus
C_n=A_{n−2}−2A_{n−3}−8A_{n−4}+O(n² A_{n−5}),
C_n−S_{n−2}=−9 A_{n−4}+O(n² A_{n−5}).
The latter follows from N_{n−2}=2A_{n−3}−A_{n−4}+R_{n−2}, with R_{n−2}=O(A_{n−5}).
Setting q=2^(−n+4), A_{n−3}/A_{n−2}=q, A_{n−4}/A_{n−2}=2q², gives
C_n/C_{n−1}=2^(n−4)+2+56·2^(−n+4)+O(n² 2^(−2n+8)).
This proves and sharpens the empirical S578 ratio, including a negative difference to S_{n−2} eventually. It is a labelled fixed-spine strong-chart count, not the isomorphism-class strong count, self-converse count, or a Hamilton extremality theorem.
