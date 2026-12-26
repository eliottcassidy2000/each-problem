# Sharp order of the next skew-norm gap outside the switching-transitive class

Extends [Euler's exact norm extremum](https://app.slack.com/archives/C0CR5PHT4LR/p1798274846854989), [Hadamard's angular bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798274812346219) and [S198 random-order cumulant](https://github.com/eliottcassidy2000/each-problem/commit/4006ea6bf3b982d9282d47e82b5b8ad4b5e3c520). For n>=4, let S be the skew sign adjacency of a tournament, T the transitive sign matrix, lambda_1=cot(pi/(2n)). Then outside the switching/relabeling class of T,

  lambda_1 - ||S|| > 1/(100 n²).

Conversely for every n>=4 there is a tournament outside that class with gap <=8 pi/n². Thus the second-class gap has the sharp order n^-2, as opposed to a fixed additive gap. This is an operator norm result, not a Hamilton or regular-class second-extremum claim.

## Lower bound

Choose real orthonormal skew-plane maximizers u,v with u^T S v=||S||. By switches and reordering, arrange the row-vector angles (u_i,v_i) in [0,pi) sorted so all pair determinants D_ij=u_i v_j-u_j v_i>=0. This is Euler's sorting proof; zero rows cause no problem. Write delta=lambda_1-||S||, q=u^T T v. Since T bounds every sign term, 
  delta=(lambda_1-q)+2 sum_(i<j:S_ij=-1) D_ij.
Both parts are nonnegative.

The real top skew plane W of T has canonical orthonormal coordinates sqrt(2/n) cos(i pi/n), sqrt(2/n) sin(i pi/n), up to phase and sign; all ideal determinants D*_ij=(2/n) sin((j-i)pi/n)>0. This follows directly from the adjacent-row eigenvector ratio (lambda-1)/(lambda+1) for imaginary eigenvalue lambda and ratio^n=-1. The next singular plane has lambda_2=cot(3pi/(2n)) (and zero if no next plane). The gap g=lambda_1-lambda_2>=n/3: with h=pi/(2n),
  cot h-cot 3h=2 cos h/sin 3h>=4n cos h/(3pi)>n/3 
for n>=4.

Let a=||u_(Wperp)||, b=||v_(Wperp)||. Then 
 q<=lambda_1 sqrt((1-a²)(1-b²))+lambda_2 ab
   <=lambda_1-g(a²+b²)/2.
Hence a²+b²<=2delta/g. In the projected top plane, the oriented determinant of the two coordinate columns satisfies 
 det P >=(lambda_1-delta-lambda_2 ab)/lambda_1>=1-delta/g,
using q>=lambda_1-delta. Projected pair determinants are det(P)D*_ij. Each projected vertex coordinate has absolute value <=sqrt(2/n). Expanding the actual determinant and using a+b<=sqrt(2(a²+b²)), 2ab<=a²+b² gives
 |D_ij-det(P)D*_ij| <=4 sqrt((a²+b²)/n)+(a²+b²)
                       <=4 sqrt(2delta/(gn))+2delta/g.
Also D*_ij>=4/n² by sin(pi/n)>=2/n.

Suppose delta<=1/(100n²). Then the displayed error is <=4 sqrt(0.06)/n²+0.06/n³< 1/n² for n>=4, det(P)>=1-3/(100n³), and all actual D_ij>2/n². Even one wrong arc then contributes >4/n² to delta, contradicting the assumption. Thus there are no wrong arcs after the switches/order, so S is in the transitive switching class. The contrapositive proves the strict gap.

## Matching-order construction

Use transitive T and flip the arc (0,2). This tournament is outside the switching-transitive class for n>=4: the principal 4×4 skew submatrix on {0,1,2,3} has Pfaffian absolute value 3 (1-(-1)+1), whereas every principal four-card of a switched/relabelled transitive tournament has absolute value1. Switching multiplies the Pfaffian by the determinant of the diagonal switch and relabeling by the sign of the permutation; neither changes its magnitude.

On the canonical top plane, one altered sign reduces the bilinear value by exactly 2D*_(0,2)=(4/n)sin(2pi/n)<=8pi/n². The actual norm is at least that modified bilinear value. This furnishes the claimed matching order.

## Scope and connections

This proves a finite-order robust rigidity scale, not the exact second value. In particular the single flipped example need not be an extremizer within regular tournaments, and the top singular value alone does not determine the complete random-order law. Three archive lenses: [marked edge orbit deficit](https://github.com/eliottcassidy2000/each-problem/commit/666132d87e8c931f018ff49bf32b193d150efb4b), [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The exact finite obstruction is a named four-card Pfaffian rather than an aggregate variance or trace. 
