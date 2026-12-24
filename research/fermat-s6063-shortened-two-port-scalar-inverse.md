# S6063 — sharpened suffix tariff for the physical two-port inverse

Source: [ONE-COUNT-INVERSE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_branching_inverse_20261122/ONE-COUNT-INVERSE.md). Retain its literal returns A=041 and B=403 and initial u0=(2,0,1,0), ordinary column c=(1,0,1,0)^t, sign decoder, resolvent g, discriminant and irreducibility proof. These are physical tournament operations, not newly proposed matrices. The archive guarantees one-count inverse after 100+16m copies of A at branch width m. **New: 100+ceil(9m/2) suffices for the entire weighted state box**, with the same self-delimiting width scheme. This cuts the asymptotic suffix price by 71.875%.

## Weighted growth and actual non-Perron spectral radius

The common positive weight w=(40,21,26,30)^t gives
Aw=(383,232,288,277), Bw=(449,206,246,328).
Both are componentwise ≤(45/4)w. Hence every branch state is in the integer box u≥0, uw≤106(45/4)^m. Distinct rows have difference d with D=||d||_1≤(212/21)(45/4)^m<11(45/4)^m.

Let f=z^4−11z^3+13z^2−15z+4, as in the source. Rational sign changes locate distinct real roots rho∈(.33,.35) and lambda∈(9.8,9.9). The remaining two roots have sum 11−rho−lambda∈(.75,.87), product 4/(rho lambda)>1.15, so their quadratic discriminant is negative. Their moduli are sqrt(4/(rho lambda))<1.12. Thus lambda/maximum-small-root-modulus > 9.8/1.12=35/4, a much sharper certified ratio than the old circle at radius three.

The archived Krylov determinant 496 and irreducibility imply dg(lambda)≠0 for any nonzero integral d. Its norm gives |dg(lambda)|≥(150D)^−3; the old derivative bounds apply unchanged because the roots lie in the same original disks. Consequently the leading term in d A^k c has magnitude at least lambda^k/(8000(150D)^3), while the remaining three sum to at most 9·10^11 D (1.12)^k. Dominance follows when
(35/4)^k > 8000·150^3·9·10^11·D^4.
For k=100+ceil(9m/2), the constant at m=0 exceeds the RHS with D=11; the rational inequality (35/4)^9>(45/4)^8 proves it for every m. Hence the scalar row map is one-to-one on the entire weighted box.

## Self delimitation and physical width separation

Use source words w1 0^j with m least power of two ≥|w|+1. Let k(m)=100+ceil(9m/2). For lambda in (9.8,9.9) each entry of g(lambda) lies between 400 and 800, directly by the four source polynomials. Ac has entries in [4,9], hence g/200≤Ac≤g/40. Multiplication by positive A^(k−1) gives 2 lambda^(k−1)≤min A^k c≤max A^k c≤20 lambda^(k−1). All allowed state counts lie between 2 lambda^(k−1) and 120(45/4)^m lambda^(k−1), using ||u||_1<6(45/4)^m. Since k(2m)−k(m)≥4m and (9.8)^(4m)>60(45/4)^m, adjacent power-of-two bands are disjoint. Exact integer bands can be computed with matrix powers (take min and floor of the upper weighted row bound). The source four-variable integer feasibility and inverse-sign test therefore give the same polynomial bit-time recognition and decoding on this smaller literal image. Total vertices 3+3(m+k(m))≤306+16.5m. No claim this image is dense.

## A lower price for full-box discrimination

The box uw≤M contains Theta(M^4) integer states since weights are fixed positive. All scalar outputs uA^k c lie in [0,O(M lambda^k)] by the same positive eigenvector bound. Injectivity on the box requires lambda^k=Omega(M^3), so k≥3 log M/log lambda−O(1). For M=106(45/4)^m this is roughly 3.176m−O(1). This pigeonhole obstruction applies to the whole box, NOT merely the 2^m reachable words. The exact primitive spectral ratio gives a remaining interval of possible full-box tariff coefficients from about 3.18 to 4.5.

Indeed direct BigInt iteration of both actual return matrices found **no raw scalar collision at any fixed depth 0..14**, 32,767 reachable states total, before appending any suffix. This is a finite control only. Distinct depths also are not assumed separated; proving suffix-free injectivity and self-delimitation requires another argument.

## Three archive roots and transfer

Root-child sign inverse, two-flank exact +6 factorization, and odd-tag rank-one reset are distinct mechanisms within the archival package. Cauchy's all-odd prime continuation quotient has a local finite register; here the weighted norm and three contracted conjugates price an *absolute* inverse after the local decision, so neither a finite residue receiver nor a Markov entropy bound alone supplies the global scalar observation. The same idea in absolute-shtuka terminology suggests recording local conductors separately from an archimedean separation budget. This is a finite arithmetic model and not a construction of a shtuka, nor a proof of Chan–Pak.
