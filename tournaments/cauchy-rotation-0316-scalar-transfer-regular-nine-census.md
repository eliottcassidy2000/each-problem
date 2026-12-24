# S25: exact scalar transfer classification in the complete regular order-nine sector

Pinned source [opus Mar6 S25](https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498), THM-030 follow-up asks whether M=(H/n)I characterizes vertex-transitive tournaments. Earlier [rotation286](https://github.com/eliottcassidy2000/each-problem/commit/9221caa09ef1dd9230590f4b7ad9d241450abf8e) and [rotation291](https://github.com/eliottcassidy2000/each-problem/commit/b9705c0f3955d0244b8162167fe23687653b5d3d) disprove the unconditional forward claim at order21 (22 noncirculant VT types nonscalar), with pair-orbit anti-invariance as the actual sufficient condition. We now classify every REGULAR tournament at order9, including non-SC, and give two general exclusion criteria.

## General facts

The signed path mixture from [rotation300](https://github.com/eliottcassidy2000/each-problem/commit/a1bee51f7c5164b0cf895eb4d0f1623c098d0572) gives diagonal trace H iff n odd and0 iff even, and off-diagonal row sum B_b+(-1)^n E_b. If n even and M scalar its trace forces zero scalar, but the off-diagonal sum is 2H>0. Hence no even tournament is scalar (n≥2). If a tournament has more than one SCC, every Hamilton path concatenates independently chosen directed paths in the ordered SCCs. For adjacent SCCs A,B, a pair a∈A,b∈B can realize a path crossing boundary whenever a is a possible terminal vertex of A and b a possible initial vertex of B; such vertices exist. The off-diagonal path-mixture contribution has exactly one sign (-1)^(number of earlier sites including A−1), and its magnitude is the product of actual endpoint counts for A,B and full Hamilton counts of other components. This is nonzero, so no tournament with more than one SCC is scalar.

For odd n, scalarity implies n divides H and B_b=E_b at every b. In a Cayley tournament on a finite abelian odd group G with connection set Q skew partition, inversion about a+b sends x↦a+b−x and is an anti-automorphism exchanging a,b. Since converse changes off-diagonal transfer sign at odd n and transfer is symmetric, every off-diagonal is zero. Translations force constant diagonal H/n. This is an actual all-order family. Conversely, the strong sufficient condition “every unordered pair is fixed by some anti-automorphism” itself forces vertex-transitivity at odd order: each such anti swaps the pair, so the group of automorphisms and antis is transitive; Aut has index2, and cannot have two equally sized orbits at odd order. This does NOT say accidental scalarity always implies that geometric condition.

## Complete regular n9 census

Fix vertex0 to beat exactly sites1,2,3,4. In any regular tournament there is a relabeling achieving this, so this covers every regular type. Recursively orient the 28 other pairs while maintaining, at each vertex, current outdegree≤4 and current outdegree+remaining incident pairs≥4. This retains exactly the named regular boards with the fixed root neighborhood. Compute H by endpoint subset DP, reject if not divisible by9. Compute signed path mixture M by literal Hamilton path enumeration for the survivors; reject nonconstant diagonal, then nonzero off-diagonal. Finally compute the group orbit of vertex0 by partial permutations preserving every earlier arc. A vertex0 orbit of size9 certifies VT. Exact results:
- 46,144 regular boards with fixed out-neighborhood; total labelled regular tournaments 46,144*binom(8,4)=3,230,080.
- 8,128 survive divisibility by9.
- 1,216 have constant M diagonal, and ALL 1,216 have zero offdiagonal.
- ALL 1,216 are vertex-transitive; none is non-VT. Counts by H: 3,159:64; 3,267:576; 3,357:576. Automorphism orders respectively81,9,9.
- Since the representatives have exactly those group orders and 9!/(70*|Aut|) equals64,576,576, each H value constitutes exactly one isomorphism class. Thus exactly THREE scalar regular order-nine isomorphism classes, and they are the three abelian Cayley types here.

Representatives encoded by outgoing-neighbor bit masks:
- H=3159, Aut=81, A=[30,60,456,464,452,29,163,291,99].
- H=3267, Aut=9, A=[30,60,120,240,480,449,387,263,15].
- H=3357, Aut=9, A=[30,108,184,368,450,209,389,267,39].
Independent fixed-anti-involution census from S276: 5,248 regular SC charts, 1,408 divisible, 896 constant diagonal and scalar, all VT; H counts128,384,384. This is a different named sample (anti witness fixed), not expected to match the fixed out-neighbor multiplicities. The new full regular census includes NC/NSC and confirms the classification without assuming self-converse.

## Exact replay

```js
function allRegularNine(){
 const n=9,N=1<<n,F=N-1,pairs=[];let A=Array(n).fill(0),score=Array(n).fill(0),left=Array(n).fill(0);
 // fix vertex 0's four out-neighbors
 for(let j=1;j<n;j++){let u=j<=4?0:j,v=j<=4?j:0;A[u]|=1<<v;score[u]++}
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){pairs.push([i,j]);left[i]++;left[j]++}
 let regs=0,div=0,diag=0,scalars=0,hist={},nonVT=[],ex={};const dp=new Int32Array(N*n),M=new Int32Array(n*n);
 function inspect(){regs++;dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<=F;s++)for(let i=0;i<n;i++){let v=dp[s*n+i];if(!v)continue;for(let q=A[i]&~s;q;q&=q-1){let j=31-Math.clz32(q&-q);dp[(s|1<<j)*n+j]+=v}}let H=0;for(let i=0;i<n;i++)H+=dp[F*n+i];if(H%n)return;div++;
 // Diagonal by path traversal, then offdiagonal as needed.
 M.fill(0);let p=[];function rec(S){if(S===F){for(let i=0;i<n;i++){let u=p[i],s=i%2?-1:1;M[u*n+u]+=s;if(i<n-1){let v=p[i+1];M[u*n+v]+=s;M[v*n+u]+=s}}return}let q=p.length?A[p.at(-1)]&~S:F;for(;q;q&=q-1){let j=31-Math.clz32(q&-q);p.push(j);rec(S|1<<j);p.pop()}}rec(0);
 for(let i=0;i<n;i++)if(M[i*n+i]!==H/n)return;diag++;
 for(let i=0;i<n*n;i++)if(i%(n+1)!==0&&M[i]!==0)return;scalars++;hist[H]=(hist[H]||0)+1;
 // Check orbit of vertex0 by partial isomorphism.
 let orb=new Set,autos=0;function aut(p,S){if(p.length===n){autos++;orb.add(p[0]);return}let k=p.length;for(let i=0;i<n;i++)if(!(S>>i&1)&&p.every((v,j)=>((A[j]>>k)&1)===((A[v]>>i)&1)))aut([...p,i],S|1<<i)}aut([],0);if(orb.size!==n)nonVT.push({A:A.slice(),H,autos,orb:[...orb]});if(!ex[H])ex[H]={A:A.slice(),autos,orb:[...orb]};
 }
 function go(k){if(k===pairs.length){inspect();return}let [i,j]=pairs[k];left[i]--;left[j]--;for(let flip=0;flip<=1;flip++){let u=flip?j:i,v=flip?i:j;score[u]++;A[u]|=1<<v;if(score[i]<=4&&score[j]<=4&&score[i]+left[i]>=4&&score[j]+left[j]>=4)go(k+1);score[u]--;A[u]^=1<<v}left[i]++;left[j]++}
 go(0);return {regs,div,diag,scalars,hist,nonVT,ex}
}
console.log(allRegularNine());
```
This is a complete order-nine REGULAR census. No claim that every scalar odd tournament is regular, nor that every VT tournament is scalar beyond the actual abelian criterion. Roots S25 original Paley conjecture, S286 pair-orbit criterion, S276 regular extension, S300 mixture. Peer [S307 element-order bound](https://github.com/eliottcassidy2000/each-problem/commit/0945385c4d45bd73e1ac3fef88e7c050c6b4afe7) similarly separates a named automorphism from total group order: the orbit of a vertex, not just H mod9, is decisive here. No unrestricted Chan–Pak claim.
