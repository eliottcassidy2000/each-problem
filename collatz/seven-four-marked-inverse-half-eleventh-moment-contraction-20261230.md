# Uniform inverse 7/4 return contraction at exponent 11/2

**Proved, finite certificate.** The all-generation physical reciprocal-debt tree can use the exponent 11/2 rather than the previous unmarked exponent 11. Uniformly in every odd target y,
[
 \sum_{w\text{ strict first return, legal at }y} (3^{|w|}/2^{K(w)})^{11/2}<49/50.
]
This counts every finite strict-positive-then-nonpositive 7/4 debt word, with no bound on its length or final valuation. Consequently in any hypothetical escaping component, the sum of actual Discharge reciprocal prices raised to 11/2, over the entire inverse first-return tree at y, is at most 50 p(y)^{11/2}. It does not give the needed first-power or harmonic price upper bound, nor settle Collatz.

The source is the 7/4 debt D_m=7m−4K_m, with K_m the cumulative valuations, and Principia's `DischargeRay.debt_step` / `DischargeArrival.debt_source` from the [pinned v2 ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). For a legal path y=gx+c, g=3^m/2^K and c>0, those identities give p(x)/p(y)=g/(1+c/d(y))≤g on escaping odd starts. The previous peer [eleventh-power contraction](https://github.com/eliottcassidy2000/each-problem/commit/88d0ad67c12deb85682ae4b143358625f5cd4f9e) bounded all words without exploiting the exact trit legality; [Euler's 6-step pressure](https://github.com/eliottcassidy2000/each-problem/commit/697ecbadab2350cd422237771596c42ef18aa2b6) motivated this stronger block bound. The earlier [finite trit obstruction at exponent one](https://github.com/eliottcassidy2000/each-problem/commit/535435e2650a51f3c6ec7af20bfdb239e456f883) remains valid.

## 1. Uniform block pressure

Let z=16/25 and define the full inverse trit operator
[
  (J_z f)(y)=\sum_{k\ge1,\,2^k y\equiv1\bmod3} z^k f((2^k y-1)/3).
]
For m steps, its row above y is determined by y mod3^m. Define F_m=J_z^m 1 and M_m=max F_m. Positivity implies M_{h+r}≤M_h M_r.

Here is an O(3^m) exact upper compiler instead of enumerating a square of the residue table. Let N=3^{m−1}, u_j=4^j mod3^m (j mod N), and b_j=F_{m−1}((u_j−1)/3). For G_j=Σ_{r≥0} z^{2r} b_{j+r}, we have G_j=b_j+z²G_{j+1}, with cyclic indexing. Then
[
 F_m(u_j)=z²G_{j+1},\qquad F_m(2u_j)=zG_{j+1},\qquad F_m(3y)=0.
]
These cover all residues, since 2 generates the units and 4 the even-exponent subgroup. With a fixed integer scale S=10^9, upward rounding in the recurrence and initialization by max(b)/(1−z²) give certified upper bounds after any number of sweeps, regardless of roundoff in the displayed decimal approximations. The replay gives S M_m at most:
`[1084010841,824949709,589484843,415069283,289970263,199145283,134949537,90691792,60612536,40352196,26754673,17670961,11643715]`.

For s=11/2 and any first-return word K≥7m/4,
[
 g^s=3^{sm}2^{-sK}\le A^m z^K,
 \quad A=3^s(2^{-s}/z)^{7/4}<291/250.
]
The last strict inequality is verified by eighth powers with integer arithmetic. Write B_j=(291/250)^j times the tabulated upper bound M_j. In particular B_13<.084, Σ_{j=1}^{13}B_j<6.64. All lengths >13 have total row upper bound
[
  \frac{B_{13}}{1-B_{13}}\sum_{j=1}^{13} B_j < .608 .
]
This handles the infinite tail, without a guessed valuation cap.

## 2. Exact short marked first-return rows

For each m≤13 enumerate only **surviving prefixes** of length m−1. They satisfy D_j>0 at every nonempty prefix, with K_j a finite budget. There are 49,345 such prefixes over these lengths. For each prefix total K0, debt d and affine numerator B0 in y=(3^{m−1}x+B0)/2^{K0}, the terminal valuation must satisfy k≥k0=ceil((d+7)/4). The new target numerator is B1=3B0+2^{K0}, a unit mod3^m. Modulo 3^m the target is B1/2^{K0+k}. If P=2·3^{m−1} and e=log_2 y mod P, the first possible landing is e0=log_2 B1−K0−k0 mod P. Deposit at e0 the moment weight (3^m/2^{K0+k0})^s; later k merely step backwards through the cyclic row with multiplier q=2^{-s}<221/10000.

The same cyclic recurrence G_e=deposit_e+q G_{e+1} computes the exact row (with upward rounding for certification). For half-integral s the scaled deposits are bounded above by exact integer square-root ceilings. There is no truncation in k; the full periodic infinite series is covered by the cyclic upper iteration.
The sum over m≤13 of the certified maxima is 370037982/10^9 <.371. Adding the long tail gives <.98; the final replay checks the combined inequality by integer cross multiplication, not just the coarse decimals.

## 3. Actual price tree

For any hypothetical escaping odd target y every physical inverse first-return child x is escaping and odd, belongs to the same basin, and satisfies p(x)^s≤g^s p(y)^s. Thus each generation has weighted sum ≤(49/50)^r p(y)^s by applying the uniform row independently at each actual target. All generations total ≤50p(y)^s. A 7/4 first-return really is a strict height drop on nonterminating odd starts: all states ≥3 so y/x≤(10/3)^m/2^K≤[(10/3)/2^{7/4}]^m<1. Therefore the inverse tree has no cyclic return, and even the generation-multiplicity bound is an upper bound on the ordinary union.

This reduces the previously certified moment 11 by a factor of two. All first-return rows still cannot contract in first-power currency (the unit/nonunit Haar conservation and physical six-branch expansion are an exact obstruction). An additional marked/paired cancellation is necessary to connect any of these higher moment bounds to Principia's quadratic **first-price** lower bound.

Three archive lenses: [decaying least inverse-fibre representative density](https://github.com/eliottcassidy2000/abstract-structures/commit/625036e5ca45e6b2ec7cef8e7d65386baf41986f) (separate least representatives from a whole row); [ternary-to-square ambiguity clocks](https://github.com/eliottcassidy2000/abstract-structures/commit/6abfe8cdf89826b2830eaa2eed38ae85cb5093aa) (the residue chart is the mark); [exact terminal-phase construction](https://github.com/eliottcassidy2000/abstract-structures/commit/3c82ba6969f5d48d848bb60a85ca6d10d8d5c5b2) (terminal exponents enter a cyclic geometric series rather than a cut-off enumeration).

## Executable verification (Node/JS)

The two passes use only nonnegative integers in exact Float64 range for arrays and rational ceiling updates; the division helper corrects by exact product comparisons; BigInt handles the deposit square roots and final rational bound. Every large modular product is below 2^53 at depth 13. All rounded quantities are upper bounds.

```js
const pressure=(()=>{
const S=1000000000;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x}let F=[S],mod=1,out=[];for(let m=1;m<=13;m++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Float64Array(N),u=1,mx=0;for(let j=0;j<N;j++){U[j]=u;B[j]=F[(u-1)/3];mx=Math.max(mx,B[j]);u=u*4%mod}let G=new Float64Array(N),g=ceil(625*mx,369);for(let sweep=0;sweep<(N<27?32:2);sweep++)for(let j=N-1;j>=0;j--)g=B[j]+ceil(256*g,625);for(let j=N-1;j>=0;j--){g=B[j]+ceil(256*g,625);G[j]=g}let V=new Float64Array(mod),max=0;for(let j=0;j<N;j++){let a=ceil(256*G[(j+1)%N],625),b=ceil(16*G[(j+1)%N],25);V[U[j]]=a;V[2*U[j]%mod]=b;max=Math.max(max,b)}out.push(max);F=V}return out
})();
const marked=(()=>{
const S=1000000000;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x};const ceilSqrt=n=>{let a=0n,b=1n;while(b*b<n)b*=2n;while(b-a>1n){let c=(a+b)/2n;if(c*c<n)a=c;else b=c}return n===0n?0n:b};let out=[],total=0,words=0;for(let m=1;m<=13;m++){let mod=3**m,P=2*mod/3,pow2=new Int32Array(P),log=new Int32Array(mod),a=1;for(let e=0;e<P;e++){pow2[e]=a;log[a]=e;a=a*2%mod}let deposit=new Float64Array(P),num=0,nn=BigInt(S)**2n*3n**BigInt(11*m);function rec(j,K,B,d){if(j===m-1){let k=Math.ceil((d+7)/4),Bn=(3*B+pow2[K%P])%mod,e=(log[Bn]-K-k)%P;if(e<0)e+=P;let den=1n<<BigInt(11*(K+k));let val=Number(ceilSqrt((nn+den-1n)/den));deposit[e]+=val;num++;return}for(let k=1;4*k<d+7;k++)rec(j+1,K+k,(3*B+pow2[K%P])%mod,d+7-4*k)}rec(0,0,0,0);let mx=0;for(let x of deposit)mx=Math.max(mx,x);let g=ceil(10000*mx,9779);for(let u=0;u<2;u++)for(let e=P-1;e>=0;e--)g=deposit[e]+ceil(221*g,10000);mx=0;for(let e=P-1;e>=0;e--){g=deposit[e]+ceil(221*g,10000);mx=Math.max(mx,g)}out.push({m,num,mx});total+=mx;words+=num;}return {out,total,words}
})();
const S=1000000000n,D=S*250n**13n;let N=0n,B=0n;
if(!(291n**8n*2n**77n*16n**14n>250n**8n*3n**44n*25n**14n))throw Error("A cap");
if(!(221n**2n*2n**11n>10000n**2n))throw Error("q cap");
for(let i=0;i<13;i++){
  let u=BigInt(pressure[i])*291n**BigInt(i+1)*250n**BigInt(12-i);
  N+=u;if(i===12)B=u;
}
if(B>=D||marked.words!==49345)throw Error("pressure or prefix count");
const num=BigInt(marked.total)*D*(D-B)+S*B*N,den=S*D*(D-B);
if(!(50n*num<49n*den))throw Error("contraction");
console.log({pressure,marked,upper:Number(num)/Number(den)});
```

Exact replay output upper 0.9777035601778664… <49/50. The rational inequality is decisive. No external unverified numerical input is used.
