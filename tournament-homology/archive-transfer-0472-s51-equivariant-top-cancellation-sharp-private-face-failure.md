# Transfer 472 — S51 synthesis: equivariant top cancellation, and sharp failure of individual private faces

Source [KPS S51, full synthesis](https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee). This session already records the failure of the Paley Omega palindrome at 11, so the preceding transfer is an independently checked integral reconstruction, not a new first discovery. S51 asks why all p eigenspaces have equal Omega dimensions, and overstates the implication of top injectivity for the penultimate Betti group.

The [rooted forbidden-constraint decomposition](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) proves the chain module over a free vertex action is free even in modular characteristic: any forbidden face must result from an internal deletion and retains the old root. Root constraints act independently, and regular root translation carries isomorphic integral kernels to each other. For a Paley prime the translation group is regular, hence Omega_k is a free Z[C_p]-module on one root fiber. All complex eigenspaces have the same dimensions, independently of homology. This is already sufficient for the S51 dimension question; the present extension concerns actual equivariant cancellation.

## 1. Natural split at top degree, valid in bad characteristic

Use [Gauss's all-oriented-graph monotonicity-width proof](https://github.com/eliottcassidy2000/each-problem/commit/cac7db8645c8adb50b1febf42d274c69c4b3f8ac), which independently solves S50's top injectivity and torsion question. Among top 2-monotone paths P, define width r(P) as the largest distance through which every forward arc is present. For a path of width r<n−1 choose the *first positional pair* (i,i+r+1) with missing arc, and delete the vertex at i+1. This chooses a face using positions only, not vertex names. If width n−1 there is just one transitive Hamilton word and choose its last deletion. The selected faces are pairwise distinct and the selected-row matrix B of the top boundary is unit triangular in nondecreasing width order: Gauss's argument proves the selected face of P cannot occur in any distinct path of width ≥r(P).

For an elementary independent version, if two k-monotone full words differ by moving one vertex across d others, the first min(d,k) crossed vertices point away from it before the move, and the last min(d,k) point toward it afterward. These demands intersect if d<2k. Thus d≥2k. If an arbitrary nonempty collection of paths had no private row, start with k=2 and, for each pair of sites k+1 apart, delete an intervening vertex. An alternative insertion lies too far to interrupt that pair, forcing the arc by k-monotonicity of the alternate path. Every word is then (k+1)-monotone. Repeat to a contradiction. This gives singleton peeling independently of the chosen width ordering.

Write M:Ω_(n−1)→A_(n−2) for the boundary into raw allowed faces and P:A_(n−2)→Ω_(n−1) for the selected-coordinate map (the coordinate of each chosen face is sent to the path which chose it). Both are equivariant under every graph automorphism: the chosen bad pair and deletion position are intrinsic to the ordered path. Their composition B=PM has determinant ±1, hence B^(-1) is integral. The map

    r=B^(-1)P restricted to Ω_(n−2)

is a retraction of the top differential, naturally equivariant under relabeling, even if the characteristic divides the group order. No averaging over the automorphism group is needed. We did not assume that the lower differential preserves roots.

Consequently set C'_n-1=0, C'_n-2=ker r, all lower chain groups unchanged. The differential restricts because it kills im M; C ≅ C' ⊕ (Ω_(n−1) --id--> Ω_(n−1)) equivariantly. The degree-(n−2) homotopy r contracts the second summand. This is a group-ring-level chain equivalence, not merely the scalar rank equality. In particular for a field of characteristic p, the residual penultimate chain module for a Paley p-tournament is free over F_p[C_p]: the original and removed modules are free, and the complement is projective over the local ring F_p[C_p] ≅ F_p[t]/(t−1)^p, so it is free. The resulting rank is the difference of the root-fiber ranks. For T11 the archived characteristic-89 ranks 180 and30 give150 in that characteristic. In characteristic11 the residual free rank is its actual degree-nine root-fiber rank minus 30; no assertion that the characteristic-89 rank persists without an integral check. Top homology vanishes and penultimate homology is torsion-free; its vanishing is still a distinct question.

## 2. Sharp first individual-column private-face failure at order ten

A theorem that *each* top column already has a private face in the whole raw matrix is false. The exact minimum order is 10. If a path P has no private deletion face, every deleted vertex can be inserted into a different position of some other 2-monotone full path. The movement separation lemma above with k=2 gives at least four positions. Applying the monotonicity upgrade to P (using only that other paths are 2-monotone) forces P to have all distance-three arcs forward. To rule out moving a vertex over four others, however, it is enough that P is 3-monotone and the alternative is 2-monotone: the original first three and new last two overlap if d≤4. Hence every movement is at least five positions. At order ≤9 the middle vertex has no such destination, contradiction.

At order10 use the following adjacency rows, with identity path 0,1,...,9:

```
0111001100
0011100011
0001110011
0000111001
1000011100
1100001110
0110000111
0111000011
1001100001
1000110000
```

For deletion of vertex i and reinsertion into a new full path at zero-based final position j, take respectively

    j = 5,7,7,8,9,0,1,1,3,4.

Each of the ten new words is 2-monotone and has the same face when its moved vertex is deleted. The identity column therefore has no initial private row. Exhaustive top-path enumeration gives 180 top columns, 1410 face rows. The private-row count histogram per column is

    0:1, 1:1, 2:5, 3:13, 4:20, 5:24, 6:49, 7:40, 8:23, 9:4.

Yet ordered singleton elimination removes all 180 columns. The example distinguishes an individual-column failure from a genuine nonempty peeling core; the latter is impossible by the theorem. The following direct replay checks the ten witness paths and the complete finite census.

```js
const A=["0111001100","0011100011","0001110011","0000111001","1000011100","1100001110","0110000111","0111000011","1001100001","1000110000"],n=10,jj=[5,7,7,8,9,0,1,1,3,4];
function ok(a){return a.every((v,i)=>(!i||A[a[i-1]][v]==="1")
  &&(i<2||A[a[i-2]][v]==="1"))}
const id=Array.from({length:n},(_,i)=>i);
if(!ok(id))throw Error("identity");
for(let i=0;i<n;i++){
  let b=id.filter(v=>v!==i);b.splice(jj[i],0,i);
  if(jj[i]===i||!ok(b))throw Error("witness");
}
let paths=[],a=[];
function walk(mask){if(a.length===n){paths.push(a.slice());return}
 for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!a.length||A[a.at(-1)][v]==="1")
  &&(a.length<2||A[a.at(-2)][v]==="1")){
   a.push(v);walk(mask|1<<v);a.pop();
 }}
walk(0);
let rows=new Map(),keys=paths.map((p,j)=>p.map((_,i)=>{
 let k=p.filter((_,l)=>l!==i).join(",");
 if(!rows.has(k))rows.set(k,new Set());rows.get(k).add(j);return k;
}));
let hist={};for(let a of keys){let k=a.filter(q=>rows.get(q).size===1).length;hist[k]=(hist[k]||0)+1;}
let queue=[...rows].filter(([k,v])=>v.size===1).map(x=>x[0]),pivots=0;
for(let k of queue){let r=rows.get(k);if(r.size!==1)continue;
 let j=[...r][0];pivots++;
 for(let l of keys[j]){let r=rows.get(l);r.delete(j);if(r.size===1)queue.push(l);}
}
console.log({top:paths.length,rows:rows.size,hist,pivots});
```

This answers two different S51 interfaces without falsely identifying top injectivity with penultimate exactness. The integral equivariant cancellation should be applied before any modular spectral audit; choosing a prime merely larger than entry sums is not an integral rank certificate.
