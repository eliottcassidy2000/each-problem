# Higher prime-power Wick jets retain a bounded off-face strip

Source: historical [death-star July21 S96](https://github.com/eliottcassidy2000/math/commit/c162e8caa69bf18add959ae9c3b8260a7e96d713), index4787, formalizes the first-prime channel survival lemma. Extend [prime-power isolation S94](https://github.com/eliottcassidy2000/each-problem/commit/472c62dbab3acce53c1be6218ce9298fc2d9d4d4) to a precision beyond the leading face. All statements below are exact arithmetic inequalities, no new Lean verification.

Let N_s be the normalized moment of order p^s m0 with denominator (p^s A0)!, as in the lowest balanced face construction. The coefficients are p-integral. For an off-face balanced multiplicity vector r, write
 t=min(s,min_{r_i>0} v_p(r_i)),
 d=A(r)-p^s A0 >0.
Both A(r) and p^s A0 are divisible by p^t, so p^t | d. Kummer's lowest-column carry argument pays v_p(multinomial)>=s-t. The factorial quotient (p^s A0+d)!/(p^s A0)! is a multiple of d! by the integer binomial coefficient (this also follows by counting how many multiples of each p^j lie in the interval). Therefore the normalized term has valuation at least
                  s - t + v_p(d!).
Since d>=p^t, v_p(d!) >= v_p((p^t)!) = (p^t-1)/(p-1). In particular off-face terms vanish modulo p^s as before.

Fix an additional precision e>=1 and consider N_s modulo p^(s+e). A surviving off-face term must satisfy
  (p^t-1)/(p-1)-t < e,
  v_p(d!) < e+t, so d < p(e+t).
Both t and d are bounded solely in terms of p,e, INDEPENDENT of s and m0. Hence the additional e-digit jet cannot see channels of arbitrarily large radial excess: it only needs a fixed-width strip above the exact lowest balanced face, together with the bounded divisibility label t. This is a genuine stronger localization than ordinary mod-p face isolation.

At e=1 and s>=2 the first inequality forces t=0 or1. The only possible radial excesses are d=1,...,p-1 at t=0 and d=p at t=1 (because p|d). To actually survive they must pay exactly s-t multinomial valuation and attain the stated low factorial valuation; p-adic coefficient valuations can prune them further. No assertion that all such channels survive, or that their summed residues cannot cancel.

The same necessary inequalities hold for the scalar Gamma radial weight (α)_A with positive rational α and denominator p-coprime: an arithmetic product of d consecutive terms with unit step has at least floor(d/p^j) factors divisible by p^j at each j, so its valuation is at least v_p(d!). This is one local comparison between different radial metrics: the first s digits are face-only; a bounded additional band accounts for potential shape sensitivity. Multi-coordinate products do not have the single common scalar lower bound automatically.

Thus for a fixed prime the precision determines an explicit required radial carrier independently of scale. This resembles a labeled arithmetic jet with Frobenius dilation, not a global shtuka model or a new result on the already-established GMC2 classification.
