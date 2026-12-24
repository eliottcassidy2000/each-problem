# Conditional Moore literal rail bound via exact path energy

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_7_8_moore_palette_bounds_20261130/README.md

Under the source's degree-57 Moore hypothesis, the literal sums-49-or-64 palette on 56 labels is P4 plus four P7 and three P8. Its adjacency M has nuclear norm
E=4 Σ_{r∈{4,7,7,7,7,8,8,8}} Σ_{j=1}^{floor(r/2)} cos(πj/(r+1)).
This follows from the sine eigenvectors of a path. Thus E<65.244, improving the source's Frobenius-rank envelope sqrt(52·96). To certify the decimal bound without floating point, for x=314159j/(100000(r+1)) use monotonicity of cos on the relevant interval and the upper alternating Taylor polynomial 1−x²/2+x⁴/24−x⁶/720+x⁸/40320. The rational sum is <65244/1000; the following short exact verification suffices:
```python
from fractions import Fraction as Q
s=Q(0)
for r in [4,7,7,7,7,8,8,8]:
    for j in range(1,r//2+1):
        x=Q(314159*j,100000*(r+1))
        s+=4*(1-x*x/2+x**4/24-x**6/720+x**8/40320)
assert s<Q(65244,1000)
mu=Q(96,56)
assert Q(57,2)*(56*mu+Q(15,2)*Q(65244,1000)+mu/2)<16707
```
The source's centered compression obeys ||PMP||_*≤||M||_*, tr(PMP)=−μ, μ=96/56, so the allowed contact count is at most 16706. Among 89376 actual leaf contacts at least 72670 must lie outside these two literal square rails, improving 71514 by 1156. This uses arbitrary independent branch labelings. It does not exclude any Moore graph by itself, nor improve the distinct mod-eight square-sum palette bound.
