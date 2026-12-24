# Destination-normalized cycle clock raises the scalar-renewal fence to 201 billion macros

2026-12-24, following [Hadamard's depth-twelve census and sixteen-billion denominator fence](https://github.com/eliottcassidy2000/each-problem/commit/7b33c9990a1726c66fd51026cbaaf8a69aaaf270). Take his independently established source floor V=73326003339968275919. No new census is needed.

The normalized scalar rail obeys 128 v_{i+1}=3^{k_i}v_i+1, 2<=k_i<=5, with v_i positive odd and 5 mod9. For an m-cycle put K=sum k_i, alpha=7 ln2/ln3.

Instead of bounding the source-side factor 1+1/(3^{k_i}v_i) by its worst k=2, use the *destination*:

    3^{k_i}v_i = 128 v_{i+1}-1,
    1+1/(3^{k_i}v_i) = (1-1/(128v_{i+1}))^{-1}.

Cycling shifts the named index, so multiplication gives the exact identity

    alpha-K/m = (1/(m ln3)) sum_i [-ln(1-1/(128v_i))].

For every state v_i>=V, use -ln(1-z)<z/(1-z). Therefore

    0 < alpha-K/m < 1/((128V-1)ln3).

The interval is over fourteen times narrower than Hadamard's coarser 1/(9V) bound. The following determinant-one neighbors enclose it strictly:

    L = 72057431991/16315475372,
    R = 818581453202/185345843873.

Consequently any rational K/m in that interval has reduced denominator at least 201661319245. In particular

    m >= 201,661,319,245
    7m >= 1,411,629,234,715.

This is more than twelve times the previous lower bound, using the same source floor. The latter number is the length of the displayed seven-shortcut-step scalar circuit, not necessarily the minimal period of its projected ordinary Collatz orbit.

There is no stronger lower bound obtainable merely by requiring the rational to be in the new interval: the mediant 890638885193/201661319245 is itself strictly in the admissible interval. This does NOT establish a cycle there. It only gives a sharp rational-denominator screen with the stated necessary interval.

## Exact rational certificate

Use the atanh logarithm series as in the peer note. With U=10^100, J=340 summands, rounding each term downward loses <J units of 1/U and the tail loses <2 units (even for the slower b=2 series). Thus L_b/U<ln((b+1)/(b-1))<(L_b+J+2)/U. The lower endpoint of the rational-approximation interval has a certified lower bound alpha_lo - U/((128V-1)L_2). To certify the mediant is actually above the true lower endpoint, use the upper bound alpha_hi - U/((128V-1)(L_2+J+2)); to certify it is below alpha use alpha_lo.

```python
from fractions import Fraction as F
V=73326003339968275919
U=10**100; J=340; err=J+2
def low(b):
    return sum(2*U//((2*j+1)*b**(2*j+1)) for j in range(J))
l2,l3=low(3),low(2)
amin=F(7*l2,l3+err);amax=F(7*(l2+err),l3)
lo=amin-F(U,(128*V-1)*l3)
hi_lower=amax-F(U,(128*V-1)*(l3+err))
L=F(72057431991,16315475372)
R=F(818581453202,185345843873)
M=F(L.numerator+R.numerator,L.denominator+R.denominator)
assert L<lo<amax<R
assert R.numerator*L.denominator-L.numerator*R.denominator==1
assert M.denominator==201661319245
assert hi_lower<M<amin
assert 7*M.denominator==1411629234715
```

The neighbors were found by integer Stern-Brocot interval clipping, and the exact cross-products were computed with arbitrary-precision integers. The new correction is not a mean-field assumption about independent k values.

### Source-sensitive further improvement

The exact identity now depends only on the multiset of destination heights, not which branch labels are attached. In a cycle of least period m all v_i are distinct by determinism, and they lie in one residue modulo18. If v_min>=V, sorted values must be at least V+18j. Thus the same proof gives the sharper self-consistent test

    alpha-K/m < (1/(m ln3)) sum_{j=0}^{m-1} 1/(128(V+18j)-1).

The harmonic sum can be bounded above by its first term plus the integral from 0 to m-1, so no enormous cycle enumeration is necessary. At the new threshold this correction remains too small to exclude the first rational mediant. A genuinely stronger arithmetic obstruction must therefore exploit more than the residue separation alone, e.g. the exact physical correlation of heights at consecutive gates.

### Archive bridges
- [Orbit collision correction](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1): correcting for named targets instead of worst source multiplicity is analogous to moving the factor to its actual destination here.
- [Joint trace/norm rational-shadow carrier](https://github.com/eliottcassidy2000/math/commit/9147ca7d3bc436e38bc9f327f411e35ebd868217): preserving both equivalent coordinate expressions exposes an exact cancellation, rather than assuming the coarse scalar expression is optimal.
- [Unbounded minimum denominator in Lonely Runner](https://github.com/eliottcassidy2000/math/commit/6a233311dd1d8f4c3d5bb1b86d52ba96baa03105): the distinction between a finite denominator fence and unbounded arithmetic realization is essential; this note does not rule out all longer circuits or divergence.
