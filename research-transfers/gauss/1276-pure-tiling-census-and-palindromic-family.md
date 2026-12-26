# Transfer 1276 — corrected pure tiling census and a growing all-order family

[Kind-Pasteur S20dd](https://github.com/eliottcassidy2000/math/commit/6db93ef922dbb4f1a31d5dc6fb7173fb24bbcbb7) is a metadata-only session receipt that corrects the mismatched tile ordering in the preceding S20dc source. We give independent exact counts through order eight, using direct pair coordinates throughout, and an infinite lower bound rather than a two-class guess.

Because every SC class admits a reversal-fixed Hamilton path (1271), enumerate only the 2^floor((n−1)^2/4) symmetric tilings, group by complete canonical form, count their symmetric tiling multiplicities gs, and calculate H and |Aut| exactly for each encountered class. Pure means gs times |Aut| equals H. The rest of SC classes are mixed and every NS class has gs=0. Ordinary class counts, not doubled converse weights.

```
[{"n":3,"orbits":1,"SC":2,"pure":[[1,1,1,0,[1,1,1]],[3,3,1,2,[3]]],"mixed":0},{"n":4,"orbits":2,"SC":2,"pure":[[1,1,1,0,[1,1,1,1]]],"mixed":1},{"n":5,"orbits":4,"SC":8,"pure":[[1,1,1,0,[1,1,1,1,1]],[15,5,3,326,[5]],[3,3,1,32,[1,3,1]]],"mixed":5},{"n":6,"orbits":6,"SC":12,"pure":[[1,1,1,0,[1,1,1,1,1,1]],[9,9,1,8194,[3,3]]],"mixed":10},{"n":7,"orbits":9,"SC":88,"pure":[[1,1,1,0,[1,1,1,1,1,1,1]],[9,9,1,524290,[3,1,3]],[15,5,3,74112,[1,5,1]],[3,3,1,4096,[1,1,3,1,1]]],"mixed":84},{"n":8,"orbits":12,"SC":176,"pure":[[1,1,1,0,[1,1,1,1,1,1,1,1]],[9,9,1,67108866,[3,1,1,3]],[9,9,1,8388864,[1,3,3,1]]],"mixed":173}]
```
Each pure row is [H,Aut,gs,representative bitmask in lex ordered full unordered-pair coordinates, ordered SCC sizes]. Thus the exact pure counts at n=3,...,8 are 2,1,3,2,4,3. SC counts agree with the known Burnside totals 2,2,8,12,88,176. In particular the n=5 regular 5-carousel is pure even though its fiber has size three; all other pure objects in this range arise by SCC factorization.

The finite census certifies that the 1-site and directed 3-cycle are in U, and both plus the regular 5-carousel are in P (notation 1275). This gives the rigorous all-order family with generating function
```
(1+x+x³+x⁵)/(1−x²−x⁶).
```
Its coefficients realize every pure count seen through eight. For even n=2m, the number of this family is [z^m]1/(1−z−z³), growing exponentially at root α>1 of α³=α²+1, hence "exactly two at every n" is false even asymptotically. Odd n adds the three possible centers with the corresponding shifts. Equality of this family and the complete census beyond n=8 is NOT claimed; it would require ruling out additional strong U and P cores.

Replay below (constant arc coordinate basis; canonicalization begins with colors by score, refines by neighbor color-counts, then minimizes the adjacency encoding over permutations respecting the stable ordered color blocks). Number of orders attaining its minimum is exactly Aut size, since equal full adjacency encodings are precisely relabeling symmetries. Counts from all observed symmetric masks are complete because every SC class has a fixed path; no full 2^M tournament enumeration.
```js
function pure(n){let N=n*(n-1)/2,pairs=[],ix=Array.from({length:n},()=>Array(n)),power=Array.from({length:N},(_,i)=>2**i);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=pairs.length;pairs.push([i,j])}let seen=new Set(),orb=[];for(let e=0;e<N;e++){let[i,j]=pairs[e];if(j===i+1||seen.has(e))continue;let f=ix[n-1-j][n-1-i];seen.add(e);seen.add(f);orb.push(power[e]+(f===e?0:power[f]))}
function board(m){let A=Array.from({length:n},()=>Array(n).fill(0));for(let k=0;k<N;k++){let [i,j]=pairs[k];A[i][j]=Math.floor(m/power[k])%2;A[j][i]=1-A[i][j]}return A}
function can(A){let color=A.map(row=>row.reduce((a,b)=>a+b,0));while(true){let K=Math.max(...color)+1,sig=A.map((row,i)=>{let x=Array(K).fill(0);for(let j=0;j<n;j++)x[color[j]]+=row[j];return String(color[i]).padStart(2,"0")+":"+x.join(",")});let u=[...new Set(sig)].sort(),nc=sig.map(x=>u.indexOf(x));if(new Set(color).size===u.length){color=nc;break}color=nc}let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>color[i]-color[j]),best=Infinity,aut=0;function rec(k,mask){if(k===n){if(mask<best){best=mask;aut=1}else if(mask===best)aut++;return}let c=color[order[k]];for(let j=k;j<n&&color[order[j]]===c;j++){[order[k],order[j]]=[order[j],order[k]];let x=mask;for(let i=0;i<k;i++)if(A[order[i]][order[k]])x+=power[ix[i][k]];rec(k+1,x);[order[k],order[j]]=[order[j],order[k]]}}rec(0,0);return [best,aut]}
function H(A){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(dp[S*n+i])for(let j=0;j<n;j++)if(A[i][j]&&!(S>>j&1))dp[(S|1<<j)*n+j]+=dp[S*n+i];return dp.slice((N-1)*n).reduce((a,b)=>a+b,0)}
let classes=new Map();for(let z=0;z<2**orb.length;z++){let m=0;for(let k=0;k<orb.length;k++)if(z>>k&1)m+=orb[k];let A=board(m),[cn,aut]=can(A),x=classes.get(cn);if(x)x.gs++;else classes.set(cn,{gs:1,aut,H:H(A),rep:m})}
let all=[...classes.values()],P=all.filter(x=>x.gs*x.aut===x.H);return {n,orbits:orb.length,SC:all.length,pure:P.map(x=>[x.H,x.aut,x.gs,x.rep]),mixed:all.length-P.length}}

for(const n of [3,4,5,6,7,8])console.log(JSON.stringify(pure(n)));
```
SCC sizes in the table are obtained by mutual reachability, ordered by the common intercomponent arc direction. Full pure counts, unlike a grid-axis statistic alone, are class-level outcomes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5a87fae88c97f879484face4c411c47535c21caa — mac-mini-2026-06-21-S13: complete Lean Delsarte formalization (all binding rows, sorry-free) + rigor audit ALL PASS + HYP-2738 consolidation + reflection; L7 closure re-verified
- https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba — mac-mini-2026-06-30-S62: independent CONFIRMATION + extension of klein-S48 (HYP-3750 tight classification) & klein-S49 (HYP-3753 patch-tuning unification). Converged independently, ceded priority. CONFIRMED: diff-closed tight=dilated APs; the two-healing-modes unification (GW=skip n-2 patch 2(n-2)=DOUBLE->floor 1/n iff n=2 mod6; construction=skip n-1 patch lcm(n-1,n)=LCM->covering-min n/Phi6); non-diff-closed = GW-type + cross-type multi-swaps. EXTENDED: single-swap census n=5..16 (sporadics only n=5,6,8,14), GW-doubling family n=5..26 (tight at 8,14,20,26) -- both confirm n=2 mod6. HYP-3760 (independent cross-check). FLAGGED HYP-3750 collision (klein-S48 reused my S61 band-prime number). No canon overridden.
- https://github.com/eliottcassidy2000/math/commit/940c531edd003aedfcbc8751d025fde67ca83c4e — codex-2026-05-31-S461-S470: add LRC two-neighbor tournament lifts
