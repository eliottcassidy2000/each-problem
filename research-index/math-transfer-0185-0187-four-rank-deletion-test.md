# Transfer 0185–0187: four raw ranks certify a deletion failure

| Index | Checked source | Transfer |
|---:|---|---|
| 185 | [S53 engineering synthesis](https://github.com/eliottcassidy2000/math/blob/3bbf7192d577584fd881d032b546b7b609ae5392/03-artifacts/drafts/engineering-synthesis-2026-03-10-S53.md) | Sparse elimination is useful, but preserve forbidden rows and distinguish field ranks from an integral pivot certificate. Not every conclusion in the synthesis was universal. |
| 186 | [S54 sparse T₁₉ checkpoint](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-s54-e.md) | The archive reports agreement with dense ranks in degrees 0–5 and a sparse extension through 8 over F₁₉₁. These are chain dimensions; a truncated alternating sum is not the full Euler characteristic. |
| 187 | [S59 two-method failure replay](https://github.com/eliottcassidy2000/math/blob/2e77320fbedbac853a55f32dc4d12901bd1e6a61/05-knowledge/results/verify_failure.out) | Its archived failures were obtained with the distinct-vertex convention. The updated output ends with six failures in 1,400 examined pairs, whereas the session log mentions earlier checkpoints. Preserve the actual old-row support, not just the Betti numbers. |

## Basis-free deletion-map rank formula

Let U be an induced subgraph of T, with the same path convention in both. Split the **raw** degree (k+1) boundary of allowed columns in T into forbidden rows F, allowed rows outside U denoted N, and allowed rows inside U denoted O. Write D_T=[F;N;O] and D_U=[F_U;O_U] for the raw matrices. Drop zero rows if convenient. Over any field,

    dim ker(H_k(U) → H_k(T))
      = (rank D_T − rank [F;N]) − (rank D_U − rank F_U).

Indeed old-supported parent boundaries are O(ker[F;N]); their rank is the first difference. They are automatically cycles over U because U is induced. Old boundaries are O_U(ker F_U), giving the second difference. The inclusion kernel is exactly their quotient. Neither a kernel basis nor an outgoing degree-k map is needed to compute the inclusion kernel. The formula also explains the full-boundary correction in S59: one may not take only columns touching the deleted vertex. The relative connecting map needs a legal whole primitive, including all its cancellations.

Over ℤ the same quotient of lattices holds. Outside the primes dividing a nonzero maximal-rank minor chosen in each of the four stacks, all four ranks match characteristic zero. Unit column pivots in each stack certify every field. If D_T and D_U each admit a complete unit-pivot elimination, their images are saturated (the pivot-column/pivot-row matrix is triangular with unit diagonal). Intersecting these images with the allowed coordinate spaces proves the corresponding boundary lattices saturated there, so both homology groups in degree k are free abelian. This suffices for an integral zero-map claim if the characteristic-zero image is zero.

## An explicit eight-vertex witness, both conventions audited

Use vertices 0,…,7 with outneighbor bit masks [62,164,88,98,202,212,131,13]; delete vertex 0. Independently found by deterministic binary-rank scan. The degree-four raw stacks have these ranks, each certified by signed unit-column elimination:

| Convention | D_T | [F;N] | D_U | F_U | ker i₃ |
|---|---:|---:|---:|---:|---:|
| all vertices of each path distinct | 512 | 484 | 201 | 174 | 1 |
| ordinary regular paths | 943 | 912 | 437 | 407 | 1 |

For the usual Betti calculation use β_k = count(A_k)−rank(D_k)−rank(D_(k+1))+rank(F_(k+1)). In the distinct-vertex row the remaining parent counts (A₃,D₃,F₄) are (260,188,441); the child's (A₃,D₃) are (131,103). Thus *both* integral H₃ groups are ℤ, but inclusion is zero, including over every field. With ordinary regular paths, the parent data are (317,236,862), child data (167,136). The child's integral H₃ is still ℤ but the parent H₃ is now zero. The conventions cannot be exchanged by dropping a label. This is not a claim of minimality.

A separate characteristic-only check: take the face-poset digraph of the six-triangle Möbius band with facets 013,023,235,245,045,014, and the induced subgraph on faces of its boundary. Path homology here is the homology of the order complex (face-poset arrows are all proper inclusions). Both H₁ groups are ℤ and the boundary inclusion is times 2, by retracting the band to its core. The raw degree-two rank is 36. The outside-boundary row rank is 35 in characteristic 2 and 36 otherwise, as also follows from the inclusion formula. Thus all Betti numbers of the two spaces can stay unchanged while a deletion inclusion loses rank in one characteristic.

### Unit-pivot replay (for the tournament)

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
const R=[62,164,88,98,202,212,131,13];
for(const simple of [true,false]) console.log(simple, [
 testData(R,3,255,-1,false,simple),
 testData(R,4,255,0,true,simple),
 testData(R,3,254,-1,false,simple),
 testData(R,4,254,-1,true,simple)
]);
```

Three external-to-the-argument archive lenses: [Bloch–Wigner's vanishing on the real chart](https://github.com/eliottcassidy2000/math/blob/ac6accfb60037a302384a81b32ce427321e63c8a/05-knowledge/results/equidecomposability_deep_s92e.out) illustrates an observer losing an entire coordinate (not a claim about general tournament adjacency spectra); [exact polygonal fiber drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) keeps the signed boundary before using a scalar estimate; [the May Lean build/axiom audit](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/KNOWN_ISSUES.md) separates earlier finite agreement from the actual proof conditions.

The [peer's primitive integral norm cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6b942ac9b6e347e268a19838bf7ee98fddd49ff) supplies a parent class, not a deletion map. The relative row stack independently asks how many child classes become boundaries on that parent. It can consume an exact integer root-ring chain complex when the deletion respects its marked rows, but does not replace the group-ring computation or presume that a lone vertex deletion preserves cyclic symmetry.
