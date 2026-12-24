# All-dimensional kernel rigidity for zero-sum four-set parity constraints

Transfer KPS S23, [THM-5133(D3–F)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md). The source identifies switching and line-difference flips as the kernel for n=3,4 by finite linear algebra. We prove the same kernel in every dimension, using the Fano calculation only, and determine all fiber sizes. This is a statement about the *linear pairing-parity register*, not the nonlinear indicator that a four-set is odd, nor about maximum odd planes.

## 1. Register and known local fact

Let V=F_2^n, points V*=V\{0}, N=2^n-1. A change of tournament orientation is a symmetric binary function f(a,b) on distinct nonzero points. For every zero-sum four-set {a,b,c,d}, record the parity of the cross-arcs in each pair partition. The difference register is homogeneous linear, with constraints
    f(a,c)+f(a,d)+f(b,c)+f(b,d)=0
for every pairing of such a four-set. The inherited kernel theorem on each 3-dimensional subspace (the Fano plane) says exactly that all solutions there are
    f(a,b)=alpha(a)+alpha(b)+beta(a+b).
This is the cited finite-exact n=3 result. Direct cancellation shows every such formula is in the homogeneous kernel in every dimension.

## 2. Glue the point derivative

For distinct nonzero b,c put a=b+c and
    g(b,c)=f(a,b)+f(a,c).
Under the local kernel theorem, on a Fano plane it is gamma(b)+gamma(c), gamma=alpha+beta. Every three distinct points lie in a vector subspace of dimension <=3, hence in a Fano plane when n>=3. Thus g(b,c)+g(c,d)+g(d,b)=0 for every triple of points. Choose a basepoint and integrate these pair differences to a global function gamma on V*, unique up to constant:
    g(b,c)=gamma(b)+gamma(c).
No dependence on the chosen pair remains, since the triangle identity holds on every triple, not merely the projective lines.

Define ell(a,b)=f(a,b)+gamma(a+b) for distinct nonzero a,b. From the g relation ell(a,b)=ell(a,a+b), and by symmetry the three pairs of a projective line have the same value. Extend ell(a,0)=ell(0,a)=ell(a,a)=0, including ell(0,0)=0.

## 3. Cocycle descent and global split

On each 3-dimensional subspace, the local gamma'=alpha'+beta' from the Fano theorem agrees with global gamma up to a single constant c. Indeed they have the same pair differences on all its seven points. On distinct nonzero a,b in that subspace,
    ell(a,b)=alpha'(a)+alpha'(b)+alpha'(a+b)+c.
Absorb c by adding it to alpha' on every nonzero point and setting alpha'(0)=0. Then ell is a local group coboundary, including equal or zero arguments. Its cocycle identity
    ell(a,b)+ell(a+b,c)=ell(b,c)+ell(a,b+c)
involves only span(a,b,c), which has dimension <=3. Hence it holds globally.

The extension gripped by ell is V×F2 with law
    (a,u)+(b,v)=(a+b,u+v+ell(a,b)).
The cocycle gives associativity, symmetry gives commutativity, normalization gives zero, and ell(a,a)=0 gives exponent two. It is therefore an F2-vector space. The projection to V is a surjective linear map and has a linear section (lift a basis). Write that section as a->(a,alpha(a)); linearity in the twisted group law says ell(a,b)=alpha(a)+alpha(b)+alpha(a+b). Consequently
    f(a,b)=alpha(a)+alpha(b)+beta(a+b), beta(c)=alpha(c)+gamma(c).
This is the required global representation. The n=2 statement also follows by three free line edges; n=1 is trivial.

## 4. Dimension and cyclic-line subfiber

There are 2N binary parameters (alpha,beta). If their image is zero then on any line a,b,c the values of gamma=alpha+beta agree, as the derivative g vanishes. Since every distinct pair lies on a line, gamma is globally constant C. Thus alpha(a)+alpha(b)+alpha(a+b)=C. Put l(a)=alpha(a)+C for nonzero a and l(0)=0. It satisfies l(a+b)=l(a)+l(b) for distinct nonzero a,b, automatically also for equal and zero. Hence l is an arbitrary linear functional (n choices of binary coordinates), and beta(a)=alpha(a)+C=l(a). The redundant parameter space has dimension n+1. Therefore
    dim kernel = 2N-n-1,
    dim image = binom(N,2)-(2N-n-1).
Every attainable fixed *pairing-parity register* has exactly 2^(2N-n-1) orientation preimages. For n=3,4 this recovers 10,25; for n=5 the dimension is 56, for n=6 it is 119 (N=63). Note that different registers can have the same Boolean list of odd four-sets, so these are not the sizes of those coarser fibers.

If both endpoints of a change have all projective lines cyclic, each line's 3 edge bits are either all flipped or all unchanged. Then g=0, gamma is constant, and f on line {a,b,a+b} is precisely alpha(a)+alpha(b)+alpha(a+b) after absorbing the constant. Conversely any such per-line flip preserves cyclicity and the register. Its kernel on alpha is the n-dimensional space of linear functions. Thus every nonempty cyclic-line subfiber has exactly 2^(N-n) orientations. This recovers 16 octonion tables per all-odd Fano register and gives 2^27 per attainable cyclic-line register at n=5. No claim that doubling maximizes the number of odd planes.

## Archive bridges
- [Fano local kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md), all dimensions use a three-space local fact.
- [Tournament sheafification](https://github.com/eliottcassidy2000/math/commit/2a3f0dae2cc7cb851786a5d7f357d3eb7f1cdc66), local matching is separated before global gluing.
- [Paired reversal gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526), derivative must be named to integrate.
- [Weil's subgroup-mark ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/b4c35f9ea3f493aabeed23bc4a8b7f5b4a631f7f) similarly exposes the kernel rather than equating an observation with an actual algebra. Here exponent-two extension splitting is the missing global step.
