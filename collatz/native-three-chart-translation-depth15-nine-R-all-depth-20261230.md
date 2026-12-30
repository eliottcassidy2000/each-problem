# Native three-chart translations: depth15 census, all-depth nine-R cores, sharp parity divisibility

30 December 2026. Independent extension of [the shortest legal heptagon translation](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72). Chronological inverse charts are R(x)=4x+1, f(x)=(8x−5)/9 guarded by x≡13 mod18, g(x)=(2048x−2363)/2187 guarded by x≡4357 mod4374. These preserve actual weak Collatz components. No universal component connectivity is asserted.

## Exact same-count census through depth15

For each fixed count triple (u,v,w), enumerate all its permutations, carrying the exact root and image progressions r+Mt→s+Lt. Start (1,2,1,2). R multiplies image step by4 and sends s→4s+1. For f,g use affine data (a,b,c,h)=(8,−5,9,13),(2048,−2363,2187,4357). If L=2^(E+1), solve the guard by t0=((h−s)/2)(2^E)^(-1) mod c with 0≤t0<c. Update r←r+Mt0, M←Mc, s←(a(s+Lt0)+b)/c, L←aL. All exact. Positivity holds for all sufficiently large progression parameters; displayed witnesses are positive throughout for t≥0. For fixed counts, M=2·3^(2v+7w) and L=2^(2u+3v+11w+1) are fixed. Group by canonical domain residue r, compare every distinct pair of words in each group, including multiplicities beyond two.

|depth per word|words|collision domains|colliding words|pairs|zero gaps|min positive gap|
|---:|---:|---:|---:|---:|---:|---:|
|10|59049|1|2|1|0|135926|
|11|177147|5|10|5|0|129318|
|12|531441|18|37|20|0|114982|
|13|1594323|60|125|70|0|102214|
|14|4782969|190|398|226|0|102214|
|15|14348907|590|1239|708|0|102214|

The d10 pair reproduces the source exactly. New minimum witnesses are:

|d|chronological first word|second word|root y|first start|second start|common endpoint step|
|---:|---|---|---|---:|---:|---:|
|11|f RR f RRRRRRR|R^9 f^2|67+162t|13817173|13946491|33554432|
|12|f RR f RRRR f RRR|R^9 f^3|1039+1458t|191238869|191353851|268435456|
|13|f RR f RRRR f R f RR|R^9 f^4|11245+13122t|1840255157|1840357371|2147483648|

Each endpoint is its start plus the common step times t. At d14 and d15 the same minimum appears in respectively3 and9 variants formed by prepending a common one- or two-letter chart word to the d13 pair. All words through15 were compared independently. **Scope:** equal-count equal-domain pairs only; no new exhaustive unequal-count claim at these larger combined lengths.

## Rigorous all-depth nine-R/f theorem

In the R/f-only subalphabet with fewer than nine R letters, no distinct same-count same-domain words exist. At exactly nine Rs and arbitrary f count, there are exactly four primitive comparison cores, each allowing a common f-prefix; the least possible gap in this entire count sector is 102214.

Strip a maximal common prefix from two distinct words of equal counts and equal domains. Its affine map sends its own 3-adic domain bijectively onto Z_3, so the remaining domains agree. The first difference must be R versus f. The f-starting word requires input y≡4 mod9. If the R-starting word begins with a Rs before its first f (which exists since counts agree), then LTE applied to R^a(y)−y=(4^a−1)(3y+1)/3 gives v_3(R^a(y)−y)=v_3(a). Therefore 9|a. At u=9 necessarily a=9, leaving no R in the common prefix and none after that initial run. The R-starting core is R^9 f^k, k≥1, and the other starts with f.

In shifted coordinate t=y+5, R sends t→4t−14 and f sends t→8t/9. Put D=4^9=262144, A=14(D−1)/3=1223334. The rational 3-adic reference T=A/D goes to zero under R^9. Therefore the domain of R^9 f^k is exactly t≡T mod9^k. Any competitor with nine Rs and k fs has the same domain iff legal at T in Z_3 (its domain is also one class mod9^k; actual odd lift is then unique). Starting at T and keeping fixed denominator D, its numerator is integer and the possible actions are R:n→4n−14D and f:n→8n/9 iff 9|n. Force first f; explore all subsequent legal f and all Rs within the remaining budget. There are exactly25 nodes, none with zero numerator (which would permit endless f). Precisely four words ever consume all nine Rs:

|k|competitor|final reference numerator n|gap −n/D|
|---:|---|---:|---:|
|1|f R^9|−35632185344|135926|
|2|f RR f R^7|−33899937792|129318|
|3|f RR f RRRR f RRR|−30141841408|114982|
|4|f RR f RRRR f R f RR|−26794786816|102214|

Every terminal branch has exhausted its R budget and admits no further legal f; the DFS checks this, without choosing a depth limit. Equal slope makes the physical gap independent of input, so evaluating difference at T obtains precisely −n/D. Common f-prefixes leave the gap unchanged. Direct additional shape enumeration for u=9,w=0,v=7,...,15 independently finds four collision domains, four pairs and minimum102214 in each. This is an all-depth theorem specifically for u=9,w=0, not for arbitrary R counts or mixed charts.

```js
const D=4n**9n,A=14n*(D-1n)/3n;
let nodes=0,leaves=[],zero=[];
function dfs(n,r,f,w){
 nodes++;
 if(n===0n){zero.push({r,f,w});return}
 if(r===9)leaves.push({f,w,n:String(n),gap:String(-n/D),rem:String(n%D)});
 if(r<9)dfs(4n*n-14n*D,r+1,f,w+"R");
 if(n%9n===0n)dfs(8n*n/9n,r,f+1,w+"f");
}
if(A%9n)throw Error("initial f");
dfs(8n*A/9n,0,1,"f");
if(nodes!==25||zero.length||leaves.length!==4||
 leaves.map(o=>o.gap).join()!=="135926,129318,114982,102214"||
 leaves.some(o=>o.rem!=="0"))throw Error("reference tree");
console.log(leaves);
```

## Modular obstruction, and why mixed gaps need not be divisible14

For affine letters A(x)=a_A x+b_A and B, each adjacent swap changes the intercept by B∘A−A∘B=(a_B−1)b_A−(a_A−1)b_B. The values for chronological R/f, R/g, f/g are respectively 14/9, 6950/2187, and −1668/19683=−556/6561. Suffix slopes are powers of2 divided by powers of3. Any two multiset permutations are connected by adjacent swaps. Therefore integral physical endpoint gaps are multiples of14 in R/f-only, 6950 in R/g-only, and556 in f/g-only. These are coprime to3 so dividing by a power of3 cannot remove the divisibility.

All observed gaps through d13, including mixed-g, are multiples14. Gcd at d10 is135926, at d11–13 is14; mixed-g gcd at d11 is135926 and at d12–13 is14. But the general three-chart guarantee is parity2, not14.

Modulo7, R and f both act as x↦4x+1, and g as x↦−x+1. Shift x−2: R/f become multiplication by4, and g becomes x↦−x+4. For same-count words, the mod7 difference is exactly four times the difference between sums over g occurrences of (−1)^(number of later g)·4^(number of later R/f). Equal counts do not force this interleaving condition.

Explicit counterexample: W1=f R^40 g and W2=R^6 g R^8 f R^26, both counts(40,1,1), length42. They have common root domain y=949+39366t, endpoint starts 954728943573239474316349423 and 955315675113800219837683029, common image step39614081257132168796771975168. Their gap586731540560745521333606 ≡4 mod14. Every t≥0 is a positive physical witness. Direct chart application independently verifies the two starts and steps:

```js
function apply(y,w){
 for(let ch of w){
  if(ch==="R")y=4n*y+1n;
  else if(ch==="f"){if(y%18n!==13n)throw Error("f guard");y=(8n*y-5n)/9n;}
  else {if(y%4374n!==4357n)throw Error("g guard");y=(2048n*y-2363n)/2187n;}
 }
 return y;
}
let a="f"+"R".repeat(40)+"g",b="R".repeat(6)+"g"+"R".repeat(8)+"f"+"R".repeat(26);
let x=apply(949n,a),y=apply(949n,b);
if(x!==954728943573239474316349423n||y!==955315675113800219837683029n||
 (y-x)%14n!==4n||
 apply(949n+39366n,a)-x!==39614081257132168796771975168n||
 apply(949n+39366n,b)-y!==39614081257132168796771975168n)throw Error("mixed witness");
```

No minimality at length42 is asserted. The two R/f gaps135926 and129318 have gcd14, and their gcd with this explicit mixed gap is2. Since all physical endpoint gaps are even, the universal divisibility ideal generated by all same-count same-domain gaps is exactly **2Z**; this is not evidence that gap2 itself occurs.

## Independent complete depth15 BigInt census replay

```js
function run(d){
 const pow2=Array.from({length:11*d+2},(_,i)=>1n<<BigInt(i)),pow3=Array.from({length:7*d+1},(_,i)=>3n**BigInt(i));
 let inv9=[1n],inv2187=[1n];for(let i=1;i<pow2.length;i++){inv9.push(inv9[i-1]*5n%9n);inv2187.push(inv2187[i-1]*1094n%2187n);}
 const mod=(a,m)=>(a%m+m)%m;
 let total=0,domainPairs=0,nonzeroPairs=0,zeroPairs=0,collisionDomains=0,collisionWords=0,min=null,witnesses=[],groups=0,shapeRows=[];
 for(let u=0;u<=d;u++)for(let v=0;v<=d-u;v++){let w=d-u-v,M=2n*pow3[2*v+7*w],L=pow2[2*u+3*v+11*w+1],bank=new Map(),cnt=0;
 function walk(a,b,c,r,m,s,E,codeWord){
 if(a+b+c===0){cnt++;let t=bank.get(r);if(!t)bank.set(r,[[s,codeWord]]);else t.push([s,codeWord]);return}
 if(a)walk(a-1,b,c,r,m,4n*s+1n,E+2,codeWord+"R");
 if(b){let k=mod((13n-s)/2n*inv9[E],9n);walk(a,b-1,c,r+m*k,m*9n,(8n*(s+pow2[E+1]*k)-5n)/9n,E+3,codeWord+"f")}
 if(c){let k=mod((4357n-s)/2n*inv2187[E],2187n);walk(a,b,c-1,r+m*k,m*2187n,(2048n*(s+pow2[E+1]*k)-2363n)/2187n,E+11,codeWord+"g")}
 }
 walk(u,v,w,1n,2n,1n,0,"");total+=cnt;groups++;
 let cd=0,cp=0,cw=0;
 for(let [r,arr] of bank){if(arr.length<2)continue;collisionDomains++;collisionWords+=arr.length;domainPairs+=arr.length*(arr.length-1)/2;cd++;cp+=arr.length*(arr.length-1)/2;cw+=arr.length;arr.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){let gap=arr[j][0]-arr[i][0];if(!gap){zeroPairs++;continue}nonzeroPairs++;if(min===null||gap<min){min=gap;witnesses=[]}
 if(gap===min)witnesses.push({u,v,w,r:String(r),M:String(M),L:String(L),s1:String(arr[i][0]),word1:arr[i][1],s2:String(arr[j][0]),word2:arr[j][1],gap:String(gap)})}
 }
 if(cd)shapeRows.push({u,v,w,cnt,cd,cp,cw});
 }
 if(total!==3**d)throw Error("word count");
 return {d,total,groups,collisionDomains,collisionWords,domainPairs,nonzeroPairs,zeroPairs,min:min===null?null:String(min),witnesses,shapeRows}
}
let ans=[];
for(let d=10;d<=15;d++)ans.push(run(d));
const want=[[10,59049,1,2,1,"135926"],[11,177147,5,10,5,"129318"],
 [12,531441,18,37,20,"114982"],[13,1594323,60,125,70,"102214"],
 [14,4782969,190,398,226,"102214"],[15,14348907,590,1239,708,"102214"]];
if(JSON.stringify(ans.map(r=>[r.d,r.total,r.collisionDomains,r.collisionWords,r.domainPairs,r.min]))!==JSON.stringify(want)
 ||ans.some(r=>r.zeroPairs))throw Error("census");
for(let r of ans)console.log(r.d,r.min,r.witnesses);
```

Full replay passed through depth15, with explicit BigInt progression arithmetic. The remaining questions are the global minimum positive gap with arbitrary R counts and mixed f/g, and larger unequal-count collisions. No global Collatz claim follows.
