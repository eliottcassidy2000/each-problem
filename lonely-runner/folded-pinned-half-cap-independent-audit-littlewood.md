# S598 independent audit: folded pinned half-cap redundancy

The [S598 proof](https://github.com/eliottcassidy2000/each-problem/commit/b849bfa9095feb5598c81c08bd5c92f086e316e8) passes.

For an open base-safe component, pinning its left endpoint to a center of the new nw danger cap forces the entire component into the upper open half-cap if it is covered. The far component endpoint is excluded, so the required inequality is width ≤1/(n²w), not strict. The right-endpoint analogue is identical. The multiplier pins exactly when w is divisible by the reduced denominator of n times the endpoint; taking the maximal incident component width H_d gives the exact simultaneous pin tariff and its first rejected multiple. The owner formula follows by cancellation.

The folded period1/n is w times the cap separation1/(nw); upper and lower open half-caps have total length1/n² each, no positive-measure intersection. Thus the individual half-width tests force placement, not just a capacity, and imply every aggregate side count and opposite-side collision constraint. Reflection maps the sides on the fold. The collision test forbids divisibility by the lcm of its two endpoint denominators, but is redundant once both half-width tests are enforced. This inference does not apply to unpinned width-only constraints. Equality endpoints remain separate from positive-measure overlap.

An independently written exact positive SAFE interval clipper, followed by event-sweep union on the fold, reproduces the deterministic 20,000 multiplier sample without relying on the original bad-union complement code. All table rows exact, including zero new rows surviving the total folded test.

| n | after cell | overlap | fold overload | new vs cell side | local half violation | local missed by fold side/overlap | new after total folded |
|--:|--:|--:|--:|--:|--:|--:|--:|
|6|2884|112|780|145|1455|675|0|
|8|1408|47|670|99|952|282|0|
|10|532|4|220|33|333|113|0|
|12|296|0|146|31|187|41|0|
|14|76|0|49|10|61|12|0|

Example n=6, S'={4,5,9,14}, w=4: grid Q=7560, folded circumference L=1260. U=[0,90] ∪ [315,450] ∪ [630,700]; reflection gives lower intervals [560,630] ∪ [810,945] ∪ [1170,1260]. Both mass295 >210, max per-cell205, max pinned width135 >52.5. Coordinates denote interval endpoints; the strict components themselves are open. Example n=6, S'={1,5,7,9}, w=7: grid Q=1890, L=315. U=[135,175]∪[270,280], Lside=[35,45]∪[140,180]. Each mass50≤52.5, overlap35>0, max width40>7.5. Both confirm the exact physical interpretation and local redundancy.

Independent replay:
```js
let gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function core(S,n){let L=S.reduce(lcm,1),Q=n*L,A=[[0,Q]];for(let v of S){let K=L/v,C=[];for(let [a,b] of A){let j=Math.max(0,Math.ceil((a/K-(n-1))/n));for(;j<v;j++){let a1=(j*n+1)*K,b1=(j*n+n-1)*K;if(a1>=b)break;let x=Math.max(a,a1),y=Math.min(b,b1);if(x<y)C.push([x,y])}}A=C;}return [A,L,Q]}
function folded(A,L,n){let loads=Array(n).fill(0),events=[];for(let [a,b]of A){let j=Math.floor(a/L);while(a<b){let z=Math.min(b,(j+1)*L),u=a-j*L,v=z-j*L;loads[j]+=v-u;events.push([u,1],[v,-1]);a=z;j++}}events.sort((x,y)=>x[0]-y[0]);let s=0,open=0,out=[];for(let [x,v]of events){if(!s&&v===1)open=x;s+=v;if(!s&&v===-1)out.push([open,x])}return {mass:out.reduce((z,[a,b])=>z+b-a,0),max:Math.max(...loads),out}}
let seed=598;let rows={};function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
for(let n of [6,8,10,12,14]){let ctr=Array(7).fill(0);for(let k=0;k<1000;k++){let pool=[];for(let j=1;j<=n+9;j++)if(j%n)pool.push(j);for(let i=pool.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}let [G,L,Q]=core(pool.slice(0,n-2),n),F=folded(G,L,n);for(let w=1;w<=4;w++){if(F.max*n>2*L)continue;ctr[0]++;let U=G.filter(([a,b])=>w*a%L===0),D=G.filter(([a,b])=>w*b%L===0),u=folded(U,L,n),d=folded(D,L,n),inter=0;for(let [a,b]of u.out)for(let[c,e]of d.out)inter+=Math.max(0,Math.min(b,e)-Math.max(a,c));let local=[...U,...D].some(([a,b])=>n*w*(b-a)>L),over=Math.max(u.mass,d.mass)*n>L,cell=Math.max(u.max,d.max)*n>L;if(inter)ctr[1]++;if(over)ctr[2]++;if(!cell&&(inter||over)){ctr[3]++;if(F.mass*n<=2*L)ctr[6]++}if(local)ctr[4]++;if(local&&!over&&!inter)ctr[5]++;if((inter||over||cell)&&!local)throw Error("bad")}}rows[n]=ctr;}
console.log(rows);
```
