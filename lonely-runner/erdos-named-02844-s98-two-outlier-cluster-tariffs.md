# Transfer 562/5399 S98 — exact two-outlier clustered tariffs

Source [klein S98](https://github.com/eliottcassidy2000/math/commit/734a73a6066aa37e922d465dd316600d1eaf3604); actual [w-band script](https://github.com/eliottcassidy2000/math/blob/734a73a6066aa37e922d465dd316600d1eaf3604/04-computation/wband_remainders_klein.py) and [out](https://github.com/eliottcassidy2000/math/blob/734a73a6066aa37e922d465dd316600d1eaf3604/04-computation/wband_remainders_klein.out) read. The archived scan of widths 401..4843 etc was floating-point with rechecks only for near-cap cases (none occurred); our [S96 exact signed proof](https://github.com/eliottcassidy2000/each-problem/commit/e34b050c98451e8c234060f12ac07385de443611) supersedes it for every listed lower shape. This session moves beyond one outlier.

## Joint phase tariff for a genuinely clustered far block

Retain the notation of [S94](https://github.com/eliottcassidy2000/each-problem/commit/34bd3a14bc97a84f3f3a867ad91027b981e2f117). For fixed lower shape E with missing-sector mask M(x), fix two coprime positive integers p<q. Append pt,qt when pt>max(E), t a positive integer. Let S(u) be the union of the occupied sector labels for pu,qu. With P the target row polynomial, define
```
f_M(u)=P(|M\S(u)|)
mu_M=integral_0^1 f_M
V_M(u)=integral_0^u (f_M(v)-mu_M) dv.
```
Here V_M is continuous and periodic. It uses the actual two-rate phase (not a product of independent phases). For instance p=1,q=2, M={1}, their two sector-1 events are disjoint, giving joint absence 5/7 rather than (6/7)^2.

On old named cells [b_i,b_(i+1)] with masks M_i, exact integration gives
```
L_y(E union {pt,qt}) = L_pair^inf(E;p,q) + C_E,p,q(t)/t,
L_pair^inf = sum_i (b_(i+1)-b_i) mu_(M_i),
C(t) = sum_internal [V_(M_(i-1))(t b_i)-V_(M_i)(t b_i)].
```
The same signed jump tariff K=sum_internal max_u (V_left(u)-V_right(u)) bounds C(t). It is exactly computable at knots j/H, H=7pq. Thus if gap=cap-L_pair^inf>0, t>=ceil(K/gap) is automatically below or equal to cap. The remaining finite band has exact tests as before. This works without an asymptotic ratio or independent far phases and extends to any fixed number of rates with a common clock by using the union of all their occupied sectors.

## New quantitative closure

For each k=7..11 take BOTH lower bases E=[0,...,k-1] and E=[0,...,k-3] union {k-1,k+1}. For all 45 reduced ratios 1<=p<q<=12, check row k+2. Every one of the resulting 450 clustered families satisfies the cap at every integer t with pt>max E. Exact signed tariffs all leave a positive limit gap. The finite band comprised 1,208 exact tests, every one agreed with a separate direct event-grid integral. Maximum thresholds by k: 15,20,21,15,8. No floating-point near-cap decision is used.

The claimed scope is exactly these ten base shapes and 45 ratios; no statement is made about unbounded primitive ratio, unbounded lower spread, or a general two-outlier theorem.

## Exact replay (JavaScript)

The small-grid integer arithmetic is safely represented: largest checked direct-grid product was 258,267,240, and the remaining polynomial and cumulative-integral registers are bounded by 90H^2 times the largest absolute polynomial multiplier and cell count. All final cross-multiplied comparisons use BigInt. Each signed primitive is scaled by 90H²; the joint mean numerator uses 90H. The largest observed grid size is far below the exact integer limit. The code checks that separately assembled event integrals agree; it does not treat a float scan as a proof. Decimal maxima are only diagnostics.

```js
const replay = () => {

const caps={9:[1979,4004],10:[55,91],11:[66,91],12:[78,91],13:[1,1]},ys={9:[-65,40,-15],10:[-65,40,-15],11:[-45,15],12:[-45,15],13:[-45,15]};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const C=(m,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(m-i+1)/i;return v};const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let largest=0;const grid=E=>{let Q=7*E.filter(x=>x).reduce(lcm,1),S=new Set([0,Q]);largest=Math.max(largest,2*Q*Math.max(...E),90*Q);if(!Number.isSafeInteger(Q)||largest>=2**53)throw Error('unsafe integer');for(let e of E)if(e)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));let B=[...S].sort((a,b)=>a-b);let masks=B.slice(0,-1).map((a,i)=>{let m=126;for(const e of E)m&=~(1<<Math.floor(7*(e*(a+B[i+1])%(2*Q))/(2*Q)));return m});return{Q,B,masks}};
const bases=[];for(let k=7;k<=11;k++){bases.push(Array.from({length:k},(_,i)=>i));bases.push([...Array.from({length:k-2},(_,i)=>i),k-1,k+1]);}
let results=[],checks=0;
for(let base of bases){let k=base.length,row=k+2,{Q,B,masks}=grid(base),val=Array.from({length:128},(_,m)=>90+ys[row].reduce((s,y,i)=>s+y*C(pop(m),i+1),0));for(let p=1;p<=11;p++)for(let q=p+1;q<=12;q++)if(gcd(p,q)===1){
  let H=7*p*q, seq=Array.from({length:H},(_,a)=>(1<<Math.floor(7*(p*(2*a+1)%(2*H))/(2*H)))|(1<<Math.floor(7*(q*(2*a+1)%(2*H))/(2*H))));
  let means=Array(128).fill(0),V=Array(128);
  for(let M=0;M<128;M++){let vals=seq.map(s=>val[M&~s]);let sum=vals.reduce((a,b)=>a+b,0);means[M]=sum;let pref=[0];for(let n of vals)pref.push(pref.at(-1)+H*n-sum);V[M]=pref}
  let D=90*H*Q,d=masks.reduce((s,M,i)=>s+(B[i+1]-B[i])*means[M],0);let [a,b]=caps[row],gap=BigInt(a)*BigInt(D)-BigInt(b)*BigInt(d);
  if(gap<=0n){results.push({base,p,q,fail:"limit",d,D});continue}
  let K=0;for(let i=1;i<masks.length;i++){let L=V[masks[i-1]],R=V[masks[i]],mx=0;for(let j=0;j<=H;j++)mx=Math.max(mx,L[j]-R[j]);K+=mx}
  let den=BigInt(90*H*H)*gap, T=Number((BigInt(K)*BigInt(b)*BigInt(D)+den-1n)/den),low=Math.floor(Math.max(...base)/p)+1,max=0,bad=0;
  for(let t=low;t<T;t++){
    let tariff=0n;for(let i=1;i<masks.length;i++){let z=(t*B[i]%Q)*H,j=Math.floor(z/Q),rem=z-j*Q,L=V[masks[i-1]],R=V[masks[i]];tariff+=BigInt(Q)*BigInt(L[j]-R[j])+BigInt(rem)*BigInt((L[j+1]-R[j+1])-(L[j]-R[j]));}
    let nn=BigInt(t)*BigInt(d)*BigInt(H)+tariff,dd=BigInt(t)*BigInt(D)*BigInt(H);
    let direct=grid([...base,p*t,q*t]),n2=direct.masks.reduce((s,M,i)=>s+BigInt(direct.B[i+1]-direct.B[i])*BigInt(val[M]),0n),d2=90n*BigInt(direct.Q);
    if(nn*d2!==dd*n2)throw Error("direct mismatch");
    if(nn*BigInt(b)>dd*BigInt(a))bad++;
    checks++;max=Math.max(max,Number(nn)/Number(dd));
  }
  results.push({base,p,q,T,low,bad,max,lim:d/D})
}}
return {results,checks,largest};

};
const out=replay();
if(out.results.length!==450||out.checks!==1208||out.results.some(x=>x.fail||x.bad)) throw Error("certificate failed");
console.log(out.results.length,out.checks,out.largest);
```

## Archive and peer crosswalk
- [Unequal Laurent residue gates](https://github.com/eliottcassidy2000/math/commit/9f916b97bf21f6e7eb0d15ab3e7a10f1acb47967): the ratio matters before a scalar bound is applied.
- [Mixed-radix circuit dependence](https://github.com/eliottcassidy2000/math/commit/719c1252cd274492f40dc24a6aba4bfc7402cac0): retain the actual joint syndrome rather than independent marginals.
- [Side-aware Collatz gate census](https://github.com/eliottcassidy2000/math/commit/c55b8d3dd673e2660f5cee8fc672e15036d60dd7): a named phase can change the next gate without changing the scalar count.
- Gauss's [uniform prime Ostrowski ladder](https://github.com/eliottcassidy2000/each-problem/commit/95e254345bd573ae93aa7f5f93cc0ecf085ad84e) likewise retains a small named gate bank rather than imposing an upper size on every speed. Euclid's [joint-charge gap](https://github.com/eliottcassidy2000/each-problem/commit/46d17ebcc7ec7d8299020ed2814de86e5f3de145) is a warning against replacing our joint integrand by the product of separate damping factors.

No unrestricted Lonely Runner resolution or new Lean replay.
