# DRT triangle reversal: universal rank-two spectral scar, nonuniversal Hamilton count

Littlewood archive pass 464/5413, index200. [Opus S60](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397) relates spectral flatness to pentagons, poses Schur concavity of Hamilton count, and confirms the small Paley maximum. The universal Hamilton assertion was already refuted by S58 at order19. Here a stronger obstruction is a pair of *one-flip descendants of the same doubly regular founder*, with identical whole spectrum and different actual Hamilton counts.

## 1. Universal scar theorem

Let T be a DRT of odd order n=4k+3>=7, m=(n−1)/2, S its skew sign matrix. S1=0, S²=J−nI. Reverse the three arcs of any directed triangle to get S'. This preserves all scores.

Let L be its two-dimensional contrast plane (supported on the three vertices with sum zero), P the orthogonal projector onto L. The compressed operator C=P S|_L is the skew matrix of the cyclic triangle restricted to contrasts, with C²=−3I. The only perturbation is Δ=−2C on L and zero on its orthogonal complement. On 1^perp, (zI−S)^−1=(zI+S)/(z²+n), so its compression is (zI+C)/(z²+n). The rank-two determinant lemma gives
```
det(zI-S') / det(zI-S)
 = det_L(I + 2(zI+C)C/(z²+n))
 = [ (z²+n−6)² + 12z² ]/(z²+n)²
 = 1 − 12(n−3)/(z²+n)².
```
Thus **every** one-triangle reversal of **every** DRT of the same order has the same skew characteristic polynomial:
```
z (z²+n)^(m−2) [ (z²+n)²−12(n−3) ].
```
The changed squared skew frequencies are n±sqrt(12(n−3)), and ordinary adjacency spectra agree too, since all boards remain regular. At n=3 this flip is just converse and the displayed polynomial with m−2<0 is unnecessary.

There is a useful generalization for r pairwise disjoint directed triangles. On the direct sum L of their contrast planes let C0 be the block diagonal triangle skew operator and Cfull=P S|_L the entire compression. The determinant ratio is exactly det_L(I+2(zI+Cfull)C0/(z²+n)); **only** cross-triangle contrast blocks matter, not all exterior vertices. In particular when those cross contrasts vanish the single-scar ratios multiply. For a 3×3 sign cross block, vanishing double contrast is equivalent to every row being identical or every column being identical: additive row-plus-column decomposition with both variations nonzero cannot take only two values. This is a physical mark condition, not a claim all abstract blocks are realizable in DRTs.

## 2. Spectral polynomial and diamond loss

For Q_i=(1+sigma_i²)/4 and R(t)=prod(1+tQ_i), the result is
```
R_after(t)=(1+(n+1)t/4)^(m−2)
           [(1+(n+1)t/4)²−3(n−3)t²/4].
```
All positive degree-2-and-higher spectral coefficients drop by the explicit scar. By [the prior exact diamond / pentagon hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/548ce428854c09925dd25814936d28583049c0f2), the diamond and pentagon count both lose 3(n−3)/2, and the disjoint triangle-pair count gains 3(n−3)/4. In particular the scalar spectral reads cannot identify which directed triangle was chosen.

For completeness the global pentagon extremum at a DRT order is independent of cyclic symmetry. Let t=S s, s=S1 and D(T) count diamonds. Among odd-order skew sign matrices tr S⁴ is minimized at SS^t=nI−J up to switching: off-diagonal S² entries are odd, so sum of squared entries is at least n(n−1)²+n(n−1). Since tr S⁴=2 C(n,2)²−4 C(n,4)−32 D(T), this maximizes D. And the formula for c5 in that earlier note has score correction (||t||²−(n²−4n+6)||s||²)/32. Since ||S||_op²≤n(n−1)/2 by paired singular values, the correction is at most −(n−3)(n−4)||s||²/64 for n>=5. Thus the global pentagon maximum is attained precisely at DRTs whenever they exist (the usual trace extremal phenomenon, independent of any Hamilton maximization).

## 3. Actual order-19 cospectral descendants

Enumerate cyclic-triangle orbits of Paley under square multipliers and translations. Reversal preserves scores and gives the scar above. Full subset endpoint DP gives:

| order | founder H | flipped triangle representative | triangle orbit size | H after reversal |
|---:|---:|---|---:|---:|
| 7 | 189 | 0,1,3 | 7 | 171 |
| 7 | 189 | 0,1,5 | 7 | 171 |
| 11 | 95095 | 0,1,2 | 55 | 93751 |
| 19 | 1172695746915 | 0,1,2 | 171 | 1171760187603 |
| 19 | 1172695746915 | 0,1,8 | 57 | 1171762637181 |
| 19 | 1172695746915 | 0,1,12 | 57 | 1171762637181 |

At order 19 the paths counts from flipping 012 and 018 differ by **2,449,578**, despite identical full ordinary and skew spectra, identical score vectors, and identical founder. This disproves any spectral-only Hamilton functional even on this very narrow DRT scar stratum, not just arbitrary cospectral regular boards. Both flips decrease H from the Paley founder, so no contrary local ascent is asserted. The known nine-site cospectral single-flip pair is a separate phenomenon (its founder is not doubly regular).

## 4. Exact replay

Triangle orbit enumeration uses the affine subgroup, not an assumed full automorphism classification. The Hamilton DP uses exact integer-valued floating point entries: for partial paths on at most 18 vertices even 18! is below 2^53; all final counts are below 2^53 as checked and nonnegative additions cannot hide an overflow by cancellation. Additionally 225 exact BigInt traces S'^(2j), j=1..m, independently verify the predicted spectrum on every affine triangle orbit of Paley orders 7,11,19,23,31,43.
```js
function orbit(n){let S=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))],D=new Set(S),tri=[],seen=new Set(),rep=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(D.has((b-a+n)%n)===D.has((c-b+n)%n)&&D.has((c-b+n)%n)===D.has((a-c+n)%n))tri.push([a,b,c]);
for(let t of tri){if(seen.has(t.join(",")))continue;let o=new Set();for(let q of S)for(let b=0;b<n;b++)o.add(t.map(x=>(q*x+b)%n).sort((a,b)=>a-b).join(","));for(let x of o)seen.add(x);rep.push({t,sz:o.size})}return {S,rep};}
function hcount(n,S,t){let out=new Int32Array(n),D=new Set(S);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&(D.has((j-i+n)%n)!==(t.includes(i)&&t.includes(j))))out[i]|=1<<j;
let N=1<<n,H=new Float64Array(N*n);for(let i=0;i<n;i++)H[(1<<i)*n+i]=1;for(let M=1;M<N;M++){let R=(N-1)^M;for(let a=M;a;a&=a-1){let i=31-Math.clz32(a&-a),v=H[M*n+i];if(!v)continue;for(let b=R&out[i];b;b&=b-1){let j=31-Math.clz32(b&-b),k=(M|1<<j)*n+j;H[k]+=v;}}}let h=0;for(let i=0;i<n;i++)h+=H[(N-1)*n+i];if(!Number.isSafeInteger(h))throw Error("precision");
return h;}
let rows=[];for(let n of [7,11,19]){let {S,rep}=orbit(n);for(let r of rep)r.H=hcount(n,S,r.t);rows.push({n,base:hcount(n,S,[]),rep});}return rows;
```
With orbit() from the first block:
```js
function C(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function mul(A,B){let n=A.length,R=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let k=0;k<n;k++)for(let j=0;j<n;j++)R[i][j]+=A[i][k]*B[k][j];return R;}
let checks=0,rows=[];for(let n of [7,11,19,23,31,43]){let {S,rep}=orbit(n),D=new Set(S),m=(n-1)/2,tau=12n*BigInt(n-3);
for(let {t} of rep){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0n:(D.has((j-i+n)%n)!==(t.includes(i)&&t.includes(j)))?1n:-1n)),B=mul(A,A),P=B;
for(let k=1;k<=m;k++){let expected=BigInt(m-2)*BigInt(n)**BigInt(k);for(let a=0;2*a<=k;a++)expected+=2n*C(k,2*a)*BigInt(n)**BigInt(k-2*a)*tau**BigInt(a);expected*=k%2?-2n:2n;let tr=P.reduce((s,row,i)=>s+row[i],0n);if(tr!==expected)throw Error([n,t,k,String(tr),String(expected)]);checks++;if(k<m)P=mul(P,B);}
}rows.push([n,rep.length,m])}return {checks,rows};
```

## Cross-index

* [Integer triangle moment port](https://github.com/eliottcassidy2000/math/blob/27e1ec24b04a87de35a604cbfe0242d7a93715c5/research/lagrange-cospectral-triangle-port-nine-census.md): the general port test becomes explicit on a DRT founder because its full resolvent is linear in S.
* [Conference collapse](https://github.com/eliottcassidy2000/math/blob/27e1ec24b04a87de35a604cbfe0242d7a93715c5/05-knowledge/results/session35_dimensions_dualities_20261023/zeta/CONFERENCE_COLLAPSE.md): flat quadratic forms can lose Hamilton data; the new phenomenon is a universal non-flat scar after a localized score-preserving move.
* [Contextual spectral equivalence](https://github.com/eliottcassidy2000/math/blob/27e1ec24b04a87de35a604cbfe0242d7a93715c5/05-knowledge/results/session35_dimensions_dualities_20261023/recursions/CONTEXT-AND-PORTS.md): squarefree path records retain the exclusion memory that the spectral determinant lacks.
* [Peer degree-six theta correction](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) detects cospectral hidden path contributions; here the Paley19 equal-scar pair gives a new explicit test for that named invariant.
