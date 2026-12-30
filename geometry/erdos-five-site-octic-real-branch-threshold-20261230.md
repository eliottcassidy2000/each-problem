# Exact real-branch census for five reflection-symmetric sites

Read [Tang–Li introduction](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/introduction.tex) and [signed root selection](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/median.tex). Their theorem gives the degree spectrum 1,2,6,8 and squarefreeness of the admissible octic; their repo reports Lean verification. I have not independently run their Lean kernels. Here is a separate real-branch census, using their squarefreeness theorem for the simplicity assertion.

Take rational k,b,c, b,c>0, (k,b-c) != (0,0). Set q=t²+b², R=(t-k)²+c², u=t/sqrt(q), v=(t-k)/sqrt(R), S=u+v, T=u-v. Their octic satisfies F/(qR)²=(4S²-1)(4T²-1). S increases strictly from -2 to 2, so S=±1/2 contributes exactly two roots, independent of k,b,c. The axial site z only selects the physical branch: with these solutions t_-<t_+, the minimizer is clamp(z,t_-,t_+).

## Two extremum coordinates suffice

T tends to zero at both infinities. Its derivative vanishes exactly when
q - (b/c)^(4/3) R=0.
This is a nonzero quadratic (linear if b=c), so at most two finite critical points. Let M=max(0,T at critical points) and m=min(0,T at critical points). Because all roots of F are simple by the cited theorem, T=+1/2 has either zero or two crossings, according as M<1/2 or M>1/2. Indeed, four crossings would have three intermediate critical points. Equality would give a multiple root; similarly T=-1/2 has zero or two according as m>-1/2 or m<-1/2. The S and T roots cannot coincide (this too follows from squarefreeness; alternatively such coincidence forces u or v zero and the other ±1/2, impossible for rational nonzero k and rational positive heights by sqrt(3)).

Thus the number of real roots is exactly
2 + 2 1[M>1/2] + 2 1[m<-1/2].
In particular the **only** possible real-root counts are 2,4,6. They all occur, as follows:
* k=1,b=c=2: T has its sole critical point at k/2, value k/sqrt(k²/4+b²)<1/2; 2 roots.
* k=8,b=c=1: same critical value >1/2; 4 roots.
* k=0,b=1,c=100: T is odd; T(10)=10/sqrt(101)-10/sqrt(10100)>1/2, so both lobes cross; 6 roots.

For equal heights b=c and k!=0 exactly four real roots iff 4b²<15k²; otherwise two. Thus on the paper's k=8 integer-height family the precise real-branch change is between b=15 and b=16. The axial contact threshold is a separate signed condition, not this discriminant change. More generally the sign of the discriminant of F is positive precisely in the four-real-root case, since sign is (-1)^(number of nonreal conjugate pairs).

This gives a constant-size algebraic decision bank (one quadratic over a cubic-radical field and exact sign evaluation) without factoring the octic. The root-count formula uses the published squarefreeness theorem; the derivative calculation is independent. It does not classify all unequal-height degree-two vs degree-six physical choices; that remains a different arithmetic question. Relate the distinction to our [cyclic/signed tournament chart](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) where the legal sign/phase, not just polynomial support, determines actual trajectories. The 3→5 analogy is concrete here only as three possible real branch counts versus the two possible factor signatures, not a proof of a Moore or Fermat conjecture.
