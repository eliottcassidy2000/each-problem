# Frozen inverse pressure through 49/100 with proved negative-descendant exclusions

The [terminal-aware negative prefix resolvent](https://github.com/eliottcassidy2000/each-problem/commit/a9150ebcd6a02cb05f7ea6d0c92ac4e733b0a71c) bounds the entire early-segment continuation rather than separate worst-case terminal and outgoing rows. Two further refinements give a bigger exactly frozen interval.

**Theorem.** For the normalized odd-unit inverse pressure Lambda(z), Lambda(z)=z for every 0<z<=49/100. The uniform near-fast path entropy is at most epsilon log(100/49). All estimates are on legal literal inverse histories, not a statement of pointwise Collatz convergence or of the transition endpoint.

## Refinements

Use the same injective mandatory/early segment decoder. A mandatory singleton occurs only when the e=1 continuation is unavailable. If its current 3-adic unit is class1 mod3, legal exponents are even and only two of the three classes modulo6 remain; total weight at most (z+z³)/(1-z^6). If class2, e=1 is excluded entirely and remaining odd classes have total at most (z²+z⁴)/(1-z^6), smaller for 0<z<1. An early singleton with e=1 available but a defect taken costs at most (z²+z^6)/(1-z^6) (allow e=3 and all subsequent repeats of the e=1 class). These bounds depend on the decoder's actual state, not the pooled union of codes.

For long early segments, use h(m)=(m-1)^(1/4) V_{m mod243}/10^6. Each actual negative shadow after the first defect belongs to the negative basin of -1: its deterministic forward map on positive magnitude m is (3m-1)/2^e with maximal division by two. The same fact proved m>=11 in the earlier theorem. In each unit residue mod729, find the minimum admissible lower-envelope representative as follows. From the least odd m>=11 in that class, exclude a candidate only when a literal deterministic negative forward replay reaches a repeated magnitude without first reaching one. Unknowns are retained. All subsequent real magnitudes in that class are no smaller than the first retained representative. In this verification 1056 distinct smaller representatives are proved excluded, largest 22633. This is not an assumption of negative Collatz convergence.

On these 486 lift minima impose the same inhomogeneous potential inequality
```
h(m) >= F(m) + sum_{e legal} z^(e-1) h((2^e m+1)/3),
F(m)= [(1+z²)/(1-z^6)] times (1 if m=1 mod3, z otherwise).
```
The outgoing ratio and terminal ratio decrease with m in a fixed lift class, so the lift minima suffice. The last initial-defect sum uses the exact first term ((2^e-2)/3)^(1/4) for e<=32, then a geometric upper bound for the remainder of the exponent class. The same first-term/tail split is used for outgoing rows. All higher e classes are bounded by the full geometric class expression; there is no discarded tail.

The exact verifier below gives largest row ratio <0.999596, first-defect mass <0.120584, and total flagged segment bound <0.994267. Hence the decoded concatenations have bounded total weight, proving the theorem.

## Standalone exact certificate

All roots are outward-rounded at integer scale 10^9 by fourth-power comparisons. For exponents >32 we use only a geometric bound, so the initial floating guesses for exact fourth roots remain small enough for practical adjustment. All conclusions come from exact integer comparisons. The vector is in increasing unit residue order 1,...,242 omitting multiples of three.

```js
const M=243,N=729,P=486,p=49n,q=100n,H=1000000000n,S=1000000n;
const V=[3396680,329597,603208,1312343,2185303,706943,2242592,655828,450218,661141,1300369,950348,1004432,271077,756521,550529,1265071,588717,1189535,412910,521227,1025540,1601589,594171,2078919,637192,595092,1777161,1422401,947238,1125467,269881,556051,556927,921738,1121073,2108462,350090,561396,1209334,3156269,689160,1915497,426596,536513,1793285,1060478,1248116,1119005,477794,1125830,739008,1719263,601938,3090143,284063,663202,1033788,1750563,636905,3168387,491027,528874,861519,1224691,803165,966877,452849,845913,508744,1955095,656390,1360365,264835,669465,874859,1674792,590573,1812801,524184,556373,2002645,1294575,1200762,1149492,256785,798703,563858,1087980,731805,3134433,381202,435077,1225636,2002275,593669,1569263,299740,752708,1226794,1167843,1762868,1133539,376651,816035,602057,1122988,839672,1618283,264037,551340,1815529,1489606,615039,1795899,401193,542571,779728,1103403,855807,915597,308782,831969,555526,1493556,589614,1411364,268065,654283,855440,1409351,551735,1411381,415233,599730,917955,1688531,853369,916573,262943,770425,536042,1215918,831859,1976677,316707,551467,804923,2191054,881599,1332667,381433,609046,1171371,923882,1249184,1278201,389264,875365,743272,1232443,750212].map(BigInt);
const ids=Array(N).fill(-1),rs=[];for(let i=1;i<M;i++)if(i%3){ids[i]=rs.length;rs.push(i)}
const pow=(n,k)=>n**BigInt(k),ceil=(a,b)=>(a+b-1n)/b;
function rootRound(n,d,up){
 let w=BigInt(Math.floor(Number(H)*(Number(n)/Number(d))**.25));
 const lhs=H**4n*n,rhs=d;
 while(w**4n*rhs>lhs)w--;
 while((w+1n)**4n*rhs<=lhs)w++;
 return up&&w**4n*rhs<lhs?w+1n:w;
}
const A=rootRound(2n,1n,true),U=p*A,W=q*H,DEN=pow(W,P)-pow(U,P);
const UPOW=[1n],WPOW=[1n],PPOW=[1n],QPOW=[1n];
for(let i=1;i<=2*P+1;i++){UPOW.push(UPOW[i-1]*U);WPOW.push(WPOW[i-1]*W);PPOW.push(PPOW[i-1]*p);QPOW.push(QPOW[i-1]*q)}
function tail(C,e){return ceil(H*C*A*UPOW[e-1+P],H*H*WPOW[e-1]*DEN)}
function full(C,e){return ceil(H*C*A*UPOW[e-1]*WPOW[P],H*H*WPOW[e-1]*DEN)}
function isOther(m){
 let x=BigInt(m),seen=new Set;
 for(let i=0;i<1000;i++){
  if(x===1n)return false;
  if(seen.has(x))return true;
  seen.add(x);x=3n*x-1n;while(x%2n===0n)x/=2n;
  if(x.toString(2).length>500)return false;
 }
 return false;
}
let ex=0,maxExcluded=0,max=0;
for(let i=0;i<rs.length;i++)for(let l=0;l<3;l++){
 const a=rs[i]+l*M;let m=a;if(m%2===0)m+=N;while(m<11)m+=2*N;
 while(isOther(m)){ex++;maxExcluded=Math.max(maxExcluded,m);m+=2*N}
 let x=m%N;
 const C=rootRound(BigInt(m),3n*BigInt(m-1),true);
 const down=rootRound(BigInt(m-1),1n,false);
 const tarNum=(q*q+p*p)*pow(q,4)*(m%3===1?1n:p);
 const tarDen=(pow(q,6)-pow(p,6))*(m%3===1?1n:q);
 let sum=ceil(H*H*tarNum,down*tarDen)*S;
 for(let e=1;e<=P;e++){
  x=x*2%N;
  if(x%3===2&&(x+1)%9!==0){
   const j=(x+1)/3%M;
   let coef;
   if(e<=32){
    const re=rootRound(pow(2n,e)*BigInt(m)-2n,3n*BigInt(m-1),true);
    coef=ceil(re*PPOW[e-1],QPOW[e-1])+tail(C,e);
   }else coef=full(C,e);
   sum+=coef*V[ids[j]];
  }
 }
 if(sum>H*V[i])throw Error("negative envelope");
 max=Math.max(max,Number(sum)/Number(H*V[i]));
}
if(ex!==1056||maxExcluded!==22633)throw Error("lower envelope replay");
const C0=rootRound(1n,3n,true);
let x=2,first=0n;
for(let e=2;e<=P+1;e++){
 x=2*x%N;
 if(x%3===2&&(x+1)%9!==0){
  const j=(x+1)/3%M;
  let coef;
  if(e<=32){
   const re=rootRound(pow(2n,e)-2n,3n,true);
   coef=ceil(re*PPOW[e-1],QPOW[e-1])+tail(C0,e);
  }else coef=full(C0,e);
  first+=coef*V[ids[j]];
 }
}
const bden=pow(q,6)-pow(p,6);
const bnum=p*pow(q,5)+p*p*pow(q,4)+pow(p,3)*pow(q,3)+pow(p,6);
const common=H*S*bden,total=first*bden+bnum*H*S;
if(total>=common)throw Error("segment sum");
console.log(ex,maxExcluded,max,Number(first)/Number(H*S),Number(total)/Number(common));
```

The proof concerns all positive roots through uniform unit residues and uses actual negative paths only as shadows to price early defects. The finite cycle exclusions in the negative map are individual verified deterministic obstructions, and all unknown trajectories are deliberately retained. This makes the larger residue bank a genuine lower envelope for the basin, not a censored empirical fit.

The code leaves about 0.00573 slack at z=0.49. A sharper first-return segmentation or a deeper residue bank could potentially extend beyond this value, but no claim to 1/2 or the global critical radius follows.
