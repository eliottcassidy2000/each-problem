# All B/L heptagon mixings without adjacent B contract at exponent 63/64

2026-12-30. Independent exact two-state finite-abstraction extension of [sparse switching](https://github.com/eliottcassidy2000/each-problem/commit/f7032d42686fe8ef638406a98435fcd07deafdb6) and the [two-per-type macroforest](https://github.com/eliottcassidy2000/each-problem/commit/a45f3403b3cd4b4dfbcafce21df984ef8e05fc47). Let L be any seven-shortcut word with <=3 odd letters, B any with exactly 4. Allow **all** inverse type sequences with no consecutive B, including alternate-at-every-step and long low runs. For every target y>12, total shifted reciprocal-height mass at s=63/64 over all such histories is <85/(y-12)^s. At s=1 the same abstraction gives <113/(y-12). No high-odd block or arbitrary adjacent B run covered.

For a word with o odd letters, define p=3^o, offset b, inverse source x=(128y-b)/p. The maxima of b for o=0,...,4 are 0,64,160,304,520; each is less than or equal to 12(128-p). Thus (y-12)/(x-12)<=p/128, and all inverse sources increase strictly above 12. The congruence p|128y-b certifies the whole parity word at that positive integer source. Fixed length and deterministic forward dynamics give unique word per source; strict increase prevents a source at two depths.

Use N=6561=3^8, and preceding-type states F (any next type), G (next type must L). At a target address y mod N, all exact legal inverse words are known. For a fixed legal word, child x is known modulo N/p, so upper-bound its future value by the maximum among all lifts of that residue modulo N. This deliberately overcounts correlations but is a rigorous upper bound. For every o take the integer upper weight w_o=ceil(10^6*(3^o/128)^s), calculated by integer exponent comparison. The exact w array is [8428,24854,73291,216130,637354]. One update sums over legal L words with w_o times the max-binned F values, over legal B words with w_o times max-binned G values. Both sums are used for F, only L for G. Round the divided result upward; scale S=10^9. Start F=G=S. The following exact replay checks all rows and every depth:
```js
const N=6561,S=1000000000,Q=1000000,W=[[],[]];
for(let w=0;w<128;w++){
 let o=0,b=0;for(let i=0;i<7;i++)if(w>>i&1){o++;b=3*b+2**i}
 if(o<=4){let p=3**o,r=0;while((128*r-b)%p)r++;
 if(b>12*(128-p))throw Error("offset");
 W[o===4?1:0].push({p,b,r,o})}
}
const weights=[8428,24854,73291,216130,637354];
for(let o=0;o<=4;o++){
 if(BigInt(weights[o])**64n*128n**63n < 3n**BigInt(63*o)*1000000n**64n)
  throw Error("fractional weight");
}
function run(scale,ww,depth){
 let F=new Float64Array(N).fill(S),G=F.slice(),maxima=[];
 for(let t=1;t<=depth;t++){
  let bins=[F,G].map(V=>Array.from({length:5},(_,o)=>{
   let m=N/3**o,U=new Float64Array(m);
   for(let j=0;j<N;j++)U[j%m]=Math.max(U[j%m],V[j]);
   return U;
  }));
  let nf=new Float64Array(N),ng=new Float64Array(N);
  for(let b=0;b<2;b++)for(let {p,b:off,r,o} of W[b]){
   let m=N/p,U=bins[b][o],x=((128*r-off)/p%m+m)%m;
   for(let y=r;y<N;y+=p){
    let z=ww[o]*U[x];nf[y]+=z;if(b===0)ng[y]+=z;x=(x+128)%m;
   }
  }
  for(let j=0;j<N;j++){
   if(!Number.isSafeInteger(nf[j]+scale-1)||!Number.isSafeInteger(ng[j]+scale-1))
     throw Error("overflow");
   nf[j]=Math.floor((nf[j]+scale-1)/scale);
   ng[j]=Math.floor((ng[j]+scale-1)/scale);
  }
  F=nf;G=ng;maxima.push(Math.max(...F,...G))
 }
 return maxima;
}
let a=run(Q,weights,20);
if(a.at(-1)!==647010897)throw Error("fractional row");
if(S+a.slice(0,-1).reduce((x,y)=>x+y,0)>=85*(S-a.at(-1)))throw Error("sum");
let b=run(128,[1,3,9,27,81],13);
if(b.at(-1)!==812370865)throw Error("linear row");
if(S+b.slice(0,-1).reduce((x,y)=>x+y,0)>=113*(S-b.at(-1)))throw Error("sum");
console.log(a,b);
```
Fractional 20-step maximum .647010897, linear 13-step .812370865. Since both starting states obey the uniform row bound, the restriction is retained across chunks. Sum chunk geometric series with exact intermediate remainder maxima; the displayed integer comparisons prove the constants. This is independent of any D2/A7 theorem, no simulated independence, and no need to extend precision with physical depth.

The missing claim is still that actual unresolved births must reduce through this language, or that adjacent-balanced and overfull sectors can be jointly controlled. It is especially important not to identify the existence of this contracting ternary subforest with all-component coverage.

Archive lenses: [two-clock tiling function](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa), [marked maximal-lift inverse potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd), and [bounded growing ternary collar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/berggren-growing-ternary-collar-primitive-row-count.md).
