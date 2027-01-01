# Finite-field projection coefficient solves many all-span residue strata, including the full-residue k=12 cap
Transfer 2403, mac-mini June21 S20b, https://github.com/eliottcassidy2000/math/commit/79139ac92fb333d6be2f516d51a693ed1563cc79. The archived correction rightly replaces consecutive maximality by five absolute caps. Here is an elementary all-height coefficient guard, derived from the affine blocking-set principle (classical Jamison; Brouwer–Schrijver, The blocking number of an affine space, JCTA 24 (1978), 251–253, https://doi.org/10.1016/0097-3165(78)90013-4). We supply the complete coefficient proof and the physical transport.

## Shift orbit and projection polynomial
Fix a prime P and integer clocks E of cardinality k=P+s, 0<=s<=P-2. Let r_i=e_i mod P. At fixed real x put b_i=floor(P{e_i x}). On the P translated sites x+a/P, a in F_P, the sector labels are exactly b_i+a r_i mod P. Consequently full cover at a is equivalent to the multiset of roots of
R_a(T)=prod_{i=1}^k (T-b_i-a r_i)
containing all F_P, i.e. T^P-T divides R_a(T).

Let C_d(a)=[T^{k-d}]R_a(T), a polynomial in a of degree <=d, with coefficient of a^d equal to [T^{k-d}] prod_i(T-r_i)=(-1)^d e_d(r). Whenever full cover occurs, write R_a=(T^P-T)Q with Q monic degree s. For s+1<=d<=P-2, the power k-d lies strictly between s+1 and P, hence C_d(a)=0. For d=P-1, k-d=s+1, hence C_{P-1}(a)=-1. Therefore whenever e_d(r) is nonzero in F_P for some s+1<=d<=P-1, full cover can occur on at most d of the P translated sites: use the nonzero polynomial C_d or C_{P-1}+1. This is independent of the intercepts and all clock heights.

Integrating the orbit count over a fundamental interval of length 1/P proves
p0(E) <= d/P,
where d is the first nonzero elementary symmetric residue coefficient in the above range; if none, retain the trivial bound 1. This is a sufficient guard, not a necessary characterization of the physical cap.

The most useful immediate corollary is **every full-residue clock bank with P<=k<=2P-2 has p0<= (P-1)/P, at arbitrary span**. Indeed the residue projection polynomial itself is divisible by T^P-T, so [T^{s+1}]=-1, which is precisely its signed coefficient of index P-1. In geometric terms the marked points (r_i,b_i) would otherwise block all nonvertical lines and also all vertical lines, contradicting the affine blocking-set size lower bound 2P-1. In particular the archived k=12 cap 6/7 is now rigorously settled for the entire full-residue stratum, not merely bounded span. It also settles every other residue profile with e6 nonzero. No independence of labels is used.

A related conditional extension: if the number N of distinct points (r_i,b_i), plus P-h for h named slope residues present, is <=2P-2, full cover cannot hold at all P translates, because adding one point in each missing residue makes a blocking set of size <=2P-2. The polynomial proof works equally with duplicate points removed.

## Exact prevalence of this all-span certificate for P=7
The archived caps at k=8..12 respectively exceed or equal 2/7,3/7,4/7,5/7,6/7. The leading possible index s+1=k-6 therefore directly clears the appropriate cap whenever its coefficient is nonzero. This coefficient is invariant under common translation of residues: expanding e_d(r+c) gives binomial(k-j,d-j)=binomial(k-j,6), zero mod7 for j<d since 7<=k-j<=12. Under multiplication of residues by a unit it is multiplied by that unit to the d-th power. Thus the guard is genuinely affine-invariant, not an anchor artifact.

Enumerate nonnegative multiplicity profiles (h_0,...,h_6) summing to k, h0>=1, excluding all residue-zero clocks (not primitive). Coefficients are obtained by multiplying prod_r(1-rz)^{h_r} mod7. Exact counts:
| k | primitive-compatible profiles | cap-certified by e_(k-6) !=0 | full-residue profiles | certified full-residue |
|--:|--:|--:|--:|--:|
|8|1715|1470|7|0|
|9|3002|2560|28|0|
|10|5004|4137|84|0|
|11|8007|6360|210|0|
|12|12375|9454|462|462|

These are counts of multiplicity profiles, not relative frequencies among physical clock banks. All 9,801 primitive anchored width-14 charts k8..12 were independently partitioned on the actual [0,1/7) fundamental interval and the seven translates read on each of 419,023 intervals. Zero violations of the first-nonzero-coefficient bound. The zero-coefficient residual profile counts 245,442,867,1647,2921 require other work; some are still certified by a larger d but not by the requested cap. There is no claim that all remaining profiles actually exceed the cap. For k12, full-residue is not a residual stratum anymore.

The advance is a finite geometric guard applying to every height; it complements the physical periodic transport (2400), composite-sector difference law (2399), and named sign orbits (2402). It is NOT the complete LRC(14) proof; the full-residue smaller rows and remaining residue-profile exceptions are open in this route.
