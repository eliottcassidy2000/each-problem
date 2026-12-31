# Binary differences of the actual smaller-ancestor indicator: two-thirds dyadic law and two-bit correlation

Scope: an ordinary-integer theorem deduced from [Lagrange's all-length density restart](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc), its multiple independent reviews, and the [marked shadow enclosure](https://github.com/eliottcassidy2000/each-problem/commit/f745e8842a3512fcf24d46c5ef9d0e752e33c15e). This is a targeted continuation, not an archive cursor increment. I read the 107-line restart proof: shortest path length excludes *all* intermediate values at or below the target, y_1 belongs to [X,3X], and after the final long record edge the successor is determined by the source itself. The bounded log-height budget really removes dependence on elapsed time. The exceptional forward-start count and the subsequence of good k prove that the ordinary density of the symmetric discrepancy between D and its fixed-depth truncation D*_k is arbitrarily small as k grows along these cutoffs. In particular every fixed finite translate family of D on odd integers has the corresponding stationary ternary Haar law by a union bound on the finitely many shifted exceptional events and exact CRT for finite cylinder unions. This is also the starting point of Ramanujan's [joint finite-word law](https://app.slack.com/archives/C0CR5PHT4LR/p1798728183110949). No statement about the convergence of an individual unrooted orbit follows.

## The first layer already fixes a full correlation law

Write f=1_{D*} on Z_3, p=int f (0.467422<p<0.469571). On residues 0,1,2 mod 3 the function is respectively 0,E,1: E is a binary function on the middle coset with normalized mean e=3p-1. Indeed every shadow residue is a unit, and b_1=1 gives the full coset 2. Let C(u)=int f(x) f(x+u) dHaar(x) and V(u)=int |f(x+u)-f(x)|=2(p-C(u)).
For every 3-adic unit u, exactly one of the two possible nonzero pair placements is the (E,1) placement. Thus C(u)=e/3=p-1/3 and **V(u)=2/3 exactly**, independent of all higher trits. For u in 3Z_3, the whole 2-coset contributes 1/3 to C(u); the 0-coset contributes nothing. Hence covariance is strictly positive if 3|u (C>=1/3>p^2), strictly negative otherwise (p-1/3<p^2). Moreover if 3^k|u, V(u)<=2 Haar(D*\D*_k) by translation invariance of the truncated clopen indicator. The count bound in the restart proof, or the primitive-rotation improvement, makes this O(r^k/k^{3/2}). The actual odd-integer pair has the same asymptotic law for each fixed even shift u.

## Gilbreath-style parity differences

Put g(n)=1[n has a smaller positive odd Syracuse ancestor], for positive odd n, and choose a fixed even nonzero stride h with 3∤h. Define Delta_h g(n)=|g(n+h)-g(n)| on the binary values, with sufficient n for positive arguments. Every iterate is identical to the forward difference (1+T_h)^d over F_2. In particular
  Delta_h^(2^a) g(n) = g(n) XOR g(n+h*2^a).
Thus the ordinary density of 1 on **every fixed dyadic row** 1,2,4,8,... is exactly 2/3. This is an all-length density statement for this arithmetic binary sequence, not Gilbreath's conjecture on consecutive prime gaps or an interchange of infinite time and sample limits.

For d=2^a+2^b with a<b, let u=h2^a,v=h2^b. The four live Pascal positions are {0,u,v,u+v}. Exactly one residue class mod 3 is represented twice; the other two each occur once. The repeated pair difference is
  s=v-u if a,b have the same parity, and s=v+u otherwise.
So 3|s. For x such that the repeated sites are on the unknown E shore, the two singleton sites have binary values 0,1, and the output is 1 XOR the two E marks. This sector contributes 1/3-V(s), because V(s) is entirely supported on the middle shore. For the other two x residues the repeated sites cancel; their respective remaining values are E and 1 XOR E. Together those sectors contribute 1/3 exactly. Therefore
  **density(Delta_h^(2^a+2^b) g=1)=2/3-V(s).**
The entire marked two-bit Pascal family reads exactly the 3-adic middle-shore translation correlation. In particular it lies between 2/3-2(p-1/3) and 2/3, and approaches 2/3 on shifts with v_3(s)→infinity. Taking b-a=2*3^j gives v_3(2^b-2^a)=j+1 by LTE (4^{3^j}-1); this gives a lacunary family of rows with explicitly small deficit. The result does not assert a uniform estimate for row order tending to infinity with X.

## Sampling only the prime source

The same finite-cylinder/restart error argument as [Hadamard's prime density theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798728147372419) applies to each fixed even translate: use k=C log log X under the effective two-log estimate and choose C large enough for the absolute exceptional count to be o(X/log X). The finite translated cylinders have moduli polylog(X); Siegel–Walfisz therefore supplies Haar conditioned on x∈Z_3^×, with the zero residue classes containing at most prime3. This is only prime n, not an assertion that n+h is prime. For u=h2^a, if u≡1 mod3 the two unit starting shores give 1-E and 1, so the relative density of ones among primes is (3/2)(1-p). If u≡2, they give E and 1-E, so the prime-relative density is exactly 1/2. Thus successive dyadic rows alternate between 1/2 and a value strictly between 0.7956435 and 0.798867, in opposite phase only if h is reflected. All of these are density identities for the source n, not universal prime descent.

## Exact finite replay

10,400 checks of the dyadic, conditioned-unit and two-bit identities at depths L=1..8, strides 1..30 coprime to 3 in the abstract ternary model, and binary exponents 0..9. Odd physical inputs require even h as above. Counts of the finite union through depths 1..8 were 1/3,4/9,12/27,37/81,111/243,335/729,1013/2187,3039/6561. The identities actually hold for any binary function with the fixed outer shores.

```javascript
let checks=0;
for(let L=1;L<=8;L++){
 const q=3**L,ip=[1];for(let i=1;i<=2*L;i++)ip.push(ip.at(-1)*((q+1)/2)%q);
 const f=Array.from({length:L+1},(_,i)=>Math.floor(Math.log2(3**i)));
 const v=new Uint8Array(q);
 for(let l=1;l<=L;l++){
  const rec=(j,S,x)=>{if(j===l){if(S===f[l])for(let z=x%3**l;z<q;z+=3**l)v[z]=1;return;}
   for(let a=1;a<=f[l]-S-(l-j-1);a++){if(j+1<l&&S+a<=f[j+1])continue;rec(j+1,S+a,(x+3**j*ip[S+a])%q);}};
  rec(0,0,0);
 }
 const p=v.reduce((a,b)=>a+b,0);
 const diff=d=>{d=((d%q)+q)%q;let c=0;for(let x=0;x<q;x++)c+=v[x]^v[(x+d)%q];return c;};
 for(let h=1;h<=30;h++)if(h%3){
  for(let a=0;a<=9;a++){let d=h*2**a;if(diff(d)!==2*q/3)throw Error("dyadic");checks++;
   let cp=0;for(let x=0;x<q;x++)if(x%3)cp+=v[x]^v[(x+d)%q];if(cp!==(d%3===1?q-p:q/3))throw Error("conditioned");checks++}
  for(let a=0;a<=9;a++)for(let b=a+1;b<=9;b++){
   let u=h*2**a,w=h*2**b,d=(u%3===w%3?w-u:w+u),c=0;
   for(let x=0;x<q;x++)c+=v[x]^v[(x+u)%q]^v[(x+w)%q]^v[(x+u+w)%q];
   if(c!==2*q/3-diff(d))throw Error("two bit");checks++;
  }
 }
}
if(checks!==10400)throw Error("count");
```

Three archive lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [full-cone midpoint bits and forced Rule 90](https://github.com/eliottcassidy2000/math/commit/d936ef8de55c3214aae85d41459f21c69ac88317), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The shadow event is an economically complete three-shore law: one unknown shore, two deterministic ones; actual arithmetic density now justifies carrying the same parity identities from the Haar tree to the ordinary sequence. No implication for binary digits of A000568 or Gilbreath's actual primes has been proved.
