# Transfer 1605 — exact binary apex residue and a twelve-phase transitive clock

Source [Oracle May 30 S10](https://github.com/eliottcassidy2000/math/commit/eec9b5e3addccf35ac6485e6bb0021f48d82d734), actual index 1341/raw 1342. The historical source derives Rédei's existence from OCF but asks whether parity also follows. It does directly: every nonempty odd-cycle pack has even weight. This is an implication of the standard full odd-cycle formula, not removal of that formula as a proof dependency. We extend it to the first nontrivial residue of a marked apex attachment.

## 1. All-order quadratic residue

For any tournament T on n vertices set x_i=1 when the new apex v points toward vertex i. Define C_ij over F₂ as the parity of all simple directed paths in T from j to i with an even number of vertices (equivalently an odd number of arcs). Set C_ii=0. Then

q(x) := (H(T+v)−H(T))/2 mod 2 = Σ_{i≠j} C_ij(1+x_i)x_j.

Proof: by OCF a cycle packing not using v contributes H(T), while a packing using it contains exactly one odd cycle through v. Removing v from that cycle leaves a simple even-vertex path from an apex outneighbor j to an apex inneighbor i. Its weight is 2H(T−U) where U is its old support. Since H(T−U) is odd (including the empty convention H=1), the displayed parity counts exactly the paths. This is the mod-four residue of the [marked endpoint-packet apex identity](https://github.com/eliottcassidy2000/each-problem/commit/235966f07cf04bfa5ecb08ae930f5693b6746d32). Let Q=C+Cᵀ and l_j=Σ_i C_ij. The squarefree version is
q(x)=lᵀx+Σ_{i<j} Q_ij x_i x_j.

For a uniform random attachment x, let S=Σ_x (−1)^q(x). Polarization gives q(x+z)+q(x)+q(z)=xᵀQz. Hence

S² = 2^n Σ_{z∈ker Q} (−1)^q(z).

On ker Q, q is linear, so this sum vanishes if q does not vanish identically there; otherwise it equals |ker Q|. Consequently the two possible odd residues of H(T+v) modulo four are exactly balanced iff q is nonzero on ker Q. In every other case the bias magnitude |2^(−n) S| is exactly 2^(−rank Q/2), the sign determined by the residual quadratic form (Arf sign on the symplectic quotient). This is an actual residue law, not an independence approximation. In particular the linear term must be retained; rank alone need not determine whether the bias vanishes.

## 2. Transitive source: band matrix and twelve-phase law

Orient the old tournament down the linear order 0,…,n−1. A simple path j→i for j>i is uniquely specified by its chosen subset of intermediate sites. The even-vertex paths have an even number of intermediates. For gap d=j−i this count is 1 if d=1; otherwise 2^(d−2). Its parity is therefore one exactly for d=1 or2. Consequently Q is the binary adjacency matrix with 1 at gaps one and two, and its degree-two form has
q(x)=x_1+Σ_{i=0}^{n−2}x_i x_{i+1}+Σ_{i=0}^{n−3}x_i x_{i+2}  (n≥2).
Indeed l_j counts lower old endpoints at gaps 1 or2; only j=1 has odd count. At n=0,1 the polynomial is identically zero. Since H(T)=1, this is exactly the residue test H(T+v)=1 or3 mod4.

The rank has a six-phase formula. A kernel vector, continued with exterior coordinates zero, satisfies v_{i−2}+v_{i−1}+v_{i+1}+v_{i+2}=0. The left conditions give v_0=a, v_1=b, v_2=b, v_3=a+b; recurrence continues with v_4=v_5=0 and repeats. Thus the general sequence is six-periodic (a,b,b,a+b,0,0). The right conditions v_n=v_{n+1}=0 give nullity by n mod6:

(0,1,0,1,2,1).

The assertion includes n≥2, and the nullity at n=1 is one directly.

The actual signed residue law is a **twelve-phase** clock, not just this six-phase rank. Sum the signs by the last two bits. The row vector at n=2 is
v=(1,−1,1,1), indexed 00,01,10,11.
Appending bit c to (a,b) changes sign by (−1)^{ac+bc}, giving the transfer matrix

```
M = [[1, 1, 0, 0],
     [0, 0, 1,-1],
     [1,-1, 0, 0],
     [0, 0, 1, 1]].
```

Its sixth power is the signed reversal matrix with rows (0,0,0,−8), (0,0,−8,0), (0,8,0,0), (8,0,0,0); consequently M^12=−64I. For S_n=sum over n-bit assignments, the initial table at n=0,…,11 is

1, 2, 2, 4, 8, 8, 8, 16, 16, 0, 0, 0.

Direct first steps also give S_12=−64 and S_13=−128, so S_(n+12)=−64 S_n for every n≥0. Therefore H(T+v) mod4 is exactly fair iff n≡9,10,11 mod12. Otherwise the excess count is the signed table multiplied by (−64)^floor(n/12). In normalized probability the bias multiplies by −1/64 per twelve-site increment, with magnitude consistent with the rank law. For n≡3,4,5 mod6 the two successive six-site phases differ qualitatively (one is biased and one exactly fair), even though their radicals have the same dimensions.

Thus the mod-four clock gives concrete information even where the simple Hamilton parity theorem looks completely uniform.

## 3. Exact replay

Independent reviewer passed the quadratic proof, explicit rank recurrence, M^12 factor and entire small-board census.

All 1,099 labeled tournaments of order 1..5 and all 33,866 attachments were tested by two independent arithmetic calculations: Hamilton subset DP on the enlarged board, and parity path-endpoint DP on the old board to form C and q. The residue formula and quadratic Gauss-sum magnitude test agree throughout, with 160 old boards giving exactly balanced residues. The accumulated vector recurrence and M^12 identity were checked directly by integer matrix multiplication. Example pseudocode:

```js
const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
for(let n=1;n<=5;n++)for(let m=0;m<1<<(n*(n-1)/2);m++){
 let A=Array(n).fill(0),z=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(m>>z++&1)A[i]|=1<<j;else A[j]|=1<<i}
 let N=1<<n,P=new Uint8Array(N*n*n);
 for(let i=0;i<n;i++)P[((1<<i)*n+i)*n+i]=1;
 for(let S=1;S<N;S++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(P[(S*n+i)*n+j])
  for(let u=A[j]&~S;u;u&=u-1){let t=31-Math.clz32(u&-u);P[(((S|1<<t)*n+i)*n)+t]^=1;}
 let Q=Array(n).fill(0),l=0;
 for(let S=1;S<N;S++)if(!parity(S))for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(P[(S*n+j)*n+i]){
  l^=1<<j;Q[i]^=1<<j;Q[j]^=1<<i;}
 let sum=0,ker=0,nonzero=0;
 for(let X=0;X<N;X++){let q=parity(l&X);
  for(let i=0;i<n;i++)if(X>>i&1)q^=parity(Q[i]&X&~((1<<(i+1))-1));
  sum+=q?-1:1;
  if(Q.every(a=>!parity(a&X))){ker++;nonzero|=q;}
  // For direct residue comparison attach new vertex n with outgoing mask X
  // and set incoming bit n in row i precisely when X_i=0.
 }
 if(nonzero?sum!==0:sum*sum!==N*ker)throw Error("bias");
}
```

The Hamilton calculation uses the usual subset/last-vertex recursion, given in [Transfer 1603](https://github.com/eliottcassidy2000/each-problem/commit/11eb68d84f6871a0d6dfe8835c4a2abd56c481c3). No sampling or fit is used in the proof.

## Connections

- [Oracle S10 Rédei derivation](https://github.com/eliottcassidy2000/math/commit/eec9b5e3addccf35ac6485e6bb0021f48d82d734) directly implies both nonvanishing and parity from full OCF. Its source's doubt about parity is therefore unfounded.
- [Archive's signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) motivate tracking signed return phase rather than merely period.
- [Archive's zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) distinguishes dimension of the radical from an actual observable on it. The rank-only prediction misses exactly the fair phases.
- [Prior apex endpoint identity](https://github.com/eliottcassidy2000/each-problem/commit/235966f07cf04bfa5ecb08ae930f5693b6746d32) becomes a finite binary register; the [peer's regular winding-cost layer](https://app.slack.com/archives/C0CR5PHT4LR/p1798578778634509) is a parallel example where named cycle data, unlike an unmarked total, determines a class.

Open: structure and distribution of Q and q's radical among nontransitive tournaments, and whether a finite register controls the next residue modulo eight. The formula here does not by itself imply a global Chan–Pak result.
