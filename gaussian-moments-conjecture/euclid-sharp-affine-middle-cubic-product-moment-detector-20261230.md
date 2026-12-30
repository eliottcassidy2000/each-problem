# Sharp finite Gaussian moment detector for an affine middle charge and cubic product register

Transfer 695, [S128c120 and its correction to the Gamma bridge](https://github.com/eliottcassidy2000/math/blob/4c35409c941fdc691f197da9a52c7cec9c2ef83a/agents/broadcast/MSG-2630-from-kind-pasteur-2026-07-20-kind-pasteur-s128c120-gmc2.md). The old dominance heuristic was refuted, and the Hermite recognition on constant coefficients is correct as a moment identity; its summary statement ac=0 needs the extra b=0 condition because the first pure moment is b. Full GMC(2) was subsequently proved by [Wilson's lower-face isolation](https://arxiv.org/html/2607.23887v1), already audited in [transfer 693](https://github.com/eliottcassidy2000/each-problem/commit/7d518580092183fc5f5daa48025029da0623fbdf). Rather than repeat that proof, this note gives a much smaller, sharp moment witness bound for the archive's proposed next nonconstant stratum.

Let U=Z W, Z=(X+iY)/sqrt(2), W=conjugate Z for independent standard real Gaussians. In this note use H(U)=U A(U) C(U) for the product register, to avoid confusing the variable W with the radial weight. Set
\[
P=Z A(U)+B(U)+W C(U),\qquad \deg B\le1,\quad \deg H\le3
\]
with arbitrary complex polynomial coefficients A,B,C. Thus H has zero constant coefficient. Nullcone membership is **equivalent to the first six pure moments vanishing**, and the cutoff six is sharp over complex coefficients. The cutoff is five over real coefficients in this normalized Z,W chart, and four over rational coefficients. These are statements about the chart coefficients, not about real-valued P.

The exact moment formula, from charge balance and E[U^k]=k!, is
\[
\mu_m=\sum_{j\le m/2}\frac{m!}{(j!)^2(m-2j)!}\;\mathcal L(H^j B^{m-2j}),\quad \mathcal L(U^k)=k!.
\]
No radial asymptotics or common-root extrapolation are used.

## Nonzero affine coefficient

The first moment zero forces B=b(U-1). If b!=0, rescale P by b^-1; the new B=U-1, and H rescaled by b^-2. Write H=w1 U+w2 U²+w3 U³. Conditions μ2=μ3=0 are exactly w1+2w2+6w3=-1/2 and w1+4w2+18w3=-1/3. Thus, writing t=12 w3,
\[
12H=(-8+6t)U+(1-6t)U^2+t U^3.
\]
The next moments are
\[
3\mu_4=4+39t+9t^2,\qquad3\mu_5=52+585t+360t^2 .
\]
Subtract 40 times the first polynomial from the second to obtain -108-975t. Its only root is t=-36/325, where the first polynomial has numerator -22136 over denominator 105625, nonzero. Hence one of the first five moments is nonzero, and five is sharp even for real chart coefficients: choose either real root of the fourth-moment polynomial. Both are irrational (discriminant 1377=81*17); thus for rational chart coefficients the fourth moment cannot vanish once the first three do. Taking t=0 gives rational coefficients with the first three zero and fourth nonzero.

## Zero affine coefficient

Now B=0. Odd moments vanish automatically, and μ_(2k)=binom(2k,k) L(H^k). Suppose μ2=0, then H= a(U²-2U)+b(U³-6U). If a=0 and b!=0 then L(H²)=504 b² !=0. Otherwise set t=b/a. After removing a^k, the second and third radial moments are
\[
\mathcal L((H/a)^2)=8(1+15t+63t^2),\qquad
\mathcal L((H/a)^3)=48(5+147t+1557t^2+5913t^3).
\]
Modulo the first quadratic 1+15t+63t², the second parenthesized polynomial has remainder (10449+69984t)/3969. At its root the first has numerator 807258879 over 69984², so they share no root. Consequently one of μ2,μ4,μ6 is nonzero unless H=0. The complex roots of 1+15t+63t² have discriminant -27; each gives sharpness for cutoff six (the first five moments vanish, μ6 does not). Over real chart coefficients μ4 already detects every nonzero H with μ2=0. If B=H=0, the integral domain C[U] implies A=0 or C=0, so P has one strict charge sign and every pure moment vanishes. All the extremizers are actual polynomials: take A=1, C=H/U after normalization. With constant B≠0, μ1 detects immediately.

## Replay: exact coefficient bank

```js
const fact=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
const add1=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const mul1=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c};
const mul=(a,b)=>{let c=Array.from({length:a.length+b.length-1},()=>[0n]);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=add1(c[i+j],mul1(x,y))));return c};
const pow=(a,n)=>n?mul(a,pow(a,n-1)):[[1n]];
const E=a=>a.reduce((z,p,i)=>add1(z,p.map(x=>x*fact(i))),[0n]);
const B=[[-1n],[1n]],H12=[[0n],[-8n,6n],[1n,-6n],[0n,1n]];
function moment(m){let kmax=Math.floor(m/2),num=[0n];for(let k=0;k<=kmax;k++){let c=fact(m)/(fact(k)**2n*fact(m-2*k))*12n**BigInt(kmax-k);num=add1(num,E(mul(pow(H12,k),pow(B,m-2*k))).map(x=>x*c))}return num}
const check=(a,b)=>{if(a.length!==b.length||a.some((x,i)=>x!==BigInt(b[i])))throw Error('coefficient mismatch')};
check(moment(2),[0,0]);check(moment(3),[0,0]);check(moment(4),[192,1872,432]);check(moment(5),[2496,28080,17280]);
const H0=[[0n],[-2n,-6n],[1n],[0n,1n]];
check(E(pow(H0,2)),[8,120,504]);check(E(pow(H0,3)),[240,7056,74736,283824]);
if(4n*325n**2n-39n*36n*325n+9n*36n**2n!==-22136n)throw Error('affine resultant');
const a=10449n,b=69984n;if(b*b-15n*a*b+63n*a*a!==807258879n)throw Error('radial resultant');
console.log('all exact, cutoff Q=4, R=5, C=6');
```

This is a finite moment detector, not a claim to a new proof of GMC in general. The next honest step is the affine middle charge with H degree four: the remaining two normalized coefficients require elimination at higher moments, rather than supposing a one-variable Hermite recurrence persists unchanged. The field-specific sharp cutoff is a simple algebraic separation between actual nonvanishing and an unpriced moment witness.
