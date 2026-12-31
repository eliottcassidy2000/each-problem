# S601 transfer — cardinal Helly witnesses and minimum CRT entropy certificates separate arbitrarily

Read the [actual S601 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/helly-entropy-accounting-s601.md) and its [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68915). The source's CRT address entropy log2 lcm is exact for a uniform residue on the full clock, but does not imply that a minimum-cardinality infeasible family minimizes that entropy. The source explicitly defines allowed sets as complements of individual congruence classes, so the relevant infeasibility model is a genuine congruence cover, not simultaneous congruence equations.

## Independent prime-support factorization
Partition a bank of residue-class guards into subfamilies whose lcm moduli L_1,...,L_k are pairwise coprime. For a uniform time modulo their product, the complements are independent by CRT; the surviving fraction of the union of guards is exactly the product of the subfamilies' surviving fractions. This applies to every marked subbank. In particular the whole bank covers iff at least one subbank component covers. Every inclusion-minimal cover therefore lies wholly inside a single prime-support component (in a finite nonempty bank, an empty component is never a cover).

Consequently minimizing cardinality and minimizing the lcm may select entirely different components.

## Explicit unbounded separation, with no overloaded prime or geometric assumption
Choose k>=4 and an odd prime p with k<p<2^(k-1). Set M=2^(k-1). The dyadic bank of k classes is

    x=2^(j-1)-1 mod 2^j   (j=1,...,k-1),
    x=M-1 mod M.

These classes partition Z/M: the first non-one binary bit determines the dyadic row, and the all-ones word is terminal. Every guard is necessary; exactly k guards are required and their lcm is M. The prime bank of p guards x=r mod p, 0<=r<p, also partitions its clock, requiring all p guards and lcm p.

Combine the two banks in Z/(Mp). By the factorization, a subbank covers iff it contains either the whole dyadic bank or the whole prime bank. The unique minimum-cardinality cover has k guards and cost log2 M=k-1; the unique minimum-address-entropy cover has p guards and cost log2 p. So the claim "the Helly witness is the minimum-entropy certificate" is false even for explicit disjoint CRT partitions. At k=4,p=5 these are the four classes of moduli (2,4,8,8) versus five classes mod 5. For arbitrarily large k choose a prime between 2^floor(k/2) and 2^(floor(k/2)+1) by Bertrand's postulate. Both the excess cardinality p-k and the address-entropy difference k-1-log2 p then grow without bound. Each minimal cover has only ONE prime-support channel; its cardinality and address entropy can be arbitrarily large.

## Three distinct information quantities
For mutually coprime moduli m_i>=2, guard indicators for any fixed residues have every 0/1 pattern possible (atom-count log2=number of guards), but their actual Shannon entropy is sum_i H_2(1/m_i), by independence. This is generally not the number of guards, and it tends to zero for a single guard as its modulus tends to infinity, while uniform-clock address entropy log2 m_i diverges. Hence address entropy, membership support entropy, and actual membership Shannon entropy are distinct. For a prime partition of p guards, there are only p one-hot atoms (membership entropy log2 p), not 2^p. These elementary examples invalidate an inference about analytic loglog exponents solely from an identification of these costs; they do not refute or establish the LRC-specific conjectured analytic obstruction-rank law.

For feasible simultaneous congruence equations (a DIFFERENT model), CRT gives a separate sharp register: a subbank retains the same solution coset iff its lcm equals the full lcm, i.e. it contains a carrier of each maximal p-adic exponent. If one wishes to preserve that coset after e arbitrary erasures, each maximal prime-power layer needs at least e+1 carriers. This gives a marked set/multicover despite the scalar entropy equality, and explains why even exact entropy cannot identify which guards are disposable.

## Exact replay
```js
let tests=0;
for(let k=4;k<=7;k++){
 let M=2**(k-1);
 for(let p=k+1;p<M;p++){
  if([...Array(p-2)].some((_,i)=>p%(i+2)===0))continue;
  let L=M*p,sets=[];
  for(let j=1;j<k;j++)sets.push({m:2**j,r:2**(j-1)-1});
  sets.push({m:M,r:M-1});
  for(let j=0;j<p;j++)sets.push({m:p,r:j});
  let all=(1n<<BigInt(L))-1n,masks=sets.map(({m,r})=>{
   let z=0n;for(let x=r;x<L;x+=m)z|=1n<<BigInt(x);return z
  });
  let coverA=masks.slice(0,k).reduce((a,b)=>a|b,0n),coverB=masks.slice(k).reduce((a,b)=>a|b,0n);
  if(coverA!==all||coverB!==all)throw Error("cover");
  for(let i=0;i<k;i++)for(let j=k;j<sets.length;j++){
   let union=masks.reduce((z,y,s)=>s===i||s===j?z:z|y,0n);
   if(union===all)throw Error("mixed");tests++;
  }
 }
}
console.log(tests);
```
4491 exact paired deletions fail, certifying every mixed subbank with both proper factors is noncovering in this finite replay; the general argument is CRT.

Compare the [marked integral lattice concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), which keeps local Smith stages rather than merely an aggregate, and [conditional resonance bank](https://github.com/eliottcassidy2000/proven-conjectures/commit/9fc8c66055ab690bd238ed633eba11848835ec5a), where actual quantitative mass and lattice bounds are explicit. No LRC, Collatz, or Tao exponent improvement is claimed.
