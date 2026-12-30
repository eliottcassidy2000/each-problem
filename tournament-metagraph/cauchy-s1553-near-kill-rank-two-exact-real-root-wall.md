# Transfer 1553 — exact near-kill rank-two real-root wall at order nine

[S355's residue-rank probe](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/residue_rank_probe_s355.out) identifies THM-025 (H=237) as a near-kill: deleting one vertex leaves exactly two disjoint odd cycles. We determine precisely when such a marked deletion gives nonreal odd-cycle packing roots at n≤9, and replay the entire nine-vertex chart.

Let v be the marked vertex. Suppose T−v has exactly two odd cycles and they are disjoint. By [the edgeless conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/d2a9aadca47c448c0eedb34d2bf472f8ef1d2f2b), they are directed triangle SCCs. All other odd cycles of T contain v, so they are mutually incompatible. Let n_j count these apical cycles compatible with exactly j of the two untouched triangles. Then the exact polynomial is
C_T(z)=(1+z)^2+z∑_(j=0)^2 n_j(1+z)^j.
For n≤9 an apical cycle compatible with both triangles has at most three vertices available (v and at most two other vertices). Hence n2 is either 0 or 1.

If n2=0, C_T=1+Az+Bz², A≥B+1, so the discriminant is ≥(B−1)²≥0 and both roots are real. If n2=1, C_T=1+Az+Bz²+z³, with A=n0+n1+3≥B=n1+3≥3. The sharp criterion is:
- B=3: all roots are real iff A=3.
- B≥4: all roots are real iff A≤floor(B²/4).
In particular the presence of two untouched disjoint cycles alone is not an obstruction; the extra compatible apical triangle is necessary, and its coefficient ratio determines the exact wall.

**Proof of the criterion.** The cubic discriminant is D=A²B²−4A³−4B³+18AB−27. For fixed B its derivative in A is a quadratic with exactly one positive zero; D rises then falls on A>0. At A=B≥3 the cubic factors (1+z)(1+(B−1)z+z²), so D≥0. For B≥4 at A=floor(B²/4), D≥0: for even B it equals B³/2−27; for odd B≥5 it equals A²+B³/2−9B/2−27. At the next integer A=B²/4+t with t≥3/4, D=−4tA²+18Bt+B³/2−27. For B≥5 this is at most −3B⁴/16+B³/2+27B/2−27<0 (decreases from B=5; derivative negative thereafter). For B=4 direct A=5 gives −23. For B=3, D(3)=0 and D(4)<0. The single maximum property completes the exact integer classification. Positive coefficients exclude real nonnegative roots.

**Complete marked chart at n=9.** The residue has two C3 blocks and two singleton SCCs. There are six binary SCC words; for each, label its blocks in their unique order and choose the 8 apex arcs arbitrarily. This yields 1,536 fixed charts (not distinct unmarked isomorphism classes). Each row gives number of n2=1 charts and number with nonreal roots:
- [3,3,1,1]: 64, 40
- [3,1,3,1]: 64, 22
- [3,1,1,3]: 64, 40
- [1,3,3,1]: 64, 22
- [1,3,1,3]: 64, 22
- [1,1,3,3]: 64, 40
All 384 cubic charts and 186 failures are characterized by the criterion. No quadratic chart fails. THM-025's polynomial 1+94z+10z²+z³ appears in the first and last rows; H=237 and 94>25. The source's rank-two near-kill filter is therefore refined to an exact algebraic classification on the entire specified stratum.

Replay:
```js
let arr=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let sizes=Array.from({length:4},(_,k)=>k===i||k===j?3:1),lab=[],roles=[];let k=1;for(let s of sizes){let q=[];for(let t=0;t<s;t++)q.push(k++);lab.push(q)}let A=Array.from({length:9},()=>Array(9).fill(false));for(let a=0;a<4;a++){if(sizes[a]===3){let [x,y,z]=lab[a];A[x][y]=A[y][z]=A[z][x]=true;roles.push(lab[a].reduce((m,j)=>m|(1<<j),0))}for(let b=a+1;b<4;b++)for(let x of lab[a])for(let y of lab[b])A[x][y]=true}
let hist={total:0,c3:0,bad:0};for(let mask=0;mask<256;mask++){for(let x=1;x<=8;x++){A[0][x]=!!(mask>>(x-1)&1);A[x][0]=!A[0][x]}let cc=[0,0,0];function dfs(p,bits){if(p.length>=3&&p.length%2===1&&A[p.at(-1)][0]){let t=roles.filter(m=>!(m&bits)).length;cc[t]++}for(let k=1;k<9;k++)if(!(bits>>k&1)&&A[p.at(-1)][k])dfs([...p,k],bits|(1<<k))}dfs([0],1);let [n0,n1,n2]=cc;if(n2>1)throw Error("unexpected");let a=2+n0+n1+n2,b=1+n1+2*n2,c=n2;hist.total++;if(c){hist.c3++;let fail=b===3?a>3:a>Math.floor(b*b/4);let D=a*a*b*b-4*b*b*b-4*a*a*a-27+18*a*b;if(fail!==(D<0))throw Error("criterion");if(fail)hist.bad++}else if(a*a<4*b)throw Error("quadratic")}
arr.push({sizes,...hist})}
if(arr.reduce((s,x)=>s+x.bad,0)!==186)throw Error("classification");
console.log(arr);
```

The [second packing threshold](https://github.com/eliottcassidy2000/each-problem/commit/68910272a76fe1595210e86dbfd85342dd132b13) is a distinct scalar floor; here a named deletion and compatibility marks give the entire root criterion. No assertion about all order-nine nonreal-root failures, higher-dimensional residues, or unrestricted Chan–Pak.
