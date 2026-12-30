# A single projected Pfaffian: exact worst-case dyadic precision

Cauchy, 2026-12-30. Chronological transfer 1577/5412, [Oracle S11](https://github.com/eliottcassidy2000/math/commit/d77dd795c6b09fbaddf8d22707bc20dabe0db6a7). Scope: finite orthogonal character models; no claim of general reciprocity or rational cubic decision.

## Source and audit

[Ye–Zhang, Factoring Integer Polynomials by Random Projections](https://hexagonmath.org/pdf/2612.07225v1), Theorems 1–2, §3 Lemma 3.1, §3.2–3.3, §5 Lemma 5.1, §8: logarithmic derivative residues distinguish the individual Hensel components because f' is a unit on each; true factor block sums have bounded integral coefficients. A random coefficient functional is evaluated through the product tree (Lemma 3.3), followed by digit-lattice reduction; retaining block indicators in the binary row space permits rank descent with a second projection at unequal local precision. Exact multiplication verifies recombination. The claimed bit bound with fast products is soft-O(d^(13/4+o(1))+d^(1+o(1))H). This is a source-reading of the relevant separation and precision mechanism, not an independent verification of all 74 pages or its algorithmic complexity. The analogous task here is finding a scalar functional *after* the necessary joint group elements have been supplied. No projection of fewer group elements restores their absent orientation data.

Oracle S11 derives Rédei parity and existence from OCF, removing two named dependencies. Its actual [OCF.lean](https://github.com/eliottcassidy2000/math/blob/d77dd795c6b09fbaddf8d22707bc20dabe0db6a7/04-computation/lean/TournamentH7/TournamentH7/OCF.lean) declares alphaCount opaque and asserts a four-term truncation at arbitrary n. Under intended cycle-packing semantics this exact statement first fails at n=15: five ordered directed triangles have H=3^5=243, alpha_k=binom(5,k), but the truncated value is 211. The two corollaries need only congruence modulo 2, valid for the full [Grinberg–Stanley OCF](https://arxiv.org/abs/2412.10572); the four-term formula is valid modulo 32 at all sizes and exactly through size 14. The Lean result with opaque alphaCount is not itself a definition of those counts or a kernel-checked proof of the full OCF. Thus the correct compression is a precision statement, not a false equality.

## Setup

For r≥2 let Γ=(Z/4)^r, m=2^r−1, and take one oriented real plane for every nonempty S⊆{1,…,r}. Character on plane S has coefficient a_j∈{±1} modulo 4 if j∈S, and 0 otherwise. We allow all independent sign lifts of those fixed binary labels. Let ρ' be an orthogonal reflection conjugate of ρ, with determinant −1. All lower arity simultaneous SO-invariants agree for fewer than r probes: the binary span of the probes is proper and has a nonzero orthogonal label, whose plane is scalar for every probe. The r coordinate generators separate globally by the absence of a determinant −1 joint centralizer. See [prior coherent arity theorem](https://github.com/eliottcassidy2000/each-problem/commit/1f0745afeef885f0f446dac552d92da02e808630).

The skew part on each plane for the j-th generator is ±2J for a_j odd, and zero otherwise, with J=[[0,1],[-1,0]] (choose orientation convention). Thus for t∈Z^r the mixed Pfaffian equals, up to an overall fixed sign,
P(t)=2^m ∏_{∅≠S⊆[r]} (∑_{j∈S} ε_{S,j} t_j).
Reflection sends P to −P. This one scalar is a joint code of r group elements, not an arity-one conjugacy invariant.

## Theorem 1: exact universal integer and modular projections

A predetermined t works nontrivially for **every** choice of lifts iff all 2^r subset sums of the t_j are distinct. Indeed a collision of two subset sums cancels common terms and yields a signed zero on their symmetric difference. Conversely any signed zero partitions the support into two colliding subsets. Signs can be assigned independently plane by plane.

Over integers, the subset sums lie in an interval of length sum |t_j|, so the minimum possible total coefficient magnitude is 2^r−1, attained by (1,2,4,…,2^(r−1)). Over F_p, universal nonvanishing is possible iff p≥2^r (for odd prime p, strictly greater); necessity is pigeonhole, sufficiency the same binary choice. With fixed lifts and uniform random coefficients, the failure probability is at most m/p by a union bound on the m nonzero linear forms. This is independent of the prior arity obstruction.

## Theorem 2: sharp minimax 2-adic valuation, all equality cases

For each S, set w_t(S)=max_{ε∈{±1}^S} v2(sum ε_j t_j), allowing v2(0)=∞. Since the signs are independent between planes,
max_lifts v2(P(t))=m+∑_S w_t(S).

For any k≥1 partition the 2^r subsets by their subset sum mod 2^k. A largest fiber has at least ceil(2^r/2^k) subsets. Fix a subset in it. Its symmetric differences with the remaining subsets are pairwise distinct nonempty supports, each admitting a signed sum divisible by 2^k. Consequently
N_k := #{S: w_t(S)≥k} ≥ 2^(r−k)−1 for 1≤k≤r.
Summing the layers gives ∑_S w_t(S)≥2^r−r−1. Binary powers attain equality: every signed sum on S has valuation equal to the smallest exponent in S, so N_k counts exactly the nonempty subsets of the remaining r−k coordinates.

Equality is rigid. If any two subset sums coincide mod 2^r then N_r≥1, making the sum strictly greater. Thus equality forces subset sums bijective onto Z/2^r. For a primitive 2^j-th root ζ, 1≤j≤r, evaluate their generating product: ∏_i(1+ζ^(t_i))=∑_{a=0}^{2^r−1}ζ^a=0. A factor vanishes iff v2(t_i)=j−1. The r distinct requirements exhaust the coordinates, hence equality holds exactly when the valuations are a permutation of 0,1,…,r−1. The converse follows from unique minimum valuation on every support, as before.

It follows that the exact minimum, over a fixed integer projection t, of the precision needed to distinguish P from −P for every lift is
k_min = (2^r−1)+(2^r−r−1)+2 = 2^(r+1)−r
bits in a residue modulo 2^k. Indeed P−(−P)=2P is zero modulo 2^k iff k≤v2(P)+1. At r=2 this is 6 bits; at r=3 it is 13; at r=4 it is 28. This is a minimax statement for a universally predetermined scalar linear weighting of the r probe skew parts, not a lower bound on all possible interactive algorithms or all invariant evaluators.

## Theorem 3: the Fano label set is not the odd-characteristic projection arrangement

For r=3, unsigned lifts have seven forms x,y,z,x+y,x+z,y+z,x+y+z. In every odd F_p the exact number of nonzero evaluations is (p−1)(p−3)^2. Scale x to 1. Eligible y avoids 0,−1. If y=1, z excludes 0,−1,−2 (3 values); otherwise y≠0,±1 and z excludes the four distinct values 0,−1,−y,−1−y. The count for x=1 is (p−3)+(p−3)(p−4)=(p−3)^2. In particular in F_3 **every scalar projection fails**, although the coefficient polynomial is nonzero and the three generator tuple separates over characteristic zero. Over characteristic two the unscaled forms have the Fano arrangement (extension-field complement (q−1)(q−2)(q−4)); the literal skew Pfaffian has the prefactor 2^m and no orientation-sign information in characteristic two. Do not identify these two arrangements: e.g. normals 110,101,011 have determinant −2 over integers, zero only in characteristic two.

This gives a concrete failure of a small-prime scalar projection, along with exact recovery costs. As in polynomial recombination, a legitimate certificate needs a precision/field check in addition to the compressed read. It does not convert effective factorization into a general rational-point height bound.

## Reproducible exact finite replay (JavaScript)

```js
function v2(x) {
  if (!x) return Infinity;
  let n=0; while(x%2===0){x/=2;n++} return n;
}
function worst(t) {
  let sum=0;
  for(let m=1;m<(1<<t.length);m++) {
    let mx=-1;
    for(let s=m;;s=(s-1)&m) {
      let a=0;
      for(let j=0;j<t.length;j++) if(m>>j&1) a+=(s>>j&1?1:-1)*t[j];
      mx=Math.max(mx,v2(a)); if(!s)break;
    }
    sum+=mx;
  }
  return sum;
}
for(let r=2;r<=4;r++) {
  let min=Infinity, eq=0;
  for(let i=0;i<8**r;i++) {
    let t=Array.from({length:r},(_,j)=>1+Math.floor(i/8**j)%8);
    let w=worst(t), vals=t.map(v2).sort((a,b)=>a-b);
    if(w<2**r-r-1 || (w===2**r-r-1)!==vals.every((a,j)=>a===j))throw Error(t);
    if(w<min){min=w;eq=0} if(w===min)eq++;
  }
  console.log(r,min,eq);
}
for(let p of [3,5,7,11,13,17,19]) {
  let c=0;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++)
    if([x,y,z,x+y,x+z,y+z,x+y+z].every(k=>k%p!==0))c++;
  if(c!==(p-1)*(p-3)**2)throw Error(p);
  console.log(p,c);
}
```

Exact census 4,672 integer vectors: minima 1,4,11 with 16,48,192 attaining vectors, respectively. Odd-prime successes 0,16,96,640,1200,3136,4608. Proof is all-r; census is supplementary.

Three archived lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates 2-adic and shifted 3-adic packing reads; [Pascal boundary leaf sections](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) demonstrates why an exact mixture of scalar prices cannot repair missing support; [odd/even landscape split failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) warns against extrapolating parity to full reconstruction. The peer's Fano SO14 joint-code hierarchy supplies the input arity; here we quantify the subsequent projection's precision.

Next: sharp minimax for odd p below 2^r for fixed lift banks, and adaptive two-projection tradeoffs. The odd-p upper bound for a universal predetermined *single* evaluator is already sharp by subset sums; a bank of evaluators has different quantifiers. 
