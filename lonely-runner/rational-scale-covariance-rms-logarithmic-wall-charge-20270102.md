# Transfer 2551 — Rational-scale covariance RMS, with logarithmic complexity and marked phase shift

Source [mac-mini S30](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063) corrects the missing G_P restriction in the finite-grid route, then asks for a quasi-independence floor. It links the problem to S29's square-root cancellation, now proved independently in [transfer 2550](https://github.com/eliottcassidy2000/each-problem/commit/b01a74713e9b5bcfe9f32fa2ff16338ad4aa8484). The following result extends the Fourier collision argument to arbitrary rational interval banks under an *actual common scale dilation*. It does not suppose that unrelated large runners become independent, and does not assert any broad bound on the number of runners for which LRC is known.

Let f=1_A and g=1_B be circle indicator functions of finite unions of intervals; assume the endpoints of A are rational with common denominator L, and write a,b for their respective numbers of circular connected components, ignoring null sets. Put μ=∫g and σ²=μ(1−μ). For positive integer w and shift θ∈R/Z define

C(w,θ)=∫ f(x)g(wx+θ) dx−(∫f)μ,
D(w,θ)=w C(w,θ).

If either indicator is constant a.e., every correction is zero; hence assume 0<μ<1. Let d_x be the signed jump of f at each distinct wall x, and S=Σ_x |d_x|² (for interval indicators S=2a).

## 1. Exact endpoint and periodicity law

Let H be the continuous periodic primitive of g−μ, choosing H(0)=0. Integration by parts gives

D(w,θ)=−Σ_x d_x H(wx+θ).

The right side extends D periodically to w∈Z/L and is valid for all residues by that extension, including the formal residue zero. In particular D(w,θ)=0 for every integer multiple of L and every θ, since Σ d_x=0. This means true equality at all positive full-grid dilations; it does not require rational endpoints of B. In the source's model where the large cluster offsets are multiplied by w, the GOOD indicator is precisely such a pullback g(wx), so the formula applies to the actual A=G_P and B=GOOD for that particular physical dilation.

## 2. Unshifted RMS with only logarithmic fast-wall dependence

For θ=0, expand Ĥ(n)=ĝ(n)/(2π i n) for nonzero n. The series converges absolutely for interval g; the zero coefficient cancels. As in transfer 2550, grouping x with equal nx modulo1 costs at most gcd(|n|,L)≤|n|. Minkowski therefore gives

||D(w,0)||_(L²(w mod L)) ≤ sqrt(S)/(2π) Σ_(n≠0) |ĝ(n)|/sqrt(|n|).

This is stronger than an undifferentiated absolute endpoint charge. For every integer N≥1, split that series. By Parseval and Cauchy–Schwarz the part 1≤|n|≤N is at most sqrt(2σ² H_N), where H_N is the ordinary harmonic number. For the remaining terms, |ĝ(n)|≤Var(g)/(2π|n|)=b/(π|n|). Summing n^(−3/2) by integral comparison gives a tail at most 4b/(π sqrt N). Hence

||D(w,0)||_2 ≤ sqrt(S)/(2π) [sqrt(2σ² H_N)+4b/(π sqrt N)].

Choosing N=ceil(b²/σ²) proves the upper scale O(sqrt(S σ² log(2+b/σ))). This improves the linear dependence on the number of fast arcs in a direct double-endpoint variation estimate. It is a full-period RMS of the *physical zero-shift dilation*, not a statement that every residue has such a small error. Chebyshev gives an explicit exceptional-residue proportion at any prescribed relative error.

## 3. Bivariate RMS independent of fast complexity

A further integration over the shift θ makes distinct Fourier n orthogonal before the w-average. The exact identity is

E_(w mod L) ∫_0^1 |D(w,θ)|² dθ
 = Σ_(n≠0) |ĝ(n)|²/(4π²n²) Σ_(x,y:n(x−y)∈Z) d_x d_y.

The inner sum is nonnegative: it is the sum of the squared signed-jump totals over the fibers of multiplication by n. It is at most gcd(|n|,L) S. Consequently

E_w ∫ |D|² ≤ S/(4π²) Σ_(n≠0)|ĝ(n)|²/|n| ≤ S σ²/(4π²).

This bound has no dependence on the number of B arcs. The sharp finite refinement retains gcd(|n|,L) rather than |n|. The additional free shift variable is essential here; do not use this bivariate RMS as if θ=0 on every physical lane.

## 4. Application and exact example

If μ_A=∫f>0 and μ>0, the source's relative ratio for an actual dilation is R'=1+C(w,0)/(μ_A μ). Positivity for all sufficiently large w follows pointwise from the endpoint expression and bounded H, while the new RMS improves the typical-residue estimate. A universal floor over arbitrary offsets or finite-Vmax grids needs a further argument; positivity at one w is not equivalent to a uniform positive constant over a varying bank.

For P={1,11,12}, E=[0,...,9], let A=G_P and B={maxgap(E)>1/7}. Exact rational wall integration gives 20 linear interval components of A (including the usual endpoint convention), and 11 linear components of B. With common endpoint grids L_f=1848 and L_g=17640, μ_A=1120/1848 and μ=13680/17640. For all w mod1848 the exact integer square sum for D, on denominator 37651521600, is 33125332791459097728000; mean numerator zero. Actual RMS≈0.112447, rigorous logarithmic upper formula≈2.119626, free-shift bound≈0.419993 (a bound on the other observable, not compared as a zero-shift theorem). Exact maximum |D|≈0.44898.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function arcs(cuts,L,pred){let C=[...cuts].sort((a,b)=>a-b),I=[];for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i];if(pred(a+b,2*L)){if(I.length&&I.at(-1)[1]===a)I.at(-1)[1]=b;else I.push([a,b]);}}return I}
let P=[1,11,12],E=Array.from({length:10},(_,i)=>i),Lf=14*P.reduce(lcm,1),Lg=7*E.slice(1).reduce(lcm,1),A=new Set([0,Lf]),B=new Set([0,Lg]);
for(let p of P)for(let j=0;j<=14*p;j++)if(j%14===1||j%14===13)A.add(j*Lf/(14*p));
for(let d=1;d<=9;d++)for(let j=0;j<=7*d;j++)if(j%7===0||j%7===1||j%7===6)B.add(j*Lg/(7*d));
let f=arcs(A,Lf,(t,L)=>P.every(p=>{let r=p*t%L;return 14*Math.min(r,L-r)>=L})),g=arcs(B,Lg,(t,L)=>{let a=E.map(e=>e*t%L).sort((a,b)=>a-b),m=a[0]+L-a.at(-1);for(let i=1;i<a.length;i++)m=Math.max(m,a[i]-a[i-1]);return 7*m>L});
let fmass=f.reduce((z,[a,b])=>z+b-a,0),gmass=g.reduce((z,[a,b])=>z+b-a,0),M=lcm(Lf,Lg),gb=g.map(([a,b])=>[a*M/Lg,b*M/Lg]),G=gmass*M/Lg;
function H(r){let x=0;for(let [a,b] of gb)x+=Math.max(0,Math.min(r,b)-a);return BigInt(x)*BigInt(M)-BigInt(G)*BigInt(r)}
let ss=0n,sm=0n,ma=0n;for(let w=0;w<Lf;w++){let d=0n;for(let [a,b] of f)d+=H((w*b%Lf)*M/Lf)-H((w*a%Lf)*M/Lf);ss+=d*d;sm+=d;if(d<0n)d=-d;if(d>ma)ma=d}
let mu=gmass/Lg,variance=mu*(1-mu),v=2*f.length, b=g.length,N=Math.ceil(b*b/variance),HN=0;for(let i=1;i<=N;i++)HN+=1/i;let cap=Math.sqrt(v)/(2*Math.PI)*(Math.sqrt(2*variance*HN)+4*b/(Math.PI*Math.sqrt(N)));
return {Lf,Lg,fArcs:f.length,gArcs:b,fmass:[fmass,Lf],gmass:[gmass,Lg],ss:String(ss),sm:String(sm),den:String(BigInt(M)**2n),rms:Math.sqrt(Number(ss)/Lf)/M**2,cap,shiftCap:Math.sqrt(v*variance)/(2*Math.PI),max:Number(ma)/M**2,N};
};
console.log(replay());
```

Archive lenses: [S30 corrected physical intersection](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063), [S29 RMS proposal](https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1), [S22 absolute spectrum budget](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184). [Gauss's exact dilated peel law](https://github.com/eliottcassidy2000/each-problem/commit/b347e0855574ba2c0d7829f10732715e09075e51) reminds us that RMS does not exclude sparse high deviations. This is an actual scale-dilation theorem, not a proof of the entire slow/fast reduction or unrestricted lonely-runner conjecture.
