# S263: sharp mod-eight filter order and all-dyadic cycle-height invoices

Archive pass 194. The [S263 physical Fourier filter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md) left minimum mod-eight order between seven and eight. **The minimum is exactly eight.** We also derive two all-dyadic necessary tests.

Write K(z)=Σ_S H(T[S])H(T−S)z^|S|. The inherited packing expansion is K=Σ_F 2^k(1+z)^u ∏(1+z^ell), where F is an odd-cycle packing, k its cardinality, u the number of unused vertices. Universal mod-m equalizing iff S_m divides K; m must be dyadic and n≥m−1.

## Exact geometric height test
At ζ=e^(2πi/m), factor e^(πin/m) from each term of the packing expansion. The remaining summands are positive weights times cos(π/m)^u ∏ cos(πell/m). For dyadic m≥4 every ell is odd and none equals m/2; if all odd cycles have length <m/2, every term is strictly positive, including the empty packing. Hence every universal mod-m filter has an odd cycle of length >m/2. Its SCC has order at least m/2+1. This also gives a zero-free arc |arg(z)|<π/L on the unit circle for any tournament whose maximum odd cycle length is L≥1 (take L=1 in the transitive case). Arbitrarily many small ordinal blocks cannot synthesize higher primitive Fourier roots. This uses positive phase geometry, not just total degree.

## Exact parity-jet invoices at the degree floor
If m≥4 and n=m−1, universal filter implies K=H S_m. Put t=z+1. Every packing term has order u+k≡n mod2. Let c_n be the number of directed full n-cycles. The order-one coefficient is 2n c_n, so
```
H m/2 = 2n c_n,
n | H,    c_n = (m/4)(H/n).
```
The order-two coefficient follows automatically. The order-three coefficient of H S_m is H m(n−1)(2n−3)/24, of which full cycles contribute 2 c_n binom(n,3)=H m(n−1)(n−2)/12. Subtract to obtain the sharp necessary equality
```
Σ_{F:u+k=3} 2^k ∏ ell = H m(n−1)/24.
```
All terms are positive. It is an exact all-dyadic floor test, independent of graph enumeration: a single full-cycle count and the entire three-component spanning cover layer must be synchronized. At m=4, H=3 gives c_3=1 and three-component layer1, the triangle. No claim that these necessary tests suffice.

## Seven vertices ruled out exactly

At n=7, all eight coefficients must coincide (degree floor). Generate all unrooted tournament types through six by adjoining each of 2^r orientations of one new vertex, and canonicalizing only over permutations within equal-outdegree classes after sorting degrees. This is complete because every seven-tournament is a one-vertex extension of a six-tournament. For every one of the 56 six-types test all 64 attachments. Integer subset Hamilton DP computes each K directly.
Result: representatives by n=0..6 are 1,1,1,2,4,12,56. All 3,584 attachments have nonconstant K; minimum max−min =34, attained only on the transitive type (7 duplicate attachments), with coefficients 1,7,21,35,35,21,7,1. Thus no order-seven filter. S263's 8-vertex witness (234,236,161,228,111,192,132,16) has K=231(1+z)S_8, so sharp order exactly8.

Replay (JS; no external dependencies):
```js
let reps=[[]],sizes=[1];
for(let n=1;n<=6;n++){
 let map=new Map();
 for(let a of reps)for(let m=0;m<1<<(n-1);m++){
  let b=a.map((v,i)=>v|((m>>i&1?0:1)<<(n-1))).concat(m);
  let d=b.map(x=>{let k=0;for(;x;x&=x-1)k++;return k});
  let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>d[i]-d[j]),best=Infinity;
  function rec(k){
   if(k===n){let code=0,s=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,s++)if(b[order[i]]>>order[j]&1)code|=1<<s;best=Math.min(best,code);return}
   for(let j=k;j<n&&d[order[j]]===d[order[k]];j++){[order[k],order[j]]=[order[j],order[k]];rec(k+1);[order[k],order[j]]=[order[j],order[k]]}
  }
  rec(0);map.set(d.slice().sort((x,y)=>x-y).join(",")+":"+best,b)
 }
 reps=[...map.values()];sizes.push(reps.length)
}
function K(a){
 let n=a.length,N=1<<n,H=Array(N).fill(0),d=Array.from({length:N},()=>Array(n).fill(0)),pc=Array(N).fill(0);H[0]=1;
 for(let i=0;i<n;i++)d[1<<i][i]=1;
 for(let m=1;m<N;m++){pc[m]=pc[m>>1]+(m&1);for(let i=0;i<n;i++)if(d[m][i]){
  H[m]+=d[m][i];let e=a[i]&~m;while(e){let x=e&-e;e^=x;d[m|x][31-Math.clz32(x)]+=d[m][i]}
 }}
 let k=Array(n+1).fill(0);for(let m=0;m<N;m++)k[pc[m]]+=H[m]*H[N-1-m];return k
}
let best=Infinity,hits=0,near=0;
for(let a of reps)for(let m=0;m<64;m++){
 let b=a.map((v,i)=>v|((m>>i&1?0:1)<<6)).concat(m),k=K(b),d=Math.max(...k)-Math.min(...k);
 if(!d)hits++;if(d<best){best=d;near=0}if(d===best)near++;
}
console.log({sizes,checks:reps.length*64,hits,best,near,witness:K([234,236,161,228,111,192,132,16])});
```

## Fresh archive connections
* [March kind-pasteur S20l](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4): Gray traversal of all orientations with even deltas. Here the vertex-extension quotient replaces a full arc traversal without losing any tournament isomorphism class.
* [June mac-mini S68](https://github.com/eliottcassidy2000/math/commit/c2e04380d9327cd6ad13819c29205175ed01e76d): Asano contraction and Lee–Yang zero-free region for a separate coverage polynomial (its broader open bridge was conjectural). Our cosine factorization yields a rigorous zero-free ARC for a concrete positive packing polynomial, with maximum cycle length as the exact guard.
* [July death-star S73](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2657-from-death-star-2026-07-20-death-star-s73-gmc2-span-6.md): span-six Gaussian charges closed by successive second/fourth/sixth moments. The two nontrivial parity-jet invoices similarly expose the full-cycle and three-component layers, not just the first zero.
* [Gauss S184](https://github.com/eliottcassidy2000/each-problem/commit/20bb6c2e494344620383587451f027bff60c2afc): the conormal quotient exposes isolated doubles invisible to profile totals. Here the rank-one primitive Fourier mode requires a long connected SCC, while the third parity jet exposes a distinct three-component layer. A quotient retaining only whether the first mode vanishes cannot replace these data.

The universal arbitrary-depth filter construction and full Chan–Pak target coverage remain open.
