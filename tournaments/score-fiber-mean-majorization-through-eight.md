# Score-fiber mean majorization through order eight

The [S209 audit](https://github.com/eliottcassidy2000/each-problem/commit/7e27e0780342ccc5ec4cc03f60f14efd5b11c0c0) found that a particular tournament's Hamilton path count can increase under strict score majorization already at six. The conditional means behave differently: if sorted score vector s majorizes t, the mean at s is at most the mean at t through eight. This holds in four different experiments: uniform labeled or uniform isomorphism classes, and all or only strongly connected tournaments. The strong comparison is between fibers having at least one strong member.

| order | iso classes | labeled weight | comparable strict score pairs, all | strong only |
|---:|---:|---:|---:|---:|
| 5 | 12 | 1024 | 30 | 3 |
| 6 | 56 | 32768 | 168 | 19 |
| 7 | 456 | 2097152 | 1134 | 169 |
| 8 | 6880 | 268435456 | 8128 | 1287 |

There are no strict reversals of the means in any of these comparisons. This is a finite census, not a majorization theorem at arbitrary order.

## Counting and an all-order formulation
Insert vertex n into one representative of each old isomorphism class in all 2^(n−1) ways. An extension of an old representative with labeled weight w receives weight w: for each old labeling choose any specific isomorphism from the representative, which gives a bijection on incidence masks at the new vertex. Accumulate all these weights when new representatives coincide. Equal canonical codes are exactly isomorphic boards because the vertex ordering first sorts scores, then tries every permutation within equal-score blocks. Strong reachability is tested on each representative. Subset path DP and integer cross-products give exact comparisons.

For the uniform labeled, unrestricted experiment, one can avoid generating boards using a coefficient identity. Put F_S=∏_{i<j, ij∉S}(x_i+x_j). Let P be the edges of the undirected path 1-2-···-n, and u=(1,…,1,0). For a score multiset let L(f) denote the sum of the distinct coefficients whose exponent vectors are permutations of that multiset, taking negative exponents as absent. The denominator is L(F_∅); the total Hamilton counts are n! L(x^u F_P). Indeed each oriented named order has the same score-multiset count, and one fixed order forces precisely its n−1 edges. Comparing ratios requires a common numerator/denominator inequality, not triangle Jensen; deleting these named path edges from the product gives an exact analytical target.

## Replay (JavaScript)
```js
const run = function run(max){
let prev=[{m:0,w:1}], out=[];
for(let n=2;n<=max;n++){
let bank=new Map(), bins=new Map(), pairs=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)pairs.push([i,j]);
for(let {m,w} of prev) for(let r=0;r<(1<<(n-1));r++){
 const mask=m+r*2**((n-1)*(n-2)/2), a=Array(n).fill(0), s=Array(n).fill(0);
 pairs.forEach(([i,j],k)=>{const [x,y]=(mask/2**k|0)&1?[i,j]:[j,i];a[x]|=1<<y;s[x]++});
 let p=Array.from({length:n},(_,i)=>i).sort((i,j)=>s[j]-s[i]);const ss=p.map(i=>s[i]); const key=ss.join('');
 let can=Infinity;
 const rec=i=>{if(i===n){let b=0;for(let k=0;k<pairs.length;k++){let [ii,jj]=pairs[k];if(a[p[ii]]>>p[jj]&1)b+=2**k;}can=Math.min(can,b);return;}for(let j=i;j<n&&s[p[j]]===ss[i];j++){[p[i],p[j]]=[p[j],p[i]];rec(i+1);[p[i],p[j]]=[p[j],p[i]];}};
 rec(0); if(bank.has(can)){bank.get(can).w+=w;continue;}
 let dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let q=1;q<1<<n;q++){for(let i=0;i<n;i++){let v=dp[q*n+i];if(v)for(let j=0;j<n;j++) if((a[i]>>j&1)&&!(q>>j&1))dp[(q|1<<j)*n+j]+=v;}}
 const h=dp.slice(-n).reduce((a,b)=>a+b);let strong=true;for(let i=0;i<n;i++){let seen=1<<i,old=0;while(old!==seen){old=seen;for(let j=0;j<n;j++)if(old>>j&1)seen|=a[j];} if(seen!==(1<<n)-1){strong=false;break;}}
 bank.set(can,{m:can,w,h,key,ss,strong});
}
 prev=[...bank.values()];for(let {w,h,key,ss,strong} of prev){for(let mode of [0,1,2,3]){if(mode>=2&&!strong)continue;let k=mode+":"+key;let b=bins.get(k)??{w:0,t:0,ss,mode};let v=mode%2===0?w:1;b.w+=v;b.t+=v*h;bins.set(k,b);}}
 let bs=[...bins.values()];let cmp=[0,0,0,0],bad=[[],[],[],[]];
 for(let a of bs)for(let b of bs){if(a.mode!==b.mode||a===b)continue;let d=0,ok=true;for(let i=0;i<n;i++){d+=a.ss[i]-b.ss[i];if(d<0){ok=false;break;}}if(ok){cmp[a.mode]++;if(a.t*b.w>b.t*a.w)bad[a.mode].push([a,b]);}}
 out.push({n,k:prev.length,weights:prev.reduce((t,x)=>t+x.w,0),cmp,bad});
}
return out;};
const census=run(8);
for(const row of census){
 if(row.bad.some(a=>a.length))throw Error(JSON.stringify(row));
 if(row.weights!==2**(row.n*(row.n-1)/2))throw Error("labeled weight");
 console.log(row.n,row.k,row.cmp);
}
```
