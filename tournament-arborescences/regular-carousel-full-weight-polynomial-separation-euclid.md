# Regular 33-site carousel: run reversal does not preserve weighted Hamilton path polynomial

Let T be the 11-site regular chiral founder in [Euclid's pencil certificate](https://github.com/eliottcassidy2000/each-problem/commit/2527af8cfd243b1d5a5477841f9752dae7966c0b). Define W_G(z)=Σ_{directed Hamilton permutations π} z^{backward arcs relative to π}. These are Hamilton path representatives before dividing by automorphism order. The full chart Hamming weight polynomial is W_G/|Aut(G)| (free action); the fixed spine edges are forward, so the backward arc count is exactly that chart weight. The earlier [run reversal theorem](https://github.com/eliottcassidy2000/each-problem/commit/bd8a7451d659ce1714705b00400f0ac8e39754b5) gives equality of W(1) for A=C3[T,T,T] and B=C3[T^op,T,T] but the **whole weighted polynomial differs**:

    W_A(2) ≡ 798 (mod 1009)
    W_B(2) ≡ 433 (mod 1009).

This is a certificate of unequal integer polynomials, not an approximate estimate. The normalized probability distributions over Hamilton permutations differ too because W_A(1)=W_B(1). Chart polynomials differ additionally already in their totals due to the rotation stabilizer (|Aut(A)|=3|Aut(T)|³ and |Aut(B)|=|Aut(T)|³); the modular result even separates the path-weight distributions after removing that trivial symmetry effect. It makes no claim of minimal order.

## Exact all-run compiler
For each permutation of the 11 internal vertices record the bitmask m of adjacent backward arcs (positions where a run must break) and its full backward count w. Let g(m)=Σ z^w over permutations with exact m. The subset-zeta transform G(c)=Σ_{m⊆c}g(m) counts all permutations for a composition with cut mask c, weighted by **all** internal backward arcs. For T^op the transform is G(rev(c)) because reversing the entire permutation preserves backward arcs and reverses the cut order. The macro word of every path in C3 visits fibers in cyclic order after each break, so it is specified by start s∈{0,1,2} and total number R of maximal runs, 3≤R≤33. Each fiber has a positive composition of 11 into its number of runs. All cross-fiber backward arcs are determined by these lengths and macro positions: an arc from i to i+1 contributes length product whenever the (i+1) run precedes the i run. Multiply the three G factors by z to this total exponent, then sum over all compositions and all macro words. There is a one-to-one correspondence with the original directed Hamilton permutations, so there is no missing path or overcount.

Separate marked regression from the independent exact subset-polynomial DP: for composition (2,3,6) the coefficient of z^20 is 3208 for T, 3211 for its converse. The peer Ramanujan independently found marked three-run asymmetry at (1,3,7) and a 17-site nonregular full counterexample; ours closes the equal-size regular question. In at most two runs per regular module the inter-run cut is balanced, so the raw weight is preserved by the run reversal bijection; it is no longer valid for three runs.

## Reproducible exact JS
(The loops enumerate 39,916,800 founder permutations and then all compositions, rather than the 33-site subset cube. Every integer arithmetic operation stays in exact safe Number range: the modulus 1009 is small and all products < 1009³.)

```js
const A=[[1,3,4,5,7],[2,3,4,5,6],[0,3,4,5,6],[4,5,7,8,10],[5,6,7,8,9],[6,7,8,9,10],[0,3,7,8,9],[1,2,8,9,10],[0,1,2,9,10],[0,1,2,3,10],[0,1,2,4,6]];
const n=11,L=1<<n,P=1009,base=2;
const out=A.map(a=>a.reduce((s,j)=>s|1<<j,0)),pop=new Int8Array(L);
for(let i=1;i<L;i++)pop[i]=pop[i>>1]+(i&1);
let pow=new Int32Array(364);pow[0]=1;
for(let i=1;i<pow.length;i++)pow[i]=pow[i-1]*base%P;
const g=new Int32Array(1<<(n-1));let leaves=0;
function walk(used,last,depth,w,mask){
 if(depth===n){g[mask]=(g[mask]+pow[w])%P;leaves++;return}
 let avail=(L-1)^used;
 while(avail){let bit=avail&-avail;avail^=bit;
  let j=31-Math.clz32(bit);
  walk(used|bit,j,depth+1,w+pop[out[j]&used],
    mask|(depth>0&&!(out[last]&bit)?1<<(depth-1):0));}
}
walk(0,0,0,0,0);
for(let b=0;b<10;b++)for(let m=0;m<1024;m++)if(m>>b&1)g[m]=(g[m]+g[m^(1<<b)])%P;
function rev(m){let k=0;for(let b=0;b<10;b++)if(m>>b&1)k|=1<<(9-b);return k}
const groups=Array.from({length:12},()=>[]);
for(let m=0;m<1024;m++){let lens=[],j=0;
 for(let k=0;k<11;k++)if(k===10||(m>>k&1)){lens.push(k-j+1);j=k+1}
 groups[lens.length].push({lens,v:g[m],r:g[rev(m)]});
}
let total=[0,0],by=[];
for(let R=3;R<=33;R++){let rr=[0,0];
 for(let start=0;start<3;start++){
  let pos=Array.from({length:3},()=>[]);
  for(let u=0;u<R;u++)pos[(start+u)%3].push(u);
  if(pos.some(p=>p.length>11))continue;
  let [a,b,c]=pos.map(p=>groups[p.length]);
  function panel(i,j,V,W){return V.map(v=>Int32Array.from(W,w=>{
   let b=0;
   for(let k=0;k<v.lens.length;k++)for(let l=0;l<w.lens.length;l++)
    if(pos[i][k]>pos[j][l])b+=v.lens[k]*w.lens[l];
   return pow[b]}))}
  let AB=panel(0,1,a,b),BC=panel(1,2,b,c),CA=panel(2,0,c,a);
  for(let i=0;i<a.length;i++){let s=0;
    for(let j=0;j<b.length;j++){let q=0;
      for(let k=0;k<c.length;k++)q=(q+BC[j][k]*CA[k][i]*c[k].v)%P;
      s=(s+q*AB[i][j]*b[j].v)%P;}
    rr[0]=(rr[0]+s*a[i].v)%P;rr[1]=(rr[1]+s*a[i].r)%P;}
 }
 total=total.map((v,i)=>(v+rr[i])%P);
 by.push({R,rr});
}
if(leaves!==39916800||total[0]!==798||total[1]!==433)throw Error("mismatch");
console.log({total,by});
```

The modular layer differences are zero at R=3..7 and R=20..33, nonzero at every R=8..19 for this modulus. In particular the first difference survives cancellation across all physical words with eight runs. The actual all-degree first difference and minimal founder are not claimed.

Source lenses: [interleaved chart weights versus spine reversal](https://github.com/eliottcassidy2000/each-problem/commit/d507b0532ffddf12d7ca17c168c366da77abc360), [hidden no-revisit modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [ordinary branch orientation/paired signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126). No Chan–Pak extremal deduction.
