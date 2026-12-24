# Exact-count Hausdorff phase spectrum (not merely thresholds)

Source: [December 22 decimal grid phase Hausdorff spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md). It gives the dimension where at least k points of the 6/7 Cantor set lie on a fixed grid phase. Here the underlying rigid-column register gives the exact occupancy at every point, and yields a different Hausdorff dimension for *exactly k*.

Let K be the decimal Cantor set using digits 6,7; delta=log_10 2. First reduce M coprime to 10 to the protected divisor s as in the source, with D=ord_rad(M)(10), B=10^D-1, s=gcd(M,B), Q=B/s. The source proves bi-Lipschitz phase transport preserving every occupancy. Work with s then transport to M. For a point x in K, write binary tape bits after subtracting the constant 6 tape. Let R(x) be the set of column positions modulo D for which ALL blocks have the same bit. Record the word u supported on R with those constant bits. For S subset of the D positions write
h_S(z) = # {v supported on S: sum_j v_j 10^j ≡ z mod Q}.
Digit indexing is by the place in one D-block (reverse positions within a block if necessary).

**Exact occupancy theorem.**
The multiplicity of the phase t=sx mod 1 is precisely h_R(w(u) mod Q).
For any k>=1 let e_k=min{|S|: some h_S(z)=k}, with e_k=infinity if absent. Then the exact-k phase set is empty iff e_k=infinity; otherwise its Hausdorff dimension is
(1-e_k/D) delta.
This differs from the archived threshold spectrum m_k=min{|S|: max_z h_S(z)>=k}. It is not legitimate in general to replace e_k by m_k or subtract the two dimensions.

## Pointwise proof

Suppose x,y in K have the same phase mod s. Their difference lies in (1/s)Z. Since s divides B, the signed decimal difference tape is D-periodic. To see this directly, the real difference represented by the tape and the real difference represented by its D-shift differ by an integer, and both lie in [-1/9,1/9]. They are equal; expansion in signed digits {-1,0,1} is unique because its first differing digit dominates the later tail. This holds at every shift. If the periodic signed difference at a column is nonzero, each of x,y must have a constant and opposite bit in that column, since ±1 forces both digits. If the signed difference vanishes, the digits coincide at every block. Hence y agrees with x outside R(x), and is another constant assignment v on R. In particular R(y)=R(x). Conversely any such assignment produces a difference (w(v)-w(u))/B, which belongs to (1/s)Z exactly when their word residues modulo Q agree. This proves the formula and the exhaustion of every possible grid point; no accidental extra occupancy remains.

For fixed S,u, force columns in S to u and require every column outside S to be nonconstant over the infinite block sequence. This latter restriction removes only a measure-zero set for the fair product measure on the D-|S| free bits per block. The remaining set has Hausdorff dimension (D-|S|)delta/D: its cylinders give the usual upper bound and its full-mass product Frostman measure gives the lower bound. If S is full the set is the one periodic point. Its entire image under the finite-branch linear phase map has the same dimension. The finitely many sets with h_S(w(u))=k decompose the exact phase stratum, whose dimension is their maximum. No disjointness of images is required for the dimension claim.

As a bonus, if e_k=D, the exact-k phases are literally the residues of full periodic words whose full histogram cell has cardinality k, translated by the baseline 6B/9 and divided by Q. The number of such phases is exactly the number of size-k cells in that histogram, not the number of k-tuples or subfaces. For M>s apply the source's bijective phase transport.

## Concrete failures of threshold-to-exact inference

For s=B the full repunit, Q=1. Every h_S(0)=2^|S|; exact occupancy is a power of two, and exact-3 is empty despite nonempty threshold >=3 (D>=2). Exact occupancy 2^j has dimension (1-j/D)delta.

For D=5,s=11111,Q=9, all five place weights are 1 mod9; there is no sum wrap. A support of size l has binomial fibers binom(l,j). The least support permitting >=5 is l=4 (maximum6), but exact5 first occurs at l=5. Thus threshold >=5 has dimension delta/5, whereas exactly 5 is finite. Its two phases come from the two size-five full histogram cells.

More strikingly at D=8,s=729927,Q=137 (10^4≡-1), the exact triple stratum consists of only eight phases:
{5,48,50,68,69,87,89,132}/137.
Yet threshold >=3 has dimension delta/2, since it already occurs with four rigid columns. No proper subface has a size-three fiber. In the full word bank the histogram of nonempty cell sizes is 8 singles,24 doubles,8 triples,24 quadruples,8 octuples,1 sixteen-tuple. This is a complete finite certificate: all support/word pairs total 3^8=6561, not an inference from distributional independence.

## Replay

```js
function prof(Q,D){
 const n=1<<D,w=Array(n).fill(0);let exact=[],at=[];
 for(let a=1;a<n;a++){let l=a&-a,j=31-Math.clz32(l);w[a]=(w[a^l]+10**j)%Q}
 for(let S=0;S<n;S++){
  let m=S,c=0;while(m){c++;m&=m-1}
  let h=new Map();
  for(let a=S;;a=S&(a-1)){h.set(w[a],(h.get(w[a])||0)+1);if(!a)break}
  for(let v of h.values()){
   exact[v]=Math.min(exact[v]??Infinity,c);
   for(let k=1;k<=v;k++)at[k]=Math.min(at[k]??Infinity,c);
  }
 }
 return {exact,at};
}
let changed=0,total=0;
for(let D=1;D<=9;D++){
 const B=10**D-1,qs=[];
 for(let i=1;i*i<=B;i++)if(B%i===0){qs.push(i);if(i*i!==B)qs.push(B/i)}
 for(let Q of qs){
  let {exact,at}=prof(Q,D);
  for(let k=1;k<at.length;k++)if(exact[k]!==undefined&&exact[k]!==at[k])changed++;
  total++;
 }
}
if(prof(137,8).exact[3]!==8||prof(137,8).at[3]!==4)throw Error("example");
console.log(total,changed); // 185 divisor/length pairs, 42 finite-vs-finite changed support minima
```

For the Q137 finite phase check add 6B/9 to each complete word before reducing mod Q and count cells of size three. This gives the eight listed residues. The controls scan every divisor/length pair through D=9; proof of the pointwise formula is all-order.

Three archived mechanisms: polarized subcube Gram tomography (85c54f4e1ad549ad00d2c779fb18c6154be78d42), Pell-bank Frostman detuning (e368912a8ca9fbaaa181f5ecaf4b8425fc4e4dfa), deterministic digit-shadow packing (58d0a2404cfe3f46bd3e62aecb000e29434a4c8c). Fermat's triangular profinite inverse (bed096b3e8c72ed5253b803923c43ebffe3746d1) likewise chooses literal conditioning coordinates before declaring independence. The recent named cycle entropy keeps repeat-free support, while here the *exact* rigid support distinguishes higher-occupancy Cantor sets from isolated multiplicity strata. This is a statement about phases of hypothetical 6/7 tails, not about pi itself.
