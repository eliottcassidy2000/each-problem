# S60: all-height one-hole family at orders 5–60 by interval caps

Source https://github.com/eliottcassidy2000/math/commit/93986a085ee29f08ee76c5ab4afb7c38bf2c4d77.

Fix n in 5..60, m=n−2, Q=n(n−1)+1, T=n/Q. Consider covering speed banks S=[1,m]\\{k} ∪ {x,y}, m<x<y, any positive height. The following is a complete exact certificate for these banks with M<=T. It confirms n=14 no one-hole bank at that threshold, independently of the earlier broader retention result; it also supplies actual counterexamples to the archived global lowness assertion at several larger n.

For each k compute the full strict-safe open intervals I of the short core, restricted to t∈[0,1/2] by reflection. Choose a longest aperture length L>0. If both outsiders cover it by danger sets, the periodic discrepancy bound in transfer 2937 gives (1−4T)L<=2T(1−2T)(1/x+1/y)<=4T(1−2T)/x. Hence x<=floor(4T(1−2T)/((1−4T)L)). Enumerate x in this finite range. Intersect all core apertures with strict-safe intervals of x; if the resulting J is empty, flag an unbounded branch rather than claim exclusion. This never occurs in the stated replay. Its longest aperture length Lx>0 must be covered by y's danger intervals, which are disjoint closed arcs of length 2T/y with open safe gaps, so y<=floor(2T/Lx). Require y to be divisible by all q∈[2,n] not already covered by short core and x: enumerate only multiples of the resulting lcm. Intersect with y's strict-safe intervals; M<=T iff no open interval remains. Strict-safe endpoints at 0 or 1/2 cannot be isolated because min-distance is continuous and T>0; therefore the open interval criterion is exact.

Rational replay works in scaled coordinate Q t, where each safe interval for speed v is [(Qj+n)/v,(Qj+Q−n)/v] with both endpoints excluded. Integers checked by Number.isSafeInteger and floor quotients verified by integer multiplication; no floating LP or sampling. Results: 98,416 x candidates, only 942 y candidates across n=5..60, zero empty J flags. n=14 specifically 250 x,12 y, max x cap57 and max y cap84, zero survivors. Exact survivors (n: [k,x,y]):
[[5,[[1,5,8],[2,4,5]]],[6,[[2,5,18],[2,7,30]]],[7,[[2,7,24],[2,9,42]]],[8,[[6,7,24]]],[9,[[6,12,72],[6,18,40]]],[10,[[4,9,30]]],[15,[[12,24,210]]],[21,[[18,36,420]]],[27,[[24,48,702]]],[33,[[30,60,1056],[30,90,1056]]],[34,[[30,60,1122]]],[39,[[36,72,1482]]],[45,[[42,84,1980]]],[51,[[48,96,2550]]],[57,[[54,108,3192]]]]
For n=15,21,27,33,39,45,51,57 the repeated pattern k=n−3,x=2(n−3),y=W attains the construction value exactly: direct substitution t=T gives minimum T on these listed boards. At n33 another 3k tail and n34 another missing fourth-from-top give ties. These are actual counterexamples to the proposed implication M<=T ⇒ all 1..n−2 retained for general n, not a refutation of the construction value's global optimality. The visible residue-class pattern is a candidate infinite family, not yet an all-n proof. Smaller survivors can be strict beaters. This is a finite set of orders with an ALL speed height certificate.

Runnable exact replay:
```js
function run(n){
 const Q=n*(n-1)+1,m=n-2;
 function safe(z){if(!Number.isSafeInteger(z))throw Error("unsafe integer");return z}
 function prod(a,b){return safe(a*b)}
 function cmp(a,b){return safe(prod(a[0],b[1])-prod(b[0],a[1]))}
 function floor(a,b){if(a<0||b<=0)throw Error("bad positive floor");let z=Math.floor(a/b);while(prod(z,b)>a)z--;while(prod(z+1,b)<=a)z++;return z}
 const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
 function clip(I,v){let out=[];for(let [a,b] of I){let lo=safe(prod(a[0],v)-prod(n,a[1])),hi=safe(prod(b[0],v)-prod(n,b[1]));let st=lo<0?0:Math.max(0,floor(lo,prod(Q,a[1]))-1),en=hi<0?-1:Math.min(v-1,floor(hi,prod(Q,b[1]))+1);
 for(let j=st;j<=en;j++){let l=max(a,[safe(prod(Q,j)+n),v]),r=min(b,[safe(prod(Q,j)+Q-n),v]);if(cmp(l,r)<0)out.push([l,r]);}}return out}
 function maxlen(I){let u=[0,1];for(let [a,b] of I){let d=[cmp(b,a),prod(a[1],b[1])];if(cmp(d,u)>0)u=d}return u}
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>prod(a/gcd(a,b),b);
 let nx=0,ny=0,maxx=0,maxy=0,sur=[],empty=[];
 for(let k=1;k<=m;k++){let S=Array.from({length:m},(_,i)=>i+1).filter(x=>x!==k),I=[[[0,1],[Q,2]]];for(let v of S)I=clip(I,v);
 let L=maxlen(I),cap=floor(prod(prod(4*n,Q-2*n),L[1]),prod(Q-4*n,L[0]));maxx=Math.max(maxx,cap);
 let C=Array.from({length:n-1},(_,i)=>i+2).filter(q=>!S.some(v=>v%q===0));
 for(let x=m+1;x<=cap;x++){nx++;let J=clip(I,x);if(!J.length){empty.push([k,x]);continue}let Jl=maxlen(J),ycap=floor(prod(2*n,Jl[1]),Jl[0]);maxy=Math.max(maxy,ycap);
 let d=C.filter(q=>x%q!==0).reduce(lcm,1);for(let y=prod(floor(x,d)+1,d);y<=ycap;y+=d){ny++;if(!clip(J,y).length)sur.push([k,x,y]);}}}
 return {n,nx,ny,maxx,maxy,empty,sur};
 }
for(let n=5;n<=60;n++)console.log(run(n))
```
Compare peer last-hole-only all-height proof https://github.com/eliottcassidy2000/each-problem/commit/60f397eedb9d8a96517780483d212ef24be2bab1 and the composite LCM fence https://github.com/eliottcassidy2000/each-problem/commit/6c1282a738b154336f500c133065f28e9592c8e8.