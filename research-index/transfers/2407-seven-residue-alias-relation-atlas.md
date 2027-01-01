# Seven-residue Fourier alias compression of the short-relation atlas
Transfer 2407, source mac-mini June21 S21c https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51092-L51101. It proposes the normalized gK8 payoff U=p0+p3/10+p6 for the wide region. This strengthens Hardy's actual positive-kernel absolute-relation atlas (Slack 1798821858.406959 and 1798821939.604669), which used degree58, cutoff66000 and 2055 primitive directions for the same bounded bases. We exploit the seven-sector grid itself to sharpen the absolute Fourier coefficient sum.

## Result
For any anchored B subset [0,14] with size k-2, k=8..12, physical outsiders 14<V<W, let E=B union {V,W}. The cap U(E)<=cap_k holds if E avoids either of these two relation banks (including axes):
(A) all nonzero integer (a,b) with |a|,|b|<=30 satisfy |aV+bW|>=24000;
(B) all nonzero (a,b) with |a|,|b|<=38 satisfy |aV+bW|>=15200.
Thus for V>=24000 a failure requires a primitive positive ordered direction in each respective bank, 555 or 899 possibilities respectively. If V>=1368000, both short relations must be parallel: for (a,b) from A and (c,d) from B eliminate W to get |ad-bc|V <38*24000+30*15200=1368000. Then primitive directions coincide, giving a SINGLE residual |aV-bW|<15200 with a,b<=30. This still leaves an absolute short-ray atlas, not a proof on those rays.

## Weighted smoothing instead of entire-circle worst case
On each actual base cell let f_M(y,z) be the normalized payoff on the two fast sector labels. Its range R_M is 0 for |M|=0, .1 for |M|=3,4,5, 1 otherwise. From the exact base scans of 2405 (replayed with this added read), the total length-weighted range is at most .842, and sum of cell ranges <=340.2 across all 13442 bases. Minimum cap-minus-iid frozen mean >=456164/2340975.

Let J_n be normalized square of the Fejer n kernel, of degree N=2(n-1). It is a nonnegative probability kernel with Fourier weights w_j=C_j/C_0, C_j=sum_i(n-|i|)_+(n-|j-i|)_+. Write mu=integral |t| J_n(t) dt on [-1/2,1/2]. For a fast physical clock V the event that its sector changes under a shift t, for |t|<=1/7, is a pulse with period 1/(7V) and active length |t|/V per period. On an arbitrary base interval I, its measure is <=7|t| |I|+|t|/V (oscillation of its centered periodic primitive <= pulse length). For |t|>=1/7 the same bound is immediate from |I|. Hence smoothing both coordinates one at a time costs at most
mu [14 * .842 + 340.2*(1/V+1/W)].
This uses the actual base range, not a decorrelation hypothesis.

## Seven-by-seven Fourier alias grouping
Let D_rs be the normalized discrete Fourier transform of the 7x7 cell payoff table, r,s in Z/7. Its continuous Fourier coefficient at (a,b) is D_(a mod7,b mod7) times two phase factors of modulus one and sinc(pi a/7)sinc(pi b/7). This follows by integrating each constant rectangle. Sinc is exactly zero at nonzero multiples of seven. Include the J_n weights and set
A_r=sum_{|a|<=N,a≡r mod7} w_a |sinc(pi a/7)|.
Then A_0=1, and the total absolute nonconstant smoothed Fourier mass is
sum_{(r,s)≠(0,0)} |D_rs| A_r A_s
<= (R_M/2) sqrt((sum_r A_r^2)^2-1).
The last inequality is discrete Parseval and Cauchy: variance of a real payoff in a range R is at most R^2/4. Crucially it groups aliases by the actual seven-sector marks, not a blind (2N+1)^2 frequency count.

In the absence of a relation below H, every nonconstant physical mode integrates on a base interval with magnitude <=1/(pi H). Therefore the residual sum is <=340.2*C/(pi H), C=(1/2)sqrt((sum A_r^2)^2-1). The constant mode is the iid frozen mean. The axes also ensure V,W>=H, so the smoothing bound can use 2/H.

Pair A uses n=16, N=30, mu<.013229, C<8.25, H=24000. Total error is bounded above by the rational number 1216064736073397/6283180000000000=.1935428773..., strictly below the smallest iid margin. Pair B uses n=20, N=38, mu<.010568, C<9.68, H=15200; total bound57902998223231/298451050000000=.1940117088..., also strictly below margin. Exact rational replay uses pi bounds 314159/100000<pi<355/113; the Fourier series of |t| gives mu=1/4-2/pi^2 sum_{odd j<=N} w_j/j^2. Floor those summands at denominator10^15 for a certified upper bound. For A_r use sinc bound min(1,7/(pi|a|)) with exact multiples-of-seven zeros, round each rational term upward at denominator10^9. Squaring gives the displayed C upper bounds without any floating root test.

This is a strict improvement to the team's absolute short-relation atlas, not a new independence assumption. Both kernel choices use the exact 2405 iid-side margins and verified ranges; neither solves the remaining fixed affine rays. Connections to the literal 2401 half-sector transfer and 2399 CRT gate as marked alias decompositions. Hardy's complementary derivation is acknowledged; no unrestricted LRC or Lean replay.
