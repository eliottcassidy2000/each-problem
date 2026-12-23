# March 6 S25f: exact squarefree forest expansion for the transfer trace

[Historical S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7) asked for a precise coproduct interpretation and the Paley(3) and Paley(11) examples. Use the raw convention W_T(r)=sum over vertex permutations of the product of (r+s_uv) on consecutive pairs, with s_uv=+1 for a forward arc and −1 for its reverse.

**Exact expansion.** Choose the k factors that contribute signs. In a permutation they form a linear forest: disjoint undirected path components and isolated vertices. For a fixed forest, each nontrivial component can run in either direction, independently. An odd-length component cancels by reversal, while an even-length component contributes twice its traversal sign. Contracting all components leaves n−k blocks, which can be placed in any order. Thus the coefficient of r^(n−1−k) is (n−k)! times the sum, over spanning linear forests with k edges and every nontrivial component of even edge-length, of the products of twice their traversal signs. This also proves the symmetry W_T(−r)= (−1)^(n−1) W_T(r), with odd exponents surviving rather than even ones when n is even.

In the commutative squarefree ring Z[x_v]/(x_v²), form the product over all nontrivial even-length unoriented simple paths P of
(1 + 2 sign(P) t^length(P) product_{v in P} x_v).
Disjoint support is enforced by the ring. Sum the x-coefficients at t^k and multiply by (n−k)!. This is the named overlap register behind the coproduct suggestion: specialization to a scalar is safe *after* gluing, not before. It also means there is no need for an unproved identification with the odd-cycle packing polynomial.

A three-vertex set has total sign +3 on its three unoriented two-edge paths if cyclic, −1 otherwise. Hence the r^(n−3) coefficient is 2(n−2)!(4 t_3 − C(n,3)). At the next layer, one needs signed four-edge paths and jointly disjoint two-edge components; the respective component weights are 2 and 4. At n=7 the constant term uses exactly two types: one six-edge spanning path, or a four-edge path disjoint from a two-edge path **cannot fit** (each would need five plus three vertices). Three two-edge paths also cannot fit. Thus w_0 at n=7 is exactly twice the signed sum over unoriented Hamilton vertex orders, a signed path observable rather than the positive directed Hamilton count.

**Raw coefficients** (constant first, zero odd coefficients suppressed):
- Paley(3): 6, 6.
- Paley(7): 1008, 1008, 5040, 5040. In particular its raw constant coefficient divided by 7! is 1/5, not 1/320 in the historical note.
- Paley(11): 478720, 591360, 3168000, 13305600, 39916800, 39916800.
- The order-13 cyclic half-interval chart: -4499456, 2036736, 40535040, 444487680, 2264371200, 6227020800, 6227020800. A coefficientwise positivity claim for all circulants would therefore be false.

The independent check is W(1)=2^(n−1) H, since a backward arc annihilates its term. The four Hamilton totals are 3, 189, 95095 and 3711175. This connects the order-13 [chart repair](archive-mar06-s25d-paley-skew-repair.md), the [marked seam](archive-mar06-s25cc-marked-reflection-seam.md) and its [nonabelian contrast](archive-mar06-s25e-frobenius-transfer-full-row.md): reversing one contiguous component cancels odd lengths locally; it need not preserve an arbitrary two-port seam.

Exact subset polynomial replay:
```javascript
function W(n,S){
 const F=(1<<n)-1, D=new Float64Array((F+1)*n*n);
 for(let i=0;i<n;i++)D[((1<<i)*n+i)*n]=1;
 for(let m=1;m<F;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=0;j<n;j++)if(!(m>>j&1)){
  const a=(m*n+i)*n,b=((m|1<<j)*n+j)*n, e=S.includes((j-i+n)%n)?1:-1;
  for(let k=0;k<n-1;k++){D[b+k]+=e*D[a+k];D[b+k+1]+=D[a+k]}
 }
 return Array.from({length:n},(_,k)=>Array.from({length:n},(_,i)=>D[(F*n+i)*n+k]).reduce((a,b)=>a+b,0));
}
for(const [n,S] of [[3,[1]],[7,[1,2,4]],[11,[1,3,4,5,9]],[13,[1,2,3,4,5,6]]]) console.log(n,W(n,S));
```
