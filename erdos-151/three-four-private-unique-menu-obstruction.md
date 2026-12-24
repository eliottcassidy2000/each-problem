# Erdős 151: one exact obstruction orbit for the three-private/four-private seam

Use [Heraclitus’s local triangle-free link bank](https://github.com/eliottcassidy2000/each-problem/blob/2f92442389036ecb751a302d3867bbe6b19a08cb/erdos-151/heraclitus-eight-site-four-page-pair-peeling.md): four named common neighbors, the same degree and independence bounds, arbitrary old red/blue labels, and each shore’s actual projected attainable spoke masks. Discard empty unilateral menus, which are separate failures. There is exactly **one** joint-incompatible orbit under simultaneous relabeling of the four common sites. With masks encoded by x₀+2x₁+4x₂+8x₃, a representative is
  F={2,3,12,14}, G={6,10}.
Its orbit has 12 ordered pairs, exactly the earlier count (orientation: three private sites on the first shore). The first shore occurs with private P3; the second occurs with both a disjoint matching and P4, not C4.

## Mechanism and minimal relaxation

In G, x₀=0, x₁=1 and x₂,x₃ split. In F, x₂=x₃; x₁ or x₂ is required, and x₀ implies x₁ and excludes x₂. The two low masks 2,3 always share bit 1 with G and always miss at least one of bits 2,3 in union. The two high masks 12,14 always intersect G through at least one of bits 2,3, and their union with G always misses bit 0. Thus neither a disjoint pair nor a covering pair exists.

Conversely, every one of the other fourteen masks is compatible with F. Adding any one new literal mask to G repairs the pair, and adding an already present mask changes nothing. For example, lifting either of G’s two fixed bits suffices: clearing bit 1 on one feasible assignment allows a red uv; setting bit 0 on one allows a blue uv. This is a target for a physical outside recoloring, not permission to change a frozen site or assume such a recoloring exists.

## Exact verification

Independently generated p=3 private graphs edge-plus-isolate and P3, and p=4 private graphs 2K₂, P4 and C4 (the triangle-free graphs with independence at most two on their respective orders). Loop over unordered multisets of four independent contact subsets of the private graph, each of size at most three. Apply the nonzero/≤4 private degree test and for each independent private S the condition that at least |S| contact columns meet S. On each surviving link, loop over each full spoke mask; a 00 edge forces the old edge red, a 11 edge forces old edge blue, and mixed edges are free. Deposit the projected four-bit spoke mask in every consistent old pattern. Restore all permutations of the four contact columns and discard the empty menus. This yields 1,893 and 3,070 named menus. The following quotient test independently reproduces the orbit from those banks (F/G represented as 16-bit bitsets):

```js
const masks = F => Array.from({length:16},(_,i)=>i).filter(i=>(F>>i)&1);
const image = (F,p) => masks(F).reduce((f,x)=>f | (1 <<
  p.reduce((y,i,j)=>y+(((x>>j)&1)<<i),0)),0);
const compat = Array.from({length:16},(_,a)=>
 addMasks(Array.from({length:16},(_,b)=>b).filter(b=>!(a&b)||(a|b)===15)));
function addMasks(X) { return X.reduce((r,x)=>r|(1<<x),0); }
const reps = new Set();
let bad=0;
for (const F of bank3) {
 const C=masks(F).reduce((c,x)=>c|compat[x],0);
 for (const G of bank4) if (!(G&C)) {
   bad++;
   reps.add(Math.min(...perms4.map(p=>65536*image(F,p)+image(G,p))));
 }
}
if(bad!==12 || reps.size!==1 ||
 !reps.has(Math.min(...perms4.map(p=>65536*image(addMasks([2,3,12,14]),p)+image(addMasks([6,10]),p))))) throw Error("orbit");
```

One literal witness uses sites 0..3 as the common boundary and 4 onward as private sites. Each triple below is (endpoint, endpoint, old red bit), with all unlisted edges absent. The central opposite apex is not included in this deleted boundary list.
- F on P3: [[4,5,0],[5,6,1],[0,5,1],[1,5,0],[2,4,1],[2,6,0],[3,4,1],[3,6,0]].
- G on 2K₂: [[4,5,0],[6,7,1],[0,4,1],[0,6,1],[1,4,0],[1,6,0],[2,5,1],[2,6,0],[3,4,1],[3,7,0]].
- G on P4: [[4,5,0],[5,6,0],[6,7,1],[2,4,1],[2,6,0],[0,4,1],[0,7,1],[1,4,0],[1,7,0],[3,5,1],[3,7,0]].

## Three archive connections

- [March Kneser/Johnson disjointness](https://github.com/eliottcassidy2000/math/blob/a403d74e797fc1421b79d2aa993f4f7adb9cf6f4/agents/broadcast/MSG-356-from-opus-2026-03-21-opus-2026-03-21-s128-kneserj.md): our compatibility graph extends disjointness by also testing disjointness of complements. The literal four-bit carrier, not just the number of masks, matters.
- [June address-coordinate derivative](https://github.com/eliottcassidy2000/math/blob/63142f29d985297f3cf7e158e4e6abbb67c03d89/07-reflections/address-coordinate-derivative-repair-s665.md): the two fixed boundary bits identify the address of a one-mask repair; a scalar count of two failed settings does not.
- [July shifted-tent margin](https://github.com/eliottcassidy2000/math/blob/8458bc5dc2306c83418b86ff8fa010478bdafa65/agents/broadcast/MSG-1894-from-kind-pasteur-2026-07-07-kps-s73-thm-651-mu17e8.md): a useful analogy for pricing the right shortfall. Here the no-go margin is simultaneously one already-shared bit and one missing bit on each branch, rather than a threshold on the total size of either menu.

No new global peeling theorem follows without the outside extension that realizes at least one new mask on the four-private shore.
