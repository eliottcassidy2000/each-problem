# Complete degree-seven polynomial arc census: 116,049 phases and 91 infinite decimal survivors

Source [seventh-degree small-prime bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). It determines the p<=7 sectors, and 112,821 mixed phases supported there; larger prime sectors were explicitly left open. Here we finish them via an exact meet-in-the-middle interpolation test and re-evaluate CRT mixtures and decimal continuation. The previous degree-six census was an independent replay of Euclid's archived result, not a priority assertion.

For p>7 the cubic-wrap lemma of the degree-five source gives period p and the inherited denominator bound gives q=p. Weil's bound at d=7 is 6 sqrt(p); real part >=p cos(6pi/25)>p/sqrt(2) excludes p>=72. Thus the full outstanding primes are 11,13,...,71. On each such p-period, f is a polynomial in j of ordinary degree <=7 over F_p (factorials up to7 invertible). It is anchored at zero and its other values belong to the centered set [-floor(3p/25),floor(3p/25)].

**Exact search.** Evaluate the Lagrange polynomials at j=8,...,p-1 on the eight nodes 0,...,7. Node 0 is fixed at zero. Split the other seven values into a 3-vector and a 4-vector. Group all 4-vector responses by their contributions to the first two new evaluations f(8),f(9). For every 3-vector and each allowed pair of future values, read precisely the corresponding bucket and test the remaining evaluations. By uniqueness of interpolation, every candidate appears exactly once, and checking all field positions is both necessary and sufficient. No randomness or heuristic pruning is used.

Results:
|p|candidate pairs passing first two new reads|full phases|
|---:|---:|---:|
|11|169|83|
|13|119|3|
|17|6751|113|
|19|5397|1|
|23|3697|1|
|29|48015|1|
|31|42007|1|
|37|283007|1|
|41|230127|1|
|43|1275329|1|
|47|1067203|1|
|53|3775145|1|
|59|11044009|1|
|61|10331375|1|
|67|26417495|1|
|71|23524705|1|
The only new active larger primes are 11 (83 phases, all nonzero ones of period11) and 17 (113), while 13 keeps only its two Legendre rows and zero. For example p=17 has permitted values [-2,2]; its new rows are finite primary phases, not a new persistent decimal clock.

**Full mixed and persistent counts.** Retain the source's small-prime banks of sizes 173,145,483,97 with denominators 256,243,25,49 respectively. The additional active moduli are 11,13,17 with sizes 83,3,113. Use CRT extrema: necessity that sum positive maxima <=3/25 and absolute sum negative minima <=3/25 follows by taking a minimal exceeding partial sum and setting all other parts at their anchored zeros; the exceeded sum is at most 6/25 and cannot wrap. Sufficiency immediate. Thus the method remains exact even with seven active primes. Group each primary phase by its two extrema and nonzero support bit. In order (256,243,25,49,11,13,17), the support counts are:

```
{"0":1,"1":172,"2":144,"3":6266,"4":482,"5":8172,"6":8652,"7":75864,"8":96,"9":1152,"10":1380,"11":8340,"12":300,"13":1200,"14":600,"16":82,"17":492,"18":656,"19":1640,"32":2,"33":20,"34":32,"35":156,"36":36,"64":112}
```

All absent masks have count zero; mask0 includes just the zero phase. Their sum is **116049**. To test K steps of decimal continuation, group by all 2(K+1) extrema of 10^j f for j=0,...,K (center each residue). Convolve the extrema at every step, rejecting if either exceeds the threshold. This yields 123 surviving initial phases after one step, 93 after two, and 91 after three. The last 91 are exactly the nine period-three ±1/9 tapes of earlier degrees, and all 82 nonzero p=11 primary phases. They remain forever since 10 is identity modulo9 and minus identity modulo11. No mixed phase survives indefinitely, because the displayed count equals the size 9+83-1 of these persistent pure phases. The degree-seven inventory therefore **does** expand the infinite phase clock compared to the prior 11 survivors.

## Exact replay of the missing large primes
```javascript
function inv(a,p){let b=1,n=p-2;while(n){if(n&1)b=b*a%p;a=a*a%p;n>>=1}return b}
function scan(p){
 let cap=Math.floor(3*p/25),A=Array.from({length:2*cap+1},(_,i)=>(i-cap+p)%p);
 let good=new Uint8Array(p);for(let a of A)good[a]=1;
 let coeff=Array.from({length:p-8},(_,k)=>Array.from({length:7},(_,i)=>{
  let j=i+1,x=k+8,num=1,den=1;
  for(let t=0;t<=7;t++)if(t!==j){num=num*(x-t+p)%p;den=den*(j-t+p)%p}
  return num*inv(den,p)%p}));
 let buckets=Array.from({length:p*p},()=>[]),checks=0,out=[];
 for(let a of A)for(let b of A)for(let c of A)for(let d of A){
  let v=Uint8Array.from(coeff,row=>(a*row[3]+b*row[4]+c*row[5]+d*row[6])%p);
  buckets[v[0]*p+v[1]].push({v,a:[a,b,c,d]});
 }
 for(let a of A)for(let b of A)for(let c of A){
  let v=Uint8Array.from(coeff,row=>(a*row[0]+b*row[1]+c*row[2])%p);
  for(let x of A)for(let y of A)for(let w of buckets[((x-v[0]+p)%p)*p+(y-v[1]+p)%p]){
    checks++;let ok=true;for(let i=2;i<v.length;i++)if(!good[(v[i]+w.v[i])%p]){ok=false;break}
    if(ok)out.push([0,a,b,c,...w.a,...Array.from(v,(s,i)=>(s+w.v[i])%p)].map(x=>2*x>p?x-p:x));
  }
 }
 return {p,checks,out}
}
let big=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71].map(scan);
console.log(big.map(x=>[x.p,x.checks,x.out.length]));
// Generate the four smaller banks with the code in the source README.
// Concatenate them with big.filter(x=>x.out.length>1), using {p:denominator,out:words}.
function count(all,K){
 const Q=all.reduce((a,z)=>a*z.p,1),mod=(x,p)=>(x%p+p)%p;
 let H=new Map([[Array(2*(K+1)).fill(0).concat([0]).join(","),1]]);
 for(let i=0;i<all.length;i++){
  let {p,out}=all[i],P=new Map;
  for(let v of out){
   let a=[],w=v.slice(),flag=v.some(Boolean)?1:0,okay=true;
   for(let j=0;j<=K;j++){let c=-Math.min(...w)*(Q/p),d=Math.max(...w)*(Q/p);
    if(25*Math.max(c,d)>3*Q){okay=false;break}a.push(c,d);
    w=w.map(x=>{let z=mod(x*10,p);return 2*z>p?z-p:z})}
   if(okay){let key=a.concat([flag<<i]).join(",");P.set(key,(P.get(key)||0)+1)}
  }
  let N=new Map,Z=[...P].map(([s,c])=>[s.split(",").map(Number),c]);
  for(let [s,n] of H){let a=s.split(",").map(Number);for(let [b,m] of Z){
   let c=[],okay=true;for(let j=0;j<2*(K+1);j++){let x=a[j]+b[j];if(25*x>3*Q){okay=false;break}c.push(x)}
   if(okay){let k=c.concat([a.at(-1)|b.at(-1)]).join(",");N.set(k,(N.get(k)||0)+n*m)}
  }}H=N;
 }
 let by={};for(let [k,v] of H){let m=Number(k.split(",").at(-1));by[m]=(by[m]||0)+v}
 return {by,total:Object.values(by).reduce((a,b)=>a+b,0)}
}
```

All arithmetic is integral and safely below 2^53 in this particular bank; joint denominator Q=185253868800. This is a complete fixed-degree census under the inherited rationality, CRT and cubic-wrap bounds; it is not a pi approximation supply or a proof of existence of a desired decimal prefix.

Three archive lenses: [period-four guard](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2), [ramified Farey fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6), and [golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2). Ramanujan's [signed triangle higher torsion gate](https://github.com/eliottcassidy2000/math/blob/31e4d4f5069f0256e19489999803a7d3f4bcba7f/research/ramanujan-paley-torsion-eight-count-and-sixteen-signed-triangle-gate.md) also changes the constraint alphabet upon adding one lift; here the extra degree unlocks 11-primary rows beyond the two character phases, and their survival is certified separately.
