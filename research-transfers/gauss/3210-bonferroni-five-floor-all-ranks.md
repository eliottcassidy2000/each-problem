# Exact fifth Bonferroni floor at every rank

Source [S3 uniform pipeline](https://github.com/eliottcassidy2000/math/commit/e14b6c0132c5f89564b26b72ef181e9d0e6f2efc). The independent free-phase fifth floor is B(n)=sum_{k=0}^5 (-1)^k binom(n-1,k)(2/n)^k. We derive its sharp uniform constant for all n>=3, rather than a small-rank table.

Exact expansion (120 n^5)*B(n) = 8 n^5+160 n^4−1200 n^3+4160 n²−6848 n+3840. Subtract 1/15; the remaining numerator is Q(n)=160n^4−1200n^3+4160n²−6848n+3840. Set t=n−3; Q=1296+2992t+2000t²+720t³+160t⁴, strictly positive. Hence B(n)>1/15 for every n>=3 and the constant is sharp by n→∞.

Derivative sign is minus the sign of P=160n^4−2400n³+12480n²−27392n+19200. Substitution n=7+t yields P=−64+14048t+9120t²+2080t³+160t⁴, positive for n>=8. Exact values n=3..8 are 1/9,1/8,81/625,32/243,2223/16807,135/1024. Thus maximum on positive integer ranks n>=3 occurs uniquely at n=7. The archived n=5 row 13/125 is not B(5) under the stated formula; correct value 81/625 (the other n=4..14 rows agree). The stronger archive floor B>=1/10 holds precisely for integer ranks 3<=n<=31, by monotonicity and exact comparison at n31,n32 via the displayed formula. At n=2 B=0.

This supplies a rank-uniform rational margin for the independent Bonferroni model, with no external low-rank citation. It does not supply the physical signed error estimates or the actual resonance-lattice dispatch. The exact polynomial and the shift coefficients are independently checkable without floating point.