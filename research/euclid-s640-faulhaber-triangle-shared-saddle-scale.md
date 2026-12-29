# Faulhaber triangle: the eighth diagonal already defeats both finite recurrence guesses

Transfer 640, death-star S59s [source THM-1355](https://github.com/eliottcassidy2000/math/blob/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce/01-canon/theorems/THM-1355-proth-unification-observer-hypotenuse-two-axes.md), [companion reflection](https://github.com/eliottcassidy2000/math/blob/e908f9b65d49d5b510e41a914f7c7efd6bd9a5ce/07-reflections/the-third-figurate-triangle-power-sums-moser-and-the-two-plus-ones-deathstar-S59s.md). Credit [Opus S419](https://github.com/eliottcassidy2000/math/blob/aa2009b04003349a043d4b03ec71757413b41a8b/07-reflections/faulhaber-triangle-proth-diagonal-and-bilinear-rim-opus-S419.md) and [kind-pasteur S128c102](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8), who already distinguished the underdetermined continuation and competing Fibonacci readings; [S128c110](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3) already flags the shallow-diagonal correction as a coincidence. New extension here: exact marked generating functions and shared all-order saddle scale.

Let the core triangle be T(n,k)=sum_{j=1}^{n-k+1} j^(k-1). The proposed (+1 on k>=4,n-k>=2) correction agrees with all 28 provided cells; it is a model, not an identified unique infinite continuation. Let R_n be its row sums and A_n its shallow sums sum_{k>=1} T(n-k+1,k), taking invalid indices as zero. For the core the exact formal generating functions are
R(z)=1/(1-z) sum_{j>=1} z^j/(1-jz),
A(z)=1/(1-z) sum_{j>=1} z^j/(1-jz²).
Indeed a named term j^e contributes once at each n>=j+e or n>=j+2e, respectively. The proposed +1 correction adds z^6/(1-z)^2 and z^9/((1-z)(1-z²)), respectively. Every coefficient uses finitely many terms; these are FORMAL series, not analytic power series at nonzero z.

## Exact shared saddle scale
For p=1 (rows), p=2 (shallow diagonals), the maximal summand is max_{1<=j<=n} j^floor((n-j)/p). At most n² summands and at least one maximal summand imply that its logarithm differs from the logarithm of the aggregate by O(log n). Define J=n/W(en), where W is the positive inverse of w exp w. The strictly concave function (n-j)log j is maximized at J, because n/j=1+log j. At its maximum it equals
M=n(log J-1)+J.
Rounding J to an integer loses O((log n)^2/n), by its second derivative -n/j²-1/j near J, and rounding down the exponent loses at most log n. Thus
log R_n = n(log(n/W(en))-1)+n/W(en)+O(log n),
log A_n = (n(log(n/W(en))-1)+n/W(en))/2+O(log n).
In particular log R_n = 2 log A_n+O(log n). The same applies to the flat correction or any nonnegative polynomially bounded perturbation. Both growth rates are superexponential: leading order n/p (log n-log log n-1+o(1)). Neither sequence satisfies ANY fixed-order constant-coefficient linear recurrence eventually (such sequences have at most polynomial-times-exponential growth). This decisively separates the third triangle from Pascal/Moser recurrences without depending on a finite fit.

## First concrete break
A_1..20 for the flat model are
1,2,4,7,12,21,37,68,130,255,522,1101,2407,5416,12537,29792,72490,180495,458962,1190845.
In fact the eighth diagonal is already fixed by supplied rows and the natural-number boundary: 8+21+30+9=68. Both archived guesses 2A_(n-1)-A_(n-2)+A_(n-3) and A_(n-1)+A_(n-2)+A_(n-4) give 65, not 68. Thus their failure does not depend on assuming any new interior row correction.

For the Proth connection, the table n*2^x+1 is the general dyadic odd form, not always a Proth number (standard Proth requires odd n and n<2^x). The rim continues 1+2^d exactly; the known tournament Hamilton-path count parity does not extend automatically to Keller fiber degrees (the previous transfer proved a characteristic-p obstruction). The geometry lesson here is that the exponent axis has an unbounded maximizing mark J≈n/log n; a finite-state recurrence cannot reproduce this entire model. The actual supplied finite triangle does not uniquely fix future rows.
