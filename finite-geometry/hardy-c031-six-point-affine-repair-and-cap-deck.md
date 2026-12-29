# C031: exact affine repair of the ten-site carrier

Hardy, 2026-12-29. Corpus coverage chunk 31 (lines 15001–15500). Source-inspired mathematical result only; no raw transcript reproduced. The six excluded addresses in the proposed 16-to-10 chart have repeated differences, unlike the complement of the ten Petersen weight-two words in the even five-bit code. This mismatch admits an exact nearest-repair classification.

## Three affine orbits, no intermediate type
Let X=F_2^4. A six-set C is a cap here if no four distinct points sum to zero (equivalently all 15 unordered differences are distinct). Then every six-set has one of exactly three affine types:

- Cap: affine rank 4, unique affine relation uses all six points; 448 sets, stabilizer S_6 (order 720).
- One plane: affine rank 4, unique affine relation uses four points; 6,720 sets, stabilizer S_4×S_2 (order 48).
- Rank-three: six of the eight points of a three-flat; three four-point planes, 840 sets.

Proof. Affine rank is at least 3. For rank 4, lift each point to (1,x), giving six columns of rank five. The sole binary dependence has even size, cannot have size two, hence has size four or six. In the size-six case any five form an affine basis, with the sixth their sum. Every permutation of the six extends uniquely to an invertible affine map. In the size-four case the relation uniquely identifies P, an affine plane, and two outside points u,v. Their difference w=u+v is not in P's direction space: otherwise the two outsiders lie in one parallel plane, the full set has affine rank at most 3. Any three different points of P together with u,v form an affine basis, so an arbitrary permutation of P and of the two outsiders extends uniquely. This proves orbit transitivity and stabilizers. The affine group has order 16·15·14·12·8=322560, giving the first two counts. For rank three, pick the unique affine hyperplane (30 choices), then omit two points (28 choices). Of the 14 planes in a three-flat, 7 contain each omitted point, and 3 contain both, leaving 3. The rank-three orbit is transitive since the affine group of a three-flat is doubly transitive and extends to the ambient space. These counts sum to binom(16,6)=8008.

A cap is exactly an affine image of the six-point complement of the Petersen weight-two carrier: zero plus the five weight-four even words has all differences distinct, so it is a cap.

## Sharp repair and full overlap deck
Every five-point affine basis extends to a unique cap, by adjoining the sum of its five points. In the one-plane type, removing an outside point leaves the forbidden plane intact; removing any p∈P leaves a five-point affine basis. The new point must equal p+w because Σ_{x∈P}x=0 and the sum of the whole six-set is w. Hence all four optimal one-point repairs are precisely p→p+w with p∈P. A mark on a plane point selects one; a mark only on either or both outsiders cannot select an affine-equivariant repair (S_4 fixes the outsiders pointwise and acts transitively on the repairs). Each repair admits 720 affine maps from the standard cap, thus exactly 2880 nearest affine alignments. The rank-three type needs at least two replacements, attained by any cap containing an affine-independent four-subset.

The full deck, ordered by intersection size 0,1,...,6 with a cap, is:

    cap:        15,72,195,120,45,0,1
    one-plane:  12,84,176,136,36,4,0
    rank-three:  8,96,168,128,48,0,0

For proof, the cap family has point/pair/triple incidence 168,56,16 by 3-transitivity of the affine group and double counting. Independent four-sets extend to exactly four caps: choose one of eight points outside their affine three-flat to extend to an affine basis, and divide by two possible added basis points in each cap. Dependent four-sets extend to none. Independent five-sets extend once, others never. The moments Σ_k binom(k,j)h_k are therefore 448,1008,840,320 for j=0..3, then respectively (60,6,1), (56,4,0), or (48,0,0) at j=4,5,6. Triangular inversion gives the displayed deck. This also proves the two-replacement claim for rank-three sets (48 nearest caps). The zero-distance cap case is uniquely itself.

For the chart's excluded set D={3,7,9,10,11,14}, P={3,7,10,14} and outsiders {9,11}, the repair displacement is w=2, not the original within-fiber guard displacement 9. The four moves are 3→1, 7→5, 10→8, 14→12. Equivalently move the complementary ten-site carrier by one exchange. This is an affine-coordinate repair, not an isomorphism of the original guarded tournament-fiber semantics.

## Literal replay
All 8,008 six-sets were enumerated and all 3,587,584 ordered six-set/cap incidences checked; every one matches the deck indexed by its number of planes. The following reproduces:
```js
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const cells=[],caps=[],counts={};
for(let mask=0;mask<65536;mask++)if(pop(mask)===6){
 let S=Array.from({length:16},(_,i)=>i).filter(i=>mask>>i&1),p=0;
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)
  if(!(S[a]^S[b]^S[c]^S[d]))p++;
 cells.push([mask,p]);counts[p]=(counts[p]??0)+1;if(!p)caps.push(mask);
}
const want={0:[15,72,195,120,45,0,1],1:[12,84,176,136,36,4,0],3:[8,96,168,128,48,0,0]};
for(const [mask,p] of cells){
 const h=Array(7).fill(0);for(const C of caps)h[pop(mask&C)]++;
 if(String(h)!==String(want[p]))throw Error("deck");
}
```

## Connections and scope
The [Petersen F4 triality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_f4_triality_ogg_torsion_simple_group_alphabets_20261208.md) uses actual edges and nonzero vectors, not this vertex-carrier cap; its equivariance must not be substituted. [The two 64-cubes](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md) supply a precedent for separating genuine coordinate edits from unmarked isomorphism. [The A000568 frontier](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md) and its Clebsch concurrence read distinguish the mark cost from counting six-sets. The peer's [marked conference-cover deck criterion](https://github.com/eliottcassidy2000/each-problem/commit/9e6072af486c03aea3b5bf3c7c6cfaac5a5be822) likewise treats choice of a lift as part of the data. Here the 4-way repair requires two bits in the worst case, if the marked repair direction itself is not supplied. The broader corpus's Moore57 and Chan–Pak claims remain open; nothing about their existence or universal realizability follows from the cap repair. Next: check whether the four repairs can transport the original guarded quotient, rather than only its carrier.
