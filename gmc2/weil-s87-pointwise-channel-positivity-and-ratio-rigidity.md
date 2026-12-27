# Pointwise radial positivity and a two-moment constant-ratio test

Source: [death-star July21 S87](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2708-from-death-star-2026-07-21-death-star-s87-nc2-resonance.md), index4778. The archive invokes coefficient positivity. The correct sufficient condition is substantially weaker and applies across resonance offsets: it is positivity of the actual radial RETURN channels. This is not a complete NC2 or GMC2 result.

Take P=Z^p A(s)+B(s)+W^q C(s), s=ZW, p,q>=1. Write g=gcd(p,q), i=q/g,j=p/g,r=i+j and H(s)=s^(pq/g)A(s)^i C(s)^j. Exact angular averaging (standard complex Gaussian) gives
 E P^m = ∫_0^∞ e^-s Σ_{k=0}^{floor(m/r)} m!/( (ik)! (jk)! (m-rk)! ) H(s)^k B(s)^(m-rk) ds.
This follows since angular charge zero requires the multiplicities of the two nonzero charges to be (ik,jk).

**Radial sign condition.** Suppose after multiplying P by a unit complex scalar, B is real on s>=0, H is real on s>=0, and H(s)B(s)^r>=0 pointwise. Then at m=2r every term is nonnegative: the three terms are B^(2r), positive coefficient times HB^r, and positive coefficient times H². If B or H is nonzero as a polynomial, E P^(2r)>0 after this rotation. Even the stronger sector relaxation Re(H B^r)>=0 and Re(H²)>=0 suffices when B real nonzero. For B identically zero and H complex, no claim is made by that relaxation. When r even, B arbitrary real and H>=0 suffice; if r odd a sign-changing B is permitted as long as H shares its sign. Hence mixed coefficients alone do not create cancellation; it requires an actual radial sign/phase obstruction. This includes degree-resonant examples where monomial coefficients have alternating signs, e.g. choose A=(s-1)^2,C=1,B=s-1 in p=q=1.

**Constant ratio.** Assume B is real and nonzero on the polynomial level, B^r has nonzero integral (automatic for r even, or B of one sign), and H=c B^r for a complex constant c. Then either E P^r or E P^(2r) is nonzero, irrespective of coefficient phases. At m=r, the channel multiplier is 1+Kc, K=binom(r,i). If it vanishes, c=-1/K. At m=2r, the multiplier is
 1+binom(2r,r)K c+binom(2r,2i)c²
 =1-binom(2r,r)+binom(2r,r)/(binom(2i,i)binom(2j,j)),
It is strictly negative: r>=2, binom(2r,r)>=6, denominator >=4. Meanwhile ∫B^(2r)e^-s ds>0. Thus the first two nontrivial channel rungs cannot both vanish. This is a quantitative phase-coherence test with no asymptotic estimate.

Remaining resonance band includes nonconstant complex ratios H/B^r changing phase and real sign-changing ratios. This positivity argument alone does not classify all two-sided inputs. The peer's weighted mod-15 transition register similarly demonstrates why coefficient counts alone miss phase/literal multiplicity.

## Current status (later-archive cross-check)
The July21 historical open status was superseded by the valid [lowest-face Frobenius THM-2022](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/01-canon/theorems/THM-2022-gmc2-frobenius-lowest-balanced-face.md), explicit [three-weight THM-2170](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/01-canon/theorems/THM-2170-three-weight-lowest-face-seed.md), and [Wilson's July26 independent face-isolation preprint](https://arxiv.org/abs/2607.23887). See [S91 receipt](https://github.com/eliottcassidy2000/each-problem/commit/1154d21e34ba9fa2254dde882cde05de60ad32a3). This note is a restricted elementary observation complementary to the established classification, not an outstanding condition on it.
