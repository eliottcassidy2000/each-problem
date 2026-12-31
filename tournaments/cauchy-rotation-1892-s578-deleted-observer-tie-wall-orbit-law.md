# Transfer 1892 — S578 first full all-order census of deleted-observer antipodal wall meshes

Actual [S578/S577o log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57291-L57311) distinguishes the 64 self-converse round classes on 13 sites from 64 marked tie resolutions of the AP 14-gon, reporting 33 classes/15 self-converse. The following all-order law proves the distinction, including multiplicities and intrinsic symmetries.

Start with a regular 2q-gon, remove observer vertex 0, and orient every non-tie edge in the clockwise short direction. Resolve its q−1 remaining antipodal pairs {i,i+q}, 1≤i≤q−1 with bits x_i=1 for i→i+q, otherwise x_i=0. Reflection pairs {i,2q−i} are not the same as the antipodal tie pairs (except special coincidences). Let q≥3, m=2q−1.

The unique source of vertex i's out-neighborhood is its clockwise successor in order 1,…,2q−1: the clockwise short interval is consecutive and transitive, and even the wrap successor from 2q−1 to 1 has angular step 2<q. Similarly the unique sink of an in-neighborhood is the predecessor. Thus all ordinary isomorphisms are cyclic rotations of the intrinsic m-site order, and all anti-isomorphisms reverse it. The outdegree minus q−1 around that order is exactly

(x_1,…,x_(q−1), 0, −x_1,…,−x_(q−1)).

For + sites P⊆{0,…,q−2} in zero-based indices, the negative sites are P+q modulo m. So ordinary equivalence is exactly translation equivalence of P in Z/m. Every nonempty P with ≥2 sites has a unique long gap ≥q+1>m/2 (a singleton is uniquely marked as well). Canonicalize by starting after that gap: P contains 0, its span r=max P lies in [0,q−2]. Conversely the canonical subset determines the entire degree word and therefore every arc (out-neighbors are consecutive in the intrinsic order). It follows that:

* The exact number of ordinary tie-wall classes is A_wall(q)=1+2^(q−2), including the empty subset.
* A nonempty class of span r has exactly q−1−r distinct marked tie resolutions in the fixed deleted-observer chart; the empty subset has one.
* The empty subset is the regular carousel (automorphism group C_m); all nonempty classes have trivial ordinary automorphism group because the long gap and its endpoint are intrinsic.

For converse, reflected degree deviations reverse sign, hence the positive subset becomes the reflection of the old negative subset. Up to translation this is reflection P→−P; the anchored canonical subset transforms to r−P. Self-converse iff the canonical subset is symmetric about r/2. For r≥1 the endpoints are forced and there are floor(r/2) interior reflection orbits, and the singleton/empty cases are both self-converse. Thus

S_wall(q)=2+Σ_{r=1}^{q−2} 2^floor(r/2)
= 3·2^(q/2−1)−1 for even q,
= 2^((q+1)/2)−1 for odd q.

The extended class count is (A_wall+S_wall)/2. At q=7 this is exactly 33 ordinary, 15 self-converse, 24 extended classes. The full 64 self-converse round classes of order 13 are not the same object. At q=5 the first non-self-converse wall subsets are {0,1,3} and {0,2,3}; they are a single converse pair. For q=2 a separate literal three-site check gives two ordinary classes, both self-converse, agreeing with the formulas (the intrinsic successor argument uses q≥3).

Exact independent cyclic signed-degree-word orbit replay across 131,068 marked charts q=3…17:
```js
let chk=0;
for(let q=3;q<=17;q++){
 let base=new Set(),self=new Set();
 function canon(a){let z="";for(let k=0;k<a.length;k++){let x=[...a.slice(k),...a.slice(0,k)].map(t=>t+1).join("");if(!z||x<z)z=x}return z}
 for(let x=0;x<2**(q-1);x++){
  let P=Array.from({length:q-1},(_,i)=>x>>i&1),a=[...P,0,...P.map(t=>-t)],c=canon(a),b=canon(a.slice().reverse().map(z=>-z));
  base.add(c);if(c===b)self.add(c);chk++
 }
 let A=1+2**(q-2),S=2;for(let r=1;r<=q-2;r++)S+=2**Math.floor(r/2);
 if(base.size!==A||self.size!==S)throw Error([q,A,S,base.size,self.size])
}
console.log(chk)
```

Archive lenses: [rooted triangle deficit](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) retains named scores; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate anchoring the unique long complementary gap; [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) separates marked from ordinary objects. Compare the [complete even-polygon tie mesh orbit law](https://github.com/eliottcassidy2000/each-problem/commit/a9464e821fc04f14fa54620728f097bb36b1c5a5): deleting the observer changes the ambient cyclic group and breaks the antiperiodic necklace into a binary anchored interval. Neither classification proves physical LRC14.
