# Transfer 1599 — marked endpoint/odd-packet apex identity and the exact cycle-lattice ambiguity

Source: [May 30 S6 RootPackets](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30), actual index 1335/raw 1336 in the reconciled manifest. The old Lean seed proves the type-A root telescope. This theorem upgrades the scalar odd-cycle formula to the named two-endpoint level, **using** the standard odd-cycle formula H(T)=I(Ω(T),2). It does not assert a new Lean formalization or settle Chan–Pak.

## 1. Two complementary endpoint ledgers

Fix a tournament T with n vertices; H(empty)=1. Let h⁺_i, h⁻_i count Hamilton paths starting, respectively ending, at i. For distinct i,j define D_ij as the number of ordered pairs of disjoint nonempty directed paths covering T, with the first path ending i, the second starting j. Let P_{j,i}(U) count Hamilton paths in the induced U starting j and ending i, and set

B_ij = 2 Σ_{U⊇{i,j}, |U| even} P_{j,i}(U) H(T−U).

All diagonals are zero. Attach an apex v with x_i=1 if v→i, x_i=0 otherwise. These are exact polynomials on the Boolean cube:

H(T+v)=H(T)+Σ_i (h⁺_i−h⁻_i)x_i+Σ_{i≠j}D_ij(1−x_i)x_j,

H(T+v)=H(T)+Σ_{i≠j}B_ij(1−x_i)x_j.

Proof of the first: Hamilton paths with apex first have count Σ_i h⁺_i x_i; those with apex last have count Σ_i h⁻_i(1−x_i). The interior split bijects precisely to the ordered paths defining D. For the second use the odd-cycle formula (cycles considered modulo rotation). Packings avoiding the apex contribute H(T). Otherwise exactly one odd cycle contains v; it visits an even number of old vertices U, starts at j after v, ends at i before v, and leaves an arbitrary odd-cycle packing on T−U. Its weight is 2H(T−U). This is B. The identities follow without equating directed packet counts individually.

The uniqueness of squarefree polynomial coefficients on the Boolean cube now gives

**B_ij+B_ji=D_ij+D_ji=:W_ij;**

**K=B−D is skew, and Σ_i K_ij=h⁺_j−h⁻_j.**

The pair identity is exact and independent of labels. Both orientations individually must not be identified. On the transitive two-vertex board, D has both off-diagonal entries 1 while B has entries 2 and 0.

## 2. The full ambiguity is the type-A integral cycle lattice

For ANY real or integer matrix Q with zero diagonal, define f_Q(X)=Σ_{i∉X,j∈X}Q_ij. Its singleton values determine column sums; its pair values determine Q_ij+Q_ji by subtracting the pair value from the two singleton values. Thus the kernel of the whole cut read consists exactly of skew matrices with zero column sums. These are ordinary signed circulations on the complete underlying graph, with type-A root boundary zero. This statement is integral as well.

Explicit basis: choose a root vertex o. Every unordered pair {i,j} away from o defines an oriented triangle circulation i→j→o→i. On each non-root edge the corresponding basis vector has coefficient +1 (fix a label order). Subtracting these multiples uniquely kills every non-root edge; zero divergence then kills the remaining root edges. This yields an integral unimodular basis of rank binom(n−1,2), not merely a real dimension count. In particular the named root packet transport K above can be expressed as a unique root-star transport carrying its specified divergence plus a zero-boundary sum of these triangle generators. The star entries at o→j are h⁺_j−h⁻_j. Their sum is zero at o after accounting for the omitted root entry. No positivity or tournament orientation is claimed for the signed basis elements; these are algebraic correction packets.

This explains precisely what even ALL apex tests cannot retain: the circulation component of the directed ledgers. The pair weights and the net transport are the maximal cut-visible coordinates. The proof also shows that the quotient has no torsion. For n≥2 its rank is binom(n,2)+n−1.

## 3. Consequences for the apex landscape

Since one of the arcs i→j,j→i exists, the U={i,j} term gives W_ij≥2H(T−{i,j})≥2. Every mixed discrete second difference in the attachment bits is exactly −W_ij, strictly negative. Hence the full apex Hamilton landscape is a strictly submodular quadratic pseudo-Boolean function. It can be written as a weighted cut plus a modular term, by splitting B into its symmetric and skew parts. The strict pair penalty is a marked two-ended packet effect, not a scalar score proxy.

The minimum value is H(T), attained exactly at the cuts where no arc points from the v-outshore X to its complement: equivalently X is a terminal union of strongly connected components. Indeed absence of such arcs eliminates all apex cycles. Conversely any such arc creates a triangle through v contributing at least 2H(T−{i,j}). In particular for strongly connected T the only minimizing attachments are the empty and full outshore, and every other attachment gains at least 2. This is not a statement about local optima at fixed score or about the tournament-wide metagraph.

For fair independent attachment bits ε_i=2x_i−1, the centered Walsh decomposition is exact:

H(T+v)−E H(T+v) =
(1/4)Σ_i [Σ_j(B_ji−B_ij)] ε_i − (1/4)Σ_{i<j}W_ij ε_i ε_j.

Thus variance is 1/16 times the sum of squares of the signed divergence and W, with no omitted higher degrees. Distinguish this from the uniform whole-tournament Walsh polynomial, whose high-degree tail remains a separate problem. The conditional apex law is exactly quadratic at all orders.

## 4. Exact replay

Independent reviewer passed both expansions, the symmetric pair identity, skew-divergence formula, minimum characterization and Walsh coefficients.

All 1,098 labeled tournaments of order 2..5: dynamic programming on induced subsets and specified endpoints computes P and all H. Enumerating complementary nonempty subsets gives D; summation over even sets gives B. All 21,300 directed-pair checks (plus boundary checks) and 33,864 attachment checks agree; 30,606 attachments increase H and 3,258 attain the minimum. No errors. The script below gives the core replay:

```js
for(let n=2;n<=5;n++)for(let mask=0;mask<1<<(n*(n-1)/2);mask++){
 let M=1<<n,A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=mask>>k++&1;A[j][i]=1-A[i][j]}
 let P=Array.from({length:M},()=>Array.from({length:n},()=>Array(n).fill(0)));
 for(let i=0;i<n;i++)P[1<<i][i][i]=1;
 for(let S=1;S<M;S++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(P[S][i][j])for(let t=0;t<n;t++)if(!(S>>t&1)&&A[j][t])P[S|1<<t][i][t]+=P[S][i][j];
 let H=P.map(X=>X.flat().reduce((a,b)=>a+b,0));H[0]=1;
 let D=A.map(row=>row.map(()=>0)),B=A.map(row=>row.map(()=>0));
 let hp=A.map((_,i)=>P[M-1][i].reduce((a,b)=>a+b,0)),hm=A.map((_,i)=>P[M-1].reduce((a,row)=>a+row[i],0));
 for(let S=1;S<M;S++){
  let R=(M-1)^S,even=(S.toString(2).replace(/0/g,"").length%2===0);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
   if(R)D[i][j]+=P[S].reduce((a,row)=>a+row[i],0)*P[R][j].reduce((a,b)=>a+b,0);
   if(even)B[i][j]+=2*P[S][j][i]*H[R];
  }
 }
 for(let i=0;i<n;i++){let sum=0;
  for(let j=0;j<n;j++)if(i!==j){if(B[i][j]+B[j][i]!==D[i][j]+D[j][i]||B[i][j]+B[j][i]<2*H[(M-1)^(1<<i)^(1<<j)])throw Error("pair");sum+=B[j][i]-D[j][i]}
  if(sum!==hp[i]-hm[i])throw Error("boundary");
 }
 for(let X=0;X<M;X++){let h=H[M-1],h2=h,arc=0;
  for(let i=0;i<n;i++)if(X>>i&1)h+=hp[i]-hm[i];
  for(let i=0;i<n;i++)if(!(X>>i&1))for(let j=0;j<n;j++)if(X>>j&1){h+=D[i][j];h2+=B[i][j];arc+=A[j][i]}
  if(h!==h2||((h===H[M-1])!==(arc===0)))throw Error("cut");
 }
}
```

## Connections

- [RootPackets S6](https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30) supplies the root telescoping conceptual language. Here the complete-graph edge-incidence boundary has an explicit integral kernel even though the directed paths and odd cycles are different combinatorial objects.
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguishes a root boundary from the object carrying that boundary; the rank binom(n−1,2) quantifies the information loss.
- [Physical support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) keeps the named pairing; our symmetric endpoint coefficient is a similar marked register.
- The prior [completeness variance checksum](https://github.com/eliottcassidy2000/each-problem/commit/9dceeb922c5d494a022ff1b56a6e3f0f5a1849a5) separates linear and quadratic incidence mass. Here exact weighted cuts identify both, but retain a nontrivial directed circulation gauge. The [peer's order-33 full pair histogram collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) warns why directed information may still matter for subsequent higher-order interactions.

Open: find a natural canonical packet matching realizing the skew correction on named endpoints; the coefficient identity does not supply a bijection. Restriction to actual tournament-induced ledgers may reduce the abstract ambiguity; no claim of surjectivity onto that lattice is made.
