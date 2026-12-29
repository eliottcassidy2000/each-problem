# S26 — same congruence, different exact physical sheet laws

Transfer 323/5399, named index 2605. Source [mac-mini S26](https://github.com/eliottcassidy2000/math/commit/8c2f461c9e4b695c9330d21ec2d1564212e24851). The archive proposes replacing the physical sheet-count CV by a constant depending solely on Gamma_0(14). The following two primitive three-speed families have identical speed residues, identical limiting pairwise safe probabilities, but provably DIFFERENT limiting physical sheet CV. One has an exact finite-height histogram.

## Exact residue-one cluster model

For integer N>=5 let h=1/N, and suppose all distinct positive speeds v_i are 1 mod N. Define N_R(t)=number of a mod N such that every speed is safe at t+a/N. Write t=u/N with 0<=u<1, uniformly; this suffices since N_R has period 1/N. For almost every u, write q_i=floor(v_i u) mod N. The two forbidden shifts for speed i are {-q_i,-q_i-1}. Thus N_R(u/N) is exactly N minus the size of the union of those cyclic dominoes. Endpoint null sets cannot affect this distribution but must be retained for a closed-set witness.

At N=14 choose the primitive cluster (1,1+14K,1+28K), K>=1. Set a=1+14K. On the q=floor(au) cell write au=j+r (0<=r<1); the three starts are 0,j,2j+e where e=floor(((2a-1)r-j)/a). The three values e=-1,0,1 have r-lengths respectively j/(2a-1), a/(2a-1), (a-1-j)/(2a-1). Consequently the joint weight for residue s=j mod14 and e is
[
\frac{(J_s,a C_s,(a-1)C_s-J_s)}{a(2a-1)}
]
where C_0=K+1,J_0=7K(K+1); for s=1,...,13, C_s=K,J_s=Ks+7K(K-1). The safe counts for the three e values by s=0,...,13 are
```
11 12 11
11 10 9
9 8 8
8 8 8
8 8 8
8 8 8
8 8 9
9 10 9
9 8 8
8 8 8
8 8 8
8 8 8
8 8 9
9 10 11
```
Summing the explicit finite weights and cancelling a proves the all-height histogram:
[
P(N_R=8,9,10,11,12)=\frac{(18K,4K,3K,2K,K+1)}{28K+1}.
]
In particular E N_R=(244K+12)/(28K+1), E N_R²=(2162K+144)/(28K+1). As K→∞ these tend to 61/7 and 1081/14, and CV²→125/7442.

## The independent-phase limit at the SAME residues

Now choose (15,1+14K,1+14K²) with K a positive multiple of 15; the family is primitive because its first speed is 15 and the others are 1 mod15. All speeds again 1 mod14. On the full t circle, the joint phases of these three speeds converge to independent uniform torus points. Indeed the Fourier test for any fixed nonzero integer vector is eventually zero: the integer frequency is a nonzero polynomial in K (the constant-only frequency is 15m_0). Since boundaries of the domino conditions have Haar measure zero, this yields the limit of the complete occupancy law. In contrast, for the arithmetic cluster, the two phases (t,14Kt) become uniform on the two-torus, and its three phases converge to (x,x+y,x+2y). Any PAIR of these is uniform because the corresponding integer matrix has nonzero determinant, but the triple obeys a relation.

For the independent limit the three domino starts are independent uniform in Z/14. Enumerating the 14³ ordered starts gives masses for N_R=8,...,12 proportional to (1260,840,546,84,14), with denominator 2744. More generally for d independent starts and any N>=5, let q_j=(N-j)/N. The first two moments are N q_2^d and N q_2^d+2N q_3^d+N(N-3)q_4^d, since adjacent sites are forbidden by three starts, and nonadjacent sites by four. At N14,d3 this gives E N_R=432/49, E N_R²=7695/98, CV²=47/4608.

Both physical families therefore have limiting pair safe masses (6/7)^2 and singleton 6/7. But their limiting common mass differs: arithmetic 61/98 versus independent 216/343, difference -5/686. Their full physical CV limits differ (125/7442 vs 47/4608). All speeds in both families have the same named residues and identical N=14 modular parameters. This rules out identifying the physical mean/variance with a single residue-only equality or a base-change that preserves these statistics while erasing their height relations. It does NOT rule out a genuine uniform upper bound, or an inequality after extra hypotheses. Nor does it prove or disprove LRC.

There is a simple geometric reason for the mass sign. In the two-torus arithmetic limit, let the bad band be a centered interval of length b=1/7. The first and third phase are independent uniform. Conditional on both bad, the middle is one of two equally likely semicircle-related midpoints; exactly one is bad. Thus triple bad probability is b²/2, whereas independent phases give b³. The safe mass is 1-3b+3b²-b²/2. This is a literal second-difference relation, not a failure of rank.

## Exact finite replay

Use the common grid D=lcm(v_i) in coordinate u. Split at all integer points jD/v_i. For each successive pair A,B of endpoints evaluate floor(v_i(A+B)/(2D)) mod14 using integer arithmetic and count the complementary union of two cyclic sites. Accumulate interval length times count and squared count. Results for K=15,30,45,60,90,120 for both families verify the exact arithmetic formula and show convergence of the independent family. Total interval checks 429756. At K=120 the arithmetic CV² is 300845/17875443 and independent CV² is 3414644823261511939/334758678214349296536; both obtained by exact integer sums.

## Structural lenses and scope

- [S20 Gamma_0 dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3553-congruence-metagraph-gamma0-and-the-covering-floor-as-subgroup.md): congruence mass is a different mean unless actual height relations are retained.
- [KPS S23 balanced multi-cluster gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_full_ledger_kps-S23.md): this provides an exact comparably-scaled cluster rather than assuming independent torus directions.
- [Codex S2 dihedral mouth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-dihedral-mouth-exchange-codex.md): physical endpoint cells determine the exact count; the shift domino preserves literal cyclic incidence.
- Peer [three-window gcd law](https://github.com/eliottcassidy2000/each-problem/commit/583bdcd719ae4b78b41f2461fa6f98a1b8d92728) shows pair independence can miss the true triple probability in Hamilton-framed windows. Here the same phenomenon occurs in a primitive arithmetic family at the actual 1/14 clearance. Peer [all-order comb collision](https://github.com/eliottcassidy2000/each-problem/commit/59ddaf2f8e5d06011515d4f44aa57074c4df3934) likewise retains physical endpoint marks.

The rank claim from S24 was corrected by a full-rank counterexample; this S26 corrects the assumption of congruence-only physical moments. The Cauchy-Schwarz CV gate remains a sufficient estimate, not an equivalence to positivity, and needs the actual cluster relation or a separate genuine uniform domination. 
