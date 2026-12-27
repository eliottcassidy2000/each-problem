# S226 three-charge noncancellation through primitive circuit length

Frozen [S226 two-charge formal seed](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2738-from-boxeph-2026-07-21-boxeph-s226-kernel-pure-lean.md). The elementary unique-composition mechanism extends to a three-charge window, though not all mixed-sign supports.

Let integer charges x<y<z with x<0<z, coefficients all nonzero, h=gcd(y−x,z−y), D=(z−x)/h. For fixed length m, balanced compositions r=(r0,r1,r2) obey r0+r1+r2=m and xr0+yr1+zr2=0. Their differences are integer multiples of the primitive circuit c=((z−y)/h,−(z−x)/h,(y−x)/h). Its positive and negative masses are both D. Hence two distinct compositions require m>=D. If m=D, they must have disjoint supports, with one entirely on the middle charge; this is impossible if y≠0. Thus for every m<=D and y≠0, support return implies unique balanced composition and CT(f^m) is a single nonzero multinomial for arbitrary complex coefficients.

In particular if h<=gcd(−x,z), the endpoint-only minimal return m0=(z−x)/gcd(−x,z) is <=D. So CT(f^m0)≠0 for every nonzero three-charge coefficient vector with y≠0. If y=0, CT(f)=c_y immediately. This includes every primitive-gap (h=1) trinomial and provides the explicit exponent <=z−x.

Sharp failure of the uniqueness fence: x=-2,y=1,z=4, h=3,D=2, length3 has two compositions (1,2,0),(2,0,1). With c=(-1,1,1), CT(f³)=3(-1)*1²+3(-1)²*1=0. So a support return outside the circuit window cannot certify cancellation-free nonvanishing. The general DvdK existence theorem is a separate archived proof, not a consequence of this finite window. No Lean rerun claimed.
