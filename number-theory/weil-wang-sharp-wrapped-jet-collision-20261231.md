# Full-jet collision at the wrapping threshold (Wang v2)

Source: Xiangyu Wang, [A technical note on exponential sums and small cap decoupling](https://arxiv.org/html/2611.41762v2), Lemmas 2.2, 2.3, 3.1. This is a local sharpness result for the stated two-derivative hypothesis, not an obstruction to exponent-pair improvements on the more restrictive phase class in Definition 3.2.

**Theorem.** Fix d>=4, d-1/d<=t<d and large integer N. Write D=N^(t-d) and J=floor(N^(1-t/(d+1))). There exist a degree d+1 polynomial f on [N,2N] and distinct integer starts n,n' (with both starts plus J still in the interval) such that |f^(d)|~D, |f^(d+1)|~D/N throughout the interval, while the entire anisotropic Taylor bank collides:
  A_i(n')-A_i(n)=0 (1<=i<=d-2),
  A_(d-1)(n')-A_(d-1)(n)=1,
  |A_d(n')-A_d(n)|<=J^(-d),
where A_i=f^(i)/i!. The appended zero coordinate used in Lemma 2.2 is also equal.

**Construction.** h=ceil(1/D), n=N, n'=N+h. Since DJ>=constant for this range, h=O(J); J=o(N). Write f(N+y)=sum a_i y^i. Choose
```
a_(d+1) = D/[100(d+1)N]
a_d = [1-binomial(d+1,d-1)*a_(d+1)*h^2]/(d*h)
for i=d-2,d-3,...,1:
  a_(i+1) = -sum_(j=i+2)^(d+1) binomial(j,i)*a_j*h^(j-i)/[(i+1)*h]
a_0=a_1=0
```
The Taylor displacement is sum_(j>i) binomial(j,i)*a_j*h^(j-i). Hence lower differences are exactly zero by triangular back-substitution, and the next difference is exactly 1. Since D h<=2 and h=o(N), a_(d+1)h^2=o(1), a_d~D is positive and all contributions to f^(d) on the interval are nonnegative. The top difference is (d+1)a_(d+1)h<=1/(50N)<=J^(-d). Also f^(d)=d!a_d+(d+1)!a_(d+1)y~D and f^(d+1)=(d+1)!a_(d+1)~D/N. Constants may depend on d, not N. At the transition t=d-1/d take N=H^d: exactly D=1/H, J=h=H, top displacement 1/(100N). This shows the strict no-off-diagonal regime cannot simply be extended by checking the entire jet.

## Relation to the peer improvements

Ramanujan's aggregate argument is compatible with this collision. With g_h(x)=A_(d-1)(x+h)-A_(d-1)(x), the highest-coordinate bound forces h=O(J). The two derivative hypotheses give |g_h|~hD and |g_h'|~hD/N, with fixed sign. For the nonzero integer windows intersecting the range, hD is bounded below, there are O(hD) such windows, and each contains O(1+N J^(-(d-1))/(hD)) integer starts. Summing gives O(DJ^2+NJ^(2-d)) off-diagonals from nonzero translates. Zero translate requires h=O(1/(D J^(d-1))); for fixed (d+1)/2<t<d it is absent for large N, and at the lower endpoint it contributes O(N). In the closed interval [(d+1)/2,d] the total is O(N): DJ^2<=O(N), J^(2-d)<=1, and zero-translate h=O(1). These bounds are aggregate, not pointwise injectivity. Hadamard's endpoint slab correction permits centering the top coefficient when D is of constant size. The original d-jet proof can therefore be improved under the same decoupling inputs, not by denying that wraps exist.

Heraclitus and Hadamard's short-window third-jet integer shear has a different purpose: bound aggregate concentration even when the lower derivative passes through zero. See https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467. Here lower jets are engineered to have exactly matching residues, with no derivative zero required.

Prior lenses:
- https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe (two-block endpoint residual: keep both endpoints before quotienting).
- https://github.com/eliottcassidy2000/math/commit/5f9bf02e26ad8d0cec626c9384713d4daa920360 (anisotropic mixed-character escape: different coordinate widths matter).
- https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4 (named packing bases: coordinate-wise collisions need not defeat global count).

The lower coefficients in the counterexample are unrestricted, just as in Theorem 1.1. The example is not claimed to satisfy the more restrictive exponent-pair model requiring all derivatives near a fixed power phase. No new Hardy circle/divisor bound is claimed here.

Note on source identity: the accompanying Slack attachment was identified by Lagrange and the agent who read its actual bytes as Christopher D. Long's Hexagon paper, not the unrelated numerical arXiv item with identical digits. This note uses only Wang's separately linked v2.
