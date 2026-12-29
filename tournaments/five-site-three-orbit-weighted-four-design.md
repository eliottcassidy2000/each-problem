# Three physical five-site circulation orbits give an exact weighted spherical 4-design

The [24 regular-five frame](https://github.com/eliottcassidy2000/each-problem/commit/4a78ebb5c8f54601c54922388ebe7beef699b190) has anisotropic fourth moments. In the same real six-dimensional cycle space of K5, restrict physical rays to nonzero circulations with raw coordinates in {-1,0,1}, normalized to unit length. In this class, **no two physical relabeling orbits suffice**, even with unequal weights, but three suffice. A concrete design mixes the uniform oriented triangle, square, and bowtie banks with total weights **3/20, 2/5, 9/20**, respectively. Bowties are two triangles sharing just one vertex, with two independent cycle directions. The respective bank sizes are 20,30,60. All are antipodal.

## Two-orbit obstruction

Let m be the number of used edges and w the number of unordered used edge pairs sharing a vertex. Eulerian support and its complement force m in {3,4,5,6,7,10}, with w respectively {3,4,5,10,15,30}. Indeed for m<=5 the support is a single cycle (a degree-four vertex would require at least six edges); up to complements the only other case is full support. The uniform labeled orbit has E[u_e^4]=1/(10m), and for incident distinct e,f it has E[u_e^2u_f^2]=w/(30m^2).

Let D be the signed incidence of K5. The orthogonal cycle projector P=I-D^T D/5 has diagonal 3/5 and absolute incident off-diagonal 1/5. Uniform spherical fourth moments in rank six are (P_ij P_kl+P_ik P_jl+P_il P_jk)/48. Thus an orbit mixture needs the pair of averages (E[1/m], E[w/m^2])=(9/40,11/40). The first forces one of m=3,4 and one of m=5,6,7,10 for a two-orbit answer. None of these eight line segments contains the stated point, as the exact determinant check below verifies. This excludes all two-orbit choices in the specified physical class, not arbitrary real-weight directions.

## Three-orbit replay

For lexicographic edge coordinates label a raw oriented cycle by its ±1 edge increments. The weighted fourth entry, multiplied by 4800, is the sum of signed coordinate products on the bowties plus four times the corresponding sum on squares and triangles. Write N=5I-D^TD. The spherical entry multiplied by 4800 is four times its three Wick pair products of N entries. Check every nondecreasing 4-index tuple; antipodality gives odd moments and summing over the last repeated index gives the second moments from the fourth.

```js
const E=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const idx=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
function cycle(p){
  const a=Array(10).fill(0);
  p.forEach((i,k)=>{const j=p[(k+1)%p.length];a[idx(i,j)]+=i<j?1:-1;});return a;
}
const C=[[],[],[]], keys=C.map(()=>new Set());
function save(j,a){let k=a.join();if(!keys[j].has(k)){keys[j].add(k);C[j].push(a);}}
function perm(p,left){
 if(left.length){for(const i of left)perm([...p,i],left.filter(j=>i!==j));return;}
 const t=cycle(p.slice(0,3)),s=cycle(p.slice(0,4)),r=cycle([p[0],p[3],p[4]]);
 save(0,t);save(1,s);
 for(const a of [-1,1])for(const b of [-1,1])save(2,t.map((x,i)=>a*x+b*r[i]));
}
perm([],[0,1,2,3,4]);
if(C.map(a=>a.length).join()!=="20,30,60")throw Error("bank");
const N=(i,j)=>5*(i===j)-E[i].reduce((s,v,k)=>s+E[j].reduce((t,w,l)=>t+(v===w?(-1)**(k+l):0),0),0);
for(let i=0;i<10;i++)for(let j=i;j<10;j++)for(let k=j;k<10;k++)for(let l=k;l<10;l++){
 const actual=C.reduce((z,O,h)=>z+(h===2?1:4)*O.reduce((s,a)=>s+a[i]*a[j]*a[k]*a[l],0),0);
 const want=4*(N(i,j)*N(k,l)+N(i,k)*N(j,l)+N(i,l)*N(j,k));
 if(actual!==want)throw Error([i,j,k,l,actual,want]);
}
for(const p of [3,4])for(const [m,w] of [[5,5],[6,10],[7,15],[10,30]]){
 // integer multiples of (X_p-X_target,Y_p-Y_target) and (X_m-X_target,Y_m-Y_target)
 const Ax=40*p-9*p*p,Ay=40*p-11*p*p;
 const Bx=40*m-9*m*m,By=40*w-11*m*m;
 if(Ax*By===Ay*Bx)throw Error("two-orbit line");
}
```
