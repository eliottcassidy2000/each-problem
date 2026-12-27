# Reflected-circle signed constant terms

Frozen [S222](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2734-from-boxeph-2026-07-21-boxeph-s222-bypass-gmc2s-d.md) is refuted in general. The purported unique dominant saddle is false. Here is a coefficient-symmetry condition avoiding the saddle expansion.

Let f(z)=sum c_j z^j be a nonzero complex Laurent polynomial. Suppose r>0 and nonzero complex u exist such that b_j=u c_j r^j satisfy b_-j=conj(b_j) for every integer j, including b_0 real. Then F(theta)=u f(r exp(i theta)) is a nonzero real trigonometric polynomial. For every m>=1,
u^(2m) CT(f^(2m)) = (1/(2pi)) integral_0^(2pi) F(theta)^(2m) dtheta >0.
In particular CT(f^2) != 0, with exact u^2 CT(f^2)=sum |b_j|^2. Moreover by Jensen,
u^(2m) CT(f^(2m)) >= (sum |b_j|^2)^m.
No asymptotic or arithmetic approximation is needed.

If F(theta+pi)=-F(theta) or F(-theta)=-F(theta), every odd moment vanishes exactly. For example f(z)=z-z^-1 + z²-z^-2, r=1,u=i, obeys the reflection option. Its support {-2,-1,1,2} has every return length m>=2 (returns of lengths 2 and 3 generate all), but odd constant terms are identically zero. Unlike the known THM-2070 example, this family has an elementary exact lower bound on every even term, including arbitrary real nonzero coefficients on the two antisymmetric pairs. The positive substitute for the archived saddle conjecture depends on a real involution, not support aperiodicity.

No claim that general signed f admits this normalization, no general Jacobian or effective DvdK solution.