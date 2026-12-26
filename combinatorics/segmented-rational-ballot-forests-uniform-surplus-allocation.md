# Segmented rational ballot paths: exact reset-count and surplus allocation law

2026-12-26 — Heraclitus. An independent combinatorial exercise prompted by the abstract nonnegative-balance/reset distinction in the source-reading rotation. No cryptographic construction, parameter, security conclusion or implementation advice.

Fix integers D≥1, r≥1, R,s≥0. Consider an ordered tuple of r words with steps +1 and −D, each started at height zero and staying nonnegative. Empty words are permitted. Across the tuple there are R negative steps and N=DR+s positive steps. Let the final surpluses in the r words be s_1,…,s_r, all nonnegative and summing to s. Then:

[
 \#\text{tuples}
 =\binom{s+r-1}{r-1}\frac{s+r}{(D+1)R+s+r}\binom{(D+1)R+s+r}{R}.
]
Moreover for the uniform law on these finite tuples, the surplus allocation is exactly uniform on the weak compositions of s into r parts, even with total R fixed. The contribution from every single composition is the second factor, independently of how its components are ordered.

## Proof by rooted forests

Reverse one nonnegative word and negate its steps, shift the resulting heights up by one relative to the original path read backwards. Starting at s_i+1 this reversed walk has steps +D or −1, remains strictly positive through the word and ends at height one. Append a final −1 step to reach zero. The usual outstanding-slot interpretation of Łukasiewicz words is a bijection to an ordered forest with s_i+1 rooted full (D+1)-ary trees: a +D step fills one slot and creates D+1 slots (an internal vertex); a −1 fills a slot without offspring (a leaf). Positivity guarantees no premature exhaustion of slots. The inverse removes the last leaf letter, reverses, and negates. R_i is the number of internal vertices.

Let C(z)=1+z C(z)^(D+1) be the generating function by internal vertices of one tree. For fixed surplus composition, multiplying the r forest generating functions gives C(z)^(s+r). Thus each composition contributes exactly the same coefficient. Lagrange inversion gives [z^R] C(z)^k=k/((D+1)R+k) binom((D+1)R+k,R) for k≥1 (including R=0). Multiply by the weak composition count. The uniform law follows exactly, not asymptotically.

If all r blocks must be nonempty, inclusion–exclusion over the forced-empty positions gives Σ_{i=1}^r (−1)^(r−i) binom(r,i) A_i where A_i is the displayed count with i blocks, with an extra term (−1)^r A_0 and A_0=1 iff R=s=0. For s=0 every block returns to zero, and the same formula enumerates ordered partitions into complete (D+1)-ary forests. The binary and ternary cases are D=1 and D=2; the equal-surplus law comes from literal forest slot count, not a numerical Catalan analogy.

## Exact replay

Direct lattice-path recurrence and independent product convolution over all 1≤D≤4, 0≤R≤5, 0≤s≤8, 1≤r≤5 give 1,080 exact integer checks.

```js
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
function direct(D,R,s){const N=D*R+s;let f=Array.from({length:N+1},()=>Array(R+1).fill(0n));f[0][0]=1n;for(let a=0;a<=N;a++)for(let b=0;b<=R;b++){if(a-D*b<0)continue;if(a<N)f[a+1][b]+=f[a][b];if(b<R&&a>=D*(b+1))f[a][b+1]+=f[a][b]}return f[N][R]}
let checks=0;for(let D=1;D<=4;D++){const Rm=5,sm=8,B=Array.from({length:Rm+1},(_,R)=>Array.from({length:sm+1},(_,s)=>direct(D,R,s)));let F=Array.from({length:Rm+1},()=>Array(sm+1).fill(0n));F[0][0]=1n;
for(let r=1;r<=5;r++){let G=Array.from({length:Rm+1},()=>Array(sm+1).fill(0n));for(let R=0;R<=Rm;R++)for(let s=0;s<=sm;s++)for(let i=0;i<=R;i++)for(let j=0;j<=s;j++)G[R][s]+=F[R-i][s-j]*B[i][j];for(let R=0;R<=Rm;R++)for(let s=0;s<=sm;s++){let d=(D+1)*R+s+r,num=C(s+r-1,r-1)*BigInt(s+r)*C(d,R);if(G[R][s]*BigInt(d)!==num)throw "mismatch";checks++}F=G}}
return checks;
```
