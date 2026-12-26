# Exact first separation depth and minimal modulus for Plasma L14

2026-12-26. **Proved**, for both charter maps C_e(x)=x/2 if even, 3x+e if odd, e=±1. Unfolded backward trees count path occurrences, not deduplicated integer values. No Collatz convergence claim.

Source: [L14 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/c1/L14_odd_children_rotation/_proof.md), read in full; [lemma index L9–L18](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/lemmas.md#L25-L34). The source proves sufficiency of M=2·3^ceil(D/2), leaves minimality beyond depth 6 open (7,8 witnessed separately). We prove necessity even for the vector of *level sizes*, forgetting the edge types and all labels.

## Theorem
For every integer D≥1, the positive periods of the depth-D level-size vector (and therefore of the full typed or untyped rooted tree) are exactly multiples of M=2·3^ceil(D/2).

More precisely, for an even positive shift Δ with r=v3(Δ), there exists a positive starting root whose first size discrepancy occurs at depth 2r+1, with exactly one extra occurrence. No root can have any discrepancy earlier. For an odd shift, a depth-one discrepancy exists.

## Proof
The E edge doubles; the O edge maps x to (x-e)/3, allowed iff x even and x≡e mod3. An O edge lands odd, hence no consecutive O. Before an available O gate at depth d the word either is empty or ends E; it contains at most floor(d/2) O edges. The signed node difference for equal words is 2^a Δ/3^b for a E and b O. Thus for even Δ divisible by 3^r every O gate through depth 2r−1 (i.e. edges through depth 2r) agrees. This is also the source's sufficiency for D≤2r, including the negative-sign rail.

For the sharp root choose m=2·3^(r+1)−2e. It is positive and even. After j≤r repetitions of OE the value is
    x_j=(2/3)^j(m+2e)−2e=2^(j+1)·3^(r+1−j)−2e.
Every x_j is positive, even, and x_j≡e mod3, so the word (OE)^r O is admissible. The shifted root m+Δ agrees through length 2r; its endpoint along (OE)^r differs by 2^r Δ/3^r, a nonzero residue mod3. Hence its next O gate fails. At depth 2r, all other nodes either end O (and cannot branch), or have fewer than r O edges (so their next gate agrees). The only word of length 2r with r O edges and an even endpoint is (OE)^r, by the necessary interposed E's. Exactly one extra child, not merely a different edge label, is present at depth 2r+1. For an odd shift take the same root m at r=0, which branches, while m+Δ is odd and never branches.

If a shift is not divisible by M, one of these tests separates it at depth ≤D; conversely all multiples of M preserve the entire typed tree. This establishes the least period without implying that all residue classes yield distinct trees. The sign mirror survives; the period alone cannot distinguish the two maps or prove which root captures every positive integer.

## Independent exact replay
2,108 comparisons: both signs, r=0..10, eight coprime shift coefficients, and every positive residue up to the full modulus at depths 1..9.
```js
function levels(m,D,eps){let cur=[m],counts=[1];for(let d=0;d<D;d++){let next=[];for(const x of cur){next.push(2n*x);if(x%2n===0n&&(x-eps)%3n===0n&&x>eps)next.push((x-eps)/3n)}cur=next;counts.push(cur.length)}return counts}
let tests=0;
for(const eps of [1n,-1n])for(let r=0;r<=10;r++)for(const b of [1n,2n,4n,5n,7n,8n,10n,11n]){
 const m=2n*3n**BigInt(r+1)-2n*eps, delta=2n*3n**BigInt(r)*b;
 const a=levels(m,2*r+1,eps),c=levels(m+delta,2*r+1,eps);
 if(a.slice(0,-1).some((v,i)=>v!==c[i])||a.at(-1)-c.at(-1)!==1)throw Error('minimality');
 tests++;
}
for(const eps of [1n,-1n]) for(let D=1;D<=9;D++){
 const M=2n*3n**BigInt(Math.ceil(D/2));
 for(let m=1n;m<=M;m++){
 const a=levels(m,D,eps),b=levels(m+M,D,eps);
 if(a.some((v,i)=>v!==b[i]))throw Error('sufficiency');tests++;
 }
}
console.log(tests);
```

Three archive bridges (actual pinned passages): [moving-precision renewal](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/05-knowledge/results/weighted_renewal_moving_modulus_20261026/README.md) distinguishes precision from total response energy; here the optimal precision grows at exactly one ternary digit per two steps. [MRB common-contact six-bit chart](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/05-knowledge/results/chanpak_mahler_backward_port_20261205/367510446912.md) finds least modulus 106 on a fixed subset-sum read; here an infinite family of named gates gives the exact least period. [Hadamard's cp3 min-plus circle](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/research/hadamard-collatz-cp3-canonical-inverse-density-min-plus-through14.md) retains the terminal third-adic guard: our unique final branch proves the corresponding last digit cannot be dropped from a full depth chart. These are precision results, not all-height coverage.
