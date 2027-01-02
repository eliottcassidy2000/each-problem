# Cyclotomic Fourier-zero certificate and hidden periods of primitive phase banks

Transfer 2535, actual index 2271/raw 2274, [KPS S36 reflection](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c). Actual diff read: the source distinguishes true maxgap and the anchored-sector proxy, corrects a Fourier premise, but makes overbroad claims about the apex sign and complement-even reduction. The latter was independently falsified in [transfer 2513](https://github.com/eliottcassidy2000/each-problem/commit/45addbaed08f7ede49636cb3785629194a4f6b85). Here is a precise algebraic spectral certificate, with a counterexample to identifying the geometric period with the support gcd.

## Exact cyclotomic zeros

For any piecewise constant real *integer-valued* function f on the circle whose jumps are on the rational grid j/D, set

J_f(z)=sum_{j=0}^{D-1} (f(j/D+)-f(j/D-)) z^j.

Up to a null set, f is determined by J and its mean. Let zeta=exp(-2 pi i /D). Distributional differentiation or elementary integration on its constant pieces gives

2 pi i n fhat(n) = J_f(zeta^n), n≠0.

Thus n fhat(n) is periodic mod D and, exactly,

**fhat(n)=0 iff Phi_(D/gcd(D,n)) divides J_f in Z[z].**

Indeed zeta^n has that exact order and its minimal polynomial over Q is the cyclotomic polynomial. No FFT, precision cutoff or arbitrary small-coefficient threshold is required. The zero pattern on nonzero frequencies depends ONLY on gcd(D,n).

For nonconstant f, let g be the gcd over d|D with Phi_d not dividing J_f of D/d. Every nonzero frequency is a multiple of g; conversely each frequency D/d in that register survives. Consequently f's essential period group is exactly the multiples of 1/g mod one. (A period t must satisfy n t integral for each surviving frequency; the converse follows from Fourier uniqueness.)

In particular for a dilation kE, both wide-gap and anchored-sector occupancy indicators are f_E(k t), and fhat_(kE)(n)=0 unless k|n, in which case it is fhat_E(n/k). The source's zero at the apex frequency 7 for dilation 2,...,6 is just divisibility by the dilation, not an equidistribution theorem for units mod seven. The source's sign cannot be universal: its own table reports the positive coefficient for dilation seven.

## Exact hidden-period counterexamples

The support gcd gives a period but not necessarily the full period group.

* q=4, primitive E={0,1,2,5}. For the anchored-sector miss indicator f=1{some sector missing}, its only jumps are -1 at 7/20, +1 at 3/8, -1 at 17/20, +1 at 7/8. Thus f has exact fundamental period 1/2, although gcd(E)=1. Equivalently the two cover intervals are translates by 1/2. This follows from the physical sector-wall partition; even the named support is not a double dilation.
* q=3, primitive E={0,1,2,4,6,8}. For the TRUE wide-gap indicator f=1{G_E>1/3}, jumps are -1 at 1/12, +1 at 2/9, -1 at 5/18, +1 at 5/12, and the same four translated by 1/2. The period is exactly 1/2 (the unequal alternating spacings exclude a smaller period). Both examples are nonconstant. This shows the hidden period is not only an artifact of the anchored proxy.

The exact cyclotomic remainder tests independently give g=2 in both cases. For q=7,E={0,...,7}, take D=2940. The proxy has precisely Phi_1,Phi_2 among the indexed cyclotomic factors of J; the true wide-gap indicator has Phi_1,Phi_2,Phi_4. Both fundamental periods are one and both retain apex frequency seven, but the spectra are not identical. At q=7,E={0,...,8}, proxy has only Phi_1, whereas true wide-gap has Phi_1,Phi_2,Phi_4,Phi_5,Phi_10,Phi_20. This provides exact spectral distinctions rather than just different total masses.

## Exact covariance without FFT

For two such indicators f,h on a common rational endpoint grid, with jump locations t_i,u_j and jumps a_i,b_j, respectively, Parseval and the standard absolutely convergent Bernoulli series give

integral f h - (integral f)(integral h)
= (1/2) sum_{i,j} a_i b_j B_2({t_i-u_j}),

where B_2(x)=x²-x+1/6. Indeed sum over nonzero n of J_f(zeta^n) conjugate(J_h(zeta^n))/(4 pi² n²) and use sum_{n>=1} cos(2 pi n x)/n²=pi² B_2({x}). This computes EXACT rational covariance from literal signed endpoints, rather than extrapolating from spectral samples. It does not supply a uniform positive lower bound on relative independence as the endpoint grids vary.

## Exact replay

The script constructs rational threshold/order wall partitions for both indicators, forms J over integer coefficients, computes cyclotomic polynomials by exact division and checks remainders by BigInt. Wall points themselves are null and deliberately not used to define essential period.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function divisors(n){let a=[];for(let d=1;d*d<=n;d++)if(n%d===0){a.push(d);if(d*d!==n)a.push(n/d)}return a.sort((a,b)=>a-b)}
function trim(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function div(a,b,rem=false){a=a.slice();let out=Array(Math.max(1,a.length-b.length+1)).fill(0n);for(let k=a.length-b.length;k>=0;k--){let x=a[k+b.length-1];out[k]=x;if(x)for(let j=0;j<b.length;j++)a[k+j]-=x*b[j]}let r=trim(a.slice(0,b.length-1));if(!r.length)r=[0n];if(rem)return r;if(r.some(x=>x!==0n))throw Error("divide");return trim(out)}
let cache=new Map();function cyclo(n){if(cache.has(n))return cache.get(n);let a=Array(n+1).fill(0n);a[n]=1n;a[0]=-1n;for(let d of divisors(n))if(d<n)a=div(a,cyclo(d));cache.set(n,a);return a}
function jumps(E,q,mode){let W=E.at(-1),D=1;for(let d=1;d<=W;d++)D=D*d/gcd(D,d);D*=q;let walls=new Set([0,D]);if(mode==="cover"){for(let e of E)if(e)for(let j=1;j<q*e;j++)walls.add(j*D/(q*e))}else{for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let d=E[i]-E[j];for(let k=0;k<d;k++){walls.add(k*D/d);walls.add((q*k+1)*D/(q*d));walls.add((q*k+q-1)*D/(q*d))}}}
let A=[...walls].sort((a,b)=>a-b),vals=[];for(let i=0;i<A.length-1;i++){let x=A[i]+A[i+1],den=2*D,T=E.map(e=>e*x%den);if(mode==="cover")vals.push(Number(new Set(T.map(z=>Math.floor(q*z/den))).size<q));else{T.sort((a,b)=>a-b);let g=den+T[0]-T.at(-1);for(let j=1;j<T.length;j++)g=Math.max(g,T[j]-T[j-1]);vals.push(Number(q*g>den))}}
let J=Array(D).fill(0n),count=0;for(let i=0;i<vals.length;i++){let d=vals[i]-vals[(i+vals.length-1)%vals.length];if(d){J[A[i]]=BigInt(d);count++}}return{D,J:trim(J),count}}
let results=[];
for(let q of [3,5,7])for(let n of [q,q+1,q+2])for(let mode of ["cover","gap"]){let E=Array.from({length:n},(_,i)=>i),{D,J,count}=jumps(E,q,mode);if(D>40000)continue;let zero=[],g=0;for(let d of divisors(D)){let R=div(J,cyclo(d),true);if(R.every(x=>x===0n))zero.push(d);else g=gcd(g,D/d)}
results.push({q,n,mode,D,count,zero,periodDen:g,apexZero:zero.includes(D/gcd(D,q))})}
return results
```

An additional exhaustive small-span search (q=3..7, W<=11, stopping after ten nontrivial primitive periods) checked 11906 cases and found the examples above, with 1575 constant indicators. For each nonconstant indicator, the possible period denominators divide both D and the number of positive jumps; the search tests these divisors by exact translation of the signed jump bank.

```js
/* append to the definitions above, instead of the AP results loop */\nlet cases=0,constant=0,hits=[];
for(let q=3;q<=7;q++)for(let W=q-1;W<=11;W++)for(let mask=0;mask<2**(W-1);mask++){let E=[0,W];for(let i=1;i<W;i++)if(mask>>(i-1)&1)E.push(i);if(E.length<q||E.reduce(gcd,0)!==1)continue;E.sort((a,b)=>a-b);for(let mode of ["cover","gap"]){let {D,J,count}=jumps(E,q,mode);cases++;if(count===0){constant++;continue}for(let k of divisors(gcd(D,count/2)).reverse())if(k>1){let good=true;for(let i=0;i<J.length;i++)if(J[i]&&J[i]!==J[(i+D/k)%D]){good=false;break}if(good){hits.push({E,q,mode,k,D,count});break}}}if(hits.length>=10)return{cases,constant,hits}}
return{cases,constant,hits}
```

Archive links: [marked Fourier tail](https://github.com/eliottcassidy2000/each-problem/commit/b40c737a6b53f7d24a592a4fdfd41f542213063b), [threshold-only wall conductor](https://github.com/eliottcassidy2000/each-problem/commit/4fa68804b0ec1c76dd8a71180ae3e02c449c394e), [unit-grid exact outsider conductor](https://github.com/eliottcassidy2000/each-problem/commit/ea41591588189bfff9faace1926eeb6c1a680580), [separate zero mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The LRC uniform wide residual remains open: revealing exact zeros and hidden geometric periods is not the same as controlling all nonzero coefficients or their covariance uniformly.
