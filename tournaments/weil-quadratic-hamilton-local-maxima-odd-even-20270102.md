# Complete local maxima of the quadratic Hamilton projection: odd/even score barrier

Transfer 1010, kind-pasteur:2026-03-14:S73, actual grand_synthesis.py diff at d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9. The archive links low-level Fourier energy to landscape unimodality. It even prints 24 << 9 at n=4, so the displayed random landscape comparison cannot be accepted. Also its energy extrapolation and universal majority transitivization are not proved. Here is the exact ALL-order landscape of the quadratic projection, as distinct from the true Hamilton polynomial. AI-assisted proof.

For n≥2 let d_i be outdegree and V(T)=n^(-1) sum_i (d_i−(n−1)/2)^2. The normalized quadratic Walsh projection of Hamilton count equals a constant minus a positive multiple of V: its degree-two support consists of two-edge paths, each with normalized coefficient 2/(n(n−1)) times its oriented sign. Equivalently with skew sign A, r_i=sum_j A_ij=2d_i−(n−1), its degree-two term is 1−sum_i r_i²/[n(n−1)] (n≥3; n=2 gives zero). Thus local maxima of that projection are precisely local minima of V under one arc flip.

**Theorem.**
* At every EVEN order, these are exactly the balanced-score tournaments (all degrees n/2−1,n/2), so the quadratic projection has no suboptimal local maxima.
* At every ODD order, they are exactly the regular tournaments and those with score levels c−1,c,c+1, c=(n−1)/2, the low/high levels of equal size t≥1, all arcs from low to high, and 1≤t≤floor((n−2)/3). For each such t a tournament exists. The maximum local-minimum variance is 2 floor((n−2)/3)/n, attained at every odd n≥3 (zero at n=3).

Proof. Flipping u→v changes the sum of squared scores by 2(d_v−d_u+1). Thus stability is exactly d_u−d_v≤1 on every arc. It holds automatically if the range is ≤1. If highest u and lowest v differ by ≥2, necessarily v→u. If the gap is ≥3, a path u→w→v would require both differences along its edges ≤1, impossible. But
d_u−d_v=−1+#(u→w→v)−#(v→w→u),
a contradiction. So the range is ≤2.

For range two denote the low, middle and high class sizes by l,m,h, center score c. Every low vertex beats every high vertex, a necessary and sufficient stability condition in this range. Averaging within the extreme classes gives
c+1≤(h−1)/2+m, c−1≥(l−1)/2+h.
On subtraction, 2≤m−(l+h)/2, i.e. m≥(n+4)/3. In even order n=2k, the mean k−1/2 is strictly between the extremes, so c=k−1 or k. By reversal take c=k−1. The mean identity h−l=n/2=k implies h≥k+1, yet every low vertex beats all h high vertices, impossible at low score k−2. Thus range two never occurs at even n.

For odd n the same mean identity forces c=(n−1)/2 and h=l=t. The previous size inequality says m=n−2t≥t+2. To realize every admissible t, put a balanced tournament on H (regular when t odd) and its converse on L, under a fixed bijection between the two named t-sets. Orient L→H. Put a regular tournament on the odd m-site middle M. If high vertex i has internal degree e_i, choose it to beat exactly r_i=c+1−e_i middle vertices, and make its corresponding low vertex beat the complementary subset of M. These quotas belong to [0,m]: for odd t they are (t+m+2)/2, and for even t they are (t+m+1)/2 or (t+m+3)/2; the latter are allowed since m is odd and m≥t+2 implies m≥t+3. Each high vertex now has degree c+1. Each low vertex has degree (t−1−e_i)+t+(m−r_i)=c−1. Each middle vertex gets exactly one win against every high/low pair, and its internal score (m−1)/2 gives total c. All edges between extreme levels point upward, so stability holds. Regular odd and balanced even tournaments exist by the cyclic constructor and one deletion. Finally V=2t/n in the odd range-two case, proving the maximum local-minimum variance exactly.

This is a literal separation between odd/even quadratic optimization. At odd n≥5 nonregular quadratic local maxima coexist with the regular optimum, while at even n true Hamilton local traps cannot be detected by the quadratic landscape alone. E.g. archival n=6 trap score (1,2,2,3,3,4) has range 3, so it is not a local maximum of the degree-two projection at all.

## Independent finite replay
All labeled boards n=2..6 (33,866 boards). For each check all oriented edges against d_u−d_v≤1. Stable score histograms:
n2 (0,1):2
n3 (1,1,1):2
n4 (1,1,2,2):24
n5 (1,2,2,2,3):40; (2,2,2,2,2):24
n6 (2,2,2,3,3,3):2640.
The 40 nonregular stable n5 boards all have actual H=15 by literal path counting. Hence the quadratic projection's suboptimal maxima need not be suboptimal maxima of H, either. These observations do not prove unrestricted Chan–Pak.
