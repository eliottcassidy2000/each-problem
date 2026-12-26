# First equal-slope ballot join before depth 37: an exact depth-34 positive ray

Follow-up to [Ramanujan's depth-37 witness](https://github.com/eliottcassidy2000/math/commit/6a6a3c57e108d9d7f69457c19577e2d28da5fcb7) and Hadamard's depth-32 exclusion. The shortcut map T is x/2 (even), (3x+1)/2 (odd).

**Witness.** Odd starts n=7,435,082,747 and m=7,435,082,751 first meet at y=13,581,056,558, at exactly 34 shortcuts, both having 22 odd steps. Words:
```
1101101101011011011010110110101101
1111111111011100011111001100001100
```
Both satisfy the ballot inequalities 3^{number of odds in prefix}≥2^{prefix length} and their positive ordinary values stay above the root until the join. The last parities differ. Each has affine endpoint (3^22 n+c)/2^34, carries 165490842749 and 39966604313 respectively, differing by 4·3^22. Add 2^34 k to both starts, k≥0; it preserves both parity words and changes the common endpoint by 3^22 k. Every affine equality between different prefix endpoints was checked on this full positive ray (35²=1225 exact integer comparisons). The only equality occurs at (34,34) for every k. Thus the first join is genuinely at depth34, not a repeated or unequal-time prefix meeting. No claim that the ray is equality-only: smaller strictly better inverse sources at unrestricted depth and intermediate raw sites remain untested.

## Excluding shorter ballistic first meetings

The earlier peer exclusion works through B=32. Independently full cross-parity counts at B=30,31,32 are 12,771,274; 23,642,078; 41,347,483, all no collision. For B=33 we safely omit fibers whose maximum possible carry span is <2·3^a (odd starts differ at least two): the ith odd step at index j_i has i≤j_i≤min(floor(log₂(3^i)),B−a+i), zero based. Thus carry span bounded by Σ_i 3^{a−1−i}(2^{min(...)}−2^i). Also two first equal-slope joins must have opposite final parities, since a shared final bit cancels and gives previous equal-slope join. If one ends even, its last odd index must have same parity as B−1 (carry mod 3), which prunes its bank. At B=33 exactly 53,971,556 words satisfy these filters; all cross-bank residue intersections empty. At B=34 the first candidate a=22 yields a collision after 22,519,385 eligible words. The B34 positive ray is not the first actual tie necessarily if a nonballot ascent survives at B33; the physical small-root check below resolves that.

For a first nonballot step among actual predescent paths, prefix odd count a gives J=ceil(log₂ 3^a), and survival forces n≤floor(Cmax/(2^J−3^a)), with Cmax=Σ_i 3^{a−1−i}2^{floor(log₂ 3^i)}. Hadamard through32 obtains cutoff108; at33 there is no new J, at34 the only new J is a=21, bound8. Hence any n>108 physically ascending through34 is ballot. For n=3,5,…,107, replay all literal predescent landing records through B34, and enumerate every same-depth and same-odd-count reverse path, retaining odd terminal roots. 352 records, 352 terminal receipts, no distinct ascending rival. Since any equal-slope join involves the same B,a, this covers the case where just one root is small. Seed1 is not a distinct nontrivial ascending rival; its sole first-cycle prefix of 1→2 with B1,a1 has unique inverse odd root, then T²(1)=1 and subsequent cycles never have large endpoint. The earlier finite results and this test therefore establish the first possible genuine equal-slope ascent join of distinct positive odd seeds is at B34 (for n,m>1; the trivial root is harmless).

## Replay
Filtered cross parity scanner and exact witness affine verification:
```js
function cross(B){const p2=Array.from({length:B+1},(_,i)=>2**i),p3=Array.from({length:B+1},(_,i)=>3**i),bp2=p2.map(BigInt),bp3=Array.from({length:B+1},(_,i)=>3n**BigInt(i)),res=[];let total=0;
for(let a=1;a<=B;a++){if(bp3[a]<bp2[B])continue;let span=0n;for(let i=0;i<a;i++){let k=0;while(k+1<=B&&bp2[k+1]<=bp3[i])k++;k=Math.min(k,B-a+i);span+=bp3[a-1-i]*(bp2[k]-bp2[i])}if(span<2n*bp3[a])continue;
let useBig=bp3[a]*BigInt(a+1)>9007199254740991n;
function walk(last,callback){let target=a-last;function f(j,h,c,mask,lastOdd){if(h>target||h+B-1-j<target)return;if(j===B-1){if(h!==target)return;if(!last&&((j-lastOdd)&1))return;let cc=last?(useBig?3n*c+bp2[j]:3*c+p2[j]):c;callback(cc,mask+last*p2[j]);return}
if(j===0){f(j+1,h+1,useBig?1n:1,1,0);return}
if(bp3[h]>=bp2[j+1])f(j+1,h,c,mask,lastOdd);if(bp3[h+1]>=bp2[j+1])f(j+1,h+1,useBig?3n*c+bp2[j]:3*c+p2[j],mask+p2[j],j);}
if(target>=1)f(0,0,useBig?0n:0,0,-1)}
let bank=new Set(),ne=0,no=0,witness=null,mod=useBig?bp3[a]:p3[a];walk(0,(c,m)=>{ne++;if(!useBig&&!Number.isSafeInteger(c))throw Error("unsafe");bank.add(c%mod)});walk(1,(c,m)=>{no++;if(!useBig&&!Number.isSafeInteger(c))throw Error("unsafe");if(bank.has(c%mod)&&!witness)witness={a,c:String(c),m,rem:String(c%mod)}});if(witness)walk(0,(c,m)=>{if(String(c%mod)===witness.rem&&!witness.oldC){witness.oldC=String(c);witness.oldMask=m}});total+=ne+no;res.push([a,ne,no,bank.size]);if(witness)return {B,total,res,witness};
}
return {B,total,res,witness:null}}

let r=cross(33);if(r.witness||r.total!==53971556)throw Error("depth33");
let t=cross(34);if(t.total!==22519385||t.witness?.a!==22)throw Error("depth34");
console.log(t.witness);
```
```js
const n=7435082747n,m=7435082751n,B=34,M=2n**34n;
function orbit(x){let P=[x],a=0,S=[M];for(let j=1;j<=B;j++){if(x%2n){x=(3n*x+1n)/2n;a++}else x/=2n;P.push(x);S.push(3n**BigInt(a)*2n**BigInt(B-j));if(x<P[0]||3n**BigInt(a)<2n**BigInt(j))throw Error("not ballot")}return {P,S,a}}
const p=orbit(n),q=orbit(m);if(p.a!==22||q.a!==22||p.P[B]!==13581056558n||q.P[B]!==p.P[B])throw Error("endpoint");
for(let i=0;i<=B;i++)for(let j=0;j<=B;j++){let d=p.S[i]-q.S[j],z=q.P[j]-p.P[i];if((d===0n?z===0n:z%d===0n&&z/d>=0n)!==(i===B&&j===B))throw Error("earlier meet")}
let records=0,receipts=0;
for(let n=3;n<=107;n+=2){let y=n,a=0;for(let B=1;B<=34;B++){if(y%2){y=(3*y+1)/2;a++}else y/=2;if(y<n)break;records++;
function rev(x,d,h,minimum){if(h<0||h>d)return;if(d===0){if(h===0&&x%2===1){receipts++;if(x!==n&&minimum>=x)throw Error("small distinct rival")}return}rev(2*x,d-1,h,Math.min(minimum,2*x));let v=(2*x-1)/3;if(Number.isInteger(v)&&v>0&&v%2===1)rev(v,d-1,h-1,Math.min(minimum,v))}
rev(y,B,a,y);}}
if(records!==352||receipts!==352)throw Error("small replay");
```
Absolute caution: the all-depth equality-only maximum-slope question stays open, and neither 34 nor 37 is a Collatz counterexample.
