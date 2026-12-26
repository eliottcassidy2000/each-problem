# No nontrivial equitable two-cell tournament flip cut at even n≥10

Together with the [odd-order obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e80417b8e815673ae751903e4cfa2605910f3a8a), this rules out two-cell equitable partitions of the tournament class flip walk at **every n≥10**. Rates count individual physical flips, including loops in each board's degree. Nothing is claimed here at 6,8,9.

## Spectator constraints

Let M=binom(n,2). Call a the positive crossing rate at a rotational (n−1)-board plus singleton. Thus a=(n−1)u. Call b the rate of the opposite color; both rates are <M, by the untouched-transitive-pair argument in the companion odd note. Both are positive because the cube is connected. The centered Boolean observer gives a+b even; its stationary proportions force (a+b)/gcd(a,b) to be a power of 2.

For any odd s<n, attach each s-vertex spectator after a fixed rotational m=n−s core. Each spectator's internal crossing count is congruent to the global rate of its color modulo m. If m>binom(s,2), a monochrome restriction forces that rate divisible by m, and a mixed restriction is equitable on the entire s-site flip quotient. At s=3 and 5 the only nonconstant equitable cuts, up to color exchange, have rates {1,3} and {3,5}, respectively. The exact 12-class replay for five sites is below. Even when m is small, the original modular condition still applies to the entire respective spectator matrix, rather than just the equitable cuts.

## Large even n

Assume n≥36. At s=3 or 5, a monochrome restriction cannot have rate a: each of n−3 and n−5 is coprime to n−1, and either resulting product exceeds M. Hence any monochrome restriction has rate b. They cannot both be monochrome, because n−3 and n−5 are coprime and their product exceeds M. At least one is mixed.

* If s=3 is mixed, 2u≡1 or 3 modulo n−3. An odd residue forces exactly one wrap, since 0<2u≤n and n is even. Residue 3 gives a=M, which is impossible; residue 1 gives a=(n−1)(n−2)/2. Its residue modulo n−5 is 6, so s=5 cannot be mixed. Therefore b=(n−5)t and its residue at n−3 is 3. This gives 2t≡n−6 modulo n−3. Only 2t=n−6 is possible: the next lift is odd and the lift after that exceeds 2M/(n−5). Thus b=(n−5)(n−6)/2. Take a rotational seven-site spectator: local crossing count lies in {0,7,14,21}, but a,b reduce to 15,1 modulo n−7, which exceeds 21.

* Otherwise s=5 is mixed and s=3 is monochrome, so b=(n−3)t. Now 4u≡3 or 5 modulo n−5. Again exactly one wrap is required (0<4u≤2n and an odd residue requires an odd number of wraps). If the a-residue is 3, a=(n−1)(n−2)/4 and the b-residue is 5. Solving 2t≡5 modulo n−5 gives b=n(n−3)/2. If the a-residue is 5, a=n(n−1)/4 and b=(n−2)(n−3)/2. In both calculations the small positive odd residue and the upper bound 2t≤2M/(n−3) force exactly one wrap. Now m=n−7≥29. The a-residue at the **full seven-site bank** is (m+15)/2 or (m+21)/2, respectively, greater than all 21 internal flips. Thus all seven-site spectators have the b-color. Their internal crossing counts must be zero, whereas b has residue 14 or 10, respectively. Contradiction.

## Finite replay for 10≤n≤34

Use the exact full three- and five-site matrices even at small core periods. At seven or more spectator sites use: (i) if both residues exceed the internal edge count the bank fails; if exactly one does, the other color must be monochrome, hence have residue zero; (ii) the rotational spectator has internal crossings divisible by its order; (iii) the transitive spectator has all adjacent flips as loops. The two positive rates left by each test are forced by the same single color assignment, not separately chosen at each edge. There are no rate pairs surviving at any even order 10 through 34.

```javascript
function chart(n){
const ints=[...Array(n).keys()], perm=a=>a.length<=1?[a]:a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p]));
const E=ints.flatMap(i=>ints.filter(j=>j>i).map(j=>[i,j])),P=perm(ints);
const lut=P.map(s=>E.map(([i,j])=>{let a=s[i],b=s[j];return [E.findIndex(([v,w])=>v===Math.min(a,b)&&w===Math.max(a,b)),a>b?1:0]}));
const can=m=>Math.min(...lut.map(L=>L.reduce((a,[k,v],j)=>a+(((m>>k&1)^v)<<j),0)));
const id=Array.from({length:2**E.length},(_,m)=>can(m)), keys=[...new Set(id)].sort((a,b)=>a-b);
return keys.map(m=>{let a=keys.map(()=>0);for(let k=0;k<E.length;k++)a[keys.indexOf(id[m^(1<<k)])]++;return a;});
}
const cuts=T=>Array.from({length:2**T.length},(_,h)=>T.map((r,i)=>
  [h>>i&1,r.reduce((a,x,j)=>a+(((h>>i&1)!==(h>>j&1))?x:0),0)]));
const C3=cuts(chart(3)),C5=cuts(chart(5));
const mixed=C5.filter(row=>{
  let u=new Set(),v=new Set();
  for(const [s,r] of row)(s?u:v).add(r);
  return u.size===1&&v.size===1;
});
if(mixed.length!==2 || mixed.some(row=>{
  let s=[...new Set(row.map(x=>x[1]))].sort();
  return String(s)!=="3,5";
}))throw Error("order five");
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=10;n<36;n+=2){
 const M=n*(n-1)/2;
 for(let a=n-1;a<M;a+=n-1)for(let b=1;b<M;b++){
   const x=(a+b)/gcd(a,b);if((a+b)%2 || (x&(x-1)))continue;
   if(![[C3,n-3],[C5,n-5]].every(([C,m])=>
       C.some(row=>row.every(([k,r])=>r%m===(k?a:b)%m))))continue;
   let good=true;
   for(let s=7;s<n;s+=2){
     let m=n-s;if(m===1)continue;
     let rr=[a%m,b%m],max=s*(s-1)/2;
     if(rr.every(x=>x>max)||(rr.some(x=>x>max)&&rr.every(x=>x!==0)))good=false;
     if(!Array.from({length:(s+1)/2},(_,k)=>k*s%m).some(x=>rr.includes(x)))good=false;
     if(Math.min(...rr)>(s-1)*(s-2)/2)good=false;
   }
   if(good)throw Error("surviving rates "+[n,a,b]);
 }
}
```

Three archive parallels: [the top-character relation-height scout](https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33) separates distance from the actual arithmetic relation; [the blue/pronic tiling split](https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b) keeps odd and even symmetry carriers separate; [slack-preserving scale separation](https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075) illustrates why a size cutoff is proved separately from a finite remainder.
