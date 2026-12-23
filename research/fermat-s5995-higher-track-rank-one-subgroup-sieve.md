# S5995: exact rank-one offset decoder and subgroup sieve for arbitrary prime-track cubes

Source [four ordered prime tracks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_four_track_20261117/README.md) gives two disjoint physical internal fixed-P₂ edits and a positive exterior, so the four prime starts have form K+5c a_i b_j; the mixed difference determines K. Extend the inverse to d independent internal ordinal blocks, and isolate exact local prime-obstruction conditions on every cube dimension. This does not assume any arbitrary integer profile is a tournament.

## All-dimensional inverse before the physical test

Suppose d>=2, each block has two odd positive counts h_i0<h_i1 at common P₂ coordinate P_i, each pair obtained by a fixed-order edit. A common padding/marker block has H=c and optional count P_0. Let P=P_0∏P_i, K=68P, and track counts

    N_b=K+5c∏ h_i,b_i,   b∈{0,1}^d.

For every two-dimensional face with other bits fixed, define D=N00+N11−N10−N01. A physical cube with strictly increasing factors has D>0, and the common K is forced by (N00 N11−N10 N01)/D, independent of the face. In fact every mixed finite difference of order r on an r-face equals

    5c (product of unswitched factors on the fixed outside indices) ∏(h_i1−h_i0),

so it is positive and divisible by 5·6^r: each fixed-order fixed-P₂ edit has gap a multiple of 6, by parity of H and P₂≡(−1)^order H mod3. These are exact necessary tests at every face, including high-dimensional mixed differences.

Conversely, as an abstract positive integer rank-one model, suppose every two-face gives the same K, all D>0, K a positive multiple of 68, every R_b=N_b−K positive, and each N_(unit_i)>N_0 (or choose the bit orientations to ensure this). Every face then has zero rank-one determinant, so multiplying adjacent ratios along coordinate paths gives

    R_b=R_0 ∏ r_i^b_i,  r_i=R_(unit_i)/R_0= p_i/q_i>1 in lowest terms.

This factorization follows by induction on weight: each face forces the ratio in a given direction independent of all other bits. Odd track counts imply R_b odd (K even), hence p_i,q_i odd. Put m_i=3/gcd(3,p_i−q_i). There exist positive odd integer factors h_i0=q_i t_i,h_i1=p_i t_i with gaps divisible by6, and common odd c, **iff**

    5∏ q_i m_i divides R_0.

Necessity: every t_i is an odd multiple of m_i and R_0=5c∏q_i t_i. Sufficiency: take t_i=m_i and c=the remaining odd quotient. This is a complete exact arithmetic decoder for the rank-one/gap-compatible model. The separate physical test must realize each (h_i0,h_i1,P_i) by equal-order equal-P₂ tournaments with disjoint named edits, and the marker's P_0 such that their product is K/68. No such existence follows from divisibility. In particular the source proves individual one-arc P₂-neutral changes need at least eight vertices each.

## Local subgroup obstruction to all-prime tracks

Let ell be a prime smaller than every track count. If ell divides K, then every residual product must be a unit mod ell, so ell cannot divide 5c or either H option in any block. In particular P₂ of the combined module cannot be a multiple of5 (else all N divisible5), and the unavoidable 17|68 is an exact exclusion of any H option divisible by17. At 3, if any H factor is divisible by3, its P₂ is divisible by3, making all tracks divisible by3. Thus all H factors and c are units modulo3, and every r_i≡1 mod3. The arithmetic kernel's optional m_i=3 is forbidden in an all-prime cube.

For ell coprime to K·5c and with all H options units mod ell, define G=F_ell^× and r_i=h_i1/h_i0 in G. Put S=∏_i {1,r_i} (set product) and t=−K/(5c∏ h_i0) in G. Exactly the tracks with subset product t are divisible by ell. Hence local prime possibility is exactly t∉S. This imposes a useful finite subgroup bound:

If S≠G, write H={g in G:gS=S}, a proper stabilizer subgroup, with index b=[G:H]. Then at most b−2 of the named ratios r_i lie outside H.

Proof: in G/H the final quotient set has trivial stabilizer; every partial subset-product set has stabilizer contained in the final stabilizer, since multiplying by the remaining choices preserves invariance. Thus adjoining each ratio outside H strictly enlarges the partial quotient set, by at least one element. Start size one, end size at most b−1 (properness), so at most b−2 such enlargements. No assumption that G has prime order is needed. In particular if all ratios are primitive roots at ell, d<=ell−3 is necessary. More generally a prime cube of high dimension must keep most ratios in a proper subgroup at any such active small prime. When ell divides c (and not K), the entire residual vanishes mod ell and all track residues collapse to K: that is an alternative *marked protection*, not a unit-ratio sieve.

The literal source rectangle is consistent with these distinctions: c=77 protects both 7 and 11 (K is 6 mod7 and3 mod11), so all four tracks have those same residues even when their factors vary. Mod3 all four are 2; mod5 all are 2. At 17, K vanishes but the four residuals are 11,7,7,6, all nonzero. These checked local conditions are not themselves a prime certificate, which the archive supplies independently. Naively adding another fixed-P₂ block with P₂=5960 from the commuting-six bank would give 5|P and destroy every prime track regardless of its H.

## Source links and scope

Three niche roots: the exact mixed difference 55440 of the four-track prime square, order-seven two-edit repair H153→159 at P₂=1812, and the exhaustive labeled lower-order one-edit neutrality search through7. Hadamard S5913 named rectangle and Cauchy S203 growing-defect counts point to the same separation of algebraic shape and legal source realization. This supplies an exact target tensor decoder and local obstructions for higher physical prime grids; it does not construct arbitrarily many prime tracks.
