# Sharp hidden-gap spline for every Riesz order

Archive rotation 5872, second checkpoint, complementary to [polynomial-degree Gram twist](../absolute-shtuka/hadamard-archive-5872-polynomial-degree-gram-twist.md). Source [sparse Riesz](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_sparse_samples_and_gram_twists_20261208/SPARSE-RIESZ.md) and the neighboring [rooted tree](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_rooted_tree_deficit_20261208), [late transport](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_vitali_late_transport_atlas_20261208). The old hidden perturbation used binomial block differences and established the correct gap exponent. Here its constant and the entire envelope are sharp. Relates to the old fourth-power cubic-gap theorem, Ferrers signed Newton differences, and the [Borsuk minimax path](hadamard-archive-5869-sharp-haar-reading-budget-borsuk.md). The supporting [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/compactness-vs-construction) and [marked path and jet comparison](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-path-jet-comparison) separate the optimal hidden control from merely a certificate that a nonzero hidden change exists. The classical alternating-sign cancellation is closely related to Hobby-Rice; [Pinkus](https://pinkus.net.technion.ac.il/files/2021/02/hr.pdf).

## Exact all-order envelope (continuous bounded input)

Let m=k+1, and let a perturbation c on [0,h] satisfy |c|<=1 and int_0^h t^j c(t)dt=0 for j=0,...,m-1. This is precisely the requirement that all external degree-k Riesz polynomial data be unchanged after the gap. For x in [0,h] define F_c(x)=int_0^x (x-t)^(m-1)c(t)dt.

Put z_j=(1-cos(j*pi/(m+1)))/2, j=1,...,m, and
 S_m(v)=[v^m+2 sum_(j=1)^m (-1)^j (v-z_j)_+^m]/m.
Then **for EVERY x, the exact maximum of |F_c(x)| is h^m S_m(x/h)**, attained simultaneously for every x by the one universal control alternating +1,-1 on the Chebyshev intervals. Its global maximum is exactly h^m S_m(1/2), since it increases to the midpoint and decreases afterward. Rungs m=1,2,3,4 have constants 1/2,1/16,0.0122038841...,0.00252303919... respectively. The old exponent h^(k+1)/X^k thereby has the exact best continuous control numerator.

### Proof of the common control and pointwise extremum

Scale h=1. Let c_*(t)=(-1)^m sign product_j(t-z_j), starting at +1 near zero. The z_j are the zeros of U_m(2t-1), the Chebyshev polynomial of the second kind. Substitution t=(1+cos(theta))/2 reduces its orthogonality to polynomial monomials of degree j<=m-1 to the integrals of sign(sin((m+1)theta)) against sin(theta) times powers of cos(theta), up to a fixed sign. These are linear combinations of sine functions of frequencies <=m. The square wave on [-pi,pi] has sine frequencies that are odd multiples of m+1, so the integrals vanish (the product of two odd functions is even). This proves all required moments exactly.

For m>=2 and any x, interpolate the truncated-power function g_x(t)=(x-t)_+^(m-1) at the m Chebyshev nodes by a polynomial P_x of degree at most m-1. For t not one of the nodes, the interpolation error equals product_j(t-z_j) times the order-m divided difference of g_x. This divided difference has sign (-1)^m or is zero: the distributional mth derivative of g_x is (-1)^m (m-1)! delta_x. Approximate by convolution with a positive smooth mollifier, apply the usual mean-value sign for divided differences, and pass to the continuous limit. Therefore c_* agrees with the sign of g_x-P_x wherever the error is nonzero. For any admissible c,
 |int c g_x|=|int c(g_x-P_x)|<=int|g_x-P_x|=int c_* g_x.
This proves exact simultaneous optimality even when some interpolation errors vanish. Integrating the successive sign intervals gives S_m(x) exactly. For m=1, the zero total mass and |c|<=1 give |int_0^x c|<=min(x,1-x), attained by the two half-interval signs.

### Why the midpoint is globally optimal

For m>=2 all derivatives of S_m through order m-1 vanish at both endpoints by the moment identities. Reflection of c_* gives c_*(1-t)=(-1)^m c_*(t), so S_m is symmetric about 1/2 (integrate using vanishing endpoint moments). Its derivative f=S_m' is C^(m-2), and f^(j) vanishes at the endpoints for 0<=j<=m-2. If f had k distinct interior zeros, Rolle repeated m-2 times would give at least k+m-2 interior zeros of f^(m-2), plus its two endpoint zeros. But f^(m-2) is continuous piecewise linear with nonzero slopes and exactly m knots, hence has at most m+1 distinct zeros (each monotone interval contributes at most one, including endpoints). Thus k<=1. Symmetry gives the interior zero 1/2, while f has positive sign near 0 and negative near 1. This proves the midpoint and unique maximum in the interior. The m=1 tent case is direct.

## Discrete rational perturbations: sharp asymptotic and an exact first-order case

For n equally spaced cell-midpoint addresses t_i=(i+1/2)/n, take signed rational perturbations c_i with |c_i|<=1 and sum c_i t_i^j=0 for j<m. The normalized curve (1/n)sum_i c_i (x-t_i)_+^(m-1) has sharp supremum S_m(x)+O_m(1/n), uniformly in x in [0,1]. This is not just a heuristic extrapolation from the continuous optimum.

Upper: the same interpolating P_x makes the discrete moment term vanish. The uniformly bounded total variation of |g_x-P_x| (for fixed m, x in [0,1]) gives uniform midpoint Riemann error O_m(1/n). For m=1 directly use the number of grid points on each side. Lower: sample c_* at the midpoints (choose either sign at a knot), giving c^0_i in {-1,1}. Its normalized moment errors r_j=O_m(1/n) by bounded variation. Solve the m-by-m Gram system G beta=r, G_jl=(1/n)sum_i t_i^(j+l). For fixed m and large n its inverse is uniformly bounded since G tends to the positive-definite Hilbert moment matrix. Subtract the rational polynomial sum beta_l t_i^l from c_i^0 and divide by 1+C_m/n, choosing a rational C_m dominating the coefficients. Then all moments vanish exactly, |c_i|<=1, and each perturbation changed by O_m(1/n). The normalized Riemann integral therefore attains the uniform envelope to this error. All grid labels, corrections and scaled weights are rational. This produces legitimate nonnegative bounded baseline perturbations 1+c_i, or strictly positive ones after an arbitrarily small common shrink.

At degree k=1 (m=2), if n=4v then no moment correction is needed: + signs on the first and last quarters and - signs on the middle half have exact zero total and first moment by reflection. Dual interpolation at quarter and three-quarter proves the exact pointwise envelope for these discrete cells, and at the midpoint the unnormalized integer-address hidden excursion is v²=n²/16, exactly the continuous optimal constant at scale n. This is an actual discrete four-collar realization of the old fourth-power sampling obstruction. For general degree and large n the sharp asymptotic numerator is n^m S_m(1/2)+O_m(n^(m-1)), preserving the same power threshold for smoothed sample gaps.

## Replays

Numerical values of the explicit exact Chebyshev formulas at the midpoint for m=1..8 are respectively approximately
0.5, 0.0625, 0.0122038841172, 0.00252303919434, 0.000551383879641, 0.000123653185254, 0.0000282665613052, 0.00000654685716933.
Exact integer quarter-arm checks:
```js
for(let v=1;v<=100;v++){
 let n=4*v,cs=Array.from({length:n},(_,i)=>i<v||i>=3*v?1:-1);
 if(cs.reduce((a,b)=>a+b,0)!==0||cs.reduce((a,b,i)=>a+b*(2*i+1),0)!==0)throw Error("moments");
 let twice=cs.reduce((a,b,i)=>a+b*Math.max(0,4*v-(2*i+1)),0);
 if(twice!==2*v*v)throw Error("sharp amplitude");
}
```
The derivation is a sharp statement for continuous bounded and asymptotically discrete rational perturbations, not a model of consecutive primes. It does not claim the new Gram twist supplies the missing true arithmetic bound, and the optimal shape explains exactly what an observation theorem must rule out.
