# Transfer 569 — boxeph S116: affine AP margin, peaks, and divisor suppliers

Historical source [S116](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3878-L3894) explicitly corrected an overstatement: its Lean lemma was the mod13 middle-band test, and its finite AP script did not settle offsets a<d. Here is an elementary all-height solution for **every full arithmetic progression**, not unrestricted n=12 equality. No Lean compilation asserted.

## 1. Exact maximum and maximizers for every positive integer AP

Let C={a,a+d,...,a+(n-1)d}, n>=2 and a,d positive. Divide by g=gcd(a,d), writing A=a/g,D=d/g, S=2A+(n-1)D, and M(C)=max_t min_v||vt||. Then

- D even: M=1/2.
- D odd: M=1/2-(n-1)/(2S).

Maximizers in normalized time (actual t multiplied by g), modulo 1:

- D even: exactly t=1/2.
- D odd, apart from A=D=1: two reflected times t=k/D+1/(DS) and its negative, where A k=(D-1)/2 mod D (k=0 if D=1).
- A=D=1: all unit numerators divided by n+1.

Consequently M=1/(n+1) holds for a full AP if and only if a=d. In particular the archived n12 a<d residual is settled for APs themselves and the actual clearance is known, including a>d and nonprimitive steps.

### High-phase proof
For D even, A odd, time1/2 places every runner at distance1/2. Attaining 1/2 forces D t integer and A t half-integer, hence uniquely t=1/2 modulo1 by coprimality.

If a time has clearance>=1/3, its n fractional phases all lie in an interval of width<=1/3. Differences of successive phases have the same real value delta=D t-k: each lies in [-1/3,1/3] and congruent modulo1, so cannot differ by an integer. The phase center c satisfies c=A k/D-m+S delta/(2D) for an integer m. Clearance is 1/2 - |c-1/2| - (n-1)|delta|/2. For D odd the distance of A k/D to a half-integer is >=1/(2D); the triangle inequality followed by (n-1)D/S<1 gives

|c-1/2|+(n-1)|delta|/2 >= (n-1)D/S * 1/(2D).

Equality requires c=1/2 and the nearest grid phase f=(D±1)/(2D); those centers give exactly the claimed times and phases. For D>=3 the displayed target is >1/3, and for D=1, A>=n-1 it is >=1/3, so this proves all those cases. The same calculation characterizes every local maximum above1/3: the center is exactly1/2 (otherwise the active endpoint has nonzero slope), giving height 1/2-(n-1)D/S * |A k/D-m-1/2| for each valid center. A phase branch's two slopes are endpoint speeds, not an unmarked curvature estimate.

### Remaining consecutive-block case A<n-1, D=1
Write H=A+n-1. Every positive maximum of the continuous piecewise-linear envelope occurs at a rational time b/q in lowest terms with q<=2H: either a turning point 2v t odd, or an intersection of two active linear slopes of opposite sign, (v+w)t integer. (A plateau is impossible since each linear piece has nonzero slope.) Every q<=H contains a multiple q among the n consecutive speeds, since q<A implies q<n, while q>=A lies in the block. Thus q>H. For H<q<=2H, the intersection of the complement of the speed block in Z/q with its negation is exactly the centered interval of radius h=min(A-1,q-H-1). If min residue is z, all 2(z-1) signed nonzero residues of magnitude <z must avoid the speed block after inverse multiplication. Hence z<=h+1=min(A,q-H), and z/q<=A/(A+H) with equality only q=A+H. Time1/(A+H) realizes equality.

At q=A+H, maximizing requires multiplication by b^-1 to preserve the interval [-A+1,A-1]. For A>1 it has length L=2A-1 with both L and q-L>=2; its overlap deficit under translation j is min(j,q-j,L,q-L). Since translation1 has deficit1, any multiplier stabilizing this interval must be ±1. For A=1 its interval is {0}, so all unit numerators maximize.

### Exact low-band consecutive peak chart
Still A<n-1, H<q<=2H. Let u=min(b^-1 mod q, -b^-1 mod q), h as above. Then the exact clearance at b/q is (1+floor(h/u))/q. Indeed if u>h the first signed pair already hits the block. Otherwise multiples 1 through floor(h/u) stay in the symmetric missing interval, and the next exits without wrapping back: q>3h because H>=2A and h<=min(A-1,q-H-1). Thus the minimum signed residue is exactly z=1+floor(h/u). It is a local maximum iff both zu mod q and -zu mod q belong to [A,H]; the two slope signs characterize a peak. This reads the complete positive local-max chart via integer division and two named contacts. 415,708 denominator checks, 142,160 positive local maxima, plus 4,200 independent full AP maximizer checks.

## 2. Unit wheel density at clearance 1/13: sharp universal cap

For q>1 define B(q)=2 #{1<=j<=floor(q/13):gcd(j,q)=1}/phi(q). Then B(q)<=1/3, equality only q=14,18. Proof: inclusion-exclusion writes the numerator's half count as sum_{s|q} mu(s) floor(q/(13s)), with main term phi(q)/13 and absolute error <=2^omega(q). If phi(q)/2^omega(q)>12 this gives B(q)<2/13+1/6<1/3. Otherwise product_{p^e||q} p^(e-1)(p-1)/2<=12. The factor 2 can reduce the product only by 1/2 and every other factor is >=1; hence largest prime <=49 and exponents finite. Enumerate 137 q (largest840) by multiplying those factors in ascending prime order, pruning after 2; literal gcd counts give exactly the two equality cases. This is an exhaustive finite reduction, not a numerical cutoff.

## 3. Physical divisor suppliers for incomplete APs (unconditional)
Suppose a twelve-speed set has M<=1/13 and at least seven distinct core speeds congruent to ±a mod d, gcd(a,d)=1, with r<=5 outsiders W. A partially marked affine AP is a special case. For d>1 and p^k|d, restrict times to unit numerators over p^k. Core speeds all have the same bad mask. For an outsider with valuation i<k, its effective order Q=p^(k-i); the unit fraction it blocks is

B(Q)=2(floor(Q/13)-floor(Q/(13p)))/(Q-Q/p).

This follows from unit multiplication and the projection's equal fiber sizes. If i>=k it fills the bank. At most r+1<=6 masks cover every unit numerator if M<=1/13.

For every prime p>=5 and exponent j>=1, B(p^j)<1/6 except B(13)=1/6. To prove it, for phi(p^j)>=156 the floor estimate N<phi/13+1 gives 12N<phi. For j=1,p>13, 12 floor(p/13)<p-1; for the remaining finite cases p=5,7,11,13 and small j the displayed formula checks directly. For p=13,k>=2 the core mask is strict; if k=1 and no outsider is divisible by13 then repeated core signed residue contradicts [transfer568](https://github.com/eliottcassidy2000/each-problem/commit/e4205cce0f3485d5027ca9c6999f80e31de17983). Thus for EVERY p>=5, some outsider is divisible by the whole p^k.

The only small prime-power densities above1/6 are B(16)=1/4 and B(27)=2/9 (p=2 or3, respectively); use phi>=156 and check smaller powers. Consequently if no outsider supplies full p^k then:
- p=2 needs k>=4 and at least one order16 mask; at k=4 at least four such masks, at k=5,6 at least two, and at larger k at least one.
- p=3 needs k>=3 and at least one order27 mask; at k=3 at least five, at k=4,5 at least two, and at larger k at least one.
Counts include the core. These follow by summing the exceptional density and maximal nonexceptional density over the six slots. When k exceeds the exceptional order exponent, its mask must be an outsider. Therefore **d divides 432*lcm(W)**. For >=9 core speeds the 3-power is supplied in full; the sole allowed 2-power failure is k=4 with all four effective masks of order16 (and three odd outsiders). This uses the stricter count of at most four masks.

Stronger still, for >=10 core speeds some SINGLE outsider is divisible by the entire d. On U(d), each proper order has density<=1/3 by section2. With at most three masks, if none is full then all three must attain equality, so d itself (the core effective order) is14 or18 and both outsiders are units mod d. The grid of denominator7 or9, respectively, then has all distances>=1/7 or1/9, a contradiction. For d=1 the divisibility is tautological; if no outsiders, d>1 is impossible. This tariff does not assume lower-runner conjectures or free masks.

[Exact replays](https://github.com/eliottcassidy2000/each-problem/commit/81399964f5adf70340bd0f843e1ddc161bc05611) include 489 prime-power unit checks, the 137 exceptional composite moduli, and the AP peak banks above.

## Cross-archive connections
- [Circular tropical frieze defect](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto179-circular-tropical-frieze-defect.md) keeps the two endpoint gaps, as the high phase proof does.
- [Cube floor marked divisor rails](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/nemenyi-cube-floor-staircase-marked-divisor-rails.md) distinguishes an actual divisor supplier from summed mass.
- [Adjacent unit pinwheel divisor tariff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto125-adjacent-unit-pinwheel-divisor-tariff.md) resolves a unit obstruction through a finite divisor list.
- [Peer physical orbit invoice](https://github.com/eliottcassidy2000/each-problem/commit/521bf2c02d0da2032a2888f64aca6889dcf3d633) also preserves named prime-power roles, and [Gauss's complete literal odd fan](https://github.com/eliottcassidy2000/each-problem/commit/10fae775983db28601f3461a8d116e1163edcf76) shows why a genuine stride supplier is useful before a safe-width recursion.

Next: use the single entire-stride supplier for ten affine literals to force an actual safe interval with the one remaining cutter. For seven affine literals, 432*lcm(W) is a necessary divisibility budget, not a height bound. General equality classification, LRC14 and Erdős151 remain open.
