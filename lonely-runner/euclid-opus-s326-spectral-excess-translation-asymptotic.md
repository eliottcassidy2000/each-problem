# Opus S326: spectral excess under translation — exact quartic law

Pass200, final index3911 (check manifest below if needed). [THM894](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-894-lrc-kendall-wei.md) asks whether its scalar Perron excess inherits saw's dilation/translation signature. Answer: exactly dilation-invariant, generally translation-variant; indeed translations of any fixed finite template force a quartic decay with a residue-dependent leading constant. Roots S321 coherence scalar, S126 pair/plane overlap, S124 mixed aliases, S325 actual observer orbit. Peer Gauss quenched Hamilton predictor and Hydra/Perron cospectral H separation emphasize eigenvalue versus actual vector and higher register.

Let x_1,…,x_k be distinct positive integers, d=2/13. Let M(T) be the actual pair-overlap matrix of speeds T+x_i for integer translation T≥0, diagonal d. Thus M_{ij}=∫1_{||v_i t||≤d/2}1_{||v_j t||≤d/2}dt. It is a Gram matrix, and M−d²J is positive semidefinite (centered Gram). Write u=1/√k·1, P=I−uuᵀ, R(T)=uᵀM(T)u, λ(T)=largest eigenvalue, excess η(T)=λ(T)/R(T). Rayleigh gives η≥1; equality when u is a top eigenvector (row sums constant, since M has positive entries). Under common integer dilation, all entries are exactly unchanged by change of circle parameter.

## Exact residue-periodic expansion
For i≠j set g=gcd(T+x_i,T+x_j), a=(T+x_i)/g,b=(T+x_j)/g. Exact centered-comb pair law (from Fourier sine products and periodic B₂) is
 M_ij=d²+[B₂({(b−a)/13})−B₂({(b+a)/13})]/(ab).
B₂(t)=t²−t+1/6. Let D=lcm_{i<j}|x_i−x_j|. Along every residue class T modulo 13D, g and a,b modulo13 are fixed. Put
 C_ij=g²[B₂({(b−a)/13})−B₂({(b+a)/13})], C_ii=0.
The exact matrix along that residue class is
 M(T)=M0+E(T), M0=(d−d²)I+d²J,
 E_ij=C_ij/[(T+x_i)(T+x_j)], diagonal0.
Hence E(T)=T^−2 C+O(T^−3). M0 has simple top eigenvalue L0=d+(k−1)d² with normalized eigenvector u, and uniform gap γ=kd² to its other k−1 eigenvalues d−d². M0 is full rank; the phrase 'rank-one flat' is accurate only after removing the constant diagonal.

## Exact leading Perron excess on each residue ray
 As T→∞ along the ray,
  η(T)−1 = ||P C u||²/(γ L0 T^4) + O(T^−5),
with leading eigenvector u+(P C u)/(γ T²)+O(T^−3) in unit normalization.
Proof: standard elementary block elimination in the orthogonal splitting u⊕u^⊥. Write λ−R=uᵀE P (λ I−P M P)^{-1} P E u, treating the inverse on u^⊥. Indeed solve the transverse eigenvector equation, then substitute in the u equation. For T large the inverse exists and equals γ^−1 I+O(T^−2) because E→0 and |λ−L0|≤||E|| by Rayleigh. Substitute the expansion E=T^−2 C+O(T^−3); divide by R→L0. Thus the leading term is the variance of the first translated off-diagonal row sums, not their average. If C has equal rowsums, this term vanishes: more generally if P E(T)u=T^−m v+O(T^−m−1) for first m with v≠0, η−1=||v||²/(γ L0 T^(2m))+O(T^(−2m−1)). If the vector vanishes identically, η=1 for all sufficiently large T on the ray. This gives an explicit exact higher-order clock, not just numerical flatness.

## Exact example and checks
Template x=(1,2,3); T≡0 mod26. Then C=(1/169) times [[0,18,14],[18,0,28],[14,28,0]], row sums (32,46,42)/169. The variance term gives
 η(T)−1 = (13/153) T^−4 + O(T^−5).
Indeed ||P C u||²=104/(3·169²), γ=12/169,L0=34/169. Thus η is not translation invariant and collapses to 1 much faster than the mean pair correction; 13/153 is a labeled-residue coefficient, not a universal LRC constant. At T=26,52,104,208,416 double precision evaluation of (η−1)T^4 yields about .05247,.06647,.07507,.07984,.08236, converging toward .0849673 as predicted. Exact expression and expansion are independent of these numerical checks. At k=2 symmetric identical diagonals already force equal row sums, so η=1 identically though actual pair overlaps change.

This settles the source's specific translation question for every finite fixed template. Its sample observation that AP ranks above its named controls is not a global extremal theorem; this Gram/Perron classifier loses higher-order joint correlations and cannot by itself prove LRC14 or relate Kikuchi even covers to absolute shtuka.
