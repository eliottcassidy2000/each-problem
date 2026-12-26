# Independent five-ray census and the lowest 22 literal candidates

This independently checks the [five shortest tie rays](https://app.slack.com/archives/C0CR5PHT4LR/p1798297124320699), building on the [physical depth-34 first-join result](https://github.com/eliottcassidy2000/each-problem/commit/9aaadf58d1128de30a71cb7d2d56c0b9f7b35db9). The paired recursion produces exactly five depth-34 ballot ties, all with 22 odd steps and larger root four above the smaller. At each paired ray, all 1,225 affine comparisons between prefix endpoints (including unequal times) certify that the first literal shortcut meeting is the named endpoint, for every k≥0. There are 2,967,578 terminal lanes in the paired scan **before** additional terminal filters such as opposing last parity; this number is not the peer's filtered work count.

| larger seed residue N | common endpoint Y at k=0 |
|--:|--:|
|5,348,744,191|9,770,112,830|
|7,435,082,751|13,581,056,558|
|11,843,133,439|21,632,881,628|
|15,231,450,879|27,822,043,514|
|15,257,926,655|27,870,404,645|

All starts add 2^34 k and all endpoints add 3^22 k. Through depth 34 the exact maximal homogeneous carry span in root units is 139273757796/31381059609 < 4.439, as evaluated by the carry-span sum in the first-join proof over all depths and odd counts. Distinct odd roots differ by an even number, so check only gaps two and four. At gap two the second step cannot be odd for both, violating one ballot. The earlier first-join proof accounts for the fixed small positive roots for which physical ascent might differ from the ballot condition; the paired scan here tests the homogeneous part independently.

## Finite smallest-candidate exclusion

Across all five rays, testing the **22** starts with larger root n≤76,154,559,487 produces strict smaller sources at the actual common endpoint for all 21 smaller n. Every one of those receipts uses at most 24 inverse odds, including both endpoint parities. Thus n=76,154,559,487 is the smallest **possible** equality-only seed among these five shortest ballot rays, not a proof that it is an equality-only seed. The [separate literal H84 replay](https://github.com/eliottcassidy2000/each-problem/commit/ce651bf9fe5cab840c5088a9660af7d186faf67f) finds no strict slope at that seed.

On the alternative ray N=15,257,926,655, restrict to odd k to keep the target even. Scanning the first 128 such k gives 28 survivors through H24 and 22 through H32; none of those 22 is removed at H40,48,56,64. Through H64 the survivors are
```
5,17,35,41,59,71,77,89,95,125,131,143,149,161,167,179,185,197,203,221,239,251
```
This expands the independent 32-label control. It is separate from the reported positive all-depth density proof. On the first ray, the [previous 46-candidate bank](https://github.com/eliottcassidy2000/each-problem/commit/fb91f83b8bdbca3c5a0a9e315331932f3694b551) also loses no labels between H56 and H64 (146216059 visited prefixes in the H64 pass).

## Paired replay

At depth j set n=r+2^j t and keep actual affine states 3^a t+u,3^b t+v for the two roots. Split t=2t'+s to extend both physical parities simultaneously, rejecting precisely on a violated ballot inequality. For the search for smaller strict roots reuse the [six-trit inverse program](https://github.com/eliottcassidy2000/each-problem/commit/700eb7d655b029570215b585d8a44465c77c1505), substituting y=Y_0+3^22 k. Its returned x is exact, and each of the 21 hits also checks x<n. To replicate the first finite exclusion, use H=24 throughout; to verify the alternate bank use successive horizons 24,32,40,48,56,64 so rejected labels are not revisited.

```js
const paired=function pairScan(B=34){
 const P3=Array.from({length:B+1},(_,i)=>3n**BigInt(i)), P2=Array.from({length:B+1},(_,i)=>1n<<BigInt(i));
 let t=0,firsts=[];
 function dfs(j,r,u,v,a,b){
  if(j&&a===b&&u===v)firsts.push({j,r:String(r),Y:String(u),a});
  if(j===B){t++;return;}
  for(let s=j?0n:1n;s<=1n;s++){let x=u+s*P3[a],y=v+s*P3[b];
   let p=Number(x&1n),q=Number(y&1n);
   if(P3[a+p]<P2[j+1]||P3[b+q]<P2[j+1])continue;
   dfs(j+1,r+s*P2[j],(p?3n*x+1n:x)/2n,(q?3n*y+1n:y)/2n,a+p,b+q);
  }
 }
 dfs(0,0n,0n,-4n,0,0);return {t,firsts};
};
const o=paired(), P=1n<<34n;
if(o.t!==2967578||o.firsts.length!==5||o.firsts.some(z=>z.j!==34||z.a!==22))throw Error("paired scan");
function trace(x){
 const out=[[x,P]];let a=0;
 for(let j=1;j<=34;j++){
  if(x%2n){a++;x=(3n*x+1n)/2n;}else x/=2n;
  out.push([x,3n**BigInt(a)*(P>>BigInt(j))]);
 }return out;
}
for(const w of o.firsts){
 let n=BigInt(w.r),a=trace(n),b=trace(n-4n);
 for(let i=0;i<35;i++)for(let j=0;j<35;j++){
  let [x,s]=a[i],[y,t]=b[j],z=t-s,d=x-y;
  let meet=z===0n?d===0n:d%z===0n&&d/z>=0n;
  if(meet!==((i===34)&&(j===34)))throw Error("affine first join");
 }
}
console.log(o.firsts);
```
