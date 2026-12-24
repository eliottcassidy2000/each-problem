# First odd excess: alternating central orbit wins in every fixed number of lanes at large radix

Archive transfer 382, index 5411. [Frozen two/three-lane source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). Extends [peer exact 4,5,6 lane result](https://github.com/eliottcassidy2000/each-problem/commit/7147368f3eed388b160fe88c2f21c4fa9034eba4) to every fixed lane count with an explicit sufficient radix fence, not every radix.

Let m=2b−1, C=binom(m,b−1), D=binom(m,b−2), r≥2, b≥3. The source's noncentral bound forces every maximizer to be central if (r−1)≤C, D+m≤C and C−D>m+2(r−1)+3·2^r. Impose in addition
```
C−D > 3^r m².
```
These conditions hold at sufficiently large b for every fixed r (C−D=2C/(b+1), exponentially growing by the central binomial estimate). Then *the entire maximizing set* consists of the two alternating central words if r is odd and the 2r central words with precisely one twisted alternation defect if r is even.

Proof. For central representative t=Σ c_i b^i, c_i∈{b−1,b}, the coefficient is sum of products binom(m,k_i) over k∈[0,m]^r satisfying Σk_i b^i≡t mod b^r+1. Introduce carries k_i=c_i+b h_i−h_{i−1}, h_{−1}=−h_{r−1}. There is a unique integral carry per solution: h_{r−1} is the wrap integer, recursive divisibility follows from the congruence, and telescoping closes the anti-boundary. With H=max |h_i|, bH≤b+H, so b≥3 forces H≤1. Thus exactly the antitrace of the product of three-state matrices M_c(p,h)=binom(m,c+bh−p) (binomial zero outside [0,m]). The all-zero carry contributes C^r. A one-nonzero-carry excursion has a unique sign, + for c_i=b−1 and − for c_i=b, with incoming weight 1. Its outgoing weight equals C for an opposite central digit, D for equal digits. Across the wrap, anti-boundary reverses the sign, hence equal digits are favorable there. Let E count equal ordinary neighbor pairs plus the unequal seam pair. The sum of all such single-excursion terms is exactly
```
C^(r−2) [(r−E)C + E D].
```
Every term with ≥2 nonzero outgoing carries has product ≤m² C^(r−2): every such carry has weight at most m and all others at most C. There are at most 3^r choices, giving a nonnegative remainder ≤3^r m² C^(r−2). By the fence, a single extra twisted defect costs more than the entire possible remainder. Hence minimize E. Its parity is r+1 mod 2, so minimum E=0 for odd r, 1 for even. These minimizers form a single twisted rotation orbit: shift the unique defect in the even case and complement on a full turn, or exchange two alternators in the odd case. As the original coefficient is invariant under twisted rotation, all tie. Distinct central words are distinct residues: a highest nonzero digit difference dominates all smaller ones and absolute difference is smaller than b^r+1. This proves the stated exact multiplicity.

Exact three-state replay: enumerate the 2^r central words for r=2,...,12 at b=r+7 (8,188 words); compare maxima to the predicted E-minimizers. The first ten sufficient radices found directly by the displayed inequalities (r=2,...,11) are 9,10,...,18. These are conservative sufficient fences, not optimal thresholds.
```js
function bin(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
for(let r=2;r<=12;r++){
 let b=r+7,M=[b-1,b].map(c=>[-1,0,1].map(p=>[-1,0,1].map(h=>bin(2*b-1,c+b*h-p))));
 let max=-1n,ns=[];
 for(let t=0;t<2**r;t++){
  let P=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],bits=Array.from({length:r},(_,i)=>t>>i&1);
  for(let d of bits)P=P.map(row=>[0,1,2].map(j=>row.reduce((s,x,k)=>s+x*M[d][k][j],0n)));
  let val=P[0][2]+P[1][1]+P[2][0],def=bits.slice(1).filter((x,i)=>x===bits[i]).length+(bits[0]!==bits.at(-1)?1:0);
  if(val>max){max=val;ns=[def]}else if(val===max)ns.push(def)
 }
 if(ns.length!==(r%2?2:2*r)||ns.some(d=>d!==1-r%2))throw Error("wrong orbit");
}
```

Three archive joins: [antipodal contact-word inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [central binomial edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [C5 group-algebra bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). The [deep-wrap work](https://github.com/eliottcassidy2000/each-problem/commit/4ff9be8c150173954c89f6289851c18d649100e5) similarly keeps the lift across the seam before optimizing a quotient. The next target is a uniform bound for b small and r growing, where multi-excursion interference cannot be discarded by this fence.
