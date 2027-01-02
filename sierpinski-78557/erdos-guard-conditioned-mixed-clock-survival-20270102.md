# Guard-conditioned mixed clocks: retain every possible prime, compress forced rails, certify positive finite-bank density

The five unresolved multipliers remain 21181,22699,24737,55459,67607. This improves the adaptive N+1 clock selection, not prime discovery. Compare the [mixed N−1/N+1 compiler](https://github.com/eliottcassidy2000/each-problem/commit/846cd9dffb1994160c5ef64640c1ed3ade6e2778). A mark n=a mod L is useful when S divides k2^(n−1)+1 (hence N+1) throughout that progression. Maximizing log S/log L alone neglects composed compositeness guards. Merely checking that no individual guard kills the entire progression is insufficient.

## Exact conditioned guard bound

For each odd prime p<=Y find d=ord_p(2) and the unique r mod d if k2^r+1=0 mod p. If p|k or no solution exists, discard. On n=a+Lt, the guard is absent if gcd(L,d) does not divide r−a; otherwise it becomes exactly one residue t=r' mod m, m=d/gcd(L,d), by solving the linear congruence. A period-one guard kills the progression. No exception p=N occurs here because k>Y=10000.

Delete any guard contained in another (m' divides m, r=r' mod m'). This preserves the union of composite exponents. Select a head modulus T, and remove all residues forbidden by guards m|T, obtaining an explicitly enumerated set A subset Z/T. For g|T put H_g(b)=# {u in A:u=b mod g}. For an unprocessed guard t=r mod m let g=gcd(T,m). Its intersection with the surviving head has exact natural density g H_g(r mod g)/(Tm) by CRT: each compatible head residue joins the tail class into a single residue modulo lcm(T,m).

Thus the exact rational lower and upper density bounds for t surviving ALL primes <=Y are
    [ |A| - sum_(m not dividing T) g H_g(r mod g)/m ] / T <= density <= |A|/T.
This is not an independence claim. A positive lower endpoint proves infinitely many exponents survive the ENTIRE finite guard bank jointly, not that any such N is prime. A head may have low marginal survival but the tail's shared phases can avoid the surviving residues. The method can be sharpened by adding pair/triple intersection terms using the same histograms and CRT, or enlarging T.

## Seven actual clocks and exact joint survival

The following bank is independent modular verification of candidate mixed-order seed clocks at Y=10000, including the surviving exponent rails. T=1081080=8*27*5*7*11*13. The lower bounds displayed are rounded DOWN to six decimals, upper density is exact head count/T. Min guards are counted after exact containment cancellation.

|k|a|L|S|min guards|head survivor count|lower density|
|-:|-:|-:|-:|-:|-:|-:|
|21181|756|1288|181749|191|184128|.097495|
|22699|1222|1288|93903|183|79512|.032029|
|24737|1111|1320|5586231|189|1038312|.358278|
|55459|162|644|272553|198|168168|.064173|
|55459|1450|1932|817659|196|504504|.192520|
|67607|19|184|831|225|62400|.027210|
|67607|803|1304|7827|237|62400|.025657|

Every one has a strictly positive joint lower bound, unlike a generic progression without a fixed small-prime kill. The relative density per original exponent is obtained by dividing by L. There is genuine scope to optimize that quantity jointly with S rather than S alone.

## A free refinement of three clocks

A head may force every surviving t into ONE residue modulo K|T, not simply reject a fraction. Replacing the original progression by a+Lr mod LK discards NO possible prime. In particular the following three exact forced residues and upgraded S were verified using primes <=10000 and prime powers <=10^7:
- k=21181: t=2 mod3 forced on (756,1288,181749). New (a,L,S)=(3332,3864,545247).
- k=22699: t=3 mod9 forced on (1222,1288,93903). New (a,L,S)=(5086,11592,281709).
- k=55459: t=2 mod3 forced on (162,644,272553). New (a,L,S)=(1450,1932,817659).

Each gains a factor three in certified N+1 order input with **zero loss of possible prime witnesses**. The third was an independently found alternative seed: the two rails in that pair are not genuinely competing alternatives, since the smaller L leaves exactly two thirds already proven composite. For 67607 the two choices are not merged by this test. Their finite-bank lower densities per original exponent are respectively greater than .000147883629 and .000019675702, so the larger S alone does not characterize candidate throughput. These are rigorous lower bounds, not exact full density estimates.

## Exact replay (JavaScript, BigInt rational arithmetic)

```js
const seeds=[[21181,756,1288,181749],[22699,1222,1288,93903],
 [24737,1111,1320,5586231],[55459,162,644,272553],
 [55459,1450,1932,817659],[67607,19,184,831],[67607,803,1304,7827]];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const primes=[];for(let p=3;p<=10000;p+=2)
 if(primes.every(q=>q*q>p||p%q))primes.push(p);
const T=1081080, G=(a,b)=>b?G(b,a%b):a;
const pow=(a,e,m)=>{let r=1n;while(e){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r};
for(const [k,a,L,S] of seeds){
 if(pow(2n,BigInt(L),BigInt(S))!==1n||
 (BigInt(k)*pow(2n,BigInt(a-1),BigInt(S))+1n)%BigInt(S)!==0n)throw Error("clock");
 let rows=[];
 for(const p of primes){
  if(k%p===0)continue;let j=0,x=1,r=-1;
  do{if((k*x+1)%p===0)r=j;x=2*x%p;j++}while(x!==1);
  if(r<0)continue;
  let h=gcd(j,L);if((r-a)%h)continue;
  let m=j/h,b=0;
  for(;b<m;b++)if((a+L*b-r)%j===0)break;
  if(b===m)throw Error("CRT");
  rows.push([m,b,p]);
 }
 rows.sort((a,b)=>a[0]-b[0]);let min=[];
 for(const z of rows)if(!min.some(w=>z[0]%w[0]===0&&z[1]%w[0]===w[1]))min.push(z);
 const ok=new Uint8Array(T).fill(1);
 for(const [m,r] of min)if(T%m===0)for(let j=r;j<T;j+=m)ok[j]=0;
 const count=ok.reduce((a,b)=>a+b,0),hist=new Map();let num=0n,den=1n;
 for(const [m,r] of min)if(T%m!==0){
  let d=gcd(m,T);
  if(!hist.has(d)){let h=Array(d).fill(0);for(let j=0;j<T;j++)if(ok[j])h[j%d]++;hist.set(d,h)}
  let A=BigInt(hist.get(d)[r%d]*d),B=BigInt(m);
  num=num*B+A*den;den*=B;let q=G(num,den);num/=q;den/=q;
 }
 let low=BigInt(count)*den-num,div=den*BigInt(T);
 if(low<=0n)throw Error("nonpositive bound");
 console.log(k,a,L,S,min.length,count,String(low*1000000n/div));
 for(const d of [3,9]){
  let mask=new Set();for(let j=0;j<T;j++)if(ok[j])mask.add(j%d);
  if(mask.size===1)console.log("forced",d,[...mask][0]);
 }
}
for(const [k,a,L,S] of [[21181,3332,3864,545247],[22699,5086,11592,281709],[55459,1450,1932,817659]]){
 let s=1n;
 for(const p of primes)for(let q=BigInt(p);q<=10000000n;q*=BigInt(p)){
  if(pow(2n,BigInt(L),q)!==1n||(BigInt(k)*pow(2n,BigInt(a-1),q)+1n)%q!==0n)break;
  s*=BigInt(p);
 }
 if(s!==BigInt(S))throw Error("refined order");
}
```

Three archive mechanisms: [compressed covering and alignment cost](https://github.com/eliottcassidy2000/math/commit/a955ece1c53da3e3d79487d8e633dffd730d1104), [head-conditioned Fermat shift sieve](https://github.com/eliottcassidy2000/math/commit/b2aeda1bb34faae77bcbe0b349c856a4fcf50389) (the same gcd histogram, but here deterministic guard phases), [middle-cover high-order inclusion-exclusion](https://github.com/eliottcassidy2000/math/commit/fe3e53314a8193baeb04d5e48d3231eefab2f124) (warning against treating unmarked coverage as independent). The present positive lower bound only certifies finite prime-bank survival; no positive prime witness for any of the five candidates has been produced.