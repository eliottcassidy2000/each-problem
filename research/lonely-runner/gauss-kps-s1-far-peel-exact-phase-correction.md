# S1 far peel: exact phase correction and the simultaneous-tail cutoff

Source: [kind-pasteur 2026-07-04 S1](https://github.com/eliottcassidy2000/math/commit/052c336b4722f6fa84ec5e1f045c11fc9098da19), archived far-peel report (Lean result not rebuilt here). The original bound uses component count and safe length. There is an exact period correction before any union-bound estimate, and it permits more than one far runner.

Let n>=3, h=1/(n+1), and G={t mod1: ||it||>h for 1<=i<n}. In a Farey cell a/b<c/d of order n-1, the minimum core distance equals min(bt-a,c-dt). To see this, any fraction u/i with i<n outside the cell which is not an endpoint has |it-u|>=1/b on the left or >=1/d on the right, by integer cross multiplication. The minimum of the two endpoint lines is <=1/(b+d). Endpoint multiples do not improve the minimum. Thus the positive-length live components occur exactly where b+d=n. They are
```
I_b=((a+h)/b,(c-h)/d), d=n-b, gcd(b,n)=1, cb-ad=1.
```
Their lengths are 1/((n+1) b d); summing gives 2/[n(n+1)] sum_(gcd(b,n)=1,1<=b<n) 1/b. In particular at n=13, there are 12 components and length 6617/194040 as in the source.

## Exact phase rather than component bound
Let N=n+1, Q the lcm of Nb for all unit b mod n, H=Q/N. Write the endpoints of I_b as L_b/Q,U_b/Q, and L=sum(U_b-L_b). For an integer s in [0,Q], set
```
F(s)=N*(min(s,H)+max(0,s-Q+H))-2s.
E(w)=sum_b [F(w U_b mod Q)-F(w L_b mod Q)] .
```
This is simply the periodic integral of the bad indicator ||x||<h minus its mean 2h in integer units NQ. Integrating after the substitution x=wt proves the **exact** bad mass inside G:
```
|G intersect bad(w)|= (2 L + E(w)/w)/(N Q).
```
Endpoints of measure zero do not alter the formula. E is periodic modulo Q. Thus for r distinct added speeds w_i with 1<=r<N/2, the surviving mass is at least
```
[(N-2r)L - sum_i E(w_i)/w_i]/(NQ).
```
No independence of rows is used.

At n=13, Q=388080, L=13234. The complete phase census gives max E=5938464, uniquely at w=70651 mod Q. Its negative is the minimum, at the opposite residue. Even before optimizing the actual ratio, a single far runner above 37.394 has positive residual mass, improving the earlier component bound. For r tails use **the r largest distinct E(w)/w** over w>=W, not independent copies of one extremal phase.

## Sharp thresholds for this union-bound certificate
The exact least W>=13 for which the above *sum-of-one-row-bound* guarantees positive measure for every r distinct w_i>=W:
```
r   W    worst r speeds at W
1   14   26
2   79   91,104
3   131  143,156,195
4   209  221,234,247,260
5   274  286,299,377,390,312
6   764  776,789,802,867,815,828
```
The previous cutoff fails the corresponding bound at named distinct tails:
```
1: 13
2: 78,91
3: 130,143,156
4: 208,221,234,247
5: 273,286,299,377,390
6: 763,776,789,802,867,815
```
Failure of the union lower bound is not necessarily a real covering instance. For one tail the cutoff agrees with the ordinary consecutive-core theorem. These are simultaneous safe-time bounds at fixed clearance 1/14, not the general Lonely Runner conjecture for the enlarged numbers of runners.

## Exact executable certificate
No numerical integration, no search cap assumption: all 388080 exact phase residues are evaluated. For each threshold below, the smallest retained ratio beats max(E)/20000, so w>20000 cannot enter the top r. All comparisons are exact integer products, final fractions BigInt.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
let n=13,N=n+1,Q=1,edges=[];
for(let b=1;b<n;b++)if(gcd(b,n)==1){
 let d=n-b,a=0;while((1+a*d)%b)a++;
 let c=(1+a*d)/b;Q=lcm(Q,lcm(N*b,N*d));edges.push([a,b,c,d]);
}
let Ls=edges.map(([a,b,c,d])=>[(N*a+1)*Q/(N*b),(N*c-1)*Q/(N*d)]);
let L=Ls.reduce((s,[a,b])=>s+b-a,0),H=Q/N;
let F=x=>N*(Math.min(x,H)+Math.max(0,x-Q+H))-2*x;
let E=w=>Ls.reduce((s,[a,b])=>s+F(w*b%Q)-F(w*a%Q),0);
let max=-Infinity,min=Infinity,rs=[];
for(let i=0;i<Q;i++){
 let e=E(i);if(e>max){max=e;rs=[i]}else if(e===max)rs.push(i);
 min=Math.min(min,e)
}
if(Q!==388080||L!==13234||max!==5938464||min!==-max||rs.length!==1||rs[0]!==70651)throw Error("phase");
let D=20000,sorted=[];
for(let w=1;w<=D;w++)sorted.push({w,e:E(w)});
sorted.sort((a,b)=>b.e*a.w-a.e*b.w);
let W=[14,79,131,209,274,764];
for(let r=1;r<=6;r++){
 function test(w0){
  let row=sorted.filter(x=>x.w>=w0).slice(0,r);
  if(row.at(-1).e*D<=max*row.at(-1).w)throw Error("outside");
  let num=0n,den=1n;
  for(let x of row){num=num*BigInt(x.w)+BigInt(x.e)*den;den*=BigInt(x.w)}
  return num<BigInt((N-2*r)*L)*den;
 }
 if(!test(W[r-1])||test(W[r-1]-1))throw Error("cutoff");
}
```

Archive lenses: [half-open cut periods](https://github.com/eliottcassidy2000/math/blob/43b9c94a7bc2a618fe456def7a0302dfac0249f3/research/weil-collatz-widened-center-cut-period-12012.md) (combine endpoint residues before bounding the period), [clipped CRT joins](https://github.com/eliottcassidy2000/math/commit/d572ccd886230dccd9914ae7da4d472fe085ce90) (named interval before summing), [terminal endpoint tax](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1283-terminal-endpoint-transfer-and-gcd-tax.md) (price endpoints instead of a coarse global count). The peer's [simple prime-support cycle](https://github.com/eliottcassidy2000/each-problem/commit/b37fb13667dbeebd3273a578be1101d54f8b5bf3) gives a joint full-grid existence proof; this phase correction gives a real measure bound, with the remaining joint overlap available as a separate refinement.
