# S87g: zero joint witness mass on an infinite primitive covering family

2027-01-02, Cauchy. Actual [S87g](https://github.com/eliottcassidy2000/math/commit/e63590ff4d03f2b1d9ee957942c2971235ae1133) and [MISTAKE-085 correction](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063) read. The correction restores the small set G_P and uses the literal threshold maxgap(L)>2/7; the verified R' range is not a uniform theorem. This source threshold is deliberately distinguished from 1/7 and the real lonely-runner event.

Let P={1,2,3,4}, E={0,2,3,4,5,6,7,8,10}, L=18+E, so S=P∪L consists of 13 distinct positive speeds. It is primitive and covers every modulus 2..14: respective witness speeds are 2,3,4,20,18,21,24,18,20,22,24,26,28. Replacing 18 by 18+360360r, integer r≥0, preserves every such divisibility mark, and the gap event is invariant under common translation of L. Absolute large/small speed separation can therefore tend to infinity without changing the joint statistic.

For G={t:maxgap({et}:e∈E)>2/7} and A=G_P={t:||pt||≥1/14 all p∈P}, their open-cell interiors in [0,1] are:

G: (0/1,1/14), (9/28,5/14), (23/49,26/49), (9/14,19/28), (13/14,1/1).

A: (1/14,13/56), (15/56,13/42), (5/14,13/28), (15/28,9/14), (29/42,41/56), (43/56,13/14).

Hence μ(G)=27/98, μ(A)=13/21, μ(G∩A)=0; R'=0 exactly. All finite endpoints independently checked, none lies in the strict joint event. A second family uses P={1,2,3}, E={0,1,2,3,4,5,6,7,8,10}. This remains true at arbitrarily large translated L. It is a counterexample to an *unqualified* decorrelation bound for these literal events; any additional separated-cluster hypotheses not present in this statement must be kept. It does not disprove LRC, nor imply zero mass for the weaker maxgap>1/7.

## Finite profile

Take all primitive anchored E⊂[0,14] of sizes k=4..12, P={1,...,13−k}. Scale all physical phase contacts e−e' and threshold contacts ±2/7, and small-speed contacts ±1/14 to a shared integer grid D=5045040. On each of 646 cells evaluate literal sorted phases and exact small-speed safety. Both events are constant inside the cell; the midpoint evaluation is exact. 10,379,928 cell comparisons. As long as both marginals are nonzero, minimize J/G (P fixed for k).

|k|shapes|zero joint|minimum normalized R' (decimal)|
|---|---|---|---|
|4|325|0|0.9270507201001879|
|5|965|0|0.7629666371929522|
|6|1981|0|0.5120026397558226|
|7|2996|0|0.2777777777777778|
|8|3431|0|0.2950622240064231|
|9|3003|7|0|
|10|2002|98|0|
|11|1001|0|0.13853849499782514|
|12|364|0|0.38954102229675175|

Thus even on this modest constrained bank the reported range [0.81,1] fails at source threshold. The 105 literal zero intersections already contradict a uniform positive R' bound absent some further restriction.

## Relations to previous work

- [Even-branch clearance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25561-L25569) keeps the actual divisibility labels.
- [Moment-order ladder](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40821-L40829) distinguishes a marginal bound from the joint moment.
- [Log triangle q decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59601-L59609) is a contrast in which a zero-mass remainder can retain information.
- [Hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): positive marginal reads do not identify the missing interaction. Erdős's recent polynomial-speed coupling likewise shows absolute speed separation alone need not remove correlations.

## Replay (JavaScript)
```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}\nlet W=14,D=14;for(let d=1;d<=W;d++)D=lcm(D,14*d);let ev=new Set([0,D]);for(let d=1;d<=W;d++){for(let j=0;j<d;j++){ev.add(j*D/d);for(let r of [1,2,5,6,8,12,13]){if(r===1||r===13||r===4||r===10){}ev.add((14*j+r)*(D/(14*d)))}}for(let j=0;j<d;j++)for(let r of [4,10])ev.add((14*j+r)*(D/(14*d)))}let a=[...ev].sort((x,y)=>x-y),cells=[];let total=Array(14).fill(0);for(let i=1;i<a.length;i++){let mid=a[i]+a[i-1],len=a[i]-a[i-1],pmax=0;for(let p=1;p<=13;p++){let z=p*mid%(2*D);if(Math.min(z,2*D-z)<2*D/14)break;pmax=p}for(let p=0;p<=pmax;p++)total[p]+=len;cells.push([mid,len,pmax])}\nlet best=Array(14).fill(null),count=Array(14).fill(0),zeros=Array(14).fill(0),checks=0;for(let m=1;m<1<<W;m++){let E=[0];for(let i=1;i<=W;i++)if(m>>(i-1)&1)E.push(i);let k=E.length;if(k<4||k>12||E.reduce(gcd)!==1)continue;let p=13-k,G=0,J=0;for(let [x,len,pmax] of cells){let z=E.map(e=>e*x%(2*D)).sort((a,b)=>a-b),gap=z[0]+2*D-z.at(-1);for(let i=1;i<z.length;i++)gap=Math.max(gap,z[i]-z[i-1]);if(7*gap>4*D){G+=len;if(pmax>=p)J+=len}checks++}if(!G||!total[p])continue;count[k]++;if(!J)zeros[k]++;let value=J*D/(G*total[p]);if(!best[k]||BigInt(J)*BigInt(best[k].G)<BigInt(best[k].J)*BigInt(G))best[k]={E,p,G,J,P:total[p],D,value}}return {D,cells:cells.length,checks,count,zeros,best};")());
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}let E=[0,2,3,4,5,6,7,8,10],P=[1,2,3,4],D=14;for(let d=1;d<=10;d++)D=lcm(D,14*d);let S=new Set([0,D]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let d=E[j]-E[i];for(let m=0;m<d;m++)for(let r of [0,4,10])S.add((14*m+r)*(D/(14*d)))}for(let p of P)for(let m=0;m<p;m++)for(let r of [1,13])S.add((14*m+r)*(D/(14*p)));let pts=[...S].sort((a,b)=>a-b),G=[],A=[],J=[];function push(B,x,y){if(B.length&&B.at(-1)[1]===x)B.at(-1)[1]=y;else B.push([x,y])}for(let j=1;j<pts.length;j++){let x=pts[j-1],y=pts[j],t=x+y,v=E.map(e=>e*t%(2*D)).sort((a,b)=>a-b),g=v[0]+2*D-v.at(-1);for(let i=1;i<v.length;i++)g=Math.max(g,v[i]-v[i-1]);let good=7*g>4*D, safe=P.every(p=>{let z=p*t%(2*D);return Math.min(z,2*D-z)>=2*D/14});if(good)push(G,x,y);if(safe)push(A,x,y);if(good&&safe)push(J,x,y)}function fr(x){let g=gcd(x,D);return (x/g)+'/'+(D/g)}function out(B){return B.map(a=>a.map(fr))}let endpointCount=0;for(let x of pts){let z=E.map(e=>e*x%D).sort((a,b)=>a-b),gap=z[0]+D-z.at(-1);for(let i=1;i<z.length;i++)gap=Math.max(gap,z[i]-z[i-1]);if(7*gap>2*D&&P.every(p=>{let y=p*x%D;return Math.min(y,D-y)>=D/14}))endpointCount++}return {endpointCount,D,G:out(G),A:out(A),J:out(J),mass:[G,A,J].map(B=>fr(B.reduce((s,[x,y])=>s+y-x,0)))};")());
```
The second calculation directly gives the two interval lists and exact endpoint exclusions, using a smaller denominator.
