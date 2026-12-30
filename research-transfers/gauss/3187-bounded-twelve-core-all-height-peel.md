# Every thirteen-speed family with twelve distinct speeds at most 22 is lonely
Source https://github.com/eliottcassidy2000/math/commit/8ad034df1d57e0e985064f9f6518c8b0cd2ab8dc S114 sharpens a single-far-runner ratio to13 using the danger width 1/7. Previous transfer proves every core of 12 distinct speeds in [1,22] has an interval of length at least2/1001 where all have clearance≥1/14. For arbitrary integer w≥72, its phase sweeps interval of length≥144/1001>1/7; cannot lie entirely inside a bad interval of width1/7, so a common witness exists. For w≤22 use the earlier exact all-subset census. Remaining w=23..71 tested by exact endpoint bank, with 31,685,654 pairs, 0 fails.
Each row below: w, number of maximal good-core masks after requiring the w-site safe, failures.
23,34,0
24,32,0
25,31,0
26,33,0
27,34,0
28,37,0
29,32,0
30,33,0
31,33,0
32,32,0
33,37,0
34,31,0
35,31,0
36,34,0
37,31,0
38,31,0
39,36,0
40,31,0
41,30,0
42,32,0
43,30,0
44,31,0
45,30,0
46,31,0
47,31,0
48,34,0
49,32,0
50,31,0
51,36,0
52,36,0
53,32,0
54,31,0
55,32,0
56,37,0
57,32,0
58,34,0
59,31,0
60,35,0
61,35,0
62,32,0
63,32,0
64,31,0
65,39,0
66,32,0
67,30,0
68,32,0
69,31,0
70,33,0
71,30,0
This proves an all-height restricted family, requiring only finite core + far band plus the elementary interval argument.

Reproducible JS replay (integer arithmetic, no floating rational comparisons):
```js
const M=22,k=12, D=3259095840, full=(1<<M)-1;
function* words(k){
 for(let x=(1<<k)-1;x<1<<M;){
  yield x; const u=x&-x,w=x+u; x=(((x^w)>>>2)/u|0)+w;
 }
}
function good(n,d,v){let r=v*n%d;return 14*Math.min(r,d-r)>=d}
function mask(n,d){let m=0;for(let v=1;v<=M;v++)if(good(n,d,v))m|=1<<(v-1);return m}
function maximal(m){let a=[...new Set(m)];return a.filter(x=>!a.some(y=>x!==y&&(x&y)===x))}
const times=new Set([0,D/2]);
for(let v=1;v<=M;v++)for(let k=0;k<v;k++)for(let o of [1,13]){
 const t=(14*k+o)*(D/(14*v));if(t<=D/2)times.add(t)
}
const T=[...times].sort((a,b)=>a-b);
const C=T.slice(0,-1).map((t,j)=>mask(t+T[j+1],2*D));
function widthBank(w){
 let s=[];for(let i=0;i<C.length;i++){let m=full;
  for(let j=i;j<C.length;j++){m&=C[j];if(T[j+1]-T[i]>=w){s.push(m);break}}
 }return maximal(s)
}
const W=6511680,bank=widthBank(W),larger=widthBank(W+1);
let failures=[];for(let x of words(12)){
 if(!bank.some(y=>(x&y)===x))throw Error("width failed");
 if(!larger.some(y=>(x&y)===x))failures.push(x);
}
if(failures.length!==1)throw Error("extremal count");
for(let w=23;w<=71;w++){
 let a=[];for(let v of [...Array.from({length:M},(_,i)=>i+1),w])
 for(let j=0;j<v;j++)for(let o of [1,13]){
  let n=14*j+o,d=14*v;if(2*n<=d&&good(n,d,w))a.push(mask(n,d))
 }
 let b=maximal(a);for(let x of words(12))if(!b.some(y=>(x&y)===x))throw Error("far fail");
}
```
All arithmetic values here are exact JS integers within safe precision. The prior <=22 endpoint certificate completes w<=22. A repeated small core can be enlarged to twelve distinct speeds≤22, so any set with at most12 distinct small speeds and at most one arbitrary large speed also passes. This does not establish unrestricted LRC14 or compressed families with multiple unbounded speeds.