# Effective joint marked O/Z residue capacity (KPS S13 continuation)

**Status:** proved finite-modulus power-saving in the *parameter count*, including simultaneous seed marks. Not a Poisson law for distinct images, finite-bank noncoverage, or Chan–Pak proof.

Source: [KPS S13 letter](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef), [THM-4888](https://github.com/eliottcassidy2000/math/blob/85ded70955a2546465dc151e4cd839cdab79a0ef/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md), and [S206 weighted capacity](https://github.com/eliottcassidy2000/math/blob/85ded70955a2546465dc151e4cd839cdab79a0ef/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md). S206 already proves the primitive digit chain and o(X) scalar-capacity limit; the extension below is an effective error, joint receiver, and short independent connectivity proof.

## 1. Exact joint receiver

For odd q>1 let the digit state be (m mod q, Q(m) mod q, b), b=m mod 2, with Q(2m)=Q(m), Q(2m+1)=Q(m)+m+b. Each next bit t maps it to (2m+t,Q+t(m+b),t). Both digits are equiprobable. Every state has exactly two incoming edges, hence uniform stationary law on 2q² states.

For a fixed finite bank of marked physical seeds s_i=(h_i,R_i,e_i,d_i), R_i>d_i>0, put H_i=h_i+R_i m-d_i Q(m)-e_i b. For a fixed parity b the **joint** residues live in the affine translate h-eb + C, C=image of the q-module map (u,v)→(R_i u-d_i v)_i. The joint Haar weight is exactly 1/|C| at each allowed vector, zero elsewhere. In particular its character at c is exp(2πi c·(h-eb)/q) iff c·R=c·d=0 mod q; otherwise zero. This remains true for composite q, or different odd moduli per seed by using their lcm and projecting. Thus three or more marked values can have perfect joint linear dependencies even though their scalar marginals are uniform. This is *same-address* correlation, not the correlation of distinct image sets formed using independent addresses.

Here is a short independent connectivity proof, useful at the exceptional prime 3. Restrict to the last-bit-zero states. The words 0 and 10 induce invertible transformations A:(m,Q)→(2m,Q) and B:(m,Q)→(4m+2,Q+m). Their inverses are positive powers since these are finite permutations. Let C=A^(-2)B, so C:(m,Q)→(m+1/2,Q+m); E=ACA^(-1):(m,Q)→(m+1,Q+m/2). Fractions mean modular inverses. E^(-1)C² is vertical translation by (3m+1)/2. The commutator of C and E is vertical translation by ±3/4. These generate the full vertical group at **every** fixed m: no odd prime divides both 3 and 3m+1. Powers of C reach every horizontal coordinate. Thus zero-bit states communicate, every state reaches one by 0, and appending 1 from a zero-bit state reaches every one-bit state. The zero state has self-loop 0; irreducibility plus that loop establishes primitivity.

## 2. Explicit block rate

Let M be the integer transition count matrix (two edges per row). For L≥1 put δ_L=max_(i,j) sum_k|M^L_ik−M^L_jk| / 2^(L+1), the Dobrushin contraction of the L-bit kernel. Choose any L with δ_L<1. Then the TV error after k free bits, uniformly in the starting state, is ≤δ_L^floor(k/L). This follows by coupling the common probability mass of two rows then iterating; convex combinations give the same bound against the stationary law. Put η=min(1/2,−log₂δ_L/L)>0 (take 1/2 if δ=0). Every aligned dyadic block of 2^k input prefixes thus has error O_q(2^{k(1−η)}) in counting any specified state event. Decompose an arbitrary initial interval of T prefixes into at most one block per length: its total error is O_q((1+T)^{1−η}). Prefix zeros are legitimate, since initial (0,0,0) is unchanged.

After any *fixed* suffix of l bits, the map on the first two registers from either starting parity is a permutation onto the first two registers at the prescribed terminal parity: m' = 2^l m+r, Q'=Q+f_r(m,b). Therefore the same error holds for every target vector under a fixed suffix or any subset thereof. This is stronger than merely hitting a residue.

Integer replay at L=32 gives:

| q | max half L1 distance of count rows | δ denominator | η | cutoff saving η/(1+η) |
|---:|---:|---:|---:|---:|
|3|57395628|4294967296|.1945488|.1628639|
|5|787846|4294967296|.3878889|.2794812|
|7|696360016|4294967296|.0820232|.0758054|
|9|76707482|4294967296|.1814730|.1535989|

The small state q=3 run law THM-4888 gives an equivalent 18-state description. These values do not require spectral approximations. The rate proof also works for q=63: BFS from and to the zero state gives maximum combined length 38 (7938 states), hence M^38 entries at least one and δ_38≤1−7938/2^38. Further optimization is open.

## 3. Height cutoff with no unquantified mixing limit

Adopt the S206 digit approximation Q(m)=m u(m)+O(log(2+m)), u(m)=Σ b_j/2^(j+1). Fix positive constants x_i. Count parameters with parity b, simultaneous inequalities H_i(m)≤x_i X and joint residue vector a modulo q. Set K=2^l, truncate u to u_l(r) where r=m mod K. Positivity R_i>d_i bounds all accepted m=O(X). Replacing the simultaneous cutoff by

m ≤ X f(u_l(r)),  f(u)=min_i x_i/(R_i−d_i u)

changes only O_bank(X/K + log(2+X)+K) parameters: for each r count a boundary interval of width O(X/K+log(2+X)), divided by K plus one. This uses the uniform positive slope and finite number of cutoffs. Now m=Kj+r, and accepted j form an initial interval with length O(X/K+1). Apply section 2 to each prefix j with suffix r. Sum over the K/2 suffixes of parity b. The error is O_bank,q(X^{1−η}K^η + K). Under the permitted joint residue vector, the main term is

(X/|C|) integral_(b/2)^((b+1)/2) f(u) du.

The reversed l-bit values are exactly the mesh points in that half interval, and f is Lipschitz since all denominators are bounded away from zero. The Riemann error is O_bank(X/K+K). Choose K dyadic of order X^{η/(1+η)}. This proves

A_(b,a)(X) = X/|C| · integral f + O_bank,q(X^{1/(1+η)})

for a in h-eb+C, and identically zero otherwise. For a singleton this makes S206's o(X) explicit, with the stated power-saving e.g. at modulus 7. The same result for height bands follows by subtraction for one seed, or inclusion-exclusion for several. The constants and exponent are not uniform in a growing modulus.

One useful target: compare the observed mod-7 finite-scale spread in S13 to this rigorous **parameter-mass** correction *before* estimating distinct images. It is invalid to treat joint same-address marks as independent Poisson draws; later collision estimates must handle unrelated addresses. This does not settle HYP-9480(C/D).

## 4. Replay (JavaScript, exact counts)

```js
for (const q of [3,5,7,9]) {
  const N=2*q*q, f=(m,s,b)=>2*(m*q+s)+b;
  const adj=Array.from({length:N},(_,i)=>{
    const b=i%2,m=Math.floor(i/(2*q)),s=Math.floor(i/2)%q;
    return [f(2*m%q,s,0),f((2*m+1)%q,(s+m+b)%q,1)]
  });
  let P=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>+(i===j)));
  for(let k=0;k<32;k++) P=P.map(row=>{
    const out=Array(N).fill(0);
    row.forEach((v,i)=>adj[i].forEach(j=>out[j]+=v));
    return out;
  });
  let D=0;
  for(let i=0;i<N;i++)for(let j=0;j<i;j++)
    D=Math.max(D,P[i].reduce((a,v,k)=>a+Math.abs(v-P[j][k]),0)/2);
  console.log(q,D,2**32);
}
```

Independent BFS forward and backward through 15 moduli 3–127, plus full smaller state-pair distances, made 202,092 reachability controls. Full 32-step distance calculation above is exact (all integers ≤2^33). Three archival retrieval links: S13 run-count clock, S206 reverse-suffix height weights, [S79 F1 height-conditioned CRT law](https://github.com/eliottcassidy2000/each-problem/commit/011e7225582615a646da29a6c6b667cc273cff69). The joint-frontier issue also meets Shannon's [S154 primitive row reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a): a jointly marked orbit, not independently resampled marginals.
