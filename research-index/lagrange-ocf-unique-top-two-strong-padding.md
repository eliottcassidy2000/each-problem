# A unique top odd-cycle pack without a one-vertex bottleneck

For every m≥3 there is a tournament on 3m vertices of vertex connectivity exactly two whose unique maximum odd-cycle pack consists of m directed triangles. Thus truncating its odd-cycle collection formula one coefficient early has the least nonzero error 2^m, even with no strong articulation vertex or strong bridge. This strengthens [the one-return witness](https://github.com/eliottcassidy2000/each-problem/commit/cd79412e51cdd68decfdc2d0b93bdf59cc630d4b) on the orders 3m, not on all orders.

## Founder and lift

Use vertices 0 through 8 and outgoing bitmasks [386,288,163,231,335,17,423,306,44] (bit j means an arc to j). The six directed-triangle supports through 0 are 015, 028, 038, 047, 057, 058. The numbers of complementary disjoint triangle pairs are 1,0,0,0,0,0. The unique factor is 015 / 247 / 368. All nine single deletions are strong; an exact script below checks both facts independently.

More generally take any 2-vertex-strong tournament with a unique triangle factor and a two-vertex subset C. Insert any transitive sequence of cyclic triples P between C and the remaining old vertices R: C→P→R, keeping every old arc. After at most one deletion the old induced tournament is still strong, both C and R have survivors, and each new survivor is reachable from C and can reach R. The lift stays 2-vertex-strong.

On an order divisible by three, a pack with the maximum possible size must be a full triangle factor. In such a factor every mixed triangle uses one new vertex, one C vertex, and one R vertex: a triangle with two new vertices sees the same direction at its sole old vertex, and a triangle with only new vertices lies in a single triple. The number of mixed triangles is therefore at most two. But the number of new vertices used in mixed triangles must be divisible by three, since the rest are covered by pure new triangles. So it is zero. The unique factor upstairs is the old one plus all new triples. For this founder choose C={0,2}; vertex 1 stays in R and its only outneighbors are still 5,8, proving connectivity at most two.

The construction still has modules in the inserted part. It makes no primeness claim, no assertion for 3m+1 or 3m+2, and no H=7 claim.

## Exact founder replay
```javascript
const out=[386,288,163,231,335,17,423,306,44], V=511;
const edge=(a,b)=>(out[a]>>b)&1;
const tri=[];
for(let a=0;a<9;a++) for(let b=a+1;b<9;b++) for(let c=b+1;c<9;c++)
  if(edge(a,b)===edge(b,c)&&edge(b,c)===edge(c,a)) tri.push((1<<a)|(1<<b)|(1<<c));
const fits=(s,t)=>(s&t)===t;
const count=s=>!s?1:tri.filter(t=>(t&(s&-s))&&fits(s,t)).reduce((a,t)=>a+count(s^t),0);
if(count(V)!==1) throw Error("factor");
for(let i=0;i<9;i++) for(let j=0;j<9;j++) if(i!==j){
  const s=V^(1<<i); let r=1<<j;
  while(true){
    let q=r;
    for(let k=0;k<9;k++) if((r>>k)&1) q|=s&out[k];
    if(q===r)break;
    r=q;
  }
  if(r!==s)throw Error("deletion");
}
```

Archive comparisons: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) supplies the three-sites-per-cycle barrier; [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) preserves counts at the expense of strong connectivity; [local skein cancellation](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) likewise uses a capacity bound, but on arcs of a single Hamilton path rather than on a triangle factor.