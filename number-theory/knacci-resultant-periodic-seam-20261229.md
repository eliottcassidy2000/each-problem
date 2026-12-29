# Transfer 1077 — an exact resultant seam between k-nacci layers
Source: https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6 (S93d, Newton/periodicity). The low moment coincidences do not mean that two recurrence layers share a root.

Write F_k(X)=X^k-X^{k-1}-...-1, k>=2. Since (X-1)F_k=X^k(X-2)+1, for d>=1
F_{k+d}=X^d F_k -(1+X+...+X^{d-1}).
Hence
|Res(F_k,F_{k+d})|=|Res(F_k,1+X+...+X^{d-1})|
= | product_{z^d=1,z!=1} F_k(z) |.
This depends ONLY on k mod d: at every such z the displayed numerator X^k(X-2)+1 is periodic in k. No factor vanishes: F_k(z)=0 would imply |2-z|=1 and |z|=1, hence z=1, excluded. Thus all distinct k-nacci polynomials are coprime over Q, and the integral obstruction to separating their recurrence modules is periodic in the gap, not their absolute heights. In particular d=1 gives unit resultant, and for d=2 F_k(-1)=1 for even k and -2 for odd k. Therefore d=2 gives 1 for even k and 2 for odd k. The d=3 seam is exactly 1,3,4 for k≡0,1,2 mod 3 respectively: evaluation at primitive cube roots gives 1,z-1,2z² respectively. Products with conjugates give the stated norms.

More intrinsically the cokernel of the natural map Z[X]/(F_k F_{k+d}) -> Z[X]/F_k ⊕ Z[X]/F_{k+d} is Z[X]/(F_k,F_{k+d}) by the standard difference map. It is finite of order the resultant and is literally the same ring as Z[X]/(F_r,1+...+X^{d-1}), r=k mod d (F_0=1, F_1=X-1). For d=3 this yields trivial, Z/3, and (Z/2)^2 respectively: in the last case F_2=2X² in the cyclotomic quotient and X is a unit. Thus the 3→5 recurrence transition crosses a binary defect only for k≡1 mod2 (d=2); the 3-step gap has a genuine two-coordinate binary seam rather than Z/4. This is an integral recurrence gluing theorem, not an implication for the Hamilton spectrum or Fermat primes.
