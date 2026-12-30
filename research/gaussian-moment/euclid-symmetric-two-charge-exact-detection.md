# Transfer 667 (death-star S73): all symmetric two-charge Gaussian moment families

Actual [S73 archive](https://github.com/eliottcassidy2000/math/commit/f1d3d2e4b962d91c322ca8cfc6fe950abfd4d144) reads P=aZ^3+bZ+c Zbar+d Zbar^3 using Gaussian factorial moments, but its final nonzero constant was checked numerically. The exact value on the first-two-even-moment zero family is 466560(ad)^3. Below is a general, all-exponent result in the same **constant-coefficient, pure-power** class. This is not arbitrary radial coefficients or GMC(2).

## Statement and sharp cutoff

Let r<s be positive integers, G standard circular complex Gaussian normalized by E[Z^i Zbar^j]=i! [i=j], and
  P=aZ^s+bZ^r+c Zbar^r+d Zbar^s,
with complex coefficients. Write g=gcd(r,s), L=(r+s)/g. Then if P is two-sided (both the holomorphic and antiholomorphic parts nonzero), some moment E[P^m] is nonzero at or before
  L, if L>=5;
  4, if L=3;
  6, if L=4.
Each bound is exact, including when g>1. This closes every symmetric two-charge pure-power support, with no Groebner basis or asymptotic extrapolation.

## Uniform second and fourth moments (L not 4)

Use A=ad, B=bc, F_j=(jr)! where convenient. The second moment vanishes exactly when B=−kA, k=s!/r!. A zero-charge monomial whose pair-differences are nonzero has total degree at least L, and its degree is congruent to L times the absolute primitive relation multiplier modulo 2. If L=3 or L>=5, the fourth moment has only the pair-balanced contributions:
  M4=6(2s)! A²+24(r+s)! AB+6(2r)! B².
Indeed in the L=3 case a nonzero relation has odd degree >=3 and the next multiplier needs degree>=6. Substitution of B gives
  M4=6(s!)² A² [binom(2s,s)+binom(2r,r)−4 binom(r+s,r)].
The bracket never vanishes. Divide by binom(r+s,r) and put h=s−r. The first two ratios are, respectively in increasing-size order,
  U=prod_(j=1)^h (r+j)/(2r+j),
  V=prod_(j=1)^h (2r+h+j)/(r+j).
When h=1, V=2 and U<1, so U+V<4. When h>=2, every factor of V>=2 and the first is strictly larger, so V>4. This is an exact sign transition at adjacent versus separated exponents, not an empirical inequality.

Thus M2=M4=0 forces A=B=0. If the polynomial nevertheless has both signs, exactly one positive and one negative monomial remain and their magnitudes differ. The primitive balanced moment at L is a single nonzero monomial of the coefficients times a positive factorial. Hence the claimed cutoff for L>=5, and also for L=3. The sparse witness Z^s+Zbar^r has no nonzero moment below L; this proves sharpness for L>=5. At L=3 (s=2r), set a=d=1, b=−k/c and choose c^4=−k². Then M2=0 and M3=3(2r)!(ac²+b²d)=0, and M1=0. M4 is nonzero, proving exact depth four.

## Exceptional L=4, all spacings r (s=3r)

Let F_j=(jr)!, k=F3/F1, and X=ac³+b³d. M2=0 gives B=−kA and M4=0 gives
 X=−(3/(2F3))(F6−4F4 k+F2 k²) A².
If A=0 this forces B=0 and the sparse two-sided case is already detected at M4. Otherwise the sixth moment is:
  M6 = 20 F3 B³ +180 F5 A B² +180 F7 A² B +20 F9 A³
       +(30 F4 B+60 F6 A) X.
The expression divided by A³ is a rational constant, strictly positive for all r. At r=1 exact substitution gives 466560, replacing the source's numerical C≈4.67e5. For r>=2 the factor 60F6−30F4 k is positive (compare the 2r factors of F6/F4 and k). The negative contribution from X is bounded below by −90 F6(F6+F2 k²)/F3, whether or not X/A² is negative. Dropping the positive 180F5 k², it suffices to prove
  9 F7 k/F9 + F3 k³/F9 + (9/2)F6²/(F3 F9)
   + (9/2)F6 F2 k²/(F3 F9) <1.
Compare products of consecutive factors termwise:
  F7 k/F9 <= (1/3)^(2r);
  F3 k³/F9 <= ((3/5)(3/7)(1/3))^(2r)=(3/35)^(2r);
  F6²/(F3 F9) <= (2/3)^(3r);
  F6 F2 k²/(F3 F9) <= (2/7)^r (1/3)^(2r)=(2/63)^r.
At r=2 even the sum of the four upper bounds with their displayed multipliers is <0.52, and it decreases thereafter. Therefore M6/A³>0, finishing the exact detection proof.

Sharpness: take a=d=1, b=−k/c. Prescribe x=ac³ and y=b³d with sum X above and product −k³. The quadratic has two nonzero complex roots (possibly coincident); choose c³=x. The first two even moments vanish by construction. The reduced charges 1,3 are odd, so every odd moment vanishes, including degree five. M6 is nonzero by the proved inequality. Thus the cutoff is exactly six for all r, not just r=1.

## Replays and scope
Independent BigInt arithmetic checked the sign bracket on 1,315 pairs 1<=r<=30, r<s<=60 outside L=4, and the exact cleared sixth-moment constant on all 20 exceptional pairs in that range. The inequalities are the proof; the replays are controls. The two-charge result disproves a naive assertion that the optimal cutoff is ALWAYS twice the primitive relation order: on L>=5 it is L, and on L=3,4 the exceptional overlaps give 4,6. No uniform statement for arbitrarily many charge atoms or polynomial radial coefficients follows.

## Archive and live crosswalk
- [S73 exact primitive-relation second rung](https://github.com/eliottcassidy2000/math/commit/f1d3d2e4b962d91c322ca8cfc6fe950abfd4d144) is the actual source.
- [Walsh two-shore parity split](https://github.com/eliottcassidy2000/math/commit/3fb67ed99d46b572e2bdcf8e4a542629498e2302) motivates distinguishing the parity of relation lengths.
- [First nonzero support versus residue gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) is the coefficient nonvanishing read.
- Riemann's [literal exterior-companion cutoff](https://github.com/eliottcassidy2000/each-problem/commit/7d3d1087ab81d76f2366483856f01c658a023771) concerns Laurent constant terms, not Gaussian factorial weights; this proof retains the latter and gives exact four-atom detection. Next test: independent nonconstant radial coefficients with the same charges, where the four-factor inequality does not directly survive.
