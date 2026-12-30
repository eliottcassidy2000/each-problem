# One, two, three, or five? The order of choices in a five-tournament alignment certificate

The same exact H-only average-cost lower bound needs **one, two, three, or five relative marks per reflection** depending on when their positions must be fixed. In particular, choosing a relative bit after seeing the proposed reflection and committing to one offset for the whole circle are not equivalent.

This is a certificate complexity test on colored layouts, **not** a different algorithm that gets extra information free in the norm query game. We do not assume that the choice of certificate location is itself free information for a decoder. All reported optima are in the stated per-reflection relaxation, not unrestricted lower bounds on arbitrary proof methods.

## Geometry and local test

Use the board and field coordinates of the [mod-11 certificate](https://github.com/eliottcassidy2000/each-problem/commit/bcd7085157267f5787cb017dac85f2324cbd77ab). For a first query center a and nonzero response c, write the 33 masks in the circle as a+r g^j with r^2=c in F32 and g=218 in polynomial coordinates. The [physical reflection rule](https://github.com/eliottcassidy2000/each-problem/commit/055de26180d5669c2081d18a3be07ee0b072a6a2) says each useful second norm query pairs positions j and s−j. Two different H labels on a pair require a third read on both masks. At 294 mismatched pairs in the optimal sum over c, the exact expected cost is (2047+588)/1024. The zero fiber is a singleton. Every nonzero circle is nonconstant.

As in the [marginal transport problem](https://github.com/eliottcassidy2000/each-problem/commit/91a1627e9f22ac7f6cea21cc33c0906abd45076f), keep both CRT color marginals and the two fixed axes of the reflection. With j=(r,t) mod (11,3), let (r0,t0) be the reflection's fixed point. The 10 by 2 interior has five reflected row pairs, labeled by offset h=1,...,5 from r0: the rows are r0+h and r0−h, in columns t0+1 and t0−1.

Within each pair a mark means the XOR of the two rows' orientation bits relative to their sorted colors. A constant-color row has interchangeable orientations, so its pair supplies no constraint. A bank B of offsets specifies *where to look afresh at each proposed reflection*, not that the answers are the same when reusing B. No combining different reflections' marginal tables as additional measurements is allowed.

For one reflection let l(a,c,s,B) be the minimum mismatch count over all layouts agreeing with these observations and the actual selected relative marks. By the [color-flow rule](https://github.com/eliottcassidy2000/each-problem/commit/ab56127b108d20eb54c4ce198bad5066ef98ad70), compatible alternative layouts are row-swap subsets U whose signed color changes sum to zero. Write p(U) for the five-bit vector recording the parity of the number of swaps in each pair. The mark condition is p(U) disjoint from B. For original rows (a,b),(c,d) the mismatch delta for odd swap parity is

    [a≠c]+[b≠d]−[a≠d]−[b≠c].

Even swap parity gives zero change. Thus all alternatives can be compressed to their parity vectors. Including a formal swap on a constant row does not change the test: either parity is feasible with the very same layout at such a pair. This is also a hitting-set dual: the bank must hit every parity vector with cost strictly below the desired threshold.

## Exact order of optimization

Each maximum is over |B|=k. In order from least to most freedom the four bounds are:

    Global      max_B min_a sum_c min_s l(a,c,s,B)
    Center      min_a max_B sum_c min_s l(a,c,s,B)
    Circle      min_a sum_c max_B min_s l(a,c,s,B)
    Reflection  min_a sum_c min_s max_B l(a,c,s,B)

The global choice commits to the same relative offsets across all centers and responses. The center choice is fixed for all 31 nonzero responses at the chosen center. The circle choice can depend on both center and response but must cover every admissible reflection. Only the last may choose after s. In the last three cases the certifier may know the actual coloring.

|k|Global|Center|Circle|Reflection|Exact circles: circle bank|Exact circles: reflection bank|
|--:|--:|--:|--:|--:|--:|--:|
|0|286|286|286|286|21404|21404|
|1|288|292|293|294|29694|31244|
|2|289|293|294|294|31364|31734|
|3|291|294|294|294|31734|31744|
|4|292|294|294|294|31744|31744|
|5|294|294|294|294|31744|31744|

Each exact-circle column counts out of 31,744 cases where the certified minimum across s equals the physical minimum across s; it need not recover the cost of every reflection. The gaps of one pair matter: for k=1 a circle-specific bank gives only (2047+586)/1024, not 2635/1024. For k=3 the best global choices give 291 but some give only 290. For global banks, the vector indexed by B=0,...,31 with h=1 in the low bit is

    286, 288, 288, 289, 288, 289, 289, 290, 288, 289, 289, 291, 289, 290, 291, 292, 288, 289, 289, 291, 289, 291, 290, 292, 289, 290, 290, 292, 291, 292, 292, 294.

## Four-reflection obstruction one can check by hand

Center 55 in **normal-basis bit masks**, norm response 16 in polynomial coordinates, has the following H colors at positions 0,...,32:

    3, 3, 5, 5, 13, 15, 9, 9, 5, 9, 3, 5, 5, 9, 3, 5, 11, 13, 13, 9, 9, 3, 9, 9, 11, 9, 3, 1, 3, 1, 9, 9, 9.

Its physical minimum is 11. Exactly four reflections admit a strictly cheaper alternative under the marginal relaxation. Here are all such swap-parity supports, using the h offsets above:

|s|cheaper supports|cost|
|--:|:---|--:|
|21|{2}, {2,4}|10|
|14|{1}, {1,2}|10|
|5|{3,4}, {1,3,4}|10|
|29|{5}, {2,5}|9|

So each reflection separately takes at most ONE bit to certify the threshold 11. A common bank must contain 1, 2 and 5 and hit {3,4}: exactly FOUR are needed. This local example isolates the quantifier gap without comparing averages.

## Reproducible exact computation

JavaScript, no dependencies. The first table counts H by subset DP and builds the circle labels. For compatibility of row flips use a signed base-11 encoding of the change in the first column's seven color counts; every coordinate lies between −10 and 10, so a zero encoded sum forces all coordinates zero by repeated reduction mod 11. The column update from the second column is its negative. The integer magnitudes are below 2^31. There are 2^10 swap subsets. We skip a reflection if the sum of its separate row-pair minima plus the axes already reaches the physical minimum over the circle, and clip all calculations at that minimum. This is valid because the actual layouts are feasible, so the final minimum across reflections cannot exceed that threshold for any policy. Clipping commutes with the minima and maxima here. Within the replay, opts lists [worst global, best global, center, circle, reflection]; sh gives the two exact-circle columns. The optional witness rows store r0,t0 and include non-improving alternatives too, with s=2j0 mod33.

```js

const mul=(a,b)=>{let o=0;while(b){if(b&1)o^=a;b>>=1;a<<=1;if(a&32)a^=37;}return o};
const KM=(z,t)=>{let a=z&31,b=z>>5,c=t&31,d=t>>5,bd=mul(b,d);return (mul(a,c)^bd)|((mul(a,d)^mul(b,c)^bd)<<5)};
const B=[3,5,17,12,26],val=new Uint8Array(32),inv=new Uint8Array(32);
for(let i=0;i<32;i++){for(let j=0;j<5;j++)if(i>>j&1)val[i]^=B[j];inv[val[i]]=i;}
const mask=z=>inv[z&31]|inv[z>>5]<<5;
const H=new Uint8Array(1024);
for(let m=0;m<1024;m++){let A=Array(5).fill(0);for(let i=0;i<5;i++)for(let s=0;s<2;s++){let j=(i+s+1)%5,flip=(m>>(i+5*s))&1;let u=flip?j:i,v=flip?i:j;A[u]|=1<<v;}let dp=Array.from({length:32},()=>Array(5).fill(0));for(let u=0;u<5;u++)dp[1<<u][u]=1;for(let S=1;S<32;S++)for(let i=0;i<5;i++)if(dp[S][i])for(let j=0;j<5;j++)if(!(S>>j&1)&&(A[i]>>j&1))dp[S|1<<j][j]+=dp[S][i];H[m]=dp[31].reduce((a,b)=>a+b);}
let powers=[1];for(let j=1;j<34;j++)powers.push(KM(powers.at(-1),218));
if(powers[33]!==1||new Set(powers.slice(0,33)).size!==33)throw Error("order");

const circles=[];
for(let c=1;c<32;c++){
 let r=1;while(mul(r,r)!==c)r++;
 circles.push(powers.slice(0,33).map(g=>mask(KM(r,g))));
}
const tab=(H,C)=>{
const J=Array.from({length:11},()=>new Uint8Array(3));
for(let j=0;j<33;j++)J[j%11][j%3]=j;
const cfg=[],weight=[];
[1,3,5,9,11,13,15].forEach((h,i)=>weight[h]=11**i);
for(let r=0;r<11;r++)for(let t=0;t<3;t++){
 const t1=(t+1)%3,t2=(t+2)%3,pairs=[];
 for(let h=1;h<=5;h++){
  const u=(r+h)%11,v=(r-h+11)%11;
  pairs.push([J[u][t],J[v][t],J[u][t1],J[u][t2],J[v][t1],J[v][t2]]);
 }
 cfg.push({pairs,i:J[r][t1],j:J[r][t2],r,t});
}
const L=1024,change=new Uint16Array(L),sub=new Int32Array(L),qbit=new Int8Array(L);
for(let u=1;u<L;u++){
 const k=31-Math.clz32(u&-u); qbit[u]=k;
 change[u]=change[u&(u-1)]^(1<<(k>>1));
}
let pool=[],e=0;
for(let a=0;a<1024;a++)for(let c=0;c<31;c++){
 const s=C[c].map(w=>H[a^w]);let exact=16,rows=[];
 for(const f of cfg){
  let amt=+(s[f.i]!==s[f.j]),min=amt,dif=[],diff=[];
  for(const [p,q,x,y,z,w] of f.pairs){
   const ax=+(s[p]!==s[q]),val=+(s[x]!==s[w])+ +(s[y]!==s[z]),opp=+(s[x]!==s[z])+ +(s[y]!==s[w]);
   amt+=ax+val;min+=ax+Math.min(val,opp);dif.push(opp-val);diff.push(weight[s[y]]-weight[s[x]],weight[s[w]]-weight[s[z]]);
  }
  if(amt<exact)exact=amt;
  rows.push({amt,min,dif,diff,r:f.r,t:f.t});
 }
 let out=[];
 for(const row of rows)if(row.min<exact){
  const ok=new Int8Array(32);ok[0]=1;
  for(let u=1;u<L;u++){
    sub[u]=sub[u&(u-1)]+row.diff[qbit[u]];
    if(sub[u]===0)ok[change[u]]=1;
  }
  let vals=[],floor=16;
  for(let mask=0;mask<32;mask++)if(ok[mask]){
    let v=row.amt;for(let h=0;h<5;h++)if(mask>>h&1)v+=row.dif[h];
    if(v<floor)floor=v;vals.push([mask,v]);
  }
  if(floor<exact){out.push([row.r,row.t,vals,row.dif]);e++;}
 }
 pool.push([exact,out]);
}
return {pool,e}
};
const summarize=P=>{
 const bits=Array.from({length:32},(_,i)=>i.toString(2).split('1').length-1);
 const out=P.map(([ex,rows])=>{
 let f=Array(32).fill(ex),t=Array(6).fill(ex);
 for(let [r,t0,vs,d] of rows){
   let cost=Array(32).fill(ex);
   for(let [mask,v]of vs){if(v>=ex)continue;let rest=31^mask;for(let B=rest;;B=(B-1)&rest){cost[B]=Math.min(cost[B],v);if(!B)break;}}
   let h=Array(6).fill(0);
   for(let b=0;b<32;b++){f[b]=Math.min(f[b],cost[b]);h[bits[b]]=Math.max(h[bits[b]],cost[b]);}
   for(let k=0;k<6;k++)t[k]=Math.min(t[k],h[k]);
 }
 const g=Array(6).fill(0);
 f.forEach((v,b)=>{g[bits[b]]=Math.max(g[bits[b]],v)});
 return [...f,...g,...t];
 });
 let A=Array.from({length:1024},(_,a)=>out.slice(a*31,a*31+31).reduce((acc,row)=>acc.map((v,i)=>v+row[i]),Array(44).fill(0)));
 let AC=A.map(row=>Array.from({length:6},(_,k)=>Math.max(...row.slice(0,32).filter((_,b)=>bits[b]===k))));
 let glob=Array.from({length:32},(_,b)=>Math.min(...A.map(row=>row[b])));
 let stats=Array.from({length:6},(_,k)=>{
 const candidates=glob.filter((_,b)=>bits[b]===k);
 const opts=[Math.min(...candidates),Math.max(...candidates),Math.min(...AC.map(v=>v[k])),Math.min(...A.map(v=>v[k+32])),Math.min(...A.map(v=>v[k+38]))];
 const sh=[0,0],gap=[0,0],exx=Array(5).fill(0);
 for(let v of out){
 for(let j=0;j<2;j++){let g=v[31]-v[32+k+6*j];sh[j]+=+(g===0);gap[j]=Math.max(gap[j],g);}
 exx[v[31]-v[32+k]]++;
 }
 return {k,opts,sh,gap,exx}
 });
 return {stats,glob,fail:out.map((v,i)=>[i,v]).filter(([i,v])=>v[31]!==v[35]).slice(0,2)}
};
const {pool}=tab(H,circles);
const {stats,glob}=summarize(pool);
console.log(JSON.stringify({stats,glob,witness:pool[55*31+15]}));
```

Archive context: [fixed orbit reports](https://github.com/eliottcassidy2000/math/commit/78197db42c39c92495683c9937f07ec94160b457) motivate separating fixed from feedback budgets; [gap-adapted Gilbreath packets](https://github.com/eliottcassidy2000/math/commit/456d9517e8c469dae687d2b554cdcfea6ef11665) choose boundaries only after locating the next probe; [signed hitting sets](https://github.com/eliottcassidy2000/math/commit/cc4cd5d24d7d53b00fdb8ce305a8337e155260c0) retain exactly the conflict supports a bank must meet. Here the common-bank requirement is union of those supports as a family of constraints, not one support per reflection chosen in isolation.
