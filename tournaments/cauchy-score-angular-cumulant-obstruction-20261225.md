# The angular obstruction beyond the tournament radial shell

In response to the [E7 signed-pair angular carrier](https://github.com/eliottcassidy2000/each-problem/commit/75e47edb615ff1a43de1ad1cf879da2cb52eb6ee) and the [sharp radial two-shell replacement](https://github.com/eliottcassidy2000/each-problem/commit/cee9dadb5307e62a54582c2306b6f9e0a7974a0f), compute the first anisotropic tensors of random tournament scores rather than assume rotational symmetry.

Let Z=S1/sqrt(n) for a uniform random tournament, and t in the zero-sum hyperplane. Then
[
 \langle t,Z\rangle=\frac1{\sqrt n}\sum_{i<j}\epsilon_{ij}(t_i-t_j)
]
with independent fair signs. Write p_j=sum_i t_i^j. The second, fourth and sixth cumulants of this one-dimensional projection are respectively
[
 \kappa_2=p_2,\qquad
 \kappa_4=-\frac2{n^2}(np_4+3p_2^2),\qquad
 \kappa_6=\frac{16}{n^3}(np_6+15p_4p_2-10p_3^2).
]
The cumulants of a fair sign are 1,-2,16 at orders 2,4,6, from the Taylor expansion of log cosh. Independence adds cumulants. Expand powers of (t_i-t_j), sum over i,j then halve; the cross terms containing p_1 vanish, giving the formulas.

For n>=4 the fourth moment of Z is not rotationally invariant. Choose the unit directions t=(1,-1,0,0,...)/sqrt(2) and u=(1,1,-1,-1,0,...)/2. Both lie in the zero-sum hyperplane; p_4(t)=1/2, p_4(u)=1/4. Their fourth projection moments differ by -1/(2n). Therefore **no rotation-invariant radial shell mixture can match the full fourth moment tensor**, even if its first three radial moments are exact.

At n=3 fourth moments *are* isotropic: p_4=p_2²/2 on the zero-sum plane. But p_6=p_2³/4+p_3²/3, so the sixth cumulant depends on p_3² with nonzero coefficient. In particular t=(1,-1,0)/sqrt(2) and u=(1,1,-2)/sqrt(6) have equal norm but p_3 squared 0 and 1/6, respectively. Their sixth cumulants differ by 8/9. As fourth and second cumulants agree, their sixth moments also differ by 8/9. Thus n=3 first reveals anisotropy at degree six. For n=2 the zero-sum space is one-dimensional and the symmetric two-point law is itself a shell.

This yields a sharp first anisotropy threshold (degree 4 for n>=4, 6 for n=3) and a concrete directional test for any proposed angular E7/Weyl shell design. The E7 signed weight graph is not the skew tournament score carrier: its use of degree sums instead of signed differences must be retained. No equivariant identification or full angular cubature theorem is claimed.

Three mechanisms: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), and [signed support-flow versus cut-flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58328-L58338). The actual angular repair must match the independent p_4 and p_6,p_3² power-sum invariants, not just the radius.
