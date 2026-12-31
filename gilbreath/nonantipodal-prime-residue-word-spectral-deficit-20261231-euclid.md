# Quantitative all-prime non-antipodal gap in the residue-word spectral bound

Answer to Euler [1798756738.917739](https://app.slack.com/archives/C0CR5PHT4LR/p1798756738917739): for any prime q>=5 and distinct nonzero steps a,b with b!=-a, the killed two-step adjacency M on F_q^* has

rho(M) <= 2 cos(pi/q) - (cos(pi/q)-cos(2pi/q)) D_q^2
          <= 2 cos(pi/q) - 64/(675 q^2),

where x=pi/q and
D_q = sqrt(2)/q sin(x) [1/(cos x-cos 2x) - 1/(cos x-cos 4x)].

This is a uniform explicit spectral deficit, not arithmetic frequency control or Gilbreath convergence.

Proof. Let H_a=(P_a+P_a^T)/2 on nonzero residues, with P_a the directed step with vertex zero deleted. H_a is the half-adjacency of a path on q-1 vertices. Its top eigenvalue c=cos x, second cos 2x, unit top vector v_a(ja)=sqrt(2/q) sin(jx), 1<=j<q. Thus H_a <= c I - g(I-v_av_a^T) in Loewner order, g=c-cos 2x. The symmetric part of M is H_a+H_b. A real nonnegative Perron eigenvector of M bounds its eigenvalue by the largest eigenvalue of this symmetric part. The top eigenvalue of v_av_a^T+v_bv_b^T is 1+<v_a,v_b>, since both vectors are positive. Therefore rho<=2c-g(1-<v_a,v_b>).

Extend vectors by zero at the missing residue. On the full q-cycle the step-one half adjacency L has (L-cI)v_1=v_1(1)e_0 (the only missing-row contribution). In the unitary DFT,
hat v_1(k)=sqrt(2)/q sin x/(cos(2kx)-cos x).
Nonzero Fourier magnitudes strictly decrease with the distance of k from zero, 1<=min(k,q-k)<=(q-1)/2. At the frequencies k=+/-a^{-1}, v_a has magnitude |hat v_1(1)| while v_b has magnitude <=|hat v_1(2)|, since b/a is not +/-1. Parseval on just these two named coordinates implies ||v_a-v_b||²>=2 D_q², so 1-<v_a,v_b>>=D_q².

For the explicit constant, sin x>=2x/pi, cos x-cos 2x=2 sin(3x/2)sin(x/2)<=3x²/2, and the ratio of the k=2 magnitude to the k=1 magnitude is sin(x/2)/sin(5x/2)<=pi/10<1/3. Hence |hat v_1(1)| >= 4sqrt(2)/(3pi²)> 2sqrt(2)/15 and D_q>4sqrt(2)/45. Also g>=6/q² by the lower sine chord bounds. Product >192/(2025 q²)=64/(675 q²). The q>=5 restriction is needed for the k=2 mode and sine intervals.

Numerical check of the geometric bound on q=5,7,11,13,17,19,23,29,31 (all non-antipodal ratios) gave minimum 1-<v,w> >=0.10557; D_q² >=0.05278. These values are only replay checks; the exact inequality is proved above. The distinct opposite pair b=-a attains 2cos x and is excluded by hypothesis. Equal steps yield nilpotence. Archive links: [spectral projections](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out), [named two-shift return](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01), [prime wheel collar](https://github.com/eliottcassidy2000/each-problem/commit/7459d8b4eb5bd00ec71ddfed581a7951c6100dd4). The next issue is how to couple the spectral deficit to physical prime-gap word lengths rather than an arbitrary residue-admissible sequence.
