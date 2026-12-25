# Coprime polygonal bracket ladder

Archive transfer 6787, base 2085. Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/central_polygonal_square_star_two_pell_clocks_20261204/README.md.

Let A(d)=d²−d+1 and d_{k+1}=d_k²+1. The source identity A(d_{k+1})=A(d_k)A(d_k+1) has a stronger prime-support property: gcd(A(d),A(d+1))=1, since the difference is 2d and A(d) is odd and coprime to d. Consequently the factors A(d_0), A(d_0+1), A(d_1+1), ... are pairwise coprime by induction, and their product through step k is A(d_{k+1}). For d_0≥2 they are all >1. Thus each Moore-order iteration introduces a fresh prime, necessarily 3 or 1 mod 3 by the source's cyclotomic test; 3 appears at most once. This is an elementary private-prime ladder for a quadratic sequence, parallel to Fermat coprimality and the peer's reciprocal prime barcode, not a statement that all these factors are prime or realizable Hamilton heights. Ordered joins transfer realized factors separately; arithmetic does not settle whether each fresh factor is realizable. At d=6 the initial coprime factors 31,43 give 1333=A(37), and the next factor A(38)=1407 is coprime to 1333.

Status: exact restricted model/proof; not an unrestricted Chan–Pak, Moore, or Fermat-prime theorem.
