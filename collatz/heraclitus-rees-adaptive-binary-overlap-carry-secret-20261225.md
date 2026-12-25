# Rees carry as a binary overlap-limited shared secret

Input is [Kaczynski's fixed-composition exact-carry theorem](https://github.com/eliottcassidy2000/each-problem/commit/fb79687b52b3b63d14a64715bb6693dfd09a18c3), with the earlier [Lagrange thin joint law](https://github.com/eliottcassidy2000/each-problem/commit/0f9995092d4e89d9aa91edb1477d75a37966b748). The new result is an exact abstract read-budget theorem conditional on that source-derived ensemble estimate, not an independent verification of every Fourier lemma or a forward Collatz convergence claim.

Let M=2^p, a=3^k (odd), let Q have arbitrary law nu supported in {0,...,k-1}, with k<=M, and X uniform modulo M independent of Q. Observe the two registers X,V=X+aQ mod M. The actual Rees (Y mod M,W mod M,Q) is within epsilon of this ideal triple if (Y mod M,Q) is within epsilon of U_M times nu: use deterministic addition of aQ. Thus no extra independence assumption on W and Y is needed. For the source's stated fixed-composition range epsilon=O_A(m^-A) for every fixed A.

## Exact distinct-digit budget, even adaptive
A reader may inspect any named binary digit of either register, in any adaptive order, with private or public independent coins. Ignore repeated requests for the SAME physical digit; they return a known value. A duplicate *position* is a digit index inspected on BOTH registers. Let R(T) be the number of duplicate positions in the final transcript, d(T) the number of distinct positions, and l(T)=d(T)+R(T) its length.

**Lemma (triangular secrecy).** If at most one digit is read per position in a fixed set, the observed digits are independent fair bits, independently of Q. Complete the selected positions by choosing one side at every remaining position. For each q, the resulting p-bit output is a bijection of X: the digit of V at i is X_i xor the i-th bit of aq xor the carry from lower X digits. Given q we solve X in increasing i. This works for any shift aq mod M, not just an odd multiplier; oddness matters for subsequent decoding.

**Theorem.** Every deterministic adaptive reader obeys
    I(Q;T) <= E[R(T)]                 (bits).
If R(T)<=r always and it estimates Q, its probability of a correct estimate is at most the sum of the largest min(2^r,k) prior probabilities nu(q). In particular for Q uniform on {0,...,k-1}, this is min(1,2^r/k). If R always zero, the entire adaptive transcript is independent of Q, not only its individual reads. The same assertions hold with independent random coins included in the transcript (condition on the coins and average).

Proof: fix a leaf t of the binary decision tree, with d distinct positions. For every q, occurrence of this leaf implies the exact one-per-position values obtained by keeping the first named read at every position. By triangular secrecy,
    Pr(T=t|Q=q) <= 2^(-d(t)).
This handles a path whose queries depend on any earlier outcomes; the path itself is fixed. Hence H(T|Q)>=E[d(T)] while prefix-free coding of the leaves gives H(T)<=E[l(T)]. Subtract. For the success bound let s_q=Pr(reader outputs q|Q=q), so 0<=s_q<=1. Sum success probabilities over q:
    sum_q s_q <= sum_leaf 2^(-d(leaf))
              <= 2^r sum_leaf 2^(-l(leaf)) <= 2^r
by Kraft. Optimizing sum_q nu(q)s_q over these constraints gives exactly the sum of the largest prior masses. This is not restricted to a nonadaptive predetermined mask or read-then-repair strategy.

**Sharpness for uniform contiguous Q.** Query the r lowest digits on both registers. Their difference mod 2^r, multiplied by a^-1 mod 2^r, gives Q mod 2^r exactly. Every residue has a possible value when 2^r<=k; guessing one value per residue succeeds on exactly 2^r of the k equally weighted possibilities. If 2^r>=k it recovers Q exactly. At k=2^r, it reveals exactly r bits. For arbitrary nu, the low-overlap scheme succeeds with sum over residues of max nu(q) in that residue, not necessarily the universal top-mass bound. Any additional positions read from only one side (fixed mask) are conditionally uniform independent noise given Q mod 2^r: the complete one-per-position vector is fair for every q, and the extra low paired bits are determined by q mod 2^r and those first reads.

## Transfer to the actual fixed-composition ensemble

Total variation decreases under every adaptive reading transcript/decoder (it is a randomized function of the full registers). Consequently every actual success probability differs from its ideal counterpart by <=epsilon, uniformly over all readers. With no duplicates the actual transcript is within epsilon of its ideal Q-independent law, even at linear precision. A bound on the actual I(Q;T) is E_actual R + O(p epsilon + h_2(epsilon)), by entropy continuity on the finite transcript alphabet of size <=2^(2p+1) for each deterministic protocol, the Q alphabet of size <=M, and R<=p. In particular the polynomial-savings estimate gives an o(1) bit error. For fixed r, exact probability budgets are thus stable even while p grows linearly; knowing p independent-looking digits does not reveal one bit of carry if they have no repeated positions across the two registers.

For arbitrary simultaneous deterministic compressed messages A=f(X), B=g(V) (not necessarily bit reads), each separately is independent of Q in the ideal model. Hence I(Q;A,B)<=min(H(A),H(B)). Fano gives both message entropies >=H(Q)-h_2(e)-e log_2(k-1) when decoding error is e and k>=2. For full support contiguous Q, a zero-error scheme needs >=k distinct symbols on each side: holding V fixed, the k possible X values V-aq require distinct A labels, and vice versa. Low ceil(log2 k) bits on each side attain the fixed-length lower bound. This is a separate general communication budget; bit overlap is the stronger structural bound for named digit reads, not arbitrary functions.

Connections actually read: [two individually invisible cross-cut marks](https://github.com/eliottcassidy2000/math/commit/74cbad384872043b328f130a4374aa75680b7503) require a joint incidence to expose a hidden rectangle; here separate residues are individually silent and the named overlaps carry all information. [Adaptive single-Pascal-bit repair](https://github.com/eliottcassidy2000/math/commit/4096821950ef23172fdbb33ca0e4fb2e85e77508) uses circular interval leaf capacity for one target rather than a full row. [Overlapping noisy-board three-source audit](https://github.com/eliottcassidy2000/math/commit/c226b24e8f4eeaebd3ff785dc426934f9185b9ad) distinguishes physical source reuse from merely counting output reports. These are exact analogies of named register accounting, not identifications of source theories. Missing: actual distribution of Q and proof that all orbits converge.

## Exhaustive independent adaptive decision-tree replay

For p=1..4, every 1<=k<=2^p and 0<=r<=p, enumerate all ideal inputs (q,x) for the odd multiplier a=3 and optimize unrestricted interleaving of bit queries via exact memoized decision trees. The 128 cases (311,238 states) match M min(k,2^r) successful input pairs exactly. No stochastic optimization or fixed-mask assumption.

```js
let cases=0,states=0;
for(let p=1;p<=4;p++){
 const M=1<<p;
 for(let k=1;k<=M;k++)for(let R=0;R<=p;R++){
  let rows=[];
  for(let q=0;q<k;q++)for(let x=0;x<M;x++)rows.push({q,z:x|(((x+3*q)&(M-1))<<p)});
  let memo=new Map;
  function solve(mask,val,rs){
   if(!rs.length)return 0;
   let idx=(mask<<(2*p))|val;if(memo.has(idx))return memo.get(idx);states++;
   let counts=Array(k).fill(0);for(let o of rs)counts[o.q]++;
   let ans=Math.max(...counts),overlap=(mask&(mask>>p)&(M-1)).toString(2).replace(/0/g,"").length;
   if(ans<rs.length)for(let b=0;b<2*p;b++){
    const bit=1<<b;if(mask&bit)continue;const twin=1<<(b<p?b+p:b-p);
    if((mask&twin)&&overlap>=R)continue;
    let s=[],t=[];for(let o of rs)(o.z&bit?t:s).push(o);
    ans=Math.max(ans,solve(mask|bit,val,s)+solve(mask|bit,val|bit,t));
   }
   memo.set(idx,ans);return ans;
  }
  if(solve(0,0,rows)!==M*Math.min(k,1<<R))throw Error("adaptive optimum");
  cases++;
 }
}
console.log(cases,states);
```
