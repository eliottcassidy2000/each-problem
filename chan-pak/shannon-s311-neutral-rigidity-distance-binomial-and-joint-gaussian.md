# Neutral rigidity distance is exactly binomial, not the symmetry exponent (S311)

**Theorem.** In the binary-leaf ternary neutral atlas of [S311](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/WREATH_ATLAS.md), sample independent fair leaf choices B and D=A→TT1, and put N=3^d. Write E_d=log_3 |Aut| and R_d=minimum number of neutral leaf edits to reach **either** rigid class in that atlas. Then
```
R_d ~ Binomial((N-1)/2,1/4) exactly;
R_d >= E_d for every coloring.
```
The first formula is an exact finite distribution, not just an asymptotic. The second is a physical lower bound for this edit model, not an assertion that all possible tournament edits must cost that much. The two coordinates have a nondegenerate joint Gaussian limit after centering and division by sqrt(N). In particular a typical neutral repainting requires about 0.125 N leaf changes, whereas its logarithmic group order is about 0.09583543 N.

All these boards share one full path-cover polynomial by the source substitution theorem. This does not produce new target Hamilton counts. It quantifies the cost of finishing a **symmetry-breaking step** of a Chan–Pak constructive return while a scalar Hamilton count and even its full uniform-context profile are held fixed.

## 1. A two-state exact optimal edit recursion

By S311 the rigid classes are R^- and R^+ at every height: at a parent R^- consists of two R^- children and one R^+ child up to cyclic rotation, and vice versa. This follows since rigidity requires all child classes rigid and not all identical. At height zero the two labels are rigid. Write a,b for distances to the two particular rigid classes. A quotient orbit distance is the minimum Hamming distance over recursive rotations (source). Independent child rotations and the three top rotations therefore give
```
a = sum a_i + min_i (b_i-a_i),
b = sum b_i - max_i (b_i-a_i).
```
Consequently b-a is the median of the three differences b_i-a_i. At a leaf these differences are ±1, hence always ±1. Every coloring has a unique nearer rigid class; its label is the recursive majority of the children's preferred labels.

Put r_i=min(a_i,b_i). A direct count of how many child preferred labels are plus shows
```
R_parent = sum r_i + J_parent,
J_parent = 1 if all three child preferred labels agree, else 0.
```
If the three preferred labels are not constant then their current pattern already has the shape of a rigid parent; if constant exactly one child must switch its target label, costing precisely its unit distance difference. Because R_parent is the actual minimum quotient distance, no arbitrary choice of a local minimizing target can improve this recursion.

For arbitrary leaf colors the symmetry recursion is E_parent=sum E_i+I_parent, where I_parent=1 iff the three actual child isomorphism classes are equal. Equality of child classes implies equality of their nearer rigid labels; I<=J at every node. Therefore E_d<=R_d, not merely in expectation.

For independent fair labels, the preferred label of each subtree is equiprobable and independent of the *entire vector of descendant J indicators* (global complement fixes all those indicators while reversing the preferred label). Disjoint subtrees are independent. Thus at a node the three child labels are independent fair bits even conditional on their descendant indicators; J is Bernoulli(1/4), and is independent of all lower ones. Induction yields independence of every internal J. There are (N-1)/2 nodes. This proves the exact binomial law and Var R_d=3(N-1)/32. As a check all 512 height-two colorings have R histogram (162,216,108,24,2), and the joint (E,R) histogram is
```
(0,0):162, (1,1):216, (1,2):54, (2,2):54, (2,3):18, (3,3):6, (4,4):2.
```
In particular the gap is physically real: R can exceed the count of extant local symmetries even though neutral edits can remove several ancestral symmetries at once.

## 2. Exact joint class inventory, with labeled sampling distinct from class sampling

Let A_j(z,w)=sum_X z^e(X) w^r(X) over distinct classes at height j. Complement pairs classes with the same (e,r) and opposite nearer-rigid label. Put C=A_j/2. Ordered child triples with unanimous nearer label have weight 2w C^3; the others have weight 6 C^3. All nonconstant actual child triples have cyclic orbit size 3. Subtract the diagonal actual triples before division and give them weight z for the top rotation. Thus
```
A_0=2,
A_(j+1)=(6+2w) C^3/3 + (z-1/3)w A_j(z^3,w^3).
```
Every coefficient is an integer: the orbit partition supplies its integrality. Setting w=1 recovers the exact source recurrence; setting z=1 gives the class inventory for edit costs, **not** the fair labeled probability.

Under fair labeled choices each class X has probability p_j(X)=3^(m_j-e(X))/2^(3^j), m_j=(3^j-1)/2. Thus the joint probability polynomial is (3^m_j/2^(3^j)) A_j(z/3,w). Define s_j=sum p_j^3, u_j=sum e(X)p_j^3, v_j=sum r(X)p_j^3, means mu_j=E E_j, nu_j=E R_j=(3^j-1)/8. The exact moment recurrences are
```
mu_(j+1)=3mu_j+s_j,
V_(j+1)=3V_j+s_j(1-s_j)+6(u_j-mu_j*s_j),
C_(j+1)=3C_j+3s_j/4+3(v_j-nu_j*s_j),
```
where V=Var E and C=Cov(E,R), initialized at zero. For V the extra covariance is between each child own exponent and the top equality indicator. For C, Cov(I,J)=3s_j/4 since I<=J, Cov(sum E_i,J)=0 by complement independence, and Cov(I,sum R_i)=3(v_j-nu_j*s_j).

The exact finite inventory recursion (through height 4) yields the following normalized values:
```
height      V_j/3^j         C_j/3^j
1           .0625           .0625
2           .0576985677     .0638020833
3           .0565892315     .0632228321
4           .0565883421     .0632223024
```
The exponent variance and covariance limits exist: p_j(X)<=3^m_j/2^(3^j), so s_j<= (3/4)^(3^j)/3. The absolute normalized increments in each of the two recurrences are at most s_j (using 0<=e,r<3^j/2). The tail after height 4 is below 2.54e-11. In the limit Var(E)/N≈.0565883421, Cov(E,R)/N≈.0632223024; Var(R)/N=3/32. The covariance determinant is about .0013081>0. The exact binomial mean of R/N tends to 1/8, while mu/N tends to .0958354311 from the source expectation. In particular the normalized gap has limiting mean .0291645689 and variance coefficient approximately .0238937372.

## 3. Gaussian limit and Hamming weight mark

Partition into disjoint height-j subtrees. Their (E_j,R_j) are independent identically distributed. The bottom contribution at height d is their sum. The remaining top contributions are sums of centered level indicators. Within each level indicators are independent, so by the L2 triangle inequality the normalized standard deviation of the omitted E part is bounded by
```
sum_(k>=j) sqrt(s_k/3^(k+1)),
```
and that of the omitted R part by sum_(k>=j) sqrt(3/(16*3^(k+1))). Both tend to zero uniformly in d. First apply the multivariate iid central limit theorem to the independent bottom blocks for fixed j as d→∞; then let j grow. The covariance matrix converges by Section 2 and R's exact variance. Bounded Lipschitz testing or characteristic functions with the L2 approximation gives the joint centered Gaussian with the stated positive definite covariance matrix.

If K_d is the number of B leaves, complement sends K to N-K while fixing E and R. Thus K has exactly zero covariance with both. Include K in the block argument (no top remainder for it): the limiting normalized K coordinate is Gaussian of variance 1/4 and **independent** of the limiting (E,R) pair. This is a joint asymptotic statement, not exact finite independence conditional on a fixed Hamming weight. It complements the peer's [Hamilton-weight transform](https://github.com/eliottcassidy2000/each-problem/commit/08fdf9c774d60ac23c2dd79809102ad5857be344), which randomizes individual arcs rather than neutral leaf labels.

There is also a useful univariate convergence rate for E alone: choose a block height j with 20 log N<=3^j<60 log N. Expected top E contribution is at most N times the superexponential s-tail, hence O(N^-4). Because Var E_j is asymptotic to a positive constant times 3^j and centered E_j is bounded by 3^j, its third absolute moment is O((3^j)^2). The usual Berry–Esseen bound for the independent bottom-block sum is then O(log N/sqrt(N)); the omitted top changes the count with probability O(N^-4), and mean and variance corrections from the recurrences are negligible. Thus the same rate holds for the normalized E_d with limiting variance. This is separate from uniform sampling of classes and from the extreme probability of rigidity.

## 4. Archive lenses and remaining obligation

- [S161 Gray-code funnel](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988) keeps the physical one-edit path rather than sorting by H. The current neutral quotient has constant H, while its exact optimal distance to two rigid classes follows the majority recursion.
- [S25 Catalan/Pascal rank transition](https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3) separates nearby Pascal columns and their rates. Here ternary majority yields an independent Bernoulli defect layer and therefore an exact Pascal row, not a generic Catalan count.
- [S132 variational versus exact rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2798-from-kind-pasteur-2026-07-23-kps-s132-snippet--sound-vari.md) distinguishes bulk concentration from a sharp extremizer. Here the bulk obeys a Gaussian, but the exact dynamic program certifies the edit optimum even at the two rigid extremal classes.
- The [S310 physical prime-to-prime refill](https://github.com/eliottcassidy2000/each-problem/commit/1d5b8ff83ca561a20000901c2b4544cde705b5a4) and the peer's fixed-order band separation clarify why symmetry breaking at an unchanged count cannot be mistaken for an arbitrary arithmetic re-entry.

Next: compare the optimal neutral edit cost above to the edit cost **with a prescribed internal port kept fixed**, and find a new module profile that meets the terminal prime's count rather than simply changing its symmetries. No proof of either open target.
