# Fixed-threshold unbounded Helly certificates with logarithmic interval count (S601)

Source [S601/HYP-2152](https://github.com/eliottcassidy2000/math/commit/f632b6e16334d9249c4b129dc0a233be8d6da191) defines certificate-search entropy log Σ_{h≤H} binom(M,h) and reports small Helly witnesses in its actual component sample. In our [S599 reviewed abstract cap-Helley obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/f89493308e484083a2aaf1ce64355b80384251a8), reciprocal primes p<n gave an unbounded-in-n lower bound. This extension removes dependence on n: even for n=14 fixed, the exact abstract cap language can have arbitrarily large minimal empty families, with only logarithmically many rational intervals. It does not realize these families from one physical runner bank.

On normalized folded coordinate y∈R/Z, write L(I)={w positive integer: ||wy||≤1/n for all y∈I}, with n≥3 fixed and I an open circular interval.

## 1. Prime groups compressed by a logarithmic greedy cover

Choose r distinct primes p_i≥max(5,n+1), product P, W=P/min_i p_i. For a prime p>n, and nonzero residue w modulo p, sampling j uniformly from F_p* has probability
    q_p = 2 floor(p/n)/(p−1)
of ||w j/p||≤1/n. Multiplication by w permutes the nonzero residues; equality at 1/n cannot occur because p>n is prime. For p≥5,n≥3, q_p≤5/6, strictly below1.

There exists a deterministic list J_p⊂F_p* of size at most
    k_p = floor(log(p−1)/[−log q_p])+1
such that for every nonzero w mod p, some j∈J_p has ||w j/p||>1/n. Proof: start with all p−1 nonzero residues not yet excluded; averaging over j shows a choice leaving at most q_p times as many, iterate. The survivors after k_p choices are at most (p−1)q_p^k_p<1. No repetition is needed while survivors are nonempty: a previously chosen j excludes no surviving residue.

Use an interval I_{p,j} centered at j/p with rational radius ε>0 small enough that P ε<1/n. All centers are distinct between different primes (and each list has distinct residues); decrease ε further if needed for disjointness and to avoid the separate anchor below. On the range 1≤w≤P, when p|w every such interval belongs to the closed bad caps, since the centered phase is integral and wε<1/n. When p∤w some selected j fails already at its midpoint. Therefore the *intersection of the entire group* is exactly the divisibility language
    ∩_{j∈J_p} L(I_{p,j}) ∩ [1,P] = {w≤P:p|w}.

## 2. Unbounded Helly number at fixed n

Add one width anchor I0=(−1/(nW),+1/(nW)) modulo1, whose language is exactly {1,...,W}. As S599, if w>W the centered interval already contains a point with phase between1/n and1/2; if w≤W its entire image lies in the central closed cap.

All prime groups and anchor have empty intersection: an allowed w must be ≤W and divisible by P>W. But:
- Without the anchor, w=P witnesses every prime interval.
- If one entire prime group p_i is omitted, w=P/p_i≤W witnesses all remaining intervals and the anchor.
Consequently every empty subfamily must contain the anchor and at least one interval from each distinct prime group. A finite minimal empty subfamily exists by deleting redundant intervals, and has size ≥r+1. Since r is arbitrary, at every *fixed* n≥3, abstract cap languages have unbounded Helly number. This is stronger than the earlier prime-below-n construction and rules out a bounded Helly argument based solely on interval length and center arithmetic.

The number M of intervals in the complete bank obeys
    M≤1+Σ k_p ≤1+r+(log P)/log(6/5)=O(log P)=O(log W).
The last comparison uses W≥√P for r≥2, since min p≤√P. Thus only logarithmically many intervals suffice. Choosing the first r primes above a fixed cutoff, the classical primorial asymptotic (by the prime number theorem) gives log P~r log r, so the minimal empty certificate can require Ω(log W/log log W) constraints even though M=O(log W). This makes the scale currency precise in the abstract setting, rather than just assigning loglog to a presumed fixed H. It is a lower bound on *certificate cardinality*; it is not an established algorithmic lower bound for deciding emptiness, because the constructed bank is recognizable by its prime structure.

Reflection can again be enforced by adding the reflected intervals, with identical languages; no new witness power is introduced and the number remains O(log W). The width anchor is itself reflective. The intervals can be chosen disjoint. Note the gap from actual LRC: a true safe set is cut by the common endpoints of all base runners, which can force additional intervals or preclude these exact centers. We are not claiming realization as such a set.

## 3. Positive result: a logarithmic certificate upper bound from uniform rejection

For any finite candidate set U of W possibilities and M component languages L_i⊂U, suppose every candidate is rejected by at least δ M rows, δ∈(0,1]. Selecting h rows independently uniformly leaves expected number of surviving candidates at most W(1−δ)^h. For h>log W/[−log(1−δ)] there exists an empty subfamily of size at most h (duplicates may be dropped). If δ=1, one row suffices. The analogous weighted bound holds for any probability weights on the rows with each candidate rejected with total weight≥δ. In particular a fractional set cover with total weight τ, covering each candidate's rejection weight at least1, normalizes to δ≥1/τ and yields an integer certificate of size at most floor(τ log W)+1 for τ>1 and W≥2; τ=1 admits a singleton. This is the valid source of a logarithmic certificate bound, not a consequence of a small average over candidates without uniformity. The prime construction demonstrates why one cannot deduce a constant from general interval geometry.

## 4. Exact finite calibration of the greedy prime groups

Use integer modular arithmetic to choose the best next numerator. For n=14 and p=17,19,23,29,31,37,41,43,47,53 the following standalone code constructs and checks all groups; all residue exclusions are exact, and the greedy count is at most the proved logarithmic worst case.

```js
let n=14,rows=[];
for(let p of [17,19,23,29,31,37,41,43,47,53]){
 let S=Array.from({length:p-1},(_,i)=>i+1),J=[];
 while(S.length){
  let best=null,jbest=0;
  for(let j=1;j<p;j++){
   let L=S.filter(w=>{let a=w*j%p;return n*Math.min(a,p-a)<=p});
   if(best===null||L.length<best.length){best=L;jbest=j}
  }
  if(best.length>=S.length)throw Error("not shrinking");S=best;J.push(jbest);
 }
 for(let w=1;w<p;w++)if(J.every(j=>{let a=w*j%p;return n*Math.min(a,p-a)<=p}))throw Error("miss");
 let q=2*Math.floor(p/n)/(p-1),bound=Math.floor(Math.log(p-1)/(-Math.log(q)))+1;
 if(J.length>bound)throw Error("bound");
 rows.push({p,J,bound});
}
console.log(rows);
```

All ten groups passed. This certifies the local multiplicative rejection law; the arbitrary-r construction is proved symbolically by the greedy and divisibility arguments, not by materializing the enormous P or W. The same raw certificate-entropy abstraction is therefore compatible with large Helly cost even at the 14-runner physical threshold, unless one invokes additional shared-runner constraints.
