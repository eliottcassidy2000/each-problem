# Two-port chirality: exact interaction tariff and a sharp two-bit query at precision 8

Transfer 597, chronological index 5244 (S209). Extend [the audited leaf query decoder](https://github.com/eliottcassidy2000/math/commit/19d55015853883875136259d0ae6cb7aa83a61d1) and the recovered [odd-module and joint-endpoint algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_beyond_nine_20261103/algebra/PROOF.md). Here the first nontrivial pair interaction and the exact modulo-eight query count are separated. This is not a decoder for arbitrary unknown fixed-label tournaments.

## 1. A quadratic interaction law

Consider an ordered dominance sum T=B_1 -> ... -> B_m. Some blocks are labelled cyclic C3 or C5, and each of these selected atoms can independently be reversed according to epsilon_i in {0,1}; other blocks are known and fixed. Add two fresh ports x->y with arbitrary masks a,c (bit one means old vertex points to port). Denote its exact Hamilton count by F(epsilon).

**Theorem.** F is a multilinear polynomial of degree <=2 in the orientation bits. For two distinct selected atoms i,j its mixed second difference is independent of every other bit and equals

    2 Q_ij (alpha_i beta_j + alpha_j beta_i),     Q_ij=product_(k!=i,j) H(B_k),

with alpha_i, beta_i defined by the two small local endpoint tables below:

- C_uv counts ordered two nonempty spanning paths of B_i, first ending u and second starting v.
- K_uv counts all nonempty directed paths from u to v, weighted by H of the remaining vertices (empty remainder contributes one).
- Put Delta C=C^t-C and Delta K=K^t-K. On the two local masks a,c set

    alpha = sum_(u,v) Delta C_uv a_u(1-c_v),
    beta  = sum_(u,v) Delta K_uv (1-a_u)c_v.

Both matrices are circulant on the cyclic atoms. Reversal transposes each local table. In particular the row and column sums of Delta C and Delta K vanish; swapping a,c negates both alpha and beta.

**Proof.** Split a Hamilton word at the two ports into at most three runs of old vertices. Inside each run the ordered block indices are nondecreasing, with each encountered block in one contiguous segment. Group by these block-level words and port order, then choose the local labelled paths covering each block in its allotted segments. All cross-block transitions have fixed uniform orientation.

If a selected atom contacts at most one port, its local contribution does not depend on its orientation bit: take the reflection preserving that port's binary mask, which is an isomorphism from the atom to its converse that preserves the constrained endpoints. This permutes the ordered local segments without moving any segment outside its block. The C3/C5 binary reflection fact is the S209 lemma. Thus only blocks contacting BOTH ports can depend on a bit. Each port has at most two adjacent old vertices, so at most two distinct blocks can contact both; all third mixed differences vanish.

For a mixed second difference of two distinct blocks A,B, retain only skeletons where both contact both ports. Both ports have one adjacent vertex from each block. Their order must therefore be A,x,B,...,B,y,A (or A,y,B,...,B,x,A, or the two patterns with A and B exchanged). The middle old run lies wholly in B by dominance order. The outer runs end and begin in A, so A is partitioned into exactly two nonempty paths; their weights are precisely C_A. Block B may also have a leftover segment in the unique outer run allowed by its position relative to A. The weight of this segment is H on the unused B labels, including the empty case. Thus B's contribution is K_B. Every other block is traversed in exactly one path in an outer run, its location forced by its index relative to A; it supplies the factor H(B_k), irrespective of its chirality. Conversely all these local choices assemble a legal word, including the singleton middle case. For the order x then y, the orientation mixed difference is Q_ij alpha_A beta_B. Swapping ports negates both contrasts, leaving the product unchanged. Exchanging outer and middle blocks gives Q_ij alpha_B beta_A and its swapped-port copy. Summing proves the formula. QED.

This also shows exactly why pair interactions may exist even though one-port counts hide each atom independently.

## 2. First dyadic interaction layer

The local tables are obtained by enumerating vertex permutations and cutting them in every allowed place, with exact integer results given by their row indexed at zero (all other rows cyclic shifts):

    C3: C row (0,2,0);      K row (1,1,1).
    C5: C row (0,6,6,2,4);  K row (5,3,4,4,5).

Consequently alpha and beta are always even, beta=0 for C3, and alpha=beta modulo4 for C5 (the skew rows are congruent modulo4, and the row-sum zero identities give the same bilinear mask convention). The exact quadratic mixed coefficient is therefore:

- zero for two C3 factors, at every integer precision;
- divisible by 8 for C3/C5, and the first possible nonzero dyadic read is modulo16;
- divisible by 16 for two C5 factors, and the first possible nonzero dyadic read is modulo32.

Both divisibility bounds are sharp: take two adjacent atoms and the masks consisting of their two respective local singleton labels 0 in a and 1 in c. For C3->C5 the four counts, ordered by binary epsilon masks 00,01(first reversed),10(second reversed),11, are 1593,1627,1603,1629, giving mixed coefficient -8. For C5->C5 they are 22551,22589,22589,22611, giving -16. In particular ALL fresh two-port responses on this dominance grammar are affine modulo8; on pure C3 atom chains they are exactly affine even with unrestricted integer answers. This theorem does not bound how many bits one exact-integer affine query can recover.

## 3. Optimal two-bit packing at modulus 8

For two consecutive independently reversed selected atoms, there are masks giving four distinct odd residues modulo8 in a SINGLE two-port experiment. The following complete finite certificates use little-endian labels with the first block occupying the low bits:

| ordered atom pair | a | c | exact counts in binary-mask order |
|---|---:|---:|---|
| C3,C3 |9|26|249,259,245,255|
| C3,C5 |9|34|1683,1713,1695,1725|
| C5,C3 |33|98|3649,3683,3581,3607|
| C5,C5 |33|130|24093,24131,24161,24183|

All four rows give four distinct residues. To use one of these as a query in a larger ordered sum, localize the two ports to the *combined consecutive pair* of blocks, so earlier blocks dominate both ports and both dominate all later blocks. The resulting response is the displayed count multiplied by the known odd factor from all other blocks; multiplication by an odd residue is invertible modulo8. Other orientation bits cannot affect it. A final singleton selected atom uses the old 11/13 or 89/91 local query.

It follows that for a known consecutive chain of s independently reversed C3/C5 factors (or such a chain within fixed exterior dominance blocks), EXACTLY ceil(s/2) fresh two-port Hamilton-count queries modulo8 suffice and are necessary, even against adaptive algorithms allowed arbitrarily many fresh ports per query. Necessity is the four-answer decision-tree bound because every tournament Hamilton count is odd, so depth r gives at most 4^r leaves for 2^s label variants. A zero-error randomized hard worst-case cap obeys the same bound. For a general ordered sum with separated selected atoms, the grouping argument applies to any disjoint collection of consecutive selected pairs; we do not assert the optimal ceil(s/2) if fixed blocks intervene between all of them.

This sharpens the archived exact s-query modulus4 result for its specified chain subfamily. The orientation variants remain presentations of one unmarked class. It is not a global tournament complexity or Chan-Pak theorem.

## Replay

The code enumerates the two exact local tables via all vertex words and cuts; validates 4,268 mixed-second-difference identities, including every ordered pair of six-bit masks for two C3 factors and mixed triple-atom controls; and verifies the four exact modulo8 packing rows by subset Hamilton DP. All arithmetic in the tested bounds is exact below 2^53.

```js
function h(A){let n=A.length,L=1<<n,dp=new Float64Array(L*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<L;s++)for(let i=0;i<n;i++)if((s>>i&1)&&dp[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[(s|1<<j)*n+j]+=dp[s*n+i];let t=0;for(let i=0;i<n;i++)t+=dp[(L-1)*n+i];return t}
function T(s,mask){let n=3*s,A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=Math.floor(i/3),c=Math.floor(j/3),e=b!==c?1:+(((j-i)%3===1)!==!!(mask>>b&1));A[i][j]=e;A[j][i]=1-e}return A}
function probe(s,mask,a,c){let A=T(s,mask),n=A.length;A.forEach((r,i)=>r.push(a>>i&1,c>>i&1));A.push(Array.from({length:n+2},(_,i)=>i<n?1-(a>>i&1):+(i===n+1)));A.push(Array.from({length:n+2},(_,i)=>i<n?1-(c>>i&1):0));return h(A)}
function TT(L,mask){let n=L.reduce((a,b)=>a+b,0),A=Array.from({length:n},()=>Array(n).fill(0)),off=0;for(let k=0;k<L.length;k++){let l=L[k];for(let i=off;i<off+l;i++)for(let j=i+1;j<n;j++){let b=j>=off+l?1:+(((j-i)<=l/2)!==!!(mask>>k&1));A[i][j]=b;A[j][i]=1-b}off+=l}return A}
function pp(L,mask,a,c){let A=TT(L,mask),n=A.length;A.forEach((r,i)=>r.push(a>>i&1,c>>i&1));A.push(Array.from({length:n+2},(_,i)=>i<n?1-(a>>i&1):+(i===n+1)));A.push(Array.from({length:n+2},(_,i)=>i<n?1-(c>>i&1):0));return h(A)}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function banks(n){let A=TT([n],0),C=Array.from({length:n},()=>Array(n).fill(0)),K=Array.from({length:n},()=>Array(n).fill(0));for(let p of perms(Array.from({length:n},(_,i)=>i)))for(let k=1;k<=n;k++){if(!p.slice(1,k).every((v,i)=>A[p[i]][v])||!p.slice(k+1).every((v,i)=>A[p[k+i]][v]))continue;if(k<n)C[p[k-1]][p[k]]++;K[p[0]][p[k-1]]++}return{C,K}}
let bank={3:banks(3),5:banks(5)};function contrast(l,a,c){let {C,K}=bank[l],al=0,be=0;for(let u=0;u<l;u++)for(let v=0;v<l;v++){al+=(C[v][u]-C[u][v])*(a>>u&1)*(1-(c>>v&1));be+=(K[v][u]-K[u][v])*(1-(a>>u&1))*(c>>v&1)}return[al,be]}
let checks=0;function check(L,a,c){let v=Array.from({length:1<<L.length},(_,i)=>pp(L,i,a,c)),coeff=[],off=0;for(let l of L){coeff.push(contrast(l,a>>off,c>>off));off+=l}let Q=L.reduce((s,l)=>s*(l===3?3:15),1);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let q=Q/(L[i]===3?3:15)/(L[j]===3?3:15),p=2*q*(coeff[i][0]*coeff[j][1]+coeff[j][0]*coeff[i][1]);for(let m=0;m<v.length;m++)if(!(m>>i&1)&&!(m>>j&1)){let z=v[m|1<<i|1<<j]-v[m|1<<i]-v[m|1<<j]+v[m];if(z!==p)throw Error(JSON.stringify({L,a,c,i,j,m,z,p,coeff}));checks++}}return v}
for(let a=0;a<64;a++)for(let c=0;c<64;c++)check([3,3],a,c);
for(let [L,a,c] of [[[3,3],9,26],[[3,5],9,34],[[5,3],33,98],[[5,5],33,130]]){let v=check(L,a,c);if(new Set(v.map(z=>z%8)).size!==4)throw Error("pack");console.log({L,a,c,v})}
for(let L of [[3,5],[5,5],[3,3,3],[3,5,3]])for(let i=0;i<12;i++){let n=L.reduce((a,b)=>a+b,0),a=(9+167*i)%2**n,c=(18+211*i)%2**n;check(L,a,c)}console.log({checks,bank})
```

Three archive connections: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates degree one from genuine mixed effects; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keep the actual port contacts in the product; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is a different mechanism for increasing precision. The peer's [noise and feedback tariff on named pair reads](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2778479afc864b0e315823c9329351137a15c4e) also distinguishes the physical read alphabet from its entropy bound. Next: is triple-atom packing possible with a single two-port read modulo16, or do the dyadic interactions force a higher port budget?
