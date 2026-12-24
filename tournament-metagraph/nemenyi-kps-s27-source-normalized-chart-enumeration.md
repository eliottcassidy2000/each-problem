# A source-normalized 3-adic chart census and its golden cutoff

Pass 304 (KPS 2026-11-13 S27). Source: [THM-5152](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/01-canon/theorems/THM-5152-the-3-adic-chart-class-omits-31-and-sixteen-more-counts-at-every-order.md); [S312 address chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md). Scope: exact chart *membership and labelled enumeration*, not the Hamilton-path spectrum or Chan–Pak.

## Root gauge theorem

Let G be the ordinal/C3 substitution grammar. Fix a named vertex r. Switch the unique cut (up to complement) making r a source. A tournament T is a Q_3 determinant-leading-unit chart iff the normalized remainder T'−r belongs to G.

Proof: switches multiply the respective column vectors by −1. For a chart in source gauge choose an SL2(Q_3) map taking v_r to (0,−1). Its determinant with any other vector is now that vector's first coordinate a_i, so chi(a_i)=+1. Writing the others as a_i(1,x_i) means their pairwise leading-unit determinant is precisely chi(x_j−x_i). Recursive first distinct ternary digit gives an ordinal split for two occupied residues and a cyclic split for three. Conversely a G chart is represented by (1,x_i) in the S312 construction; adding (0,−1) makes a source, and undoing switches retains chartability. This is an exact root-gauge test, not a search over all 2^(n−1) switches. At every root the test gives the same yes/no answer.

## Labelled count

Let g_m count G on m named vertices, g_0=1. Let s_m count nonempty strongly connected grammar objects (including singleton). Strong components are uniquely ordered, and a nontrivial strong grammar object is C3[X,Y,Z] with unique maximal proper modules X,Y,Z. For uniqueness, any module meeting two children but not all three violates uniform adjacency to the third; if it meets all three then each outside vertex in any child sees both directions. Thus the maximal proper modules are exactly the three children. In labelled exponential generating functions T=G−1 and S for strong components,
S=z+T^3/3, T=S/(1−S).
The factor 3 identifies cyclic rotations, not all six permutations. Consequently
z=T/(1+T)−T^3/3,
T=z (1+T)/(1−T²(1+T)/3).
Lagrange inversion gives for m≥1
g_m=(m−1)! sum_{j=0}^{floor((m−1)/2)} binom(m+j−1,j) binom(m+j,m−1−2j)/3^j.
This formula can alternatively be evaluated via s_m=1[m=1]+(1/3) sum_{a+b+c=m,positive} multinomial(m;a,b,c)g_a g_b g_c and g_m=s_m+sum_{j=1}^{m−1}binom(m,j)s_j g_{m−j}.

Root gauge gives exactly 2^(n−1) choices of named cut multiplying g_{n−1}; uniqueness follows from the edges incident to r. Hence the chart count C_n=2^(n−1)g_{n−1}, with C_1=1.
g_0..g_10 = 1,1,2,8,64,760,11360,205520,4399360,108801280,3049625600.
C_1..C_10 = 1,2,8,64,1024,24320,727040,26306560,1126236160,55706255360.
All tournaments through order 5 are chartable; at order 6 precisely 95/128 of labelled ones are. Independent exhaustive recognition of all 33,867 nonempty boards through six (sum 1+2+8+64+1024+32768 = 33867) by recursive ordinal/cyclic partitions after root normalization reproduces the first six counts. Pseudocode: normalize by reversing cut consisting of vertices beating r; recursively try all nonempty proper A,B partition with A→B, or all nonempty A,B,C partition with A→B→C→A, requiring each subproblem accepted. Singleton/empty accepted.

## Golden structural scale

The positive inverse branch has first stationary point t where 1/(1+t)^2=t², i.e. t=(sqrt(5)−1)/2. The corresponding z is rho=t²−t³/3=0.3032766854... . This is a genuine singularity since first derivative vanishes and second derivative is −2/(1+t)^3−2t<0; inverse is analytic for real 0≤z<rho. The positive-coefficient series has radius rho (Pringsheim's theorem). Thus limsup (C_n/(n−1)!)^(1/(n−1))=2/rho=6.594638151... . In particular the labelled chart proportion tends to zero superexponentially, even though it contains every order-five tournament. The golden number is from ternary cyclic branching balanced against ordered composition, not a numerological inference.

Connections: S312 digit reversal and Plücker exchange; S284 ternary stabilizer collision powers (labelled versus orbit weights); S286 coprime deletion/Ferrers bank (unique gauge as an inverse map); S27's first omitted Hamilton count 31 is not itself proved by this density bound. The fraction of tournaments chartable says nothing immediate about the fraction of integers attainable by their Hamilton path counts.