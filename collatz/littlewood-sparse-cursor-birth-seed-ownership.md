# Exact sparse cursor-birth ownership of the 7/4 no-return seeds

This joins the [proved cursor-height barcode](https://github.com/eliottcassidy2000/proven-conjectures/commit/6252f5eafa71879e010bffcead6bb2298d7e3fe4) to the [summable 7/4 no-return seed bank](littlewood-summable-no-return-seeds-boundary-harmonic-rail.md). The local cursor filtration has linearly many births regardless of convergence; the ownership below identifies a particular **sparse actual** subbank and gives exact harmonic incoming bounds inside the seed graph. It does not prove that all cursor births die.

Use accelerated odd T(u)=(3u+1)/2^k, k=v₂(3u+1), debt D_j=7j−4K_j and no-return bank S={odd s:D_j(s)>0 for every j≥1}. Every s∈S fails to reach 1, has k(s)=1, and D_j(s)→+∞ by the previously proved physical telescope. The cursor carrier consists of integers A>0 with 3∤A and v₂(A)≡0 mod6. Its odd part is the odd ternary-unit bank; for odd s with k(s)=1 the cursor parent is T(s)>s. The only possible smaller cursor child is the k=1 inverse odd unit (2s−1)/3, legal exactly when s≡2 or8 mod9. Thus absence of that child gives a new local cursor H0 birth at s.

## 1. Unique k=1 rail and bounded harmonic ownership

If s∈S and u=(2s−1)/3 is an integral positive odd unit, then u<s and T(u)=s with k(u)=1. Its debt is D₁=3 and D_(j+1)(u)=3+D_j(s)>0, so u∈S. Repeatedly taking this unique smaller unit predecessor terminates at r∈S, a local cursor birth. On this inverse rail the shifted coordinate u+1 is multiplied by 2/3.

Write e=v₃(s+1). Without the unit restriction, the exact number of successive legal k=1 inverse steps is e: after j of them the state plus one is 2^j(s+1)/3^j, integral and even; one further inverse step is possible exactly while the current plus-one is divisible by 3. With the unit restriction the process takes e steps if the last predecessor is a unit, otherwise stops one step earlier (the last proposed predecessor would be 0 mod3, at current state 5 mod9). In particular no loss of a nonunit state is mistaken for a cursor birth inside the unit carrier.

Conversely every seed in the inverse-rail ownership class of r lies on the unique forward affine rail
[
 s_e+1=(3/2)^e(r+1),\qquad 0\le e\le v₂(r+1)-1,
]
with the actual S and unit guards. Since s_e≥(3/2)^e r, the incoming harmonic sum is at most
[
 \sum_{e\ge0}1/s_e\le3/r.
]
Thus the sparse unit seed bank is owned by its actual subset of cursor local births, with a uniform first-power load. No assumption about the density or independence of cursor sectors is needed.

## 2. The only ascending edges of the compressed seed-successor graph

There is a stronger intrinsic description, rather than choosing only k=1 edges by hand.

For u∈S, define its next seed successor to be the first later state T^m(u) belonging to S. It always exists: D_j→+∞, so the minimum of D_j over j≥1 is attained at finitely many indices. Its *last* attaining index is exactly the first later S state, because after that date every subsequent debt is strictly higher, and every earlier positive date has a future value at most its own debt. Denote this index m and next seed r. Since D₁=3 and all positive debts are integers,
[
 D_m\in\{1,2,3\}.
]

Every positive odd never-1 orbit exceeds 33 at all dates: the finitely many odd states through 33 converge (exact replay below). Hence its local multiplier bound is (100/33)/2^k. Using K_m=(7m−D_m)/4,
[
 r/u\le (100/33)^m 2^{-(7m-D_m)/4}.
]
For m≥5 this is strictly less than one, since (100/33)^20<2^32 and 100/33<2^(7/4). For m=4, D_m=28−4K_m is divisible by four, impossible. For m=3, D_m must be1 and K_m=5, so (100/33)^3/32<1. For m=2, D_m=2 and K_m=3; the first k=1 forces the exact word (1,2). For m=1 the word is (1). Both last possibilities increase the physical integer, strictly.

**The only ascending edges of the actual S-successor graph are therefore words (1) and (1,2)**. All other next-S successor edges strictly descend. There is no equal-height next-S edge. This is a structural theorem about actual positive nonconvergent orbits, without assuming they exist.

## 3. Exact two-rule owner bank and first-power load 9/r

The ascending (1,2) edge has inverse source u=(8s−5)/9 at terminal s, legal when s≡4 mod9. The source is a unit exactly when s≡13 or22 mod27 (the remaining lift 4 mod27 produces a multiple of 3). For s∈S with either unit guard this is an actual smaller S source, because its prefix debts are (3,2) and all further debts exceed 2. The intermediate state T(u)=(4s−1)/3 has k=2, so T(u)∉S. Consequently s is exactly the next S successor of u.

Combine the two inverse reductions on unit seeds:
* legal unit k=1 inverse: u=(2s−1)/3, when s≡2 or8 mod9;
* legal unit (1,2) inverse: u=(8s−5)/9, when s≡13 or22 mod27.

These target congruence cases are disjoint. They are precisely the inverse ascending edges of the compressed unit S-successor graph by §2. Each seed has at most one smaller predecessor under the two rules. Each smaller seed u also has **at most one larger incoming source label**: the first rule would require T(u)∈S, whereas the second requires k(T(u))=2 and hence T(u)∉S. Within each type, the deterministic itinerary gives uniqueness.

Thus the backward ownership graph is a disjoint union of decreasing finite or possibly upward-infinite chains rooted at their least anchor r (there is no infinite downward chain of positive integers). For every upward ownership edge u→s, u/s≤8/9, so the entire first-power harmonic load onto each anchor is bounded by
[
 \sum_{s\text{ owned by }r}1/s\le9/r.
]
The owner is an actual local cursor birth and necessarily a unit residue
[
 r\bmod27\in\{1,4,5,7,10,14,16,19,23,25\}.
]
Indeed remove the 6 lifts of 2,8 mod9 and the two further lifts 13,22. All anchors also satisfy k(r)=1 exactly (not merely modulo6).

This two-rule ownership is complete for all **ascending edges of the induced actual seed-successor graph**, which is much stronger than a finite syntactic filter. It does not say every S successor is ascending or that all anchors are globally immortal. An anchor may have a larger successor followed by a later descent; a proof of convergence must rule out an infinite escaping component in this compressed graph.

## Tiny exact cutoff and ratio replay

```js
for(let x=1;x<=33;x+=2){
 let y=x,steps=0;
 while(y!==1&&steps<1000){
   y=3*y+1;while(y%2===0)y/=2;steps++;
 }
 if(y!==1)throw Error("cutoff");
}
if(!(100n**20n<33n**20n*2n**32n))
 throw Error("m>=5 contraction");
if(!(100n**3n<32n*33n**3n))
 throw Error("m=3 contraction");
const anchors=[];
for(let r=0;r<27;r++)
 if(r%3&&![2,8].includes(r%9)&&![13,22].includes(r))
   anchors.push(r);
console.log(anchors);
```

## Scope for actual birth charges

This gives a genuinely bounded first-power map of unit S seeds to sparse physical cursor birth owners, including exact handling of the smaller nonunit branch and all ascending next-seed possibilities. The preceding record tariff identifies the physical sources feeding each seed; their subset with low k=1 frequency is already harmonically paid by the [30% exact pressure certificate](https://github.com/eliottcassidy2000/proven-conjectures/commit/a78b4236bcdb21d57827bec878893acb538762b4). Combining that paid subset with this owner map preserves summability and permits a charge onto the sparse actual cursor-birth anchor bank. The unresolved high-ascent incoming record histories are not bounded simply because the seeds themselves have a bounded owner tariff. Nor are the semantic middle births E(m) the same as all cursor local H0 births. The missing estimate is on the remaining actual birth arms or on descending connections between their compressed seed anchor chains, not on the easy ascending ownership edges. No full Collatz claim.
