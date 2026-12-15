# Minimum span can lose on prime occurrence in the mod-five tent

The [nine-shape atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/6e4afd08a0c3b3b325893eb0226d2e3d9147be1a/abstract-concepts/wheel-scale-lower-envelope-shape-basis.md) preserves the minimum admissible span, not the residue-occupancy vector of the fourteen prime offsets. The difference matters even when both templates are admissible.

Let H be the set of fourteen offsets, and let ν_p(H) be its number of distinct residues mod p. At equal cardinality, the ratio of the Hardy–Littlewood singular series for H and K is exactly the finite rational product of (p−ν_p(H))/(p−ν_p(K)) over prime divisors of nonzero pairwise differences in either pattern. Outside this set both cardinalities are fourteen, and all normalizing factors cancel. The factors and ratios below are unconditional; the asymptotic interpretation uses the [Hardy–Littlewood prime-tuples conjecture](https://terrytao.wordpress.com/2015/01/04/254a-supplement-4-probabilistic-models-and-heuristics-for-the-primes-optional/).

| Scale | Shorter span | Longer span | Singular series ratio shorter / longer |
|---:|---:|---:|---:|
| 1 | 202, word 808 or 940, baseline 3 | 374, word 87, baseline 12 | 0.1758848739 |
| 16016 | 1295294, word 812, baseline 3003 | 1305304, word 87, baseline 12012 | 9.7711156643 |
| 18018 | 1057056, word 155, baseline 6006 | 1087086, word 171, baseline 3003 | 0.7545978446 |

At the fifty exceptional scales in the [exact onset certificate](https://github.com/eliottcassidy2000/math/blob/dc03ba178e9d47ec3536d30e4a8c8116e87a067c/research/gilbreath-torsion-tent-sharp-scale-law-onset.md), compare every minimizing word against the eventual word at its own least allowed baseline. At 24 scales the span winner has strictly smaller singular series; at 26 it has strictly larger series; no ratio is one. Where the minimizers tie by reflection their marginal series are equal, but their joint obstructions with the eventual word need not be equal: at scale one the union with 808 covers mod 11, while the union with 940 does not.

At scale 16016 the two offset unions cover both mod 3 and mod 5. Neither tuple can occur with the same starting prime as the other, even if interior primes are allowed. For a start greater than 3 the mod-3 obstruction alone suffices. For start 3 each pattern has a positive offset divisible by 3; start 2 is impossible by the even positive offsets. For consecutive packets same-start incompatibility would be tautological; the point is the strictly stronger obstruction for unguarded prime tuples.

For a **fixed** packet, Hardy–Littlewood for its fourteen shifts and each fifteen-shift extension would give the same leading coefficient for consecutive occurrence: an intervening prime would be one of finitely many extensions of order at most X/log(X)^15, or finitely many exceptional starts if the extension is inadmissible. The argument is not uniform when the span grows with X. No positive occurrence or proof of Gilbreath follows. As one actual-prime check, an exhaustive sieve of all 3,001,133 odd primes below fifty million found no width-thirteen sharp tents of any scale. There are 84,374 tested packets passing the initial equal-half-gaps/nonzero-first-step filter.

## Replay

The forty-nine exceptions in the first period plus the single later exception are input from the onset certificate. The code reconstructs all wheel translations and exact ratios; the last extra check uses the [sharp span-margin witness](https://github.com/eliottcassidy2000/math/blob/e2022939fc1780144242c776f6e95f97a5eb44c4/research/gilbreath-mod-five-scale-law-exact-onset.md).

```js
const result=(()=>{
const P=[3,5,7,11,13], M=15015, inc=[0,1,2,3,4,5,5,4,3,2,1,0];
const a=Array.from({length:1024},(_,w)=>{
 let z=[0],j=0;for(const d of inc)z.push(z.at(-1)+(d?((w>>j++&1)?d:-d):0));
 const lo=Math.min(...z);z=z.map(x=>x-lo);
 const masks=P.map(p=>{
 let mask=0;for(let r=0;r<p;r++){let t=0,b=1;for(const x of z){t=(t+2*(r+x))%p;b|=1<<t;}if(b!==(1<<p)-1)mask|=1<<r;}return mask;});
 return {w,z,T:z.reduce((a,b)=>a+b,0),masks};});
function rules(s){return P.map(p=>s%p===0?[p,0]:[1,Array.from({length:p},(_,j)=>j).find(j=>j*s%p===1)]);}
function minM(x,rules,cap=M){let step=1;for(const [p] of rules)step*=p;
 for(let j=0;j<5;j++)if(rules[j][0]===1&&!x.masks[j])return Infinity;
 for(let m=step;m<=cap;m+=step)if(P.every((p,j)=>!rules[j][1]||((x.masks[j]>>(m*rules[j][1]%p))&1)))return m;
 return Infinity;}

function offs(w,s,m){let o=[0];for(const z of a[w].z)o.push(o.at(-1)+2*(m+s*z));return o;}
function h(o){const m=new Map();for(let j=1;j<o.length;j++)for(let i=0;i<j;i++){let n=o[j]-o[i];for(let p=2;p*p<=n;p+=(p===2?1:2))if(n%p===0){while(n%p===0)n/=p;m.set(p,0);}if(n>1)m.set(n,0);}for(const p of m.keys())m.set(p,new Set(o.map(n=>n%p)).size);return m;}
function rat(A,B){let X=1n,Y=1n;
function gcd(a,b){return b?gcd(b,a%b):a;}
for(const p of new Set([...A.keys(),...B.keys()])){X*=BigInt(p-(A.get(p)??14));Y*=BigInt(p-(B.get(p)??14));const d=gcd(X,Y);X/=d;Y/=d;}
return [String(X),String(Y),Number(X)/Number(Y)];}

const cases=[[1,202,374,[808,940]],[5,860,1090,[936]],[7,1316,2618,[83,215]],[9,582,606,[171]],[11,2222,4114,[808,940]],[13,2626,4862,[808,940]],[14,1666,2506,[211]],[18,1086,1134,[171]],[19,1522,1646,[812]],[21,1890,2142,[170,683]],[25,2290,2330,[812]],[33,2706,3366,[171]],[45,2910,3030,[171]],[55,9460,11990,[936]],[65,11180,14170,[936]],[77,11858,28798,[812]],[91,17108,34034,[83,215]],[99,6402,6666,[171]],[112,9058,9128,[812]],[117,7566,7878,[171]],[121,10054,15224,[812]],[143,28886,53482,[808,940]],[154,18326,27566,[211]],[182,21658,32578,[211]],[198,11946,12474,[171]],[209,16742,18106,[812]],[231,18942,23562,[171]],[234,14118,14742,[171]],[247,19786,21398,[812]],[273,24570,27846,[170,683]],[275,25190,25630,[812]],[325,29770,30290,[812]],[429,35178,43758,[171]],[495,32010,33330,[171]],[585,37830,39390,[171]],[715,122980,155870,[936]],[847,70378,76538,[812]],[1001,154154,374374,[812]],[1232,99638,100408,[812]],[1287,83226,86658,[171]],[1456,117754,118664,[812]],[1573,130702,197912,[812]],[2002,238238,358358,[211]],[2574,155298,162162,[171]],[2717,217646,235378,[812]],[3003,246246,306306,[171]],[3575,327470,333190,[812]],[6435,416130,433290,[171]],[11011,914914,994994,[812]],[16016,1295294,1305304,[812]]];
const results=cases.map(([s,S,B,ww])=>{const v=a[s%3?87:155],r=rules(s), V=offs(v.w,s,minM(v,r));
return [s,S,B,ww.map(w=>{const x=a[w],m=minM(x,r),U=offs(w,s,m),W=[...new Set([...U,...V])], R=rat(h(U),h(V));
return [w,m,R,[3,5,7,11,13,17,19,23].filter(p=>new Set(W.map(x=>x%p)).size===p),U,V];})];});
const V=offs(155,18018,6006), U=offs(171,18018,3003);
const lower=results.filter(x=>x[3].every(z=>BigInt(z[2][0])<BigInt(z[2][1]))).length;
const higher=results.filter(x=>x[3].every(z=>BigInt(z[2][0])>BigInt(z[2][1]))).length;
if(results.length!==50||lower!==24||higher!==26) throw Error("split");
return {lower,higher,margin:rat(h(V),h(U)),unit:results[0],last:results.at(-1)};
})();console.log(result);
```

```js
const scan=(()=>{
const N=50000000;
const b=new Uint8Array(N/2+1);for(let d=3;d*d<=N;d+=2)if(!b[d>>1])for(let n=d*d;n<=N;n+=2*d)b[n>>1]=1;
const mag=[0,1,2,3,4,5,5,4,3,2,1,0];
let A=[],prev=3,count=1,hits=[],nEq=0;for(let n=5;n<=N;n+=2)if(!b[n>>1]){
 count++;A.push((n-prev)/2);prev=n;
 if(A.length>=13){
  const k=A.length-13;if(A[k]===A[k+1]){const s=Math.abs(A[k+2]-A[k+1]);if(s){nEq++;
   if(mag.every((d,i)=>Math.abs(A[k+i]-A[k+i+1])===s*d))hits.push([n,s,A.slice(k)]);}}
 }
 if(A.length===26)A=A.slice(13);
}
return {N,count,nEq,hits};
})();
if(scan.count!==3001133||scan.nEq!==84374||scan.hits.length)throw Error(JSON.stringify(scan));
```
