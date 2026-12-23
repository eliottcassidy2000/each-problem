# Golden norm-one trace fibers at every odd prime-power precision

Source: [S93 trace-clock theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md). The source's whole-history kernel is for the entire additive quadratic ring. We now compute the nonlinear norm-one trace fibers, retaining the bad prime5 separately.

Over O/p^k, with O=Z[phi] and p odd, write x=(t+y sqrt(5))/2, where t=Tr(x), y is the phi coefficient in the original integral coordinates. This is a bijective pair of coordinates since 2 is a unit. Norm(x)=1 iff
```
5 y² = t²-4 mod p^k.
```

For clarity define R_h(delta), number of roots of Y²=delta mod p^h, with R_0=1. For h>=1:
* if delta=0 mod p^h, R_h=p^floor(h/2);
* otherwise let v=v_p(delta)<h; if v is odd or its unit part is a nonsquare mod p, R_h=0;
* if v=2e and unit is a square mod p, R_h=2p^e.

Proof: zero case is divisibility by p^ceil(h/2); nonzero case forces v_p(Y)=e and the reduced unit equation modulo p^(h-2e) has exactly two roots by ordinary simple-root lifting, each with p^e free high digits.

For p!=5 the exact cardinality of the norm-one fiber at t is R_k((t²-4)/5). For p=5, it is zero unless t²=4 mod5. Otherwise it is
```
5 R_(k-1)((t²-4)/5).
```
The division here is modulo 5^(k-1); all five lifted y digits are free. This explains the 5 nilpotent phases already at k=1 and explicitly handles the ramification hidden by the simple two-branch conjugate description. In particular trace t=±2 has p^floor(k/2) preimages at p!=5 and 5^ceil(k/2) at p=5. The latter exponent follows 1+floor((k-1)/2)=ceil(k/2).

## Named stride and joint repair
With a=phi², one further trace at stride d is z=Tr(a^d x). Using a^d=(L_(2d)+F_(2d)sqrt(5))/2 gives
```
2z = L_(2d)t + 5F_(2d)y mod p^k.
```
Put B=min(k,v_p(5F_(2d))). First require 2z-L_(2d)t divisible by p^B; otherwise no source. For B<k the equation fixes y modulo p^(k-B) by a unit inverse, whereas B=k gives no additional condition. Intersect that single residue class with the exact square-root progressions above. This is an explicit finite formula/algorithm for EVERY valid or invalid pair of trace reads on the norm-one subgroup. At p!=5 and unit stride coefficient it gives exactly one source if the norm equation passes, otherwise zero. At p=5 and d=1, B=1, the second reading fixes exactly y mod5^(k-1); if that root satisfies the norm equation, the remaining fiber has exactly five sources at every positive k. No additional stride can recover that last digit (every coefficient 5F_(2d) contains5). The nonlinear norm-one restriction thus does not remove the fundamental ramified ambiguity.

Over general odd composite moduli CRT multiplies the independent local fiber sizes; a global conjugation bit can be insufficient even in the nonsingular case. This sharpens the source's modulus33 four-preimage example without asserting an order or primitive-unit distribution theorem.

Historical cross-index: S91 golden norm Smith register, S86 norm-one finite-field ports, and S78 prime-power aliquot low-bit reconstruction use three different observation kernels. Our marked conic root branches and ramified trace loss are explicit, not a global absolute-shtuka construction.
