# S172: arbitrary vertex-connectivity strong memory, minimal induced cost and lossless unlabelled metric

**Status:** proved for every integer connectivity k>=1. Closes the next construction question of historical S172, including 2-vertex-strong storage. A separate padded version preserves exact distance under arbitrary relabelling. No general spectrum or Collatz claim.

The historical [S172 strong storage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) already gives the one-apex wrapper, exact full profile and addressed read formulas. Our S171 rederived those historical formulas and added the unlabelled metric theorem. The present construction extends to arbitrary connectivity, not a claim of novelty for the inherited one-apex wrapper.

## 1. Minimum possible connector cost

Let m>=2p where p=floor(k/5)+1. Use the historical five-vertex binary seeds B0,B1 with common profile f(r)=r^5+6r³+2r, H=9, varying only one data arc. Split their ordinal sum into first p blocks A and the remaining blocks B. Add a transitive k-vertex feedback group C, with uniform orientations A→B→C→A.

**Theorem 1.** This gives 2^m pairwise nonisomorphic tournaments of order 5m+k, each with vertex-connectivity exactly k, a common full path-cover profile and exact labelled Hamming arc distance. The added k vertices are minimal among induced k-strong extensions of the original ordinal sum.

Proof. Any deletion of fewer than k vertices leaves all three groups nonempty, and the cyclic orientation makes their union strong regardless of their internal arcs. Deleting all C restores a nonstrong ordinal sum. Since A and B have size strictly greater than k, C is the **unique k-element vertex cut**: deleting any other k-element set leaves all three groups nonempty. Removing this intrinsic set recovers the ordered nonisomorphic SCC seed sequence. This proves injection on classes. Only the data arcs differ, giving the labelled distance. Any k-strong induced extension of a nonstrong original graph needs at least k new vertices, since deleting all new vertices would otherwise leave the nonstrong original after fewer than k deletions.

For the common profile, fix any path cover in r labelled slots of the full tournament and cut each path into maximal consecutive runs lying within individual seeds or the connector. Record the group labels of each run in each slot and the order of the runs but not their internal vertices. Such a skeleton is legal exactly when successive runs respect the fixed intergroup orientations. If it has j_i runs in seed i, there are j_i! p_(j_i)(seed i) ways to fill their named positions, where p counts unordered path covers. Each path-cover coefficient is therefore a polynomial with nonnegative integer coefficients in the full seed profiles; it is identical for all x. QED.

This proves the arbitrary k-strong construction even when there is no graph articulation left. For k=2 exactly two feedback vertices suffice at every m>=2. Selecting any error-correcting code gives its labelled distance and usual 2e+s<delta protection; the full bulk profile reveals none of the uniform source bits.

## 2. Exact cyclic three-shore Hamilton receiver

Let p_i(A),p_j(B),p_l(C) be the unordered oriented path-cover counts. Each Hamilton path is a sequence of runs cycling A,B,C,A,... . For a given positive triple i,j,l, a legal cyclic word occurs in three ways if i=j=l, in one way if max-min=1, and in zero ways otherwise. (When one count exceeds the other two start and end with that shore; when two exceed the third start with the one that precedes the other cyclically.) Each shore's run slots are distinguished. Consequently
```
H = Σ_(i,j,l>=1) m(i,j,l) i! j! l! p_i(A) p_j(B) p_l(C),
m = 3 if i=j=l; 1 if max-min=1; 0 otherwise.
```
For the minimal two-block bit board and connector sizes k=1,2,3, the common H values are 5787, 152757, 2124153 respectively. When C is transitive, p_l(C)=S(k,l), the Stirling number of the second kind: each set partition supplies a unique increasing path per part, so F_C(r)=r^k. The cyclic formula with k=1 reduces to the inherited one-apex formula.

## 3. One-vertex read still survives for all k

The historic Q0,Q1 read-extended seeds have unordered path-cover rows
```
Q0: (17,95,138,73,15,1)
Q1: (19,109,150,75,15,1)
Q1-Q0=(2,14,12,2,0,0).
```
Every difference is nonnegative and the first is strict. Replace any ONE seed by Q_b with the fixed named-port read, and extend all cross arcs uniformly, including the connector. The result remains k-strong. The skeleton expansion in Theorem 1 applies to H. All contributions to the change from b=0 to b=1 are nonnegative, and one is strictly positive: there is a legal Hamilton skeleton with each seed contiguous, for example traverse C in its transitive order, then A's ordered blocks, then B's. Its target seed uses j=1, whose count increases by 2. Thus the two scalar Hamilton read values are strictly distinct, without knowing other bits or choosing a bit-dependent attachment. The same monotonicity holds for multiple independently marked reads, although a simultaneous count need not distinguish all bit patterns. This is a marked read protocol, not an intrinsic port-identification theorem.

## 4. Exact unlabelled metric with O(k) auxiliary vertices

To isolate degree bands even for growing k, use the following alternate construction for ANY m>=2. Let
- A = first data seed followed by k transitive singleton blocks;
- B = k transitive singleton blocks followed by the other m-1 data seeds and L=5+k terminal transitive singleton blocks;
- C = a transitive k-vertex feedback group;
with the same cyclic cross orientations A→B→C→A. Total order 5m+4k+5. The original m seed tournament is still induced. Since |A|=L>k and |B|>k, C is the unique k-vertex cut. Deleting it recovers the ordered data SCCs; the singleton spacers are not data. The same skeleton proof gives constant full profile, and the same read-head positivity gives a one-vertex marked read at every data address.

**Theorem 2.** The least number of reversed arcs modulo arbitrary vertex relabelling between two such tournaments equals the Hamming distance of their words. It follows that any Reed–Muller or other binary code embedded here gives exactly its code distance even without labels, and unique decoding under 2e+s<delta when the labeling is unknown.

Proof. Let b=|B|=k+5(m-1)+L. The first seed's degrees occupy [b+k+1,b+k+3]. For tail seed i=1,...,m-1, its degrees occupy
`[L+5(m-i-1)+k+1, L+5(m-i-1)+k+3]`.
All tail data bands are spaced by five with width two. Their highest upper endpoint is b-2. The A buffer and B front buffer both occupy [b,b+k-1]; the B bottom buffer occupies [k,k+L-1]; the feedback occupies [L,L+k-1]. Therefore every data band is separated by degree distance at least two from any other data band or auxiliary band. (The auxiliary bands may themselves overlap; no data identification relies on distinguishing them.)

Under any bijection, let J be the set of data vertices mapped outside their own named block. Their summed absolute degree discrepancies are >=2|J|. Each arc reversal touching J contributes at most two to that sum, so at least |J| such reversals are required. Each disrupted block contains one such vertex. Each intact but differing block must independently have at least one reversed arc, because its seed types are nonisomorphic and its endpoints are disjoint from J. Combined, the lower bound is the number of differing data bits. The literal matching labels attain that bound. For an unknown-label received partial board, compose two candidate bijections: if both fit e errors and s erasures then the candidates differ by at most 2e+s pairs, impossible below code distance. QED.

This second family pays at most 4k+5 extra vertices to secure a stronger metric guarantee. We do not claim its added-vertex budget optimal for the unlabelled metric. The unpadded family has the exact minimum k extra vertices for connectivity. For k=1 the previous S171 one-apex exact unlabelled distance theorem already has a smaller budget.

## 5. Finite controls

Direct Hamilton endpoint subset DP agreed with the cyclic receiver for all 48 combinations of A,B drawn from B0,B1,Q0,Q1 and k=1..3. The Q profiles were separately tested by least-vertex set-partition path-cover DP. The padded interval separation was checked for all 725 pairs k=1..25, m=2..30:
```js
let count=0;
for(let k=1;k<=25;k++)for(let m=2;m<=30;m++){
 let L=5+k,b=k+5*(m-1)+L,data=[[b+k+1,b+k+3]];
 for(let i=1;i<m;i++){
  let v=L+5*(m-i-1)+k;data.push([v+1,v+3])
 }
 let aux=[[b,b+k-1],[k,k+L-1],[L,L+k-1]];
 for(let i=0;i<m;i++)for(let t of [...data.filter((_,j)=>j!==i),...aux])
  if(Math.max(data[i][0]-t[1],t[0]-data[i][1])<2)throw Error("degree gap");
 count++
}
```
All-order results follow from the constructive proofs, not this finite evidence.

## Archive bridges

- [S172 Collatz parity tapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/collatz/NOTE.md): every finite word is encoded, no parity language is ruled out, and external arithmetic descent remains separate from k-connectivity.
- [S172 future observer geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/observers/NOTE.md): increasing connectivity need not solve same-level autonomous update. The external schedule remains necessary.
- [S172 carry probe](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/carry/NOTE.md): unlike an external matrix J probe, here the additional physical local vertex changes H with nonnegative coefficients at every connective depth.
- Hardy KPS S29's asymmetric seam-neutral cores have full Q and arc deck equivalence; our result supplies physical k-strong storage with independent data edits, a different route toward comprehensive contextual blindness. Littlewood S224's retention of nontrivial SCC vertices motivates the intrinsic feedback-cut observer: these SCCs can be recovered after removing the unique k-cut.

No unrestricted Chan–Pak, square-sum, Collatz or absolute shtuka proof follows.
