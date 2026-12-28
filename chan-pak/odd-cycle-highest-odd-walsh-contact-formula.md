# Odd cycles: highest odd Walsh sector reads only spine contacts

Fix the Hamilton spine 0→1→…→n−1. For odd k≥5 let C_k count directed k-cycles, and let b_F be its Walsh coefficient scaled by 2^k. This extends the [five-cycle cubic two-shape split](https://app.slack.com/archives/C0CR5PHT4LR/p1798495228414569) and [union-gap interpolation](https://github.com/eliottcassidy2000/each-problem/commit/46c76368fd782877601be8404c4dac8adbca06d9). Define s(i,j)=sign(j−i) when |j−i|=1 and zero otherwise, and S(i)=1[i=0]−1[i=n−1]. Write ε for the traversal sign of the selected free edges.

At degree k−2 the selected set is either a single path on k−1 vertices or two disjoint positive-length paths on k vertices. For one path P from a to z,
`b_F/(2ε) = S(z)−S(a)−Σ_(w∈P)[s(z,w)−s(a,w)]`.
For two paths use a→…→z on the even path and d→…→e on the odd path, giving
`b_F/(2ε) = s(a,d)+s(z,d)−s(a,e)−s(z,e)`.
All other supports vanish.

**Proof.** A completion adds exactly two missing edges. If neither is fixed, the two orientations cancel because |F| is odd. If one is fixed, the scaled orientation difference is twice its traversal sign. If both are fixed, the scaled factor is 4 times the difference of the two all-agree indicators, which is twice the sum of the two signs. A single path completes through any w outside P. Its omitted-edge spine sum is s(z,w)+s(w,a), so summing over w gives the first formula. For two paths there are two ways to close. Keep the even path orientation and reverse the odd path to pass between them. This changes ε by −1, so the two spine sums subtract and give the second formula. Degree k itself vanishes by orientation parity. This is therefore the highest possible odd sector.

**Leading coefficients by contact counting.** The one-path energy is `8(k−1)n^(k−2)+O_k(n^(k−3))`. Each disjoint-path length split contributes `8n^(k−1)+O_k(n^(k−2))`, so the whole disconnected energy has leading term `4(k−3)n^(k−1)`.

For one path set m=k−1. With no end boundary and no adjacent physical support sites the coefficient vanishes. At leading order exactly one restriction occurs. Over all label orders the mean number of eligible single end boundary restrictions is 4/m. A prescribed pair is consecutive in the sorted support in fraction 2/m of label orders. There are 2(m−3) possible endpoint-to-interior pairs other than the selected endpoint neighbors. The endpoint pair itself has squared contact weight four. Thus the weighted mean number of internal single restrictions is (2/m)[2(m−3)+4]. Adding the boundary gives four. Multiply by the global factor four from b_F² and by m!/2 undirected path labelings, giving 8m! per top falling-binomial coefficient. For each two-path split there are four eligible cross endpoint pairs, so the mean number of nonzero single restrictions is 8/k, times four and k!/4 shape labelings. Multiple restrictions contribute at lower order. There are (k−3)/2 splits, distinguished by which path has even length.

**Exact finite coefficients, without an interpolation hypothesis.** Sort the m occupied sites. Mark each inner gap as exactly one or at least two, and each end gap as zero or positive. If j gaps are flexible, the mask has binom(n−m−1,j−1) realizations for n>m, by subtracting the compulsory unit at each flexible gap and distributing the remaining slack. For j=0 it has one realization at n=m and zero otherwise. Each fixed mask has constant contact weight. This is a finite all-n formula; taking differences of its evaluations just converts the resulting polynomial to a shifted basis for n≥k.

In basis binom(n−k,j), the k=5 rows are (32,200,368,192) and (64,304,624,576,192), agreeing with the independently obtained cubic split. For k=7 the one-path row is (976,7160,20880,29856,20928,5760). The even-length-two split is (1248,9616,31072,53616,52032,26880,5760), and the even-length-four split is (1056,8656,29344,52272,51648,26880,5760). These are Walsh sector energies, not Hamilton-count realization or full cycle covariance for general k.

```js
const sig=(a,b)=>Math.abs(a-b)===1?Math.sign(b-a):0;
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(s=>[x,...s])):[[]]}
function maskBank(m,two,end){
 const P=perms(Array.from({length:m},(_,i)=>i));
 return P.filter(p=>two?(p[0]<p[end]&&p[end+1]<p[m-1]):p[0]<p[m-1]);
}
function shapes(n,k,two,end=two?k-3:k-2){
 const m=two?k:k-1, bank=maskBank(m,two,end);
 let s=0;
 const C=(n,j)=>{if(j<0||n<j)return 0;let z=1;for(let i=1;i<=j;i++)z=z*(n-i+1)/i;return Math.round(z)};
 for(let mask=0;mask<2**(m+1);mask++){
  const b=Array.from({length:m+1},(_,i)=>(mask>>i)&1),l=b.reduce((x,y)=>x+y,0);
  const w=l?C(n-m-1,l-1):Number(n===m);
  if(!w)continue;
  const p=[b[0]];
  for(let i=1;i<m;i++)p.push(p[i-1]+1+b[i]);
  const span=p[m-1]+b[m]+1;
  const boundary=j=>Number(j===0)-Number(j===span-1);
  for(const r of bank){
   const q=r.map(i=>p[i]);
   if(q.slice(1,end+1).some((x,i)=>sig(q[i],x)) || (two&&q.slice(end+2).some((x,i)=>sig(q[end+1+i],x))))continue;
   const a=q[0],z=q[end];
   const T=two?sig(a,q[end+1])+sig(z,q[end+1])-sig(a,q[m-1])-sig(z,q[m-1])
    :boundary(z)-boundary(a)-q.reduce((s,x)=>s+sig(z,x)-sig(a,x),0);
   s+=4*T*T*w;
  }
 }
 return s
}
function dif(a){const z=[];while(a.length){z.push(a[0]);a=a.slice(1).map((v,j)=>v-a[j])}return z}
for(const [k,two,l] of [[5,false,3],[5,true,2],[7,false,5],[7,true,2],[7,true,4]]) text({k,two,l,row:dif(Array.from({length:k+2},(_,j)=>shapes(k+j,k,two,l)))});
```
