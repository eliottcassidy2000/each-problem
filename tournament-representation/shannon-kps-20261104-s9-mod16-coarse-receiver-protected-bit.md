# Nov 4 Kind Pasteur S9: the complete mod-16 coarse receiver and a sharp next-bit bank

**Status:** proved at arbitrary quotient order. Extends the [S9 mod-four contraction and anchor theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md) and [S188 mod-eight affine law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/coarse_mod8_affine/PROOF.md). This goes up one full dyadic precision, and constructs a physical bit family that is invisible to ALL coarse mod-eight reads but fully detectable mod16 at every quotient. It does not settle unrestricted one-child converse separation (HYP-9456).

## 1. Exact receiver notation

Let Q be a quotient tournament on m nonempty child modules A_i, with two additional named ports x→y attached uniformly to each child. Keep the literal quotient port masks a_i=[i→x], c_i=[i→y]. Let q_j(A)=j!p_j(A) count covers in j ordered nonempty path runs, and H_i=q1(A_i) odd. Normalize r_(i,j)=q_j(A_i)/H_i mod16, possible as H_i is odd. Each r_(i,1)=1; r_(i,j) is divisible by the dyadic part of j!.

For a positive visit-vector k let K(k) count the legal directed quotient words using child i exactly k_i times, each port once, with no adjacent equal symbols. The actual Hamilton count divided by product H_i is exactly
```
Phi=Σ_k K(k) product_i r_(i,k_i) mod16.
```
Every literal path gives one skeleton and an ordered cover in each child; conversely every such filling is valid. This is the inherited run receiver, not a sampled path statistic.

Use K0 for all visit counts1; K_i^s for child i visited s times, and similarly K_ij^(s,t), K_ijk^(s,t,u); all unlisted children once.

## 2. New return-word identities at precision sixteen

Any visit count ≥6 has r_j=0 mod16. A child with four or five visits and any other repeated child contributes zero, since q4,q5 divisible8 and the second repeated factor even. If such a child is the only repeated one, permute its nonempty return segments between consecutive appearances. Those segments contain no repeated labels anywhere else, hence are pairwise distinct. The free action of S3 or S4 shows K even, so the term vanishes again.

Only visit counts2 and3 remain. Four or more repeated children cost at least sixteen. For a single triple-visit child i or exactly two repeated children one of which has three visits, K is even: swap its two return segments. A fixed word would require identical return segments with at least two distinct other symbols (there is no directed two-cycle). At most one other repeat is available, impossible. This restates the previous involution.

**The new three-child lemma.** In a pattern with exactly three repeated children i,j,k, each visit count 2 or3, and at least one triple visit, 
```
K_ijk^(s,t,u) = [i,j,k form a directed triangle] mod2.
```
Proof. Choose any one triple-visit child i, and exchange its two return segments in the word
prefix i L1 i L2 i suffix. A fixed word has L1=L2. Every symbol other than j,k occurs at most once outside i, so it cannot be in the doubled segment. Each of j,k occurs at most three times, so it can occur at most once in each doubled segment. A directed return requires at least two distinct symbols; therefore the segment is exactly j,k or k,j. Precisely one order works iff there is a directed triangle on i,j,k. Delete the two repeated segments and the two surplus i copies, leaving one i. If j or k originally had only two visits, delete it altogether; if it had three visits, exactly one copy remains. Every remaining symbol is now visited once. The residual words are precisely Hamilton paths of an induced augmented quotient containing i and both ports; their number is odd by Rédei. A fixed word is recovered by reinserting the unique triangle segment twice around i. Hence parity is the triangle indicator. No unlabelled quotient or arbitrary reversal of an actual edge has been assumed. QED.

## 3. Complete mod-16 formula

Suppress child subscripts in r2,r3 and put u_i=r_(i,2)/2 mod2, v_i=r_(i,3)/2 mod2, with these divisions read on integer lifts of the normalized even residues. Let t_ijk be the directed-triangle indicator in Q. The exact normalized response is
```
Phi = K0 + Σ_i (r_i2 K_i^2 + r_i3 K_i^3)
 + Σ_(i<j) Σ_(s,t∈{2,3}) r_is r_jt K_ij^(s,t)
 + Σ_(i<j<k) r_i2 r_j2 r_k2 K_ijk^(2,2,2)
 + 8 Σ_(i<j<k) t_ijk [(u_i+v_i)(u_j+v_j)(u_k+v_k)−u_i u_j u_k]
     mod16.
```
Every omitted visit pattern is zero by the preceding decomposition. The final triangle term is independent of the port masks and invariant under quotient converse. Thus **all nonconstant coarse mod16 responses need at most a three-child (double-visit) mixing term**; every triple-child interaction involving a triple visit is a known query-independent correction. Only r2 mod16 and r3 mod8 are needed, the latter because the single triple-visit K is even and every higher product has at least one additional even factor.

An offline physical model extraction uses at most 1+2m+4 C(m,2)+C(m,3) full Hamilton counts: all-singleton baseline, TT2 or TT3 at one child, every TT2/TT3 pair at two children, and TT2 at three. Ordered-cover matrices for TT1, TT2, TT3 are triangular with rows (1,0,0),(1,2,0),(1,6,6), so tensor inversion recovers each desired integer K exactly, including the lower-coordinate subtractions. No modular division by 2 or6 is required: take the actual model counts over integers, then reduce. The largest model has m+6 vertices including the two ports.

## 4. One protected bit per child, sharp at every quotient

Suppose two collections retain identical normalized r3 mod8, identical r2 mod8, and the same product H_i mod16. At child i let β_i be the difference of r2 normalized mod16 divided by8. The preceding formula gives normalized contrast
`Delta Phi = 8 Σ_i β_i K_i^2 (mod16)`
because every mixed term involving the changed factor has another even factor. This difference is also invariant under any fixed low precision child type data.

**Lemma (literal coefficient identity).** For every augmented quotient and every i,j,
`[a_j c_j] (K_i^2 mod2) = [i=j]`
in the unique multilinear Boolean polynomial over F2.

Proof. Replace child i of the augmented quotient by TT2 with uniform arcs. Its exact Hamilton count is H_original+2K_i^2. Apply the odd-cycle Hamilton formula modulo4 (Grinberg–Stanley as cited in THM-4864): K_i^2 mod2 is the difference of odd cycle parities. Cycles using exactly one clone occur twice. Cycles with both clones nonconsecutive pair freely by swapping their labels; at least one other vertex is fixed, so no fixed cyclic word is possible. Cycles using consecutive clones take the sole directed edge between them, and contract to even cycles through i (a two-cycle is impossible by uniformity of external arcs). Comparing with original odd cycles through i gives total directed cycle parity through i, of all lengths ≥3.

In that cycle polynomial the monomial a_j c_j can arise only in a cycle containing both ports, since each of the single-port families uses only one variable type. If x→y occurs as the port edge, the connecting old path from y to x contributes (1+c_s)a_e. Both variables can equal index j only when the path is the singleton j. Its cycle contains i iff i=j. In the other case x→P→y→P'→x, the factor (1+a_s)c_e(1+c_s')a_e' necessarily contains a positive c variable from P and a positive a variable from P'. For these to both be indexed j would require j to lie in both disjoint paths, impossible. Hence no such coefficient contribution. QED.

Consequently the selected mixed Boolean derivative at j reads β_j exactly. This is a theorem for all Q, without a primeness, order or endpoint restriction. The evaluation vectors (K_i^2 mod2)_i span all F2^m, since their mixed derivatives supply the unit vectors. Indeed at most 1+3m raw queries (all masks zero, a_j alone, c_j alone, the joint a_j,c_j) already have spanning evaluation rows. Select m independent rows by binary Gaussian elimination: with the known reference low-type bank, m actual nonadaptive scalar mod16 reads reconstruct any β. Each such read has only two possible outcomes after subtracting the reference; if all 2^m choices are physically available, fewer than m adaptive readings cannot distinguish them.

## 5. Literal physical independent bits

Two actual six-vertex strong tournaments, lexicographic pair-bit masks 60 and81 (bit1 means lower label wins), have outgoing row masks respectively
```
(56,5,1,6,14,30)
(34,8,3,5,15,30).
```
Their p1,p2,p3 are (23,125,162) and (23,113,150). H is exactly23 in both. Their normalized r2 mod16 is6 and14; normalized r3 mod8 is4 in both. Their equality in low types and H, but different next bit, is exact. Both are strong (direct reachability suffices); their p2 differ, so they are nonisomorphic.

Independently assign either seed at each quotient vertex. At ANY fixed known quotient all 2^m marked choices have identical complete coarse mod8 response bank, by S188 or section 3. At mod16 they are pairwise distinguishable by the m-query bank above; m is optimal even adaptively in the declared coarse read experiment. If Q is strong, all outputs are strong. No full unpointed profile equality is claimed, and unmarked graph isomorphism may permute named positions. This is a concrete physical next-bit memory construction complementary to S174's mirrored-wrapper scalar receiver.

## 6. Exact checks

- 29,856 integer run-word parity tests: every augmented quotient on three old symbols and full masks, plus 200 reproducible examples each on four and five old symbols, including isolated fourth/fifth visit, and all seven triple patterns with at least one third visit.
- 1,105 mixed port derivative identities checked exhaustively over every labelled quotient through order four.
- 240 independent literal expanded-tournament Hamilton DP controls at m=2,3 with children drawn from TT1,TT2,TT3,C3,TT4 and the actual S171 five-vertex seed. These compare actual mod16 counts with the new formula, without normalizing by H.
- The H23 pair was located by exact endpoint subset DP and least-vertex path cover partitions (1178 literal boards through the first successful order-six pair).

A compact standalone reproduction of the central parity checks follows; direct literal controls use the ordinary endpoint subset DP.
```js
function masks(n,b){let A=Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(b>>k++&1)A[i]|=1<<j;else A[j]|=1<<i;return A}
function aug(Q,a,c){let n=Q.length;
 return Q.map((r,i)=>r|((a>>i&1)<<n)|((c>>i&1)<<(n+1)))
 .concat([(((1<<n)-1)^a)|1<<(n+1),((1<<n)-1)^c])}
function K(A,k){let n=A.length,base=1,step=[];
 for(let t of k){step.push(base);base*=t+1}
 let dp=Array.from({length:base},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)dp[step[i]][i]=1;
 for(let s=1;s<base;s++)for(let i=0;i<n;i++)if(dp[s][i])
  for(let j=0;j<n;j++)if(A[i]>>j&1&&Math.floor(s/step[j])%(k[j]+1)<k[j])
   dp[s+step[j]][j]=(dp[s+step[j]][j]+dp[s][i])%16;
 return dp[base-1].reduce((x,y)=>x+y,0)%16}
function tri(A,i,j,k){return ((A[i]>>j&1)+(A[i]>>k&1)===1)&&
 ((A[j]>>i&1)+(A[j]>>k&1)===1)?1:0}
let checks=0,seed=7;
for(let n=3;n<=5;n++)for(let s=0;s<(n===3?512:200);s++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 let z=n===3?s:seed,Q=masks(n,z%(1<<(n*(n-1)/2)));
 let a=n===3?s>>3&7:(seed>>>10)&((1<<n)-1),c=n===3?s>>6&7:(seed>>>16)&((1<<n)-1);
 let A=aug(Q,a,c),b=Array(n+2).fill(1);
 for(let i=0;i<n;i++){
  let v=b.slice();v[i]=4;if(K(A,v)%2)throw Error("4");v[i]=5;
  if(K(A,v)%2)throw Error("5");checks+=2;
  for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let w=1;w<8;w++){
   v=b.slice();v[i]=2+(w&1);v[j]=2+(w>>1&1);v[k]=2+(w>>2&1);
   if(K(A,v)%2!==tri(A,i,j,k))throw Error("triangle");checks++
  }
 }
}
if(checks!==29856)throw Error("count");
```

## Historical links

- [S188 five-type coarse mod8 affine receiver](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/coarse_mod8_affine/PROOF.md): the previous second-return involution is extended to the genuinely fixed triangle pair at the next bit.
- [S171 contextual Hamilton read head](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md): named storage versus a constant bulk invariant; here coarse mod8 invisibility is stronger than one scalar observer, but full profile invariance is not asserted.
- [S174 mirror next-bit receiver](https://github.com/eliottcassidy2000/each-problem/commit/1d7e7704949fca19e32ed0df3c3b66e523080891): one seed-dependent dyadic bit survives every feedback context there, while here independent named bits become visible through mixed port derivatives.
- Kaczynski S221's congruence-complete crossing-matching gate: independently programmable protected bits do not imply integer attainment. Here this is a separation theorem modulo16 rather than a constructive global count law.

The original HYP-9456 assertion of arbitrary one-child converse separation mod8 remains open in this work. The extra precision receiver and physical independent bit bank supply a concrete next layer, not a claimed replacement for all its hypotheses.
