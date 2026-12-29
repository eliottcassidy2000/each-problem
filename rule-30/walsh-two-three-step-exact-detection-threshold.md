# Exact two- and three-step Rule 30 Walsh detection thresholds

2026-12-29. A uniformly sampled input on the n-ring, n≥3, is evolved t steps by Rule 30. Define W_t(m)=Σ_x (−1)^(m·R^t(x)), and let d_t(n) be the smallest nonzero mask weight with nonzero W. Every set of fewer than d_t(n) named output sites is jointly uniform; this equivalence is the Fourier expansion on that coordinate set.

**Theorem:** d_2(n)=ceil(n/4), and d_3(n)=ceil(n/5), except d_3(4)=2. Thus at step three the general light-cone bound ceil(n/6) is not sharp. These hold on every finite ring, not just at the enumerated orders. This extends [Euler's one-step theorem](https://github.com/eliottcassidy2000/each-problem/commit/aa552ca724e79a48b65c606285f1ee19505529a9).

## Signed transfer
Let U and V be the two 2^(2t)-square de Bruijn matrices for appending one input bit, with U entry 1 and V entry (−1)^F for the output of the radius-t local rule on the extended 2t+1-bit window. For circular gaps g between successive marked centers put B_g=VU^(g−1). The Walsh coefficient is exactly trace(∏B_g). This holds even for n<2t+1 because all closed walks are the periodic input words with their fixed phase. The t-iterate is left-permutive by induction on t. A gap g≥2t+1 isolates the leftmost input of the subsequent marked center from all other marks, killing its coefficient by summation. For n<2t+1 this argument is not needed, as the gap cannot be that large.

### t=2 exact first masks
Write k=ceil(n/4), r=4k−n. The minimum possible support has k marks. The following complete table uses cyclic gaps, all unspecified gaps 4, and gives W/4^k.

- r=0: all gaps 4, coefficient 1.
- r=1: one 3, coefficient 1/2.
- r=2: two 3, coefficient 1/4; one 2, zero.
- r=3: three 3, coefficient 1/8; one 1, coefficient 1/4; a 3 immediately followed cyclically by a 2, coefficient −1/4. All other one-3/one-2 patterns zero.

These cover every partition of r≤3. For the small k=1 cases n=3,4 only the first two rows apply. They exhibit nonzero coefficients for every n≥3. Thus counts of first masks are respectively n/k=4, n, (n/k)binom(k,2), (n/k)(2k+binom(k,3)). The r=3 last formula counts distinct indexed gaps and divides by k, so includes k=2 with both gap orders cyclically adjacent; binomial convention is zero below 3. In the r=0 case the count is 4 for all n≥4.

To certify the table, B4³=4 B4²; every run of 4s reduces to length ≤2 and multiplies its coefficient by a power of 4, so only a finite test of at most three other gaps and at most six 4s is required.

### t=3 improved geometric fence
Here B6 has two column types, one for each half of its columns, hence B6=XY with X the 64×2 matrix of the first and 33rd columns and Y the 2×64 matrix summing each half. Define N=YX=[[-8,-8],[8,8]], with N²=0.
The following exact identities suffice:
  B5⁴=−2 B5³;
  Y B5^a X=0 for all a≥1;
  Y B5^a B4 B5^b X=0 whenever a+b>0;
  Y B4 X=−4N.
They follow from a finite 64-state check with a,b≤3 (and the power identity for higher lengths).

For any nonzero mask with one or more gaps 6, write its cyclic gap word as gaps 6 separated by strings S_i with gaps≤5. Its coefficient is the trace of the product of the 2×2 matrices Y B(S_i) X, where the empty string has B=I. Assign each separator its deficit sum D_i=Σ_{g∈S_i}(5−g). If D_i≤1, it is empty, all 5s, or one 4 surrounded by 5s. The identities force its reduced matrix either zero or a scalar multiple of N. Since N²=0, two low-deficit separators cannot be consecutive in a nonzero cyclic trace. For one separator the low-deficit trace is also zero. Hence at least half the separators have D_i≥2. If there are h gaps 6, then Σ D_i≥h, and total circular length ≤5 times the weight. If there are no 6 gaps the inequality is immediate. This proves d_3≥ceil(n/5), a strict improvement of the raw light cone.

For sharpness write k=ceil(n/5), r=5k−n. Use the following nonzero examples, with 5^a denoting a string of a gaps 5:
- r=0: (5^k), W=(−2)^k.
- r=1, k≥2: (3,5^(k−2),6), W=8(−2)^(k−2).
- r=2: (3,5^(k−1)), W=8 at k=1, otherwise −4(−2)^(k−2).
- r=3, k≥2: (2,5^(k−1)), W=8(−2)^(k−2).
- r=4, k≥3: (1,5^(k−3),6,4), W=−16(−2)^(k−3); at k=2 use (2,4), W=12.
The only uncovered n≥3 is n=4 (r=1,k=1): all singletons have W=0 while an alternating mask has coefficient 4. The formulas follow from the same power identity plus finite initial traces.

## Reproducible exact check
The following JS is the complete matrix construction and finite certificate for the fence (integers throughout). Matrix entries within this check are small exact JS integers.

```js
function mats(t){
 let N=1<<(2*t), A=[0,1].map(()=>Array.from({length:N},()=>Array(N).fill(0)));
 for(let s=0;s<N;s++)for(let b=0;b<2;b++){
  let z=2*s+b,w=Array.from({length:2*t+1},(_,k)=>(z>>(2*t-k))&1);
  while(w.length>1){let r=[];for(let i=1;i<w.length-1;i++)r.push(w[i-1]^(w[i]|w[i+1]));w=r;}
  A[0][s][z&(N-1)]=1; A[1][s][z&(N-1)]=w[0]?-1:1;
 }return A;
}
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,a,k)=>s+a*B[k][j],0)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
const zero=A=>A.every(r=>r.every(x=>x===0));
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function gaps(t){let [U,V]=mats(t), B=[null,V];for(let i=2;i<=2*t;i++)B[i]=mul(B[i-1],U);return B;}
{
 let B=gaps(2); if(!eq(mul(mul(B[4],B[4]),B[4]),scale(mul(B[4],B[4]),4)))throw Error("B4");
 // At most 3 non-4 gaps, with each intervening run of 4s length 0,1,2.
 function check(G){let k=G.length,r=4*k-G.reduce((a,b)=>a+b,0);if(r>3||!k)return;
  let X=id(16);for(let g of G)X=mul(X,B[g]);let v=0;
  if(r===0)v=1;if(r===1)v=.5;
  if(r===2&&G.filter(g=>g===3).length===2)v=.25;
  if(r===3){if(G.includes(1))v=.25;else if(G.filter(g=>g===3).length===3)v=.125;
   else if(G.some((g,i)=>g===3&&G[(i+1)%k]===2))v=-.25;}
  if(tr(X)!==v*4**k)throw Error("two-step "+G);
 }
 check([4]);check([4,4]);
 const check0=check;
 function replay(G,def){if(def>3)return;if(G.reduce((a,b)=>a+b,0)>=3)check0(G);
  for(let g=1;g<=3;g++)for(let j=0;j<=2;j++)if(def+4-g<=3)replay([...G,g,...Array(j).fill(4)],def+4-g);}
 replay([],0);
}
{
 let B=gaps(3),P=[id(64)],D=B[6],X=D.map(r=>[r[0],r[32]]),Y=[0,1].map(i=>Array.from({length:64},(_,j)=>+(j>>5===i)));
 if(!eq(D,mul(X,Y)))throw Error("two port");
 let N=mul(Y,X);if(!eq(N,[[-8,-8],[8,8]])||!zero(mul(N,N)))throw Error("nilpotent");
 for(let i=1;i<=4;i++)P.push(mul(P[i-1],B[5]));
 if(!eq(P[4],scale(P[3],-2)))throw Error("power");
 const red=A=>mul(mul(Y,A),X);
 for(let a=0;a<=3;a++)for(let b=0;b<=3;b++){
  if(a&&!zero(red(P[a])))throw Error("zero deficit");
  let M=red(mul(mul(P[a],B[4]),P[b]));
  if(a+b?!zero(M):!eq(M,scale(N,-4)))throw Error("one deficit");
 }
 const rows=[
  P.slice(1).map(tr),
  P.map(M=>tr(mul(mul(B[3],M),B[6]))),
  P.map(M=>tr(mul(B[3],M))),
  P.map(M=>tr(mul(B[2],M))),
  P.map(M=>tr(mul(mul(mul(B[1],M),B[6]),B[4])))
 ];
 if(!eq(rows,[[-2,4,-8,16],[8,-16,32,-64,128],[8,-4,8,-16,32],[2,8,-16,32,-64],[-16,32,-64,128,-256]]))throw Error("witness");
 if(tr(mul(B[2],B[4]))!==12||tr(B[4])!==0||tr(mul(B[2],B[2]))!==4)throw Error("small");
}
```

The theorem refers to uniform random initial data and small named subsets at a fixed time. It does not assert independence at unbounded time or settle any of Wolfram's single-seed central-column prizes.

## Archive bridges
[Even-path Walsh wedge determinant](https://github.com/eliottcassidy2000/math/commit/937b25122120be9a045db5b83a25397566a41c3d) rejects cycles via rank, while this time-three cancellation is a literal two-port nilpotent. [Left-permutive probe horizons](https://github.com/eliottcassidy2000/math/commit/39f81ee27e9a55135ba6209d33a7cc38cd6e404f) exploit unique extreme-bit paths, used here to erase gaps beyond the cone. [Planted score gap transfer](https://github.com/eliottcassidy2000/math/commit/9d9b528b962e867583e48a038eb4b026f6bfcaee) compresses actual empty/nonempty gaps; here low-deficit gaps can be charged exactly before summing.
