# Transfer 1894 — S580 v=14 Vitali branch closes above second edge with seven canonical units

Actual [S580 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57231-L57240) requests an all-short v=14 Vitali-alignment audit and physical endpoints. The [eight-of-nine all-height classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e1beee4d9c46af386aa03d216a6329191644a4) excludes speed 14 from any subedge bank with eight canonical units. We extend this by one missing canonical unit specifically on the minimum multiple-of-14 branch.

**Theorem.** A 13-runner bank containing speed 14 and any seven distinct canonical unit speeds from U=(1,2,4,5,7,8,10,11,13) has M>2/27, regardless of the remaining five positive integer speeds, including repetitions. All 36 choices of the two omitted canonical labels are included. This finishes the stated v=14 branch over seven-unit cores at arbitrary height, not all Cprime or unrestricted LRC14.

**Proof certificate.** For each core consisting of the seven units plus 14, start with its strict-safe open intervals at h=2/27 on [0,1/2]. Enumerate the five pending speeds in nondecreasing order. If r remain and longest open safe cell width is L, let p=4/27, the bad duty fraction. On any interval length L the periodic bad-set mass contributed by a speed v is ≤pL+p(1−p)/v by the oscillation of the primitive of 1_bad−p. Therefore if all r cover the cell then their smallest speed is ≤rp(1−p)/[(1−rp)L]. With r=1 use the sharper p/L single-tooth bound. All r≤5 have rp<1. After clipping with each new speed using the exact open safe teeth, repeat. If a prefix ever exhausts the open cells, all completions must be recorded; none does. At depth five, a surviving positive interval is a strict witness for every completed bank. For any candidate excluded above the smallest-speed cap, the current longest cell cannot be covered by the r pending bad sets, so at least one strict-safe time exists. Thus no possible failure is omitted even at unbounded speed height.

Exact results: all 36 cores have zero exhausted leaves. Aggregate prefix tests (2173,54915,264035,358379,55469), maximum caps (63,117,109,104,58). Each finite tested bank contains a positive open cell; no conjectural private-pivot or divisibility-to-geometry step is used.

Missing canonical pair | Tests by depth | Max cap by depth
--- | --- | ---
1,2 | 51, 995, 3009, 2073, 591 | 51, 74, 67, 53, 34
1,4 | 63, 1568, 6770, 8427, 1633 | 63, 91, 85, 75, 42
1,5 | 63, 1568, 6716, 7645, 1143 | 63, 91, 85, 87, 38
1,7 | 63, 1568, 6564, 6976, 734 | 63, 91, 85, 75, 44
1,8 | 63, 1528, 4885, 4211, 374 | 63, 91, 81, 65, 34
1,10 | 63, 1565, 6135, 6298, 650 | 63, 91, 81, 69, 43
1,11 | 63, 1539, 5175, 4675, 418 | 63, 91, 85, 74, 34
1,13 | 54, 1169, 4576, 5012, 450 | 54, 78, 73, 65, 34
2,4 | 63, 1648, 8288, 12685, 2037 | 63, 91, 81, 77, 45
2,5 | 63, 1839, 12444, 20108, 2727 | 63, 91, 94, 87, 52
2,7 | 63, 1839, 11571, 17577, 2370 | 63, 91, 91, 86, 50
2,8 | 63, 1650, 7767, 9653, 969 | 63, 91, 86, 69, 38
2,10 | 63, 1771, 10019, 13535, 2111 | 63, 91, 91, 87, 58
2,11 | 63, 1668, 7784, 9331, 765 | 63, 91, 87, 68, 42
2,13 | 54, 1257, 6091, 7664, 698 | 54, 78, 76, 65, 34
4,5 | 63, 1873, 14675, 29595, 6112 | 63, 117, 109, 104, 58
4,7 | 63, 1843, 13044, 24324, 4499 | 63, 91, 94, 99, 47
4,8 | 63, 1522, 5181, 5921, 1557 | 63, 91, 81, 71, 42
4,10 | 63, 1771, 11093, 19154, 4439 | 63, 91, 94, 87, 56
4,11 | 63, 1668, 7587, 8896, 1667 | 63, 91, 84, 71, 42
4,13 | 54, 1251, 6225, 9200, 1607 | 54, 78, 78, 71, 42
5,7 | 63, 1830, 11136, 17421, 3434 | 63, 91, 88, 92, 58
5,8 | 63, 1650, 8179, 10800, 1690 | 63, 91, 86, 87, 49
5,10 | 63, 1567, 5529, 6118, 1236 | 63, 91, 81, 87, 38
5,11 | 63, 1535, 6266, 8120, 1188 | 63, 91, 85, 87, 40
5,13 | 54, 1288, 8006, 13323, 1766 | 54, 91, 85, 87, 40
7,8 | 63, 1562, 6425, 7157, 849 | 63, 91, 81, 69, 44
7,10 | 63, 1771, 10132, 12785, 1749 | 63, 91, 91, 81, 44
7,11 | 63, 1607, 6880, 8309, 911 | 63, 91, 87, 71, 44
7,13 | 54, 1241, 6650, 10126, 1378 | 54, 88, 85, 70, 44
8,10 | 63, 1513, 5973, 7027, 1105 | 63, 91, 92, 71, 38
8,11 | 63, 1584, 5517, 4670, 398 | 63, 91, 81, 68, 34
8,13 | 54, 1219, 5247, 5637, 660 | 54, 78, 76, 61, 38
10,11 | 63, 1484, 4378, 4137, 496 | 63, 91, 81, 82, 36
10,13 | 43, 810, 3983, 5399, 702 | 43, 62, 62, 57, 34
11,13 | 54, 1154, 4135, 4390, 356 | 54, 78, 72, 62, 34

Standalone integer replay (exact cross products with safe-integer guards, no floating-point interval geometry):
```js
function mul(a,b){let z=a*b;if(!Number.isSafeInteger(z))throw Error("overflow");return z}
const less=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v,H,D){let out=[];for(let [l,r] of c){
 let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);
 for(let k=i;k<=j;k++){let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);if(less(L,R))out.push([L,R])}
}return out}
function width(c){let w=[0,1];for(let [l,r]of c)w=mx(w,[mul(r[0],l[1])-mul(l[0],r[1]),mul(r[1],l[1])]);return w}
let U=[1,2,4,5,7,8,10,11,13],H=2,D=27,total=[0,0,0,0,0],maxcap=[0,0,0,0,0];
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
 let removed=[U[i],U[j]],spine=U.filter(v=>!removed.includes(v)).concat(14),c=[[[0,1],[1,2]]];
 for(let v of spine)c=clip(c,v,H,D);
 let counts=[0,0,0,0,0],caps=[0,0,0,0,0];
 function go(a,c){
  let r=5-a.length;if(!c.length)throw Error(["empty",removed,a]);if(!r)return;
  let w=width(c),bound=r===1?Math.floor(mul(2*H,w[1])/mul(D,w[0])):Math.floor(mul(r*2*H*(D-2*H),w[1])/mul(D*(D-2*r*H),w[0]));
  caps[a.length]=Math.max(caps[a.length],bound);
  for(let v=(a.at(-1)||1);v<=bound;v++){counts[a.length]++;go([...a,v],clip(c,v,H,D))}
 }
 go([],c);console.log({removed,counts,caps});
 total=total.map((x,k)=>x+counts[k]);maxcap=maxcap.map((x,k)=>Math.max(x,caps[k]))
}
console.log({total,maxcap})
```

Three archive lenses: [physical Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) retain the true safe components; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) explains stopping at a certified interval; [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) price the finite depth. Compare Ramanujan's [four-coordinate containment](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa933952b9a0d0ce968ceda5201f3d9971ae2c62) and the actual Cprime residual: fixed 14 is a concrete branch where the cover obstruction has been excluded, without claiming a general Vitali alignment theorem.
