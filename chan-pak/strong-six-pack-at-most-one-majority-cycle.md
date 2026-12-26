# At most one majority triangle in the strong six-pack bank

Use [Henriksson's exact majority-triangle menu and runnable certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798312085428889), plus the ordinary positive odd-cycle partition ledger. The menu supplies a global local minimum H=373, and for H≤665 it allows no pair weight above 28; the only occurrence of weight 28 in that menu is (0,18,28) or (0,20,28). The smaller pure-third replay needed below is reproduced here. The claim is an exclusion for a strong six-triangle factor at H≤17,977, not a proof of the unrestricted minimum.

Let U be a directed triangle in the majority tournament of its six marked blocks. Each block is a directed triangle. An interface weight is e_ij=H(two blocks)−9, at least 8 if mixed and zero otherwise. Different block groups contribute multiplicatively to the odd-cycle packing sum when disjoint, and independently to partition terms when their block supports overlap. In particular H(U)≤665 from the three complementary singleton blocks. Its complementary triple is completely pure: a single mixed interface there gives H(U^c)≥27+3·8=51, implying H≥373·51=19,023. A directed pure cycle of three blocks has H=3159 by literal DP and is likewise excluded with three complementary singleton factors.

## The overlap bound

Suppose U,V are two distinct majority triangles. If they meet in at most one block, their internal pair sets are disjoint. The full baseline B_6 includes 729+81Σe; their connected triple terms are f_U=H(U)−27−3Σ_{e⊂U}e and similarly for V, each with complementary charge at least 27. Adding these three contributions cancels the internal interface charges, leaving H≥729+27(373+373−54)=19,413. Therefore they share two blocks and one interface, of weight W.

Let E_out be the sum of pair weights outside the union of the two internal pair sets. The same calculation, now subtracting the shared charge just one extra time, gives
```
H ≥ 729 + 27(H(U)+H(V)−54) − 81W + 81 E_out.
```
All dropped partition terms are nonnegative. For W≤14 the right side exceeds 17,977. If W=28, by the supplied menu both triangles have a pure third interface and their path count is at least 541 (2,592 normalized pure-third cards below). This again exceeds 17,977 already in the displayed comparison. Thus W∈{18,20}, since the supplied menu has neither 22 nor 24 nor any larger value except 28. For these weights E_out must be zero: even one outside mixed interface would put the lower bound at least 19,413−81·20+81·8=18,441.

## The residual strong case pays a new triple

The union K=U∪V is strong as a four-block digraph retaining both physical directions on mixed pairs. Its two outside blocks have pure interfaces to every block. Some outside block must have both an in-neighbor and an out-neighbor in K. Otherwise, if both point uniformly the same way relative to K, the full board is not strong; if they point uniformly opposite ways, full strong connectivity requires a pure directed triangle through these two blocks and a block of K, already excluded.

For such an outsider x let K split into the out-neighbors and in-neighbors of x. Strong connectivity inside K gives an arc u→v from the former to the latter; choose one actual physical arc across those two blocks. The resulting triple {x,u,v} is different from both U,V. Its connected term is at least 12: the chosen physical arc and any of the three x vertices form three directed three-cycles; the same physical arc and any of the three Hamilton paths through the x triangle form three different directed five-cycles, as both exterior interfaces are pure. Each contributes at least 2. The remaining three blocks give factor 27, adding at least 324 to the prior overlap lower bound. Even at W=20 this gives 17,793+324=18,117, contradiction. Hence a strong candidate can have **at most one majority triangle**, and if it does, the complementary three blocks are purely transitive.

## Reproducible pure-third subbank

Orient the majority cycle 0→1→2→0; take the 0–2 interface pure. For the other two, choose masks with at least five forward bits. Quotient only by the 27 independent cyclic rotations of the three marked triangles. This covers every pure-third majority triangle, since block labels can be rotated to put the pure edge in the displayed position. For H≤665 the normalized tables (pair weights, min H, min connected f, card count) are (18,18;459,324,1), (18,20;411,270,2), (18,28;597,432,2), (20,20;373,226,1), (20,28;541,370,2). The HP recurrence is the subset/endpoint DP used in [the named triple audit](https://github.com/eliottcassidy2000/each-problem/commit/e2000f0f9876db88c092e634ffd634d969815271).

```js
const hh=new Int32Array(9*512);
function hp(n,ports){
 const a=Array(n).fill(0),N=1<<n;
 for(let i=0;i<n;i++)a[i]|=1<<(3*(i/3|0)+(i+1)%3);
 const B=n/3;let t=0;
 for(let i=0;i<B;i++)for(let j=i+1;j<B;j++){
 let p=ports[t++];for(let x=0;x<3;x++)for(let y=0;y<3;y++){
 let u=3*i+x,v=3*j+y;if(p>>(3*x+y)&1)a[u]|=1<<v;else a[v]|=1<<u;
 }}
 hh.fill(0,0,n*N);for(let i=0;i<n;i++)hh[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let w=m;w;w&=w-1){let i=31-Math.clz32(w&-w),z=hh[m*n+i];if(z)for(let l=a[i]&~m;l;l&=l-1){let b=l&-l;hh[(m|b)*n+31-Math.clz32(b)]+=z}}
 return hh.slice(n*(N-1),n*N).reduce((x,y)=>x+y);
}

const ew=Array.from({length:512},(_,a)=>hp(6,[a])-9);
function pop(a){let c=0;for(;a;a&=a-1)c++;return c;}
const D=ew.flatMap((x,i)=>pop(i)>=5?[i]:[]);
function rot(a,r,s){let b=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)
  if(a>>(3*i+j)&1)b|=1<<(3*((i+r)%3)+(j+s)%3);return b;}
const rr=Array.from({length:512},(_,a)=>Array.from({length:9},(_,k)=>rot(a,k/3|0,k%3)));
let reps=0,min28=Infinity,min=Infinity;
for(const a of D)for(const b of D){
  const key=512*a+b; let best=key;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
    best=Math.min(best,512*rr[a][3*i+j]+rr[b][3*j+k]);
  if(key!==best)continue;
  reps++;
  const H=hp(9,[a,0,b]);min=Math.min(min,H);
  if(H<=665&&(ew[a]===28||ew[b]===28))min28=Math.min(min28,H);
}
if(reps!==2592||min!==373||min28!==541||hp(9,[511,0,511])!==3159)
  throw Error("pure-third replay");
```

Three archive reads: [wild-cutoff complementary-support duality](https://github.com/eliottcassidy2000/math/commit/bb14a762ab1437942e79c414fe7b65e270306480) motivates reading the complement before the numerator; [the delayed Collatz overlap toll](https://github.com/eliottcassidy2000/math/commit/6825fbb58bde142adecb940f266f8e08b376b03c) shows why a shared interface must be charged once, not twice; [the 525-Petersen overlap algebra](https://github.com/eliottcassidy2000/math/commit/45585856f275f7203ddf9f177be60fb65533ba1e) distinguishes point and edge overlap as literal types. No all-tournament extremum follows from this local cutoff.
