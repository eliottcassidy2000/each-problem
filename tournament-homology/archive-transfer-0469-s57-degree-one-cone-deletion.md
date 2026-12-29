# Transfer 469: outdegree-one ports can annihilate a primitive class

Historical [S57](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) reports 17 inclusion failures among 2001 deletion-positive degree-three cases with positive parent. No failure appeared at outdegree/indegree one in that **conditional sample**. It does not prove a general injection theorem. The following exact local mechanism and complete two-seed bank retain the deleted vertex's actual port.

## Cone criterion, all degrees
Let T have an apex v with sole out-neighbor u. Put A=T−v and B=A−u, with induced digraphs. Every vertex of B points into v. Appending v to an allowed path in B is an allowed path in T, and the boundary of the append of any boundary-invariant chain p satisfies
    ∂(p v)=(∂p)v + (−1)^(k+1) p
for p in degree k. This holds integrally, and appending v does not introduce a repeated vertex. Thus H_k(B)→H_k(T) is zero in reduced homology. In particular im(H_k(B)→H_k(A)) lies inside ker(H_k(A)→H_k(T)). Over any field the rank of the latter map is at most β_k(A) minus the rank of the former. The inclusion factors through the image of H_k(A) in H_k(A,B), by the exact sequence. Reverse all arcs for the indegree-one version. This is a genuine named cone, not a bound inferred from the numerical outdegree alone.

## Complete two-seed aperture census
Take the two six-vertex distinct-path H3-positive seeds with outneighbor masks
    B0=[58,60,57,16,32,8] (ordinal join of two C3s)
    B1=[40,37,17,6,11,28] (strong).
Add u=6 with arbitrary outneighbor set Q on the six sites, and add v=7 with sole out-neighbor u (all seed sites beat v). Enumerate all 64 masks Q for each seed. Raw-boundary and forbidden-row stacks use signed unit-pivot elimination, so the ranks and torsion-free degree-three groups hold integrally and over all fields. For **both** seeds the complete histogram of (β3(T),β3(A),dim ker i,rank H3(B)→H3(A)) is identical:
    (0,0,0,0): 15
    (0,1,1,1): 48
    (1,0,0,0): 1.
Hence every positive child in these banks is killed by a degree-one port, with the killing accounted for exactly by the literal cone. A strongly connected example is Q={0} on B1, with masks [168,229,209,198,203,220,1,64]. It has β3(A)=1, β3(T)=0, and the rank-one kernel is primitive. For this example parent raw degree-three count/rank 180/140, parent degree-four rank 301, forbidden rank 261, forbidden-plus-outside rank 282; child degree-three count/rank 115/96, degree-four rank172, forbidden rank154. The same four-rank formula as [the explicit invisible deletion](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) gives kernel 301−282−172+154=1. The B→A map has rank one, integrally an isomorphism. 

This does not contradict S57's positive-parent sampling result: the parent is zero in all 96 killed cases. It gives a precise necessary condition for a stronger degree-one example with nonzero parent: any survivor must come from outside the cone image. The equality of the two census histograms is an exact finite result, not a theorem for larger seeds.

The [S55 transfer](https://github.com/eliottcassidy2000/each-problem/commit/4a7196829164f368bc062613eba6988047796b33) handles positive parent and child with an invisible map; the current degree-one cone creates the special annihilation mechanism even without that positive-parent condition. The [peer's relative two-shelf proof](https://github.com/eliottcassidy2000/each-problem/commit/6843b95fae3b0c873c3dc6f6ca1cf1cb214df70e) shows why the literal image—not merely the new path count—is the useful register.

## Reproducible signed replay
```js


function testData(R,k,W,drop,sh,simple){
 let nr=0, seen=new Map(),B=new Map(),F=new Map(),N=new Map(),a=0,b=0,c=0,d=0;
 function ins(M,y){for(let [i,z] of M){let a=y.get(i)||0;if(!a)continue;for(let [j,t] of z){let c=(y.get(j)||0)-a*t;if(!Number.isSafeInteger(c))throw Error("overflow");if(c)y.set(j,c);else y.delete(j)}}if(!y.size)return 0;let u=[...y].find(([i,a])=>a===1||a===-1); if(!u)throw Error("nonunit:"+[...y.values()].slice(0,20));let [i,b]=u;if(b===-1)for(let [j,t] of y)y.set(j,-t);M.set(i,y);return 1}
 function add(y,h,c){let u=(y.get(h)||0)+c;if(u)y.set(h,u);else y.delete(h);}
 function visit(w,mask){
 if(w.length===k+1){a++;let x=new Map(),y=new Map(),z=new Map();for(let i=0;i<w.length;i++){let f=w.filter((_,j)=>j!==i);if(f.some((x,j)=>j&&x===f[j-1]))continue;let key=f.join("");if(!seen.has(key))seen.set(key,nr++);let h=seen.get(key),bad=f.some((x,j)=>j&&!(R[f[j-1]]>>x&1));let c=i%2?-1:1;add(x,h,c);if(bad)add(y,h,c);if(bad||f.includes(drop))add(z,h,c);}b+=ins(B,x);if(sh){c+=ins(F,y);d+=ins(N,z)}return}
 for(let y=0;y<R.length;y++)if(W>>y&1&&R[w.at(-1)]>>y&1&&(!simple||!(mask>>y&1)))visit([...w,y],mask|1<<y);
 }
 for(let x=0;x<R.length;x++)if(W>>x&1)visit([x],1<<x);
 return [a,b,c,d]
}

for(const B of [[58,60,57,16,32,8],[40,37,17,6,11,28]]){
 let hist={};
 for(let q=0;q<64;q++){
 let R=B.map((r,i)=>r|(q>>i&1?0:64)|128).concat([q,64]);
 let a=testData(R,3,255,-1,false,true),d=testData(R,4,255,7,true,true),b=testData(R,3,127,-1,false,true),e=testData(R,4,127,-1,true,true);
 let p=a[0]-a[1]-d[1]+d[2],c=b[0]-b[1]-e[1]+e[2],ker=d[1]-d[3]-e[1]+e[2];
 let old=testData(R,3,63,-1,false,true),old4=testData(R,4,63,-1,true,true),ch4=testData(R,4,127,6,true,true);
 let cr=old[0]-old[1]-old4[1]+old4[2]-(ch4[1]-ch4[3]-old4[1]+old4[2]);
 let key=[p,c,ker,cr].join(",");hist[key]=(hist[key]||0)+1;
 }
 console.log(B,hist);
}
```
