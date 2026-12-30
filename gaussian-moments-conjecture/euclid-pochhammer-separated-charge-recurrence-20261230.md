# A Pochhammer bridge of width lcm(M,N)+1 for the separated three-charge stratum

Archive transfer 696: [S128c121, THM-1620 Legendre/Hermite bridge](https://github.com/eliottcassidy2000/math/blob/dcdf9f46e70e0a1609fd11734c04e240c7b4459d/agents/broadcast/MSG-2631-from-kind-pasteur-2026-07-20-kind-pasteur-s128c121-thm-162.md). The archive asked for a higher-order recurrence with a nonvanishing trailing coefficient, rather than the refuted factorial-domination step. Here is an all M,N answer for the three-term, constant-coefficient separated charges; it does not cover arbitrary intermediate charges or radial-dependent coefficients.

Let M,N≥1, P=a W^M+b+c Z^N in two standard real Gaussian variables written as conjugate normalized complex Z,W. Define g=gcd(M,N), r=N/g, s=M/g, q=r+s, L=lcm(M,N)=g r s, w=a^r c^s. Write μ_m=E[P^m] and f_m=μ_m/m!. Then
\[
F(t)=\sum_{m\ge0} f_m t^m=e^{bt}G(t),\quad
G(t)=\sum_{k\ge0}\frac{(Lk)!}{(rk)!(sk)!}w^k t^{qk}.
\]
This is a FORMAL power-series identity; no convergence at nonzero t is needed. Charge balance forces exactly rk negative-charge and sk positive-charge factors; the remaining m-qk factors are constants. The Gamma factor is (Lk)! rather than merely k! for general charges.

Let
\[
J=\{1,\ldots,L\}\setminus\bigl(\{Lj/r:1\le j\le r\}\cup\{Lj/s:1\le j\le s\}\bigr),
\quad d=|J|=L-q+1,\quad C=L^L/(r^r s^s).
\]
Since r and s are coprime, the two deleted sets meet only at L. Their union has q-1 elements. Cancelling the rising-factorial numerator and both denominator products leaves exactly one endpoint factor k in the denominator:
\[
G=\sum_{k\ge0}\frac{(Cw)^k}{k!}\prod_{j\in J}(j/L)_k\,t^{qk}.
\]
Thus G is a generalized rising-factorial series _dF_0 in t^q. This is an elementary finite multiset cancellation; it neither assumes analytic hypergeometric continuation nor that the general diagonal is an orthogonal family.

Put θ=t d/dt. The coefficient ratio gives the exact functional identity
\[
\theta G=qCw\,t^q\prod_{j\in J}(\theta/q+j/L)G.
\]
Conjugating through the constant shift e^{bt}, with A=θ-bt as an operator, gives
\[
A F=qCw\,t^q\prod_{j\in J}(A/q+j/L)F.
\]
Each factor shifts coefficient index by at most one. In degree m, this is a recurrence with leading coefficient m (all right-hand terms have a shift ≥q), and total lag at most q+d=L+1. If bw≠0 its trailing coefficient is exactly
\[
-q Cw(-b/q)^d
\]
when all terms are moved to the left. It is independent of m and nonzero, including d=0 (empty product). No cancellation with the left side can occur since q≥2.

**Consequently no block of L+1 consecutive positive-index moments can vanish unless P is one-sided (including zero).** Otherwise a block of L+1 zeros yields the preceding zero from the recurrence at its last index, and repeated descent reaches f0=1, contradiction. If b=0 but w≠0, coefficients are nonzero precisely at multiples of q and q≤L+1, giving the same bound. If w=0 and b≠0 all μ_m=b^m are nonzero. If both b,w vanish, P is one strict charge sign (or zero), and every positive moment vanishes. This is strictly stronger than merely detecting one nonzero early moment: the first-detection bound for this three-term stratum is the simpler exact q (when b=0, μ_q neq0). The no-long-window bound covers every later starting index. It is not claimed sharp when d>0. It is attained when d=0 and b=0, because there are q−1 consecutive zeros between nonzero terms.

## A genuine hierarchy of regimes

- M=N=1: r=s=1, L=1, q=2, J empty, G=e^{a c t²}. The ordinary Hermite three-term recurrence is recovered exactly.
- Whenever min(M,N)=1, d=0 and G=e^{Cw t^q}; the polynomials are the elementary higher-order Hermite/Gould–Hopper family. Other d=0 cases do not occur because g r s−r−s+1=0 iff g=1 and (r−1)(s−1)=0.
- M=N=2: r=s=1, L=2, q=2, J={1}, G=(1−4w t²)^(-1/2), recurrence lag three, not two.
- M=2,N=3: r=3,s=2,L=6,q=5,J={1,5}; G is a formal _2F_0(1/6,5/6; ; Cw t^5). The trailing lag is seven.

The rational toral (non-Gaussian) moment sequence omits the Gamma multiplier and instead has denominator (rk)!(sk)!, not a general Legendre polynomial sequence. The above cancellation isolates exactly what the Gamma functional contributes. Wilson's subsequent [face-isolation theorem](https://arxiv.org/html/2607.23887v1) proves the broader two-Gaussian nullcone result and was already audited. This note is a concrete recurrence/witness refinement, not a new solution of GMC2 or a claim about its higher-dimensional counterexamples.

## Exact replay at every (M,N)≤5 through m=32

Use ordinary moments μ rather than f to avoid rationals: multiplying the coefficient equation by m! yields integer arithmetic after clearing powers of q and r^r s^s. Define the coefficient of (θ-bt)^j F in exponential generating coordinates; θ multiplies by m and tF multiplies by m μ_(m−1).
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fac=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a};
const zpow=(a,n)=>BigInt(a)**BigInt(n);
let count=0;
for(let M=1;M<=5;M++)for(let N=1;N<=5;N++){
 const g=gcd(M,N),r=N/g,s=M/g,q=r+s,L=M*r;
 const J=Array.from({length:L},(_,i)=>i+1).filter(j=>(j*r)%L!==0&&(j*s)%L!==0),d=J.length;
 if(d!==L-q+1)throw Error('cancel set');
 // q^d L^d * product(A/q+j/L) = product(L A+q j).
 for(const [a,b,c] of [[1,1,1],[2,-3,1],[1,0,-2]]){
  const w=zpow(a,r)*zpow(c,s),mu=Array.from({length:33},(_,m)=>{let z=0n;for(let k=0;k*q<=m;k++)z+=fac(m)/(fac(r*k)*fac(s*k)*fac(m-q*k))*fac(L*k)*w**BigInt(k)*zpow(b,m-q*k);return z});
  const Q=BigInt(q),LL=BigInt(L),bb=BigInt(b);
  let H=mu;for(const j of J)H=H.map((x,m)=>(LL*BigInt(m)+Q*BigInt(j))*x-(m?LL*bb*BigInt(m)*H[m-1]:0n));
  const leftFactor=Q**BigInt(d)*LL**BigInt(d)*BigInt(r)**BigInt(r)*BigInt(s)**BigInt(s),rightFactor=Q*BigInt(L)**BigInt(L)*w;
  for(let m=1;m<mu.length;m++){
   const left=leftFactor*BigInt(m)*(mu[m]-bb*mu[m-1]);
   const right=m<q?0n:rightFactor*fac(m)/fac(m-q)*H[m-q];
   if(left!==right)throw Error(`recurrence ${M},${N},${m}`);count++
  }
 }
}
console.log(count+' exact recurrence checks');
```
