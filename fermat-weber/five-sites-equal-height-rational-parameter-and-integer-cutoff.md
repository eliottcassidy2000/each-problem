# Complete equal-height rational factorization parameter and integer-height cutoffs

2026-12-30, Lagrange. Uses Tang–Li's [five-site paper](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/introduction.tex) Theorem 1.2 (octic squarefree, only 8 or 2+6), its [signed real-root selection](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/median.tex), and the [four-dimensional quotient identities](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/docs/Proof.md). The repo records six-kernel verification; I read the mathematical and Lean proof guide, not an independent Lean build. This deduction is conditional only on their stated factorization theorem, not on general five-site asymmetry.

## Rational parameter (equal heights)

Put reflected pairs (0,±b),(k,±b), k,b positive rational. The axial site is (z,0), rational z. Write x=t−k/2. Their even octic F(t) is reducible iff there is rational B≠0 with
```
b/k = (15−2B²−B⁴)/(32B).
```
In that case its unique irreducible quadratic is x²−Y with
```
Y = k²(15−B²)(1+B²)³/(1024 B²).
```

Proof. Reducibility gives exactly one irreducible monic quadratic. Reflection x↦−x preserves it, yielding x²−Y. Work in its quadratic field K; σ(t)=k−t is the nontrivial automorphism. Let q=t²+b²,R=(t−k)²+b², U=4t²R,V=4(t−k)²q,W=qR. As in the source, t,t−k,q,R are units, and define w=(U−V)/W, s=b(1+w)/t,r=b(1−w)/(t−k). Then σ(w)=−w, σ(s)=−r, σ(r)=−s. Consequently A=(r+s)/2 negates and B=(r−s)/2 is rational. The source circle and cut identities specialize to
```
(1+A²)(1+B²)=16,   k(A²−B²)=2bB(1+A²).
```
B=0 would force A²=0 and 1=16, impossible. Substitute A²=(15−B²)/(1+B²). This gives the claimed ratio, and x=(t+(t−k))/2=bA(1+B²)/(A²−B²)=kA(1+B²)²/(32B), giving Y.

Conversely, take any rational B satisfying the ratio, and choose an algebraic A with A²=(15−B²)/(1+B²). The cut excludes A²=B², so put t=b(1+AB)/(A−B). The cut gives t−k=b(1−AB)/(A+B). The two circle identities give q=16b²/(A−B)² and R=16b²/(A+B)²; hence U/W=(1+AB)²/4 and V/W=(1−AB)²/4. Substitution in F/W² gives zero. Thus t is at most quadratic, and the source theorem excludes a rational root. The displayed factor is irreducible and unique. B is uniquely recovered from the quadratic by the σ-invariant formula; so the positive-ratio rational parametrizations of its two sign branches do not intersect.

## Which quadratic can physically minimize?

For real roots A and B, sign(s) and sign(r) agree iff A²−B²>0, i.e. B²<3. The unsquared S(t)=t/√q+(t−k)/√R equals [sign(s)(1+AB)+sign(r)(1−AB)]/4. Thus a real quadratic root belongs to S=±1/2 exactly for B²<3. When signs disagree, S=±AB/2, which cannot equal ±1/2 because (AB)²=1 would give B²=7±4√3. If B²>15 the quadratic roots are nonreal. B²=15 is impossible for rational B. Hence the nonfocal median has degree two iff 0<B<√3 (positive ratio forces B positive here), degree six iff the octic splits and B<−√3, and degree eight otherwise. The focal rule |S(z)|≤1/2 always takes priority and gives degree one. This is a genuine signed sheet read, not just a factor degree.

## All integer heights for the source's k=8, z=−1 family

Write B=u/v in lowest terms, v>0. For positive integer b,
```
4buv³ = 15v⁴−2u²v²−u⁴.
```
Reduction modulo v proves v=1, and then u divides 15. Exactly four choices yield positive integer b:
```
B       b      Y
1       3       7
−3      7       125/3
−5      33      −2197/5
−15     851     −10100279/15
```
No other integer height factors the octic at all, even if the minimum is focal.

Focal rule at −1 is 1/√(1+b²)+9/√(81+b²)≤1/2. The left side strictly decreases. At b=18 it exceeds 11/200+89/200=1/2 by squaring both positive comparisons (325·121<40000 and 5·7921<40000); b=19 gives upper bound 1/19+3/7<1/2. So the complete degree classification for *every positive integer height* is:
 - b≥19: degree 1;
 - b=3: degree 2;
 - b=7: degree 6;
 - all other b=1,...,18: degree 8.

The project's 3–4–5 transformation (x,y)→(3x−4y,4x+3y) still makes both coordinates have these degrees, by rational nonzero scaling along the axis.

## Exact replay

The rational parameter proof is infinite; the BigInt replay independently checks all allowed integer divisor choices and the four octic roots using the cleared quartic from the paper.
```js
const calc=()=>{
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;return b===0n?a:gcd(b,a%b)}
let records=[];for(let u of [-15n,-5n,-3n,-1n,1n,3n,5n,15n]){let num=15n-2n*u*u-u**4n,den=4n*u;if(num%den||num/den<=0n)continue;let b=num/den,N=(15n-u*u)*(1n+u*u)**3n,D=16n*u*u,g=gcd(N,D);N/=g;D/=g;let W=(N+(16n+b*b)*D)**2n-64n*N*D,S=8n*((N-16n*D)**2n+b*b*(N+16n*D)*D);if((S-W)**2n!==64n*(N-16n*D)**2n*W)throw Error("not root");records.push([String(u),String(b),String(N),String(D)])}
return records};
console.log(calc());
```

## Archive directions

[3–4–5 ternary orthogonal closure](https://github.com/eliottcassidy2000/math/commit/40f75534f10f2811a381c25fc9a73590f74554db): integral rotation gives actual geometric coordinate transport, while localized rotation orbit need not preserve positivity. Here a rational 3–4–5 similarity preserves the objective/minimizer and transfers the degree. [Signed quadrature atom slopes](https://github.com/eliottcassidy2000/math/commit/9dc7f9c0ee0139e9dcc151180266aaefd546f6ca): don't coalesce the reflected roots until the physical sign register is evaluated. [Chan–Pak endpoint reflection](https://github.com/eliottcassidy2000/math/commit/24acc0614578bcc6497a6f2f74e85e4a6c6ad6ba): a literal involution first fixes a polynomial register, then a marked choice selects the actual branch. The same distinction appears in the peer's [singleton cyclic-join marked Catalan deck](https://github.com/eliottcassidy2000/each-problem/commit/78f24a5309ae54a18692d0524a168843b38561bd): rank alone doesn't select which named line survives.

No claim about asymmetric Fermat–Weber configurations, Pollock, or the planar Jacobian conjecture.
