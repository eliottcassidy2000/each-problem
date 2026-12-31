# Monad-compute S8: a polynomial-time path-component compiler for the all-zero interleaved staircase

[Actual S8 Held-Karp source](https://github.com/eliottcassidy2000/math/blob/9848a8ea451144d203bd078641d52499b7fa5a38/04-computation/staircase_allzero_k9_monad_s8.py) confirms the sequence through k=9, and cites stored values through k=12. Its handoff asks for a 26-vertex Held-Karp computation at k=13. We remove the exponential computation altogether.

Use vertices D_i,R_i, i=1,...,k. The board is the transitive order D_1,...,D_k,R_1,...,R_k, except the k reversed pair arcs R_i->D_i. The only descents in a path occur along these matched pairs. Work first with an auxiliary permitted adjacency system containing all forward arcs and the matched backward arcs, then forbid the forward pair D_i->R_i by inclusion-exclusion.

## Exact marker decomposition

Choose the literal set B of backward-pair adjacencies used by the path. Choose a disjoint set F of forward pair adjacencies forced as inclusion-exclusion markers, with weight (-1)^|F|. A path cannot use both orientations of a pair (it would repeat a vertex). Compress B_i=R_i,D_i and F_i=D_i,R_i to two-vertex blocks; all remaining pairs are free, with their two vertices not glued. Insert virtual end markers B_0,B_(k+1), treated as a lower D boundary and an upper R boundary respectively.

In the ordered list of markers, each F must have a preceding B of smaller label and a succeeding B of larger label (virtual markers allowed). No adjacent F's. B-B transitions always legal. Between markers the free vertices increase in the transitive order, so the assignment of free D's and R's to gaps completely determines a word. Around each F_i, the D's in the preceding gap must lie below i, and the R's in the following gap above i. All other gaps bounded by B markers permit both shores, with the obvious endpoint inequalities.

For a free index i, let h=#B_{<i}-#F_{<i}, d=|B|-|F|. Exactly 1+#B_{<i} slots have their left D boundary below i, initially ignoring F. Each F below i removes one distinct such slot from D availability, because the F's predecessor B is still lower. Hence there are exactly 1+h choices for D_i. Dually 1+d-h choices for R_i. This count is independent of the actual compatible marker order. All these choices are independent (the two shores sort inside each gap); any additional unwanted forward pair adjacency is canceled by inclusion-exclusion over F. If either number is negative, no compatible marker order is possible. Zero means no assignment.

Thus for every choice of B,F, the signed multiplicity is the number of compatible marker orders times the product of (1+h)(1+d-h) over free indices. We now sum without enumerating B,F.

## Polynomial-time component DP

Guess d in [-1,k] (F cannot exceed B+1). Scan actual indices increasingly. In a completed admissible marker order, restrict its adjacency edges to processed indices plus B_0. Its connected pieces are directed chains, each starting at a B, and ending in B or F. One piece starts at B_0 and is distinguished. Keep h, c=number of pieces, f=number ending in F, r=1 iff the distinguished piece ends in F. Initialize (0,1,0,0). A nonroot end is type e in {0,1} with multiplicity n_e, n_1=f-r, n_0=c-1-f+r.

At each index:
* Free: multiply by (1+h)(1+d-h), leaving the state alone.
* F (sign minus): append it to one B-ended chain, changing that end type to F, decrement h. It cannot have any processed successor, because its successor B must be larger.
* B: increment h and create a singleton chain, append to any chain, prepend to any nonroot chain, or join two distinct chains with the new B between. All are legal because the new B is larger than any processed F at the left end; all starts are B. A join's right chain cannot be the root. The distinguished chain remains first. Count literal choices of chain(s) by end type; a join removes the left end's F flag and preserves the right end, transferring it to the root flag if applicable.

These operations are a bijection: in each final marker order the new vertex's earlier neighbor(s) dictate exactly its insertion case. Conversely a sequence of operations that ends as one chain produces a unique compatible marker order, with no spurious cycle. Append the upper virtual B_(k+1) to the sole remaining chain, thus selecting states c=1 and h=d. Each F then has a valid following B. Sum over guessed d. There are O(k^3) states per d per index (with a binary flag), O(k) stages and O(k) guesses, and a constant number of transitions per state. Hence O(k^5) exact arithmetic operations, O(k^3) working memory. This is a counting algorithm, not a fixed order-three recurrence. Integer bit lengths are polynomial as well (each magnitude is bounded by a sum of exponentially many factorial-size partial arrangements and free assignments).

## Runnable BigInt code
```js
function H(k) {
 let answer=0n;
 for(let d=-1;d<=k;d++){
  let M=new Map([["0,1,0,0",1n]]);
  function put(N,h,c,f,r,w){
   if(w===0n)return;
   let z=[h,c,f,r].join(",");N.set(z,(N.get(z)||0n)+w);
  }
  for(let i=0;i<k;i++){
   let N=new Map();
   for(let [z,w] of M){
    let [h,c,f,r]=z.split(",").map(Number);
    let n=[c-1-(f-r), f-r]; // nonroot components by end type
    if(h+1>=0&&d-h+1>=0)put(N,h,c,f,r,w*BigInt((h+1)*(d-h+1)));
    // Backward marker B: singleton, append to root, prepend to nonroot.
    put(N,h+1,c+1,f,r,w);
    put(N,h+1,c,f-r,0,w);
    put(N,h+1,c,f,r,w*BigInt(c-1));
    for(let e=0;e<=1;e++){
     put(N,h+1,c,f-e,r,w*BigInt(n[e])); // append nonroot
     put(N,h+1,c-1,f-r,e,w*BigInt(n[e])); // join root to right
     for(let e2=0;e2<=1;e2++)
      put(N,h+1,c-1,f-e,r,w*BigInt(n[e]*Math.max(0,n[e2]-(e===e2?1:0))));
    }
    // Forbidden forward marker F: append to a B ending; sign -.
    if(!r)put(N,h-1,c,f+1,1,-w);
    put(N,h-1,c,f+1,r,-w*BigInt(n[0]));
   }
   M=N;
  }
  for(let [z,w] of M){let [h,c]=z.split(",").map(Number);if(h===d&&c===1)answer+=w;}
 }
 return answer;
}
for(let k=0;k<=18;k++)console.log(k,H(k).toString());
```

Computed k=0..18:
```json
["1","1","5","29","233","2489","33773","562685","11222321","262755369","7110764837","219612027389","7658921303353","298916752762073","12955514875375005","619401250352325949","32475188834793054721","1857538215325035975881","115377375304495282568789"]
```
In particular H(13)=298916752762073, and the sequence agrees with EVERY stored term k=2..12 from actual S8. The k>=13 outputs are from the proved recurrence, not a 26-vertex Held-Karp replay. No claim about a simple holonomic recurrence or unrestricted Chan–Pak.

Mechanism crosswalk: [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md), [marked path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [peer ordered-shadow transfer](https://github.com/eliottcassidy2000/each-problem/commit/68b84a8f9da444baa0f39b117ea4efaa5e608f23). The exact register is an ordered two-ended component ledger, rather than a scalar recurrence fitted to a finite prefix.
