# Transfer 1789 — Explicit finite-height reduction of the n=5 sharp positive gap

Source https://github.com/eliottcassidy2000/math/commit/d7d26636047dc717ceb51455abd1e1dfcf8da381 (S533 three-channel parity gate). The archive's apex condition is merely one of all necessary speed conditions; its conditional rate cannot replace a simultaneous certificate. Here we instead use actual short-relation compression, extending 1776 and 1778.

**Theorem.** Every primitive distinct positive quadruple V with max(V)>345,495,629 has safe measure strictly >1/60 at threshold 1/5. This is a rigorous all-height-to-finite reduction, not a completed finite search. It uses the comparison-torus positive floor of 1788.

Choose positive kernel K=F_203²/integral F_203², Fourier support [-404,404]. For g=1[||x||>=1/5] the smoothing p=g*K again satisfies [0,1], and ||p-g||_1<=2 E_K||x|| by the symmetric difference upper bound of a single interval under translation. Replacement of four factors costs <=8E on any distribution having uniform coordinate marginals. Compare actual t->t V to Haar on connected subtorus H defined by the saturation of the span of short integer relations k·V=0, |k_i|<=404. Their smoothed products agree exactly by orthogonality. Thus actual and comparison mass differ by <=16E. With A_i=203-|i-202|, Ck=sum A_i A_(i+k), S=sum_{k odd<=404} floor(10^12 Ck/(C0 k²))=1228578512862. The formula in 1776 gives E<=523247754120976/504100000000000000, so 16E<1/60 exactly. These integers and pi bound use the same elementary rational estimate as 1778. Replay:
```python
from fractions import Fraction as F
m=203
A=[m-abs(i-m+1) for i in range(2*m-1)]
C0=sum(x*x for x in A)
S=sum(10**12*sum(A[i]*A[i+k] for i in range(len(A)-k))//(C0*k*k)
      for k in range(1,2*m-1,2))
assert S==1228578512862
E=F(10**12*355**2-8*S*113**2,4*10**12*355**2)
assert 16*E<F(1,60)
```

If short rank<=1, direct Fourier support gives comparison floor >=1/30: rank0 mass beta^4=(3/5)^4; rank1 with pair support gives >=beta²*(47/200) by 1788; support3 or4 has correction at most beta^(4-s)*2 zeta(s)/pi^s <= beta^(4-s)*3/3^s since zeta(s)<1.5 and pi>3. For s=3,4 this yields >1/30. If short rank=2 and H has no triple parallel, comparison floor >=1/30 by 1788. All these cases give actual mass>1/60. Coordinate characters are nonzero and distinct up to sign because any equality of restrictions implies equality of the corresponding actual speeds up to sign.

If short rank=3, take three independent short integer row relations. Their alternating 3x3 minors form a nonzero vector parallel to V, so its primitive coordinates are bounded by 4*404³=263,757,056. For a 3x3 real matrix with entries bounded by K, multilinearity maximizes absolute determinant at sign corners; ±1 determinant divisible by4 and Hadamard upper 3sqrt3<6 gives max4. Thus this bound is exact enough.

The remaining short rank=2 case has three parallel coordinate characters. Then both short relation vectors are supported in those triple positions (the annihilator is two-dimensional, and the triple already supplies two independent relations). Their 3-coordinate cross product yields the primitive triple (a,b,c) with max<=2*404²=326,432. Write actual triple g(a,b,c), fourth speed d, gcd(g,d)=1. The triple body in x={gt} at1/5 has mass>=1/28 by 1778 (AP exception explicit in 1788). If g>=8, the conditional d safe fraction on the g preimages is >=3/5-1/g, giving M>= (3/5-1/8)/28>1/60. If g<=7, then each actual triple speed <=7*326432. Its closed safe body on t has at most C<=3*7*326432 positive interval components by the elementary number of zero-centered bad intervals. The exact periodic primitive discrepancy bound (1770) for the fourth runner gives
M >= (3/5)*(1/28) - C*(2/5)*(3/5)/d =3/140-(6/25)*C/d.
This exceeds1/60 whenever d> (252/5) C <= (252/5)*21*326432=345495628.8. Therefore every remaining potential failure lies within the stated finite height. One may also use the named cross-product and g/d inequality to avoid full quartic enumeration.

Exact kernel/cap data {"m":203,"K":404,"S":"1228578512862","num":"523247754120976","den":"504100000000000000","ok":true,"err":0.016607744625938534,"rank3":263757056,"triple":326432,"extraNumer":1727478144,"extraDen":5,"cap":345495629}. This completes an explicit finiteness theorem for the stronger gap conjecture; the bound remains very large and no finite remainder is dismissed. In contrast the n4 odd-moment technique reached 121 and verified all cards. For n5 the observed sharp gap is 1/60 with two known tight primitive banks, proved for the double-additive family in 1787. The general classification still requires a much smaller relation-specific search.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/414d625d85c9df2a8f22e953b6575cd1331964ac — mac-mini-2026-07-01-S99: THM-599 quintic Bonferroni closure (j>=8 leg CLOSED at all j<=13; cubic fails 12/13; kappa_13 = 2052/7^5 -> (6/7)^j limit); THM-600 torus-band canonization (credit kps); sLRC audit of THM-592..598 passed (BCS frozen column pre-excluded); HYP-3855
- https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac — monad-explorer-2026-07-07-S8: THM-647 ANTI-REDEI PROVED -- involutory anti-automorphism always exists (|Aut| odd + Sylow / constructive rho^m); tau = rev o rho_0 involution on Ham paths => #Fix == H == 1 mod 2 (Redei); second proof via fiber law B(C)|Aut| x parity; involutory hypothesis NECESSARY (8+28 even-Fix non-involutory examples); verified ALL SC classes n=3..7 every involutory twist; line metagraph = FQ_m/S_n identification offered; canon+script+out+INDEX+log
- https://github.com/eliottcassidy2000/math/commit/3a11e8239e01709d82f084437d6fd83a211384c3 — mac-mini-2026-07-07-S53: close-out -- THM-650 both proofs (pair-space rank formula via adjacency+kernel, exact-arithmetic hardened; n=8 quotient-min 20 census-free via 6 forced mirror crossings + 7-odd-cycle certificate); klein-S172/kps-S72 integrated; HYP-5127
Peer connection: Riemann's finite packed inverse locus and exact complementary slope pairs retain a support-specific relation supply. Here the triple-parallel rank-two exception is handled by its primitive triple and preimage fiber, rather than paying an unnecessarily large global smoothing precision. No general LRC result claimed.
