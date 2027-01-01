# All-height boundary-sector ridge, including the actual primitive leader at 68

Transfer of [codex 2026-06-20 S47](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69196), and its [exact scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_wide_branch_ridge_codex_s47.py). It separates a boundary one-far row from the genuine wide-base row. We settle the entire former branch, not the latter. Put E={0}∪U∪{w}, U⊂{1,...,14}, |U|=k−2, w≥15. p0 is the measure of times whose sector labels floor(7et) mod 7 contain all 1,...,6.

## Exact bound and rational finite compiler

Partition by the walls of U (or by all walls for 1,...,14). On each open cell its missing set is constant. Let M0 be measure with no missing sectors, and let (a,b,j) be the maximal intervals with exactly one missing sector j, joining adjacent cells with the same missing singleton. Write M1 for their total length, J their number. Cells with two or more misses cannot be repaired by w. With H_j(x)=floor(x)/7 + clamp({x}−j/7,0,1/7), the exact identity is

p0(E)=M0 + (1/w) sum [H_j(wb)−H_j(wa)].

The oscillatory primitive H_j(x)−x/7 has range 6/49, since it rises with slope 6/7 across the single window of width 1/7 and falls with slope −1/7 elsewhere. Hence p0≤M0+M1/7+6J/(49w). Fix a witnessed lower bound R from w=15,...,20. If R>M0+M1/7, every w strictly exceeding floor(6J/[49(R−M0−M1/7)]) is strictly below R. This finite cutoff uses the actual missing singleton register, not a separate far-Delta bound. Use exact grid L=7 lcm(1,...,14)=2522520, D=L/7; represent endpoints by integers. The numerator of p0 over wL is w L M0 plus the sum of integer primitive differences. All interval arithmetic below uses integers exactly (including the midpoint floor: the numerator ≤14·2L); all comparisons and cutoff divisions use BigInt.

For primitive E (gcd(U,w)=1), the maxima and unique leaders are:

|k|cores|exact evaluations|largest cutoff|maximum|leader|
|--|--:|--:|--:|--|--|
|8|3003|31831|187|23827/105105|0,3,5,7,9,11,13,15|
|9|3432|41621|721|1331/3570|0,1,2,3,4,5,6,7,68|
|10|3003|47603|174|233/490|0,2,4,6,7,8,10,12,14,18|
|11|2002|45498|218|6439/11760|0,1,2,3,4,5,6,7,8,9,16|
|12|1001|27674|151|4167/6664|0,2,3,4,5,6,7,8,10,12,14,17|

All lie below the source caps 2243/5880, 1979/4004, 55/91, 66/91, 6/7 respectively. The k=9 primitive champion at w=68 is outside the archived B20 box; its value 1331/3570 is greater than 437/1176. In the nonprimitive-inclusive chart the first two maxima instead become 1609/5880 and 2447/5880, attained by doubled consecutive packets; they remain below the caps. The distinction matters: a nonprimitive normalized row may no longer have span>14. No assertion about second-largest >14, unrestricted LRC, or all k is made.

## Replay (Node.js)

```js
const L=2522520,D=L/7,B=[0,L];for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++){if(L%(7*e))throw Error("grid");B.push(j*L/(7*e))}const X=[...new Set(B)].sort((a,b)=>a-b), S=X.slice(1).map((hi,i)=>Array.from({length:14},(_,j)=>Math.floor((j+1)*(hi+X[i])/(2*D))%7));
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let k=8;k<=12;k++){let cores=[],num=0n,den=1n,leaders=[],cutmax=0,checks=0;for(let m=0;m<1<<14;m++){let ids=[];for(let j=0;j<14;j++)if(m>>j&1)ids.push(j);if(ids.length!==k-2)continue;let m0=0,m1=0,ints=[],last=-1;for(let i=0;i<S.length;i++){let mask=0;for(let j of ids)mask|=1<<S[i][j];let miss=126&~mask;if(miss===0){m0+=X[i+1]-X[i];last=-1}else if(!(miss&(miss-1))){let sec=31-Math.clz32(miss);m1+=X[i+1]-X[i];if(last===sec)ints[ints.length-1][1]=X[i+1];else ints.push([X[i],X[i+1],sec]);last=sec}else last=-1}cores.push({ids,m0,m1,ints})}
const calc=(c,w)=>{let f=(v,j)=>Math.floor(v/L)*D+Math.min(D,Math.max(0,v%L-j*D));let a=w*c.m0;for(let [u,v,j] of c.ints)a+=f(w*v,j)-f(w*u,j);return BigInt(a)};
const read=(c,w)=>{if(c.ids.reduce((g,j)=>gcd(g,j+1),w)!==1)return;let a=calc(c,w),b=BigInt(w*L),v=a*den-num*b;if(v>0n){num=a;den=b;leaders=[]}if(v>=0n)leaders.push([0,...c.ids.map(x=>x+1),w]);checks++};
for(const c of cores)for(let w=15;w<=20;w++)read(c,w);
const n0=num,d0=den;for(const c of cores){let d=49n*BigInt(L)*n0-7n*d0*BigInt(7*c.m0+c.m1);if(d<=0n)throw Error("limit");let W=Number(6n*BigInt(L)*d0*BigInt(c.ints.length)/d);cutmax=Math.max(cutmax,W);for(let w=21;w<=W;w++)read(c,w)}
let g=gcd(num,den);console.log(JSON.stringify({k,cores:cores.length,checks,cutmax,max:String(num/g)+"/"+String(den/g),leaders}))}
```

Removing the gcd filter gives the all-row variant (first two cutoffs 73,126, first two leaders (0,4,6,8,10,12,14,16), (0,2,4,6,8,10,12,14,16)). Related archive ideas: missed-sector state-word compression in S47; independent affine rays in [S45](https://github.com/eliottcassidy2000/each-problem/commit/68fdabc4e1e40ab582d4bed3aed2aa50a252bee0); [S46 absolute and relative currencies](https://github.com/eliottcassidy2000/each-problem/commit/30bc7714b1ae8fd0880083b4b2e709bebb5270d8). The peer's physical co-offset width-18 transport likewise turns a large variable into finite named wall data, but these are sector packets, not physical runner sets.
