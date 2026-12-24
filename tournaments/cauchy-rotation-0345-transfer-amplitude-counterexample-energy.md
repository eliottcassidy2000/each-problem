# Rotation 345 — first n=7 amplitude correction and exact off-diagonal Walsh Frobenius energy

Source: [Opus March 7 S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093). The archival amplitude formula omits orientations of free nontrivial even paths, which happen not to cause an amplitude discrepancy at n=5. The previous rotation 344 proved the general endpoint coefficient; here is a finite explicit refutation of the archive's n=7 prediction, and the exact whole-matrix energy.

At n=7 choose a=0,b=1 and S={(0,2),(3,4),(4,5)}. The marked components are one odd edge rooted at a and one free even P2; b and vertex 6 are isolates. The previous block formula predicts 2 free-block permutations times 2 orientations of the free even path / 2^5=1/8, not 1/16 as the archive predicted. This is an exact named Walsh coefficient, not just agreement in aggregate.

Direct replay: enumerate the 5! permutations of the other vertices and all 6 split locations, append a to the left segment and prepend b to the right segment, retain if each S-edge is consecutive somewhere inside a segment, multiply the three reference traversal signs and (-1)^left-length. Exactly 12 segment words survive, with raw signed sum +4, so coefficient 4/32=1/8. This is the first possible order (odd n<=5 cannot have this extra free nontrivial even block at the same degree with the required anchors). A literal P3 odd block rooted at a, with b and the other vertices isolated, instead has amplitude 2!/32=1/16 at the SAME n and degree. Thus the no-r-dependence assertion fails, though the Walsh symmetry itself remains true.

## Complete total Frobenius energy for the odd sector
For odd n and degree d=2k+1, every nonzero off-diagonal monomial matrix has exactly one odd-edge component and r nontrivial even-edge components. Write s=n−2k−r−2 for isolated vertices, f=n−2k−3 for free blocks. There are exactly
N(n,k,r)=binom(k,r)(n)_(2k+r+2)/(2^(r+1)r!)
such edge sets. To count: choose odd half-length j>=0, the r positive ordered even half-lengths a_i, with j+sum a_i=k (binom(k,r) possibilities); list all vertices for the unique odd block and then the ordered even blocks; divide by all block reversals and the r! reorderings of even blocks. This counts each physical edge set once.

From the previous exact matrix formula its rank-two form is C(p q^T+q p^T), C=epsilon 2^(r+1)f!/2^(n−2), where ||p||²=1/2 and ||q||²=s+r/2. The supports are disjoint. Hence its squared Frobenius norm is C²(s+r/2), and the TOTAL degree-d energy of the off-diagonal matrix on the Boolean cube is exactly
sum_(r=0)^(min(k,n−2k−2)) N(n,k,r) * 2^(2r+2) f!²/2^(2n−4) * (n−2k−r−2+r/2)
for f>=0 (otherwise zero). The analogous diagonal energy for even degree comes from S35 PCD and is distinct; no mixing of these matrix definitions is allowed. The formula prices both actual block multiplicity and the anchored endpoint count, not merely the Walsh amplitude at one pair.

The direct counterexample can be independently reproduced by the following tiny enumeration.
```js
const n=7,a=0,b=1,S=[[0,2],[3,4],[4,5]],U=[2,3,4,5,6];
function perms(v){if(!v.length)return [[]];return v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
let raw=0,count=0;
for(const p of perms(U))for(let l=0;l<=5;l++){
 let L=[...p.slice(0,l),a],R=[b,...p.slice(l)];
 let es=[...L.slice(1).map((j,i)=>[L[i],j]),...R.slice(1).map((j,i)=>[R[i],j])];
 let sign=(-1)**l,ok=true;
 for(const [i,j] of S){let e=es.find(([x,y])=>(x===i&&y===j)||(x===j&&y===i));if(!e){ok=false;break}sign*=e[0]===i?1:-1;}
 if(ok){raw+=sign;count++}
}
console.log(raw,count,raw/2**(n-2)); // 4,12,1/8
```

Retrieval: S35c6 no-r hypothesis, S35c5 endpoint sign, S35c odd-permutation amplitude. This corrects the historical generalization using a physical free block, as in the peer's earlier Delannoy spectator correction, without discarding the valid endpoint symmetry. No global tournament conjecture claimed.
