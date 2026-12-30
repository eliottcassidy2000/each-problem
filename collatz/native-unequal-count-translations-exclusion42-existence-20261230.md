# Native unequal-count translations: no compatible pair through total length42; explicit longer existence

30 December 2026. Extension of [Shannon's shortest native translation](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72), [Euclid's equal-count census](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a), and the [independent equal-count depth15 theorem](https://github.com/eliottcassidy2000/each-problem/commit/6b9736cfa108881da9f51ba36c9b436f4053f514). This is about actual legal native inverse words R(x)=4x+1, f(x)=(8x−5)/9 guarded at x≡13 mod18, g(x)=(2048x−2363)/2187 guarded at x≡4357 mod4374.

**Result.** No unequal-count same-slope same-domain pair exists with combined chart length at most42. Nevertheless actual unequal-count pairs do exist, as demonstrated constructively in §3. No assertion of the shortest such pair above42 is made.

## 1. Exact count-vector parametrization and residue-trie pruning

The slope for counts (u,v,w) is 2^(2u+3v+11w)/3^(2v+7w). Equal slopes require the two count differences to be an integer multiple of (1,14,−4), because both prime exponents must agree. Up to swapping words, write the positive multiple k≥1 and common counts (u,v,w) after canceling shared multiplicities. The two count shapes are then

    A=(u+k,v+14k,w),    B=(u,v,w+4k).

If s=u+v+w, combined length is 19k+2s. Thus all unequal-count pairs through42 are covered by k=1,s=0,...,11 and k=2,s=0,1,2; k≥3 already needs ≥57.

For fixed shapes generate every B word by exact affine progression states (r,M,x,L) as in the previous census. A's final M equals B's final M by equal slope. Each A prefix has one domain residue r modulo M_prefix=2·3^D where D is that prefix's cumulative denominator exponent. The final domain of every extension is a refinement of that cylinder. If no B final root residue projects to r modulo M_prefix, prune the entire A subtree. This is exact, not a probabilistic trie: prefix incompatibility cannot be cured by later charts.

For any pruned subtree with remaining letter counts (a,b,c), count all represented suffix words by the multinomial (a+b+c)!/(a!b!c!). For every shape, the sum of pruned words and visited complete A words must equal its exact full multinomial, and the B word count must also equal its full multinomial. Thus one can verify completeness even when billions of logical A words are pruned.

## 2. Exact finite census

For k=1 the full direct BigInt permutation comparison was independently completed through s=6 (combined lengths19..31), all zero compatible pairs. The exact trie reproduced those results and extended through s=11.

|k|s|combined length|logical A words|B words|visited A prefix nodes|compatible pairs|
|---:|---:|---:|---:|---:|---:|---:|
|1|0|19|15|1|4|0|
|1|1|21|376|11|22|0|
|1|2|23|5185|73|84|0|
|1|3|25|52089|379|283|0|
|1|4|27|425923|1697|899|0|
|1|5|29|3003749|6883|2774|0|
|1|6|31|18916747|26025|8453|0|
|1|7|33|108838631|93435|25568|0|
|1|8|35|581297883|322545|77007|0|
|1|9|37|2915971327|1080275|231420|0|
|1|10|39|13862061135|3533689|694781|0|
|1|11|41|62892988821|11346539|2085059|0|
|2|0|38|435|1|6|0|
|2|1|40|18445|19|34|0|
|2|2|42|415896|201|133|0|

In every row no complete A word survived the prefix filter; all logical A words were accounted for as pruned. These rows cover every possible count difference and length at most42. They do **not** certify length43 or above: the next k=1 batch was not completed.

Exact standalone replay, including shape-multiplicity checks:
```js
function run(s,k=1){
const max=15*k+s,pow2=Array.from({length:11*max+2},(_,i)=>1n<<BigInt(i)),pow3=Array.from({length:7*max+1},(_,i)=>3n**BigInt(i));let inv9=[1n],inv2187=[1n];for(let i=1;i<pow2.length;i++){inv9.push(inv9.at(-1)*5n%9n);inv2187.push(inv2187.at(-1)*1094n%2187n)}const mod=(a,m)=>(a%m+m)%m;
let factorial=[1n];for(let i=1;i<=max;i++)factorial.push(factorial[i-1]*BigInt(i));const multi=(a,b,c)=>factorial[a+b+c]/factorial[a]/factorial[b]/factorial[c];
function gen(u,v,w,cb,guard=null){let pruned=0n,visited=0n;
function dfs(a,b,c,r,m,x,E,D,word){visited++;if(guard&&!guard(D,r)){pruned+=multi(a,b,c);return}
if(a+b+c===0){cb(r,m,x,pow2[E+1],word);return}
if(a)dfs(a-1,b,c,r,m,4n*x+1n,E+2,D,word+"R");
if(b){let t=mod((13n-x)/2n*inv9[E],9n);dfs(a,b-1,c,r+m*t,m*9n,(8n*(x+pow2[E+1]*t)-5n)/9n,E+3,D+2,word+"f")}
if(c){let t=mod((4357n-x)/2n*inv2187[E],2187n);dfs(a,b,c-1,r+m*t,m*2187n,(2048n*(x+pow2[E+1]*t)-2363n)/2187n,E+11,D+7,word+"g")}}
dfs(u,v,w,1n,2n,1n,0,0,"");return{pruned,visited}}
let totalA=0n,totalB=0n,testA=0n,prunedA=0n,nodesA=0n,pairs=0;
for(let u=0;u<=s;u++)for(let v=0;v<=s-u;v++){let w=s-u-v,bank=new Map(),aN=0n,bN=0n;
gen(u,v,w+4*k,(r,m,x,L,word)=>{bN++;bank.set(r,(bank.get(r)||0)+1)});
let levels=new Map();function guard(D,r){let S=levels.get(D);if(!S){S=new Set();let m=2n*pow3[D];for(let t of bank.keys())S.add(t%m);levels.set(D,S)}return S.has(r)}
let q=gen(u+k,v+14*k,w,(r,m,x,L,word)=>{aN++;if(!bank.has(r))throw Error("guard leaf");pairs+=bank.get(r)},guard);
let wantA=multi(u+k,v+14*k,w),wantB=multi(u,v,w+4*k);if(aN+q.pruned!==wantA||bN!==wantB)throw Error("prune count");
totalA+=wantA;totalB+=wantB;testA+=aN;prunedA+=q.pruned;nodesA+=q.visited}
return{s,k,chartLength:19*k+2*s,totalA:String(totalA),totalB:String(totalB),testA:String(testA),prunedA:String(prunedA),nodesA:String(nodesA),pairs}}

for(let k=1;k<=2;k++)for(let s=0;s<=(k===1?11:2);s++){
 let r=run(s,k);if(r.pairs||r.testA!=="0"||r.totalA!==r.prunedA)throw Error("census");
 console.log(r);
}
```
All stated rows ran to completion. The pruning markedly reduces the logical long-word census, e.g. 62.89 billion A words at combined41 are certified by 2.09 million visited A nodes.

## 3. Constructive unequal-count existence using the ternary inverse clock

Set A=f^14 R and B=g^4 (chronological notation). Both have slope 2^44/3^28 but their count triples differ by (1,14,−4). The exact root residues are

    rA=45753584909917,
    rB=45753584909905,
    M=2·3^28=45753584909922.

The affine chart R has 3-adic unit-clock action z=3x+1→4z. By LTE 4 generates the group of units congruent to1 mod3 in Z/(3^29), of order3^28. Hence there is a unique j∈[0,3^28) with

    4^j(3rA+1) ≡3rB+1 mod3^29.

Exact base-three digit lifting gives j=537558254853, as replayed below. Thus the chronological words

    A R^j      and      R^j B

are legal on exactly the same positive odd root progression x=rA+Mt (t≥0), with identical slopes but different counts. Their combined chart length is 19+2j=1075116509725. This is a very long explicit existence example, not a claimed shortest pair.

To prove a nonzero gap without expanding 4^j, use the z=3x+1 chart. R(z)=4z, f(z)=(8z−14)/9, g(z)=(2048z−6950)/2187; both base-word intercepts bA,bB are strictly negative. Since A ends with f then R, |bA|≥56/9. Since g has contraction 2048/2187<1, |bB|≤4·6950/2187<13. The intercepts after compensating R runs are 4^j bA and bB, which differ strictly for j≥1. The positive endpoint progressions thus differ by a nonzero constant. All chart applications are positive (starting positive and using their exact legal odd inverse domains). No giant integer expansion is necessary to prove the result.

Replay of the root residues and digit-lift certificate:
```js
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let b=m,x=0n,y=1n;while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}if(b!==1n)throw Error("inv");return mod(x,m)}
function pow(a,k,m){let z=1n;while(k){if(k&1n)z=z*a%m;a=a*a%m;k>>=1n}return z}
function state(w){let r=1n,M=2n,s=1n,L=2n;
 for(let ch of w){if(ch==="R"){s=4n*s+1n;L*=4n;continue}
 let [a,b,c,h]=ch==="f"?[8n,-5n,9n,13n]:[2048n,-2363n,2187n,4357n];
 let k=mod((h-s)/2n*inv(L/2n%c,c),c);r+=M*k;s=(a*(s+L*k)+b)/c;M*=c;L*=a;
 }return{r,M,s,L}}
const A=state("f".repeat(14)+"R"),B=state("gggg");
if(A.r!==45753584909917n||B.r!==45753584909905n||A.M!==45753584909922n||A.M!==B.M||A.L!==B.L)throw Error("domain");
let m=3n**29n,target=mod((3n*B.r+1n)*inv(3n*A.r+1n,m),m),j=0n,p=1n;
for(let k=1;k<=28;k++){
 let modk=3n**BigInt(k+1),ok=false;
 for(let t=0n;t<=2n;t++)if(pow(4n,j+t*p,modk)===target%modk){j+=t*p;ok=true;break}
 if(!ok)throw Error("lift");p*=3n;
}
if(j!==537558254853n||pow(4n,j,m)!==target)throw Error("clock");
console.log(String(j));
```

This certifies both a much larger finite exclusion range and the existence of unequal-count native translations at finite, but very large, length. The interval between the lower exclusion bound and this construction remains open; no unrestricted Collatz claim follows.
