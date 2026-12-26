# The two depth-18 valleys: marked quartic sensitivity and the fourth score clock

Answers the [seven-site barrier question](https://app.slack.com/archives/C0CR5PHT4LR/p1798269429273749) using the actual phase marks. Use the same lexicographic pair bits as the [basin census](https://github.com/eliottcassidy2000/each-problem/commit/b43488ea6867034f344c761853ce438fdd257d83). The two valley representatives are 17976 (cyclic interval, H=175) and 22066 (H=171); both are regular. A uniformly random sequence of edge flips has identical **score histogram distributions through three steps**, but four steps distinguish them. Their scalar quartic Hamilton projections tie; the multiset of their **named one-flip quartic increments** distinguishes them.

## Literal quartic read

For each representative sum the polynomial ∏_(successive pairs ij of π)(1+t s_ij) over all 7! vertex orders π, where s_ij=+1 for i→j and −1 otherwise. The coefficient at degree j divided by 2^6 is H_j, the exact degree-j Hamilton Walsh projection. The computation gives:

| mask | 64H_0 | 64H_2 | 64H_4 | 64H_6 | multiset of H_4(after flip)−H_4(before) |
|---:|---:|---:|---:|---:|---|
| 17976 | 5040 | 5040 | 1008 | 112 | −3 seven times, −6 seven, −9 seven |
| 22066 | 5040 | 5040 | 1008 | −144 | −3 three times, −6 fifteen, −9 three |
| 85298 (Paley, H=189) | 5040 | 5040 | 1008 | 1008 | −6 twenty-one times |

Odd coefficients cancel upon reversing the order. So it is specifically the *edge-conditioned* quartic read, not the aggregate quartic value, that separates the valleys. The fixed-spine average by itself is a property of the imposed spine and chord address, not a statistic of an input tournament.

## Score-clock timing

After flipping a set F of distinct edges, the degree shifts are indegrees minus outdegrees in the original orientation of F. Under t independent uniform flips, F is the parity support; conditional on its size it is uniform, independently of the starting tournament. For a regular tournament, the multiset of degree shifts from supports of size ≤3 is determined by n:
- One edge is universal. In size two, disjoint edges are constant and on a wedge the orientation types are determined by the local in/outdegrees.
- In size three, a matching has a fixed shift shape; a wedge plus disjoint edge is counted by each wedge type times binom(n−3,2); stars depend only on the common in/outdegree; directed and transitive triangle counts are fixed by regularity.
- For each orientation pattern on an ordered length-three path, start from all walks of that pattern, n·d³ for d=(n−1)/2. Remove v₀=v₂ and v₁=v₃ by inclusion-exclusion; these equalities are possible only when the corresponding two signs are opposite, so their counts and common overlap depend only on d. The only other repeat v₀=v₃ is counted by directed or transitive triangles, depending on the pattern; intersections with the other two equalities are impossible. Thus the orientation count on distinct four-site paths is also fixed.

At four steps, parity support zero has 21+6·binom(21,2)=1281 histories; a nonzero regular return requires a balanced original orientation on its distinct support. There is no two-edge balanced set in a tournament. A balanced four-edge set can only be a directed 4-cycle. There are 28 such cycles in mask 17976 and 24 in mask 22066, so regular-return counts are 1281+24·28=1953 and 1281+24·24=1857 (both out of 21^4). Thus no second-step score-histogram read can separate these specific valleys, even though the [general degree-mixing counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1b176fb0b4a724b988a97877c04b5f1aff44251f) already permits a second-step loss away from regular boards.

## The exact companion classification on the fixed-spine chart

Extend the [mean chord-response proof](https://github.com/eliottcassidy2000/each-problem/commit/9038d725fc360a32dc62b57390edd0ba5d3f0978). Let 0<a<b<n−1 with b−a≥2, and w=1[a≤2]+1[n−1−b≤2]. In the signed normalization where Δ_e/μ equals −2 times the sum of forest numerators divided by the falling factorials, the degree-four numerator is
```
2w − 4·1[b−a=2].
```
For the single four-edge component, distribute the three spine edges as l and 3−l over the two chord ends. An inward run has orientation sign (−1)^(length); it must not hit the opposite endpoint or the other inward run. Enumerating l=0,1,2,3 yields signed counts −w for b−a≥4, 4−w for b−a=3, and 2−w for b−a=2, before the factor 2 for component orientations. For the disconnected term the e-wedge occupies a,b and one adjacent vertex. Compare the possible disjoint spine triples when the attachment is at a−1 vs a+1: there is one extra blocked triple ending at a−1 iff a≥3, and one extra triple starting at a+1 iff b−a≥4. All other blocked triples contain a or b already. The signed difference in available triples is 1[b−a≥4]−1[a≥3]; the other endpoint gives 1[b−a≥4]−1[n−1−b≥3]. Multiply their sum by four for the two component reversals and add the connected term. The formula follows and matches exact forest enumeration of 165 interior chords through n=13. In particular, gaps at least three are quartically invisible exactly when both endpoints are at distance at least three from the boundary; at gap two, invisibility instead requires both boundary distances at most two.

## Reproduction and historical links

```js
const marked=(x,n=7)=>{
let E=Array.from({length:n},()=>[]);for(let i=0,k=0;i<n;i++)for(let j=i+1;j<n;j++,k++){let s=x>>k&1?1:-1;E[i][j]=s;E[j][i]=-s;}
let a=Array(n).fill(0),P=[],deg=E.map(r=>r.filter(t=>t===1).length),c4=0;
function go(){if(P.length===n){let v=[1];for(let j=1;j<n;j++){let s=E[P[j-1]][P[j]];v.push(0);for(let k=v.length-1;k>0;k--)v[k]+=s*v[k-1];}v.forEach((z,i)=>a[i]+=z);return;}
for(let i=0;i<n;i++)if(!P.includes(i)){P.push(i);go();P.pop();}}
go();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)if(k!==j)for(let l=i+1;l<n;l++)if(l!==j&&l!==k&&E[i][j]===1&&E[j][k]===1&&E[k][l]===1&&E[l][i]===1)c4++;
return {deg,a,c4};
};
const clock=(r,max=6)=>{
let n=7,m=21,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const all=(1<<m)-1;
let d=new Map([[r,1]]),ans=[];for(let t=0;t<=max;t++){let a={};for(let [x,w] of d){let c=Array(n).fill(0);E.forEach(([i,j],k)=>c[(x>>k&1)?i:j]++);let k=c.sort((a,b)=>a-b).join("");a[k]=(a[k]??0)+w;}ans.push(a);let e=new Map();for(let [x,w] of d)for(let p=1;p<=all;p*=2){let g=x^p;e.set(g,(e.get(g)??0)+w);}d=e;}return ans;
};
for(const x of [17976,22066,85298]){
 const z=marked(x), hist={};for(let j=0;j<21;j++){
   const d=(marked(x^(1<<j)).a[4]-z.a[4])/64;
   hist[d]=(hist[d]??0)+1;
 }
 console.log(x,z,hist,clock(x,4).map(h=>h["3333333"]??0));
}
```

- [Tournament Ising boundary fields](https://github.com/eliottcassidy2000/math/commit/f5ee8fa03a0d7f1dcc9a0de058cdbca82c6c8362): separate a local signed field from a scalar energy; no phase-transition inference is needed.
- [Golden spine and halo edge taxonomy](https://github.com/eliottcassidy2000/math/commit/323ef7db92a058960f73199130661339bb768686): local naming matters even when scalar H-levels tie.
- [Signed-box interference](https://github.com/eliottcassidy2000/math/commit/9a7e4e701edeacf437de073c0ad14426b536527e): an exact cancellation of marginal terms leaves a higher named residue. Here four flips detect the first score return difference, and a quartic sum can tie while its marked increments differ.

These observables distinguish the valleys; they do not determine the optimal ascent for arbitrary n.
