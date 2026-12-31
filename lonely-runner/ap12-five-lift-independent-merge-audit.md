# Independent exact audit of the five-lift AP12 theorem

Input [Gauss's unified compiler](https://github.com/eliottcassidy2000/each-problem/commit/1ce1462413b746f26d505ef1e768a146616b2909). Read the argument and independently replayed the five-lift branch using a two-pointer ordered interval merge rather than its per-interval enumeration. The fee proof is valid: full periods contribute b and the remainder t contributes at most min(b,t); above the last crossing db(1+floor(b(d−1)/(1−db))) every individual coverage is strictly below 1/d. Since d<=5 and b=4/25, this applies at each stage; equality stays within the integer cap. Positive interval interiors are strictly safe.

Independent exact BigInt replay:
```js
function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0}
function clip(I,v){if(!I.length)return [];let V=BigInt(v),Q=25n*V,O=[];let j=I[0][0][0]*V/I[0][0][1];if(j>0n)j--;let i=0;
while(i<I.length){let a=[25n*j+2n,Q],b=[25n*j+23n,Q],[l,r]=I[i];if(cmp(b,l)<=0){j=l[0]*V/l[1];if(cmp([25n*j+23n,Q],l)<=0)j++;continue}if(cmp(a,r)>=0){i++;continue}let L=cmp(a,l)>0?a:l,R=cmp(b,r)<0?b:r;if(cmp(L,R)<0)O.push([L,R]);if(cmp(b,r)<0)j++;else i++}return O}
function width(I){let z=[0n,1n];for(let[a,b]of I){let w=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];if(cmp(w,z)>0)z=w}return z}
let levels=[0,0,0,0,0,0],caps=[0,0,0,0,0],fail=[],fees=[0,4,8,12,32,80];
for(let mask=0;mask<4096;mask++){let holes=[],core=[];for(let i=1;i<=12;i++)((mask>>(i-1)&1)?holes:core).push(i);if(holes.length!==5)continue;let I=core.reduce(clip,[[[0n,1n],[1n,2n]]]);
function dfs(J,R,last){let d=R.length;levels[5-d]++;if(!J.length){fail.push({holes,R,last});return}if(!d)return;let [a,b]=width(J),cap=Number(BigInt(fees[d])*b/(25n*a));caps[5-d]=Math.max(caps[5-d],cap);for(let r of R){let u=r+13;while(u<=last)u+=13;for(;u<=cap;u+=13)dfs(clip(J,u),R.filter(x=>x!==r),u)}}
dfs(I,holes,0)}
console.log({levels,caps,fail})
```
Results: levels=[792,21151,205450,10926,3099,55], maxcaps=[174,265,154,84,80], fail=[] including all intermediate branches. This independently confirms strict >2/25 for every five-lift bank. The sharp five-lift minimum has not been determined. Six lifts are not covered by this replay.
