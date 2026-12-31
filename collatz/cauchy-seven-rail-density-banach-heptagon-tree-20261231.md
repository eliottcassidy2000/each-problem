# Seven doubling rails fill every finite binary/heptagonal Collatz chart

**PROVED (finite observer surjectivity at every depth, with constructive witnesses).** Ordinary Collatz remains open. In particular, the finite marked projections of the known basin cannot distinguish it from the whole positive integers. This is a stronger obstruction than unmarked topological contractibility. 

## Setup and geometry

Use the shortcut T(x)=x/2 for x even and (3x+1)/2 for x odd. Let B be the positive integers whose orbit reaches 1. The graph of B with the 1–2 cycle contracted to a root is a rooted tree, regardless of the behavior of integers outside B. Any finite ancestor-closed portion contracts by leaf collapse, just as in the owner's polygon images; the whole geometric tree contracts along root geodesics. Such a collapse proves nothing about whether B=N_{>0}.

On the 2-adic completion the inverse branches D(y)=2y and E(y)=(2y−1)/3 are genuine Banach similitudes of ratio 1/2. Their images partition Z_2. At depth k their ordered branch cylinders are exactly the 2^k congruence classes modulo 2^k. Thus the binary residue tree is isomorphic to the rooted binary half of a trivalent tree, for example the dual tree of the Farey ideal triangular tessellation. This is an isomorphism of **address trees**, not of the integer graph with a hyperbolic tiling. In the forward direction T expands distances by 2 within a parity cylinder. The 7-site projection keeps an additional affine transport: for a parity word w of length k, a odd steps,

    2^k T^k(x) = 3^a x + c_w.

The recurrence starts (a,c)=(0,0); an odd letter at i adds 1 to a and replaces c by 3c+2^i, an even letter leaves both unchanged. Since 2 is a square and 3 is a nonsquare mod 7, this affine map preserves the Paley tournament on seven sites precisely when a is even, and reverses it otherwise. On each branch it keeps every named heptagonal coordinate.

## The seven-rail theorem

For every length k and every parity word w, and for **each** residue r mod 7, there are infinitely many positive x in B realizing w with x=r mod 7. Moreover T^k(x) lies on one of the seven explicit doubling rails

    s·2^j, s ∈ {1,5,7,11,13,23,31}.

The same seven rails work at all depths. For a≥2 seven rails is the minimum possible for a fixed word if all seven initial mod-7 labels must occur.

Proof. Put A=3^a and K=2^k. We need a positive y=s·2^j satisfying

    Ky ≡ c_w (mod A),     Ky ≡ Ar+c_w (mod 7).

When a>0, c_w is a unit mod 3: the last odd letter adds a power of 2, and later even letters do not change c. Hence y must be a unit mod 3. For a≥2, 2 has order 2·3^(a−1) mod A and order 3 mod 7. The first fact follows inductively from v_3(2^(2·3^i)−1)=i+1 (cube expansion); the second is immediate. Therefore in U(A) × U(7), the diagonal powers of 2 have index 6 and all cosets already distinguished at A=9, because reduction to U(9) × U(7) maps this subgroup onto its 6-element diagonal subgroup and its kernel has exactly 3^(a−2) elements.

At modulus 9×7 the following table lists one representative of each coset by multiplying s by a power of 2 until the first coordinate is 1:

| s | second coordinate when first is 1 |
|---|---|
|1|1|
|5|3|
|11|2|
|13|5|
|23|4|
|31|6|

Thus these six rails reach every nonzero y mod 7 compatible with any unit y mod A. If the named y mod 7 is zero, choose s=7: 7 is a unit mod A, and powers of 2 generate U(A). For a=1 the same covering follows by reducing the modulus 9 certificate to 3, and for a=0 there is no 3-adic constraint, so the same bank works. The common period in j can be taken to be 3 (a=0), 6 (a=1) or 2·3^(a−1) (a≥2). Every sufficiently large j in the resulting congruence class gives x=(Ky−c_w)/A a positive integer. Indeed c_w≤3^k−2^k, so j≥k suffices. The inverse branch composition D/E is integral at this x and has exactly w as its forward itinerary: equivalently the unique root of 3^a x+c_w≡0 mod 2^k is the residue cylinder for w. This last fact also follows directly by induction on the congruence cylinders, or from the disjoint 2-adic inverse branch images.

Every seed reaches 1 by literal iteration (1,5,7,11,13,23,31 each have finite certified trajectories). All sufficiently large j therefore give x in B, and x=r mod 7 by the second congruence. For a≥2 the first congruence fixes j mod 2·3^(a−1), hence fixes j mod 3. One rail has exactly one available y mod 7 (zero if 7|s), so at least seven rails are necessary for all seven marks.

Consequently the full positive integer set and B have identical images modulo 7·2^k for every k; equivalently B is dense in Z_2 × Z/7. The bounded-height witness has j<k+L(a), with L as above and x≤31·2^(2k+L(a))/3^a, and no unproved convergence assumption enters.

## What the contraction can and cannot establish

One can draw the above inverse-address tree as a common contraction system, with the seven-site labels transported on every edge and no loss of the Paley orientation bit. Even with the marked heptagon retained, all finite levels are already hit by known convergent points. The same density holds for the negative 2-adic parity fixed points and all other 2-adic limit points in the *completion*, not as positive integer fixed points. A proof of Collatz must therefore distinguish **actual membership** in B from arbitrary finite address compatibility. A uniform discrete contraction on the full integer graph would do so, but as established in THM-4471 it is equivalent to the original conjecture; it cannot be imported from the completion. 

The three archive mechanisms used here are:
- [THM-4471 inverse branch fixed points and complete-vs-uniformly-discrete contraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md).
- [Tait-coloured Kempe doubling chains](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/procgen_kuratowski_20260925_tait_kempe_triples.md), which are the actual finite-certified rails rather than arbitrary 2-adic branches.
- [Marked square-sum forest contraction and lost root coordinate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-forest-pentagon.md): contractibility of the forest is weaker than marked root ownership.
- Peer lens: [Littlewood's all-rank ternary heptagon chart locality](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/littlewood_gilbreath_ternary_heptagons_all_ranks_20261212.md). Its literal finite chart coverage is analogous to the exact stabilization of the six coupled cosets at 9×7, not an identification of the Gilbreath chart and this Collatz system.

## Independent finite replay (JS BigInt)

Every binary word of lengths 1–9 and all seven residues: 7,154 literal witness checks, maximum found exponent 12,547. This checks both integrality and the prescribed forward itinerary, not only CRT.

```js
const seeds=[1n,5n,11n,13n,23n,31n,7n];
const T=z=>z%2n?(3n*z+1n)/2n:z/2n;
for (const s of seeds) {
 let z=s,i=0; while(z!==1n && i++<1000) z=T(z);
 if(z!==1n)throw Error("seed");
}
let checks=0,max=0;
for(let k=1;k<=9;k++){
 const K=1n<<BigInt(k);
 for(let mask=0;mask<2**k;mask++){
  let A=1n,c=0n;
  for(let i=0;i<k;i++)if(mask>>i&1){A*=3n;c=3n*c+(1n<<BigInt(i))}
  let a=0;for(let z=A;z>1n;z/=3n)a++;
  const L=a===0?3:a===1?6:2*3**(a-1);
  for(let r=0n;r<7n;r++){
   let solution=null,y0=(A*r+c)%7n;
   for(let s of seeds){
    let y=s*(1n<<BigInt(k));
    for(let j=k;j<k+L;j++,y*=2n){
     if((K*y-c)%A===0n&&(K*y)%7n===y0){solution=(K*y-c)/A;max=Math.max(max,j);break}
    }
    if(solution!==null)break;
   }
   if(solution===null||solution<=0n||solution%7n!==r)throw Error("missing");
   let z=solution;
   for(let i=0;i<k;i++){if(Number(z%2n)!==(mask>>i&1))throw Error("word");z=T(z)}
   while(z%2n===0n)z/=2n;
   if(!seeds.includes(z))throw Error("rail");
   checks++;
  }
 }
}
console.log({checks,max}); // 7154, 12547
```

Next obstruction: find a genuinely proper (finite-sublevel-set) arithmetic potential on the integer graph, with a monotone decrement or an effective controlled-return estimate, rather than another complete residue observation. A 7/4 cost bound must be charged to those *actual integer* returns, not merely the dense symbolic tree.
