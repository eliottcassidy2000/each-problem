# S248: full automorphism groups of ternary-tower star defects

Archive [S248 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/SYNTHESIS.md) and its [occupied-prefix and binary-color laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/modules/PROOF.md). Pass 148. The archive computes the inherited group after a single arc defect and explicitly leaves full automorphism classification open. We close that case and extend it to arbitrary one-sided stars and asymmetric mixed stars, including exact generating functions and rigid examples.

## Intrinsic reconstruction and full group

Let R_d be the iterated cyclic ternary tournament on n=3^d leaves. It is regular of outdegree (n−1)/2. Every proper module lies in a top child block: a set meeting two child blocks must include the entire third (an outside vertex there sees the two in opposite ways); once it meets all three, every outside vertex sees opposite directions in the other two blocks. So the maximal proper modules are exactly the top three (singletons if d=1). Induction shows the full automorphism group is the iterated cyclic wreath group G_d, order 3^((3^d−1)/2), not merely a hierarchy-preserving subgroup.

Reverse one directed arc u→v. The resulting outdegree deviations from the regular value are −1 at u, +1 at v, zero elsewhere. The two endpoints are therefore recognized intrinsically, and reversing their mutual arc reconstructs R_d. Every automorphism of the defect extends to the original, fixing both vertices individually; conversely every such stabilizer element preserves the defect.

Thus **the full group** is exactly the inherited two-leaf stabilizer. If the endpoints have l common initial digits, the defect group has order 3^((3^d−1)/2−(2d−l−1)). As l ranges from 0 to d−1, exactly d different unlabelled defects occur: G_d acts transitively on directed arcs at each level, and the intrinsically recovered hierarchy distinguishes levels. The orbit sizes are 3^(2d−l−1). This closes the single-arc case without pretending that arbitrary perturbations have no new automorphisms.

## One-sided star reversal: exact full class/stabilizer inventory

Fix a center o. Reverse the k>=1 arcs from o to a subset S of its outneighbors. The degree deviations are −k at the unique center, +1 precisely on S, zero elsewhere. Thus o and S are recognized from the perturbed tournament alone, and reversing those star arcs reconstructs R_d. A class is exactly an orbit of G_d on such (o,S). Its full group is the stabilizer of o and S.

Fix o by transitivity; on its root-to-leaf spine there are d internal nodes. At every node its child has one outneighbor child-subtree and one inneighbor child-subtree in the ternary quotient. Their heights j range from 0 through d−1. Any automorphism fixing o fixes every child position on the spine (a cyclic rotation with one fixed child is the identity). Each of the 2d off-spine child groups G_j acts independently. The selected outneighbors split into a binary coloring of each outgoing child; every incoming subtree is unmarked. Hence full groups of outgoing stars are direct products of the corresponding colored subtree stabilizers and the full incoming subtree groups.

Define F_j(z,y) with coefficient [z^k y^s] equal to the number of binary-coloring orbits on R_j with k ones and stabilizer order 3^s. Then

    F_0=1+z,
    F_(j+1)(z,y)=(F_j(z,y)^3+(3y−1)F_j(z^3,y^3))/3.

Proof: an ordered triple of child types contributes the product of their stabilizers. If not all equal, the cyclic action has orbit size 3 and no additional stabilizer. Remove all-equal ordered triples before dividing by 3; then add each same triple with its extra factor 3, represented by y. This also explains why the negative coefficient in the formal recurrence never produces a negative actual inventory.

Let

    E_d=Σ_(j=0)^(d−1) (3^j−1)/2 = (3^d−1−2d)/4.

The complete bivariate orbit polynomial of nonempty one-sided star reversals is

    y^E_d ( product_(j=0)^(d−1) F_j(z,y) − y^E_d ).

The removed term is the empty subset, where the center is not observable and the classification by a fixed center would not apply. At y=1 the total classes for d=1,2,3,4 are 1,7,191,887807.

**Sharp residual symmetry.** The archived recursive two-rigid-coloring theorem follows as a check: at height j the only rigid child types have cardinalities (3^j−1)/2 and (3^j+1)/2; its next types are the cyclic triples AAB and ABB. Consequently the smallest group exponent among outgoing stars at depth d>=2 is exactly E_d. It is attained by precisely 2^d classes, with star sizes E_d+r having multiplicity C(d,r), r=0,...,d. The whole incoming shore necessarily retains its symmetry, so even a large one-sided star cannot make R_d rigid for d>=2. Single arc at depth2 reaches the minimum 3; at depth3 the minimum is 3^5, requiring at least five flips.

## Asymmetric mixed stars can make the entire tournament rigid

Now reverse k_+ outgoing and k_- incoming arcs of the same center, with |k_+−k_-|>=2. The center has the unique degree deviation of magnitude >=2; every changed leaf has deviation ±1 identifying its type. Again the center and full defect are intrinsically reconstructible, so every automorphism lies in G_d. Each of the 2d outgoing/incoming child subtrees may now have independent binary marks. The inventory is

    product_(j=0)^(d−1) F_j(z_+,y) F_j(z_-,y),

restricted to |k_+−k_-|>=2. There is no additional unmarked-shore factor. For d>=2, full rigidity occurs iff every one of the 2d subtree colorings is rigid. Their possible shore sizes are E_d+r_+,E_d+r_-, each with C(d,r) choices. So the number of fully rigid asymmetric mixed-star classes with specified sizes is C(d,r_+)C(d,r_-) if |r_+−r_-|>=2, otherwise outside this theorem's region. The **minimum number of reversals in this asymmetric mixed-star family** making R_d fully rigid is 2E_d+2, attained by (r_+,r_-)=(2,0) or (0,2). At d=2 this gives four reversals of an order-nine tournament; at d=3 twelve. We do not assert global minimality among arbitrary defects or resolve balanced/magnitude-one stars.

Literal depth-two rigid mixed witness (least-significant trit first): center 0, reverse arcs incident to {1,2,5,6}. The outgoing row masks become [252,309,104,210,420,328,146,294,77], score vector [6,5,3,4,4,3,3,4,4]. All 40,320 permutations fixing the unique degree-six center were checked; only identity preserves the graph. The other outdegree peak 5 belongs to the one reversed outgoing neighbor, while the three degree-three vertices were incoming reversals.

## Exact controls and generating polynomial replay

```js
const F=[new Map([["0,0",1n],["1,0",1n]])];
const add=(M,k,v)=>M.set(k,(M.get(k)??0n)+v);
const conv=(a,b)=>{
 let c=new Map;
 for(const [i,x] of a)for(const [j,y] of b){
  let [u,v]=i.split(",").map(Number),[w,z]=j.split(",").map(Number);
  add(c,`${u+w},${v+z}`,x*y);
 }return c;
};
for(let d=1;d<=3;d++){
 const a=F.at(-1),m=conv(conv(a,a),a);
 for(const [k,x] of a){
  let [u,v]=k.split(",").map(Number);
  add(m,`${3*u},${3*v}`,-x);add(m,`${3*u},${3*v+1}`,3n*x);
 }
 for(const [k,x] of m){if(x%3n)throw Error("integral");if(!x)m.delete(k);else m.set(k,x/3n)}
 F.push(m);
}
for(let d=1;d<=4;d++){
 let m=new Map([["0,0",1n]]);
 for(let j=0;j<d;j++)m=conv(m,F[j]);
 console.log(d,String([...m.values()].reduce((a,b)=>a+b)-1n));
}
```

Independent literal orbit and full automorphism check at d=1,2: enumerate every nonempty subset of the four outgoing neighbors at depth2 (one at depth1); enumerate all permutations fixing the unique negative-degree center and choose the smallest directed arc bitstring. 604,802 permutation/subset checks through depth2. The seven depth2 classes have (number of flipped arcs, full automorphism order, multiplicity) = (1,3,1),(1,9,1),(2,3,2),(3,3,1),(3,9,1),(4,9,1), agreeing with the polynomial. The verification is complete at these orders; all-order statements use the reconstruction proof, not enumeration.

## Structural dictionary

S248's ternary occupied-prefix loss supplies the exact mark support; its two binary rigid types now govern actual full group rigidity under recoverable defects. S245's physical cube separates scalar gcd from symmetry; S246's named rank reset explains why retaining the correct carrier after a change matters. Cauchy's [S319 converse-module shadow cube](https://github.com/eliottcassidy2000/each-problem/commit/cecabf7085c120fbeef1d62de8d9f30f5a901f18) supplies the opposite operation where several Hamilton shadows are deliberately unchanged. Our star is identifiable from the score deviations, so no hidden new group is allowed. This gives an exact recursive inventory of labelled arc changes and unlabelled defect classes, not a formula for all A000568 classes or an unrestricted graph symmetry theorem.
