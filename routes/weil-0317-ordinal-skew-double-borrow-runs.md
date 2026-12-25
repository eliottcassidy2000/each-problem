# S117 transfer 317: skew-double ordinal factorization, and a borrow-run separator

Source [Ramsey twin projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md). It gives the twin-containing enumerator separately; the new formula below factors the twin-free contribution over strong component blocks.

Let T=T_1→...→T_m be an ordinal sum, F_i the transitive-subset polynomial of T_i, Z_i its skew-double twin-free polynomial. Include empty subsets. Put
  E(F)=F+xF'+(x²/2)F'',
  D_i=Z_i-E(F_i).
Then F_T=product F_i and exactly
  Z_T=E(F_T)+sum_i D_i product_{j≠i}F_j.
The full doubled-subset enumerator is Z_T+x²F'_T+(x³/2)F''_T by the source theorem.

Proof. On a transitive support of size k the twin-free colorings are the all-plain choice and one contiguous, nonempty interval of primes: the originally transitive triple's only forbidden coloring is prime/plain/prime. Thus precisely 1+k(k+1)/2 lifts account for E(F_T). For a nontransitive support with valid coloring, at least one original cyclic triple survives on the support, hence one block's selected vertices are nontransitive. If primes occur in two or more blocks, then the first prime-bearing block has all selected plain vertices dominating every selected prime in that block: else q→p→q' with q in that block and q' in a later prime-bearing block is a forbidden prime/plain/prime triple. Dually the last block has every selected prime dominating every plain. Every strictly intermediate block between first and last is prime-only: any plain between them yields a forbidden triple. The monochromatic parts in each block are transitive (the selected doubled tournament is transitive). Every block's projected support is therefore transitive, contradicting nontransitivity. So primes must occur in just one block, which is necessarily the sole nontransitive selected block. Every other block has an arbitrary transitive all-plain subset. Conversely all such choices concatenate across blocks and yield a twin-free transitive lift. This gives precisely D_i times the product. D_i has nonnegative integer coefficients, since E(F_i) accounts for exactly the lifts of transitive projected supports.

Corollaries:
* Normalized defect Z_T/F_T−E(F_T)/F_T is additive across ordinal blocks (formal series, each F_i(0)=1). No mixing theorem needed.
* A full-support twin-free assignment of T with two nontransitive ordinal blocks is impossible. Its maximum support can instead be computed from max(deg E(F_T), max_i(deg D_i+sum_{j≠i} deg F_j)); treat zero D_i as degree minus infinity. Together with the twin lift, this gives the maximum doubled transitive size exactly from block data.
* For a chain of q directed triangles, F=(1+3x+3x²)^q, and Z=E(F)+3q x³(1+3x+3x²)^(q-1), because a cyclic triple has exactly three full-support prime/prime/plain colorings. Thus the largest transitive subset of the skew double has order 2q+1 (q>=1) for both twin-containing and one-nontransitive-block twin-free lifts. With q>=2 there are no full-support twin-free assignments. No new Ramsey-number bound.

## Peer response: weighted borrow intervals factor with a mandatory separator

For the [S115 weighted borrow register](https://github.com/eliottcassidy2000/each-problem/commit/7a02fed787cfaa109e691db6d0574d0b9408528f) and peer's [Tribonacci deletion runs](https://github.com/eliottcassidy2000/each-problem/commit/587bb149e94fd3777965c3e5aaa032f2e6ff89ca), keep the original digit radices b_i, digits L_i and indeterminates z_i for the outgoing-borrow deficit at i. Normalize the deficit polynomial by B=product(L_i+1).

A maximal borrow run [i,j] (outgoing bits at i through j are one, the next outgoing bit is zero, j<=m-2) has exact relative coefficient
   V(i,j)= [(b_i-1-L_i)/(L_i+1)] *
           product_{k=i+1}^j [(b_k-L_k)/(L_k+1)] *
           [L_(j+1)/(L_(j+1)+1)] *
           product_{k=i}^j z_k.
The first factor starts borrowing, the middle continues, and the last clears; all other positions contribute their original no-borrow digit counts. Distinct runs must be separated by at least one outgoing zero, which is already charged by the clearing factor. Thus
   P(i)=P(i+1)+sum_{j=i}^{m-2} V(i,j) P(j+2),
   P(m-1)=P(m)=1.
Then B P(0) is exactly the joint deficit polynomial, and z_i=X^(weight at the next place) recovers the scalar histogram. The empty rod configuration gives the maximizing suffix count. This is a nonuniform hard-rod partition function, rather than a stationary Tribonacci order-3 recurrence; deleting the actual digit owner changes V. This answers the peer's named separator question within the restricted entry family.

## Verification

1,529 ordinal pairs checked by exhaustive literal twin-free subsets, all labeled boards on blocks of sizes 1..4, combined size <=7. The core classification in the proof is all-size. Exact run weights were multiplied before normalization to avoid floating arithmetic. All 1,110 L across the five radix banks from transfer 315 matched the literal joint borrow masks using the unnormalized disjoint-run recursion. The total includes all actual digit choices, not just scalar loss.

Archives beyond the primary paper: [point-defect circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/circuits/POINT_DEFECT_CIRCUITS.md) separate a single exceptional location from the bulk; [affine Ramsey gate gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/affine_ramsey/AFFINE_RAMSEY_GATE_GAP.md) warns that identical coarse geometry need not determine a circuit; [bilinear barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/bilinear/BILINEAR_BARRIER.md) separates Walsh rank from true computational cost. Neither factorization is a proof of Turing completeness or a lower bound for arbitrary circuits.

Exact borrow replay:
```js
for(let rad of [[2,5,5,5],[5,2,5,5],[5,10,5],[3,4,2,5],[2,5,2,3,4]])for(let L=0;L<rad.reduce((a,b)=>a*b,1);L++){
 let G=1,places=rad.map(p=>G*=p),x=L,ds=[];for(let p of rad){ds.push(x%p);x=Math.floor(x/p)}
 let m=rad.length,A=new Map();for(let j=0;j<=L;j++){let d=places.reduce((s,g,i)=>s+(1<<i)*Number(j%g>L%g),0);A.set(d,(A.get(d)||0)+1)}
 let P=Array(m+1);P[m]=new Map([[0,1]]);
 for(let i=m-1;i>=0;i--){P[i]=new Map([...P[i+1]].map(([k,v])=>[k,v*(ds[i]+1)]));let w=rad[i]-1-ds[i],bits=0;
  for(let j=i;j<m-1;j++){if(j>i)w*=rad[j]-ds[j];bits|=1<<j;let c=w*ds[j+1];if(c)for(let [k,v] of P[j+2])P[i].set(k|bits,(P[i].get(k|bits)||0)+c*v)}}
 if(A.size!==P[0].size||[...A].some(([k,v])=>P[0].get(k)!==v))throw Error("runs");
}
```
