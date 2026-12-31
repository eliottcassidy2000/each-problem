# Transfer 1385 (opus S199): corrected marked GS average and two asymptotic Burnside corrections

Historical source: [opus S199, 2026-03-23](https://github.com/eliottcassidy2000/math/commit/869e09776e381f9b20e9105558a556dd0e158a46). The archive's growing GS/SC ratio is a real marked-fiber effect, not a connectivity argument. Its even-order fixed-anti-map count used floor((n−1)/2) antipodal edges, but at n=2m there are m. Write δ=n−2m.

For the fixed reversing involution chart, internal pair signs and two bits per interpair edge, plus root bits for δ=1, give 2^(m²+δm) boards. Ordinary self-converse classes correspond to pair-labeled winner tournament, symmetric cross graph and optional root colors, modulo permutations of the m pair labels (using the actual marked anti-involution conjugacy as in [transfer 1348](https://github.com/eliottcassidy2000/each-problem/commit/73ab8eb8d008aa4cc259be19643cd62ec71a50e7)). Therefore with W=2^(m²−m+δm)/m! the exact weighted Burnside formula is SC/W=Σ over odd-cycle permutations σ of 2^(-2L(σ)−δ(m−c(σ))), where L is the loss of unordered pair orbit count from binom(m,2) and c is the vertex orbit count. Even cycle types fix no winner tournament. This yields the new asymptotic through the next support rung:

SC/W =
1 + 2 binom(m,3) 2^(-4m+8−2δ)
+ 24 binom(m,5) 2^(-8m+24−4δ)
+ 40 binom(m,6) 2^(-8m+28−4δ)
+ O(m^9 2^(-9m)).

A 3-cycle has pair loss 2(m−3)+2=2m−4; a 5-cycle loss 4(m−5)+8=4m−12; two disjoint 3-cycles have loss 4(m−6)+4+6=4m−14. Their permutation multiplicities are respectively 2C(m,3),24C(m,5),40C(m,6); no other supports 1..6 occur. For support k of any odd-cycle nonidentity permutation, all moved unordered pair orbits have size ≥3 (no fixed unordered edge can meet the support, since an edge fixed setwise with both vertices moved would be a transposition). Thus L≥(2/3)k(m−(k+1)/2), and 2L≥(4/3)k(m−(k+1)/2). Supports 7..9 have at least 9m loss for sufficiently large m, contributing O(m^9 2^-9m). For 10≤k≤m/2 the loss is ≥k(m−2/3); sum m^k2^{-k(m−2/3)} is O(m^10 2^-10m). For k>m/2 the loss is Ω(m²); m! permutations cannot change that scale. This proves the error uniformly in δ.

Consequently GS/SC=2^m m!/(1+the three displayed corrections+error). The first and second corrections are now explicit, and the source's even marked count is smaller by factor two. For example order 8 has 2^16 fixed-anti boards, not 2^15. This is the average number of representatives of an unlabelled class in one fixed involution chart, NOT the average degree of the simple SC flip graph. The previous transfer 1383 proves sealed internal cubes and fragmentation for large orders of BOTH parities despite the rapidly increasing average. No periodic backbone assertion follows.

Exact check via the cycle-type formula (all integers; δ=0,1):
```js
function fact(n){let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function parts(n,p=1){if(!n)return [[]];let out=[];for(let j=p;j<=n;j+=2)for(let tail of parts(n-j,j))out.push([j,...tail]);return out}
for(let m=3;m<=22;m++)for(let delta=0;delta<=1;delta++){
 let total=0n,terms=new Map;
 for(let ct of parts(m)){
  let E=ct.reduce((s,c)=>s+(c-1)/2,0);for(let i=0;i<ct.length;i++)for(let j=0;j<i;j++)E+=gcd(ct[i],ct[j]);
  let den=1n,seen=new Map;for(let c of ct){den*=BigInt(c);seen.set(c,(seen.get(c)||0)+1)}
  for(let q of seen.values())den*=fact(q);
  let count=fact(m)/den,k=m-(seen.get(1)||0),weight=count*2n**BigInt(2*E+delta*ct.length);
  total+=weight;terms.set(k,(terms.get(k)||0n)+weight);
 }
 const C=(n,k)=>n<k?0n:fact(n)/fact(k)/fact(n-k);
 let exponent=m*(m-1)+delta*m;
 for(let [k,c,l] of [[3,2n*C(m,3),4*m-8+2*delta],[5,24n*C(m,5),8*m-24+4*delta],[6,40n*C(m,6),8*m-28+4*delta]])if(c&&terms.get(k)!==c*2n**BigInt(exponent-l))throw Error("rung");
 if(total%fact(m))throw Error("integrality");
}
```
