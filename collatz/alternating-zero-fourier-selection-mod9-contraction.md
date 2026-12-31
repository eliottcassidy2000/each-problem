# Alternating-zero: exact 3-adic Fourier cross-term selection and broad-band contraction

2026-12-31. Extends the [peer's flat two-clock overlap and 3/7 diagonal](https://github.com/eliottcassidy2000/each-problem/commit/e79133991edab91f3c4293f84f3088d215825309), taking its clock coordinates and renewal multiplier as given (actual proof read). Let N=3^n, A-coordinate a(x)=log_3(x)/log_3(4) on X=1+3Z_3, C(x)=64x+42. In A-coordinates write D_h(t)=a(C^h(4^t)). Let V_h be the unitary shift/pullback by D_h. On primitive Fourier modes k,l mod N, for every nonzero integer h put s=1+v3(h).

**Selection theorem.** If n>s, the Fourier matrix coefficient of V_h between k,l vanishes unless v3(k-l)=s, including zero diagonal. If n<=s, V_h is diagonal. This applies to negative h as well.

Proof. C^h(x)=64^h x+(2/3)(64^h-1). Write c=(2/3)(1-64^(-h)), v3(c)=s by LTE (valid also for negative h). Then
D_h(t)=t+3h+log(1+c*4^(-t))/log4,
D_h'(t)=1/(1+c*4^(-t)), so v3(D_h'(t)-1)=s. For z in Z_3 with v3(z)>=r>=0,
D_h(t+z)=D_h(t)+z D_h'(t) mod 3^(s+1+2r).
Indeed expand the logarithm of 1+c*4^(-t)*(4^(-z)-1)/(1+c*4^(-t)). With log4 valuation 1, the exponential remainder after the linear term has valuation >=2+2r (use v3(j!)<=(j-1)/2); the outer logarithm's nonlinear remainder has valuation >=2(s+1+r). Divide by log4 to obtain the stated bound. For n>s take r=n-s-1, split t=u+3^r j. The Taylor remainder vanishes mod3^n. Summing over the 3^(s+1) values j gives zero unless k D_h'(u)-l=0 mod3^(s+1), which forces v3(k-l)=s since k is a unit. For n<=s use r=0: D_h(t)=D_h(0)+t mod3^n, so only the diagonal survives.

**Consequence: exact block compression of the renewal energy.** Let R be the one-renewal density map between next-trit detail spaces. The peer's geometric multiplier yields
R*R= (3/7) [I+sum_{h!=0} r^|h| V_h], r=(3/4)^3=27/64.
Proof: sum the three aliased output squared multipliers over their lift frequencies; in the C-clock basis the resulting scalar is (3/7) times the Poisson kernel with parameter r. Equivalently the series above converges in operator norm. For 1<=d<=n, let P project onto any one primitive residue class k=k0 mod3^d in the A-Fourier basis. The selection rule kills P V_h P unless h is divisible by 3^(d-1), including its diagonal. The retained shifts preserve the block. Thus
```
P R*R P = (3/7) P [I+sum_{j!=0} (r^(3^(d-1)))^|j| V_(3^(d-1)*j)] P.
```
In particular, every vector supported in that block, regardless of internal phase correlations or its support size, has energy ratio in
```
(3/7)*(1-r^(3^(d-1)))/(1+r^(3^(d-1)))
<= ||Ru||²/||u||² <=
(3/7)*(1+r^(3^(d-1)))/(1-r^(3^(d-1))).
```
This is the min/max of the Poisson kernel on the circle, by unitarity of the shift and spectral theorem. At d=2 the upper bound is .4981543424 < 1/2, on each literal mod9 block of dimension N/9. At d=3 upper bound .4289344157. It proves a deterministic BROAD-band contraction, not just sparse Fourier uncertainty. All possibly expansive interference is now between different primitive mod9 classes. If a real signal needs conjugate sectors k and -k, they are in different mod3 classes and already energy-orthogonal, so the same bound holds on a conjugate pair of these blocks.

For the unmasked founder, the unproved ingredient is control of correlations BETWEEN the three mod9 classes inside each mod3 sector. No overall operator norm below 1, law-specific energy decay, absolute continuity or Collatz convergence follows. The block identity is valid for arbitrary phases and can be used to measure exactly which cross-block terms must be controlled, rather than bounding every off-diagonal term.

Exact replay of 29,370 predicted zero matrix elements at n=1..4, h=1..12, using cyclotomic divisibility (no floating point):
```js
let tests=0;
for(let n=1;n<=4;n++){
 let N=3**n,M=3*N,A=new Int32Array(M).fill(-1),X=[],x=1;
 for(let t=0;t<N;t++){X.push(x);A[x]=t;x=4*x%M}
 for(let h=1;h<=12;h++){
  let z=h,s=1;while(z%3===0){s++;z/=3}
  let F=X.map(x=>{for(let j=0;j<h;j++)x=(64*x+42)%M;return A[x]});
  for(let k=1;k<N;k++)if(k%3)for(let l=1;l<N;l++)if(l%3){
   let d=((k-l)%N+N)%N,v=0;
   if(d===0)v=Infinity;else while(d%3===0){d/=3;v++}
   if(!(n<=s?k!==l:v!==s))continue;
   let c=new Int16Array(N);
   for(let t=0;t<N;t++)c[((k*F[t]-l*t)%N+N)%N]++;
   for(let t=0;t<N/3;t++)if(c[t]!==c[t+N/3]||c[t]!==c[t+2*N/3])throw Error("mismatch");
   tests++;
  }
 }
}
console.log(tests);
```
