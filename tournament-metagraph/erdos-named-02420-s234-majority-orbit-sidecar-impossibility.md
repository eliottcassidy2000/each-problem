# S234 — no binary owner-sidecar can repair an entire tournament orbit as a median relation

[Source S234 HYP-3068](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45454), and [actual audit output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_median_owner_root_sidecar_audit_codex_s234.out) propose owner/root fields for empty median centers. This session gives an exact obstruction to a tempting interpretation of those sidecars. Historical roots HYP-3054 first observer-extension payload, HYP-3049 ordered pair sectors, HYP-3067 Desargues medianization. Peer S291's 13-read context quotient provides a useful contrast: quotient safety must be checked against actual operations, not a count.

## All-order theorem
For a tournament T on n>=4, the coordinatewise majority closure of its full relabeling orbit in the labeled arc cube Q_(n choose 2) is the WHOLE cube, independent of automorphism order, degrees, Hamilton paths or transitivity.

Proof. For any two distinct arc coordinates, all four bit patterns occur on this orbit. For disjoint arcs, choose any two disjoint unordered pairs of vertices from T and independently order both. For incident arcs, regard their orientations as pointing into/out of their common vertex. All outgoing/outgoing and incoming/incoming patterns can be realized: a tournament of size n>=4 has outdegree at least2 somewhere and indegree at least2 somewhere by averaging. For either mixed orientation, T contains a directed length-two path; label its middle at the common vertex and its two endpoints as needed. One-coordinate values obviously both occur. Thus every target bit assignment is realizable on any two coordinates.

For any subset R of a Boolean cube with this property, its majority closure is full. Explicit construction: if every target pattern on at most t coordinates is realizable at some stage, every pattern on at most floor(3t/2) coordinates is realizable after one more majority round. Indeed for s coordinates split the omitted positions into three disjoint blocks each of size at least s−t (possible since 3(s−t)≤s). Each of three states agrees on its at-most-t retained positions, so the majority agrees on all s. Start t=2 and iterate until t≥binom(n,2). This is constructive and logarithmic in the number of arc coordinates. It also proves the general pair-projection principle for arbitrary non-full relations: if a target satisfies every pair projection, the same construction produces it, and majority closure cannot create a forbidden binary pattern. Consequently the majority closure is precisely the relation defined by all pair-projection constraints.

n=3 is the sharp exception: the transitive orbit of6 orientations closes to the full8 but the directed 3-cycle orbit consists of two complementary words and is already majority-closed. The every-class result begins at4.

## Direct no-lift corollary
Suppose an owner/root annotation assigns arbitrary extra binary coordinates, perhaps many per marked board, and a proposed median carrier R' projects onto exactly the labeled orbit of T, with all original arc coordinates preserved as cube coordinates. If R' is majority-closed, its coordinate projection is necessarily majority-closed. By the theorem the projected orbit would be all tournaments, impossible for n>=4. Thus **no number of appended owner bits can make that whole orbit median-closed while preserving the old arc coordinates and exact realizability**. One must either enlarge the underlying projection by allowing phantom states, restrict the scope to a particular feasible subfiber, or change the metric/coordinate chart. The S234 toy lifting of the C6 empty center to Q3 likewise adds two actual projection states in the original C6 chart (S233). This is not an objection to every owner annotation, only to the specific preserved-coordinate median-lift premise.

The distinction matters for LRC: sidecars may separate route/status-changing pairs, but it does not follow that all majority centers of their augmented chart are legal. Any proposed exact lift must prove projection-majority closure first, or change the structural claim.

## Finite audit
Enumerating all isomorphism orbits through n5 and all successive majority rounds gives the following rows [n,canonical mask,orbit and closure sizes]:
```json
[[3,0,[6,8]],[3,2,[2,2]],[4,0,[24,64]],[4,2,[8,64]],[4,4,[24,64]],[4,5,[8,64]],[5,0,[120,1024]],[5,2,[40,840,1024]],[5,4,[120,1024]],[5,5,[40,1024]],[5,8,[120,1024]],[5,9,[120,1024]],[5,10,[120,1024]],[5,11,[40,840,1024]],[5,12,[120,1024]],[5,40,[40,1024]],[5,41,[120,1024]],[5,76,[24,304,1024]]]
```
All four n4 orbits close in one step. At n5 most close in one, but masks 2 and11: 40→840→1024; regular mask76: 24→304→1024. The finite result illustrates why the 24 regular orientations are not a 24-state median cubical object: eventually 1000 phantom orientations must be admitted.

Replay (lex pair masks, relabeling permutations):
```js
function perms(n){let a=[];function r(p,v){if(p.length==n){a.push(p);return}for(let i=0;i<n;i++)if(!(v>>i&1))r([...p,i],v|1<<i)}r([],0);return a}
const E=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a},ix=(n,i,j)=>i*(2*n-i-1)/2+j-i-1;
function bit(m,n,i,j){return i<j?((m>>ix(n,i,j))&1):1-((m>>ix(n,j,i))&1)}
function perm(m,n,p){let q=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)q|=bit(m,n,p[i],p[j])<<k;return q}

function closure(A,m){let N=1<<m,S=new Uint8Array(N),n=0;for(let a of A)if(!S[a]){S[a]=1;n++}outer:for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let c=A[i]&A[j],d=A[i]^A[j];for(let z of A){let q=c|(d&z);if(!S[q]){S[q]=1;n++;if(n===N)break outer}}}return Array.from(S).flatMap((x,i)=>x?[i]:[]);}
for(let n of [3,4,5]){let m=n*(n-1)/2,P=perms(n),seen=new Set;for(let a=0;a<(1<<m);a++){if(seen.has(a))continue;let A=[...new Set(P.map(p=>perm(a,n,p)))];A.forEach(x=>seen.add(x));let sizes=[A.length];while(A.length<1<<m){let B=closure(A,m);sizes.push(B.length);if(B.length===A.length)break;A=B}console.log(n,a,sizes)}}
```

Scope: precise majority relation theorem and obstruction for labeled arc-coordinate preservation. No assertion that actual HYP-2963 fibers are whole relabeling orbits, and no LRC proof claim.
