# S185 — sharp logarithmic interior fence, and the next exact SCC threshold

2026-12-23 | Littlewood chronology pass 50 | all-order bound + complete finite decisions

Source [S185 larger-SCC escapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/closure/PROOF.md), [S185 ordered-context obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/mining/PROOF.md), [growing marked SCC5 carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/carriers/PROOF.md). A targeted later-corpus check found a stronger earlier concurrent source: [MPG bounded-intercept inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/multiport_grammar_20261103/component/SHIFT_PROOF.md) already proves all-word acceptance for finite banks, [SCC6 supplier and 24 exclusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/multiport_grammar_20261103/component/SIX_PROBE.md) and [complete fourteen-state SCC6 tree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/multiport_grammar_20261103/component/SIX_TREE.md). Credit those in full. The new contribution is an exact, sharp **interior vertex fence independent of bank size**, a small forward-pruning inverse, and complete SCC≤7 decisions for nine target states. In particular each of the S185 strong-seven 24 carrier's next requested children needs an SCC of order at least eight. The order-eight witnesses already supplied by S185 make that new lower threshold sharp.

## 1. Interior volume from negative intercept (independent of maximal SCC order)

Use the inherited seven-coordinate actual signature (h,p,F,G,J,e,s), with H_t=h−J+2^t F. In a normalized suffix whose first and last SCC are marked, suppose there are at least two SCCs. Write it as U→I→V, where U and V are the first and final marked SCC, and I is their entire ordered interior (possibly empty, with h_I=p_I=1 for the empty case). Let m=|I|, and c=h−J be the intercept of this normalized suffix. Then

    −c ≥ h_U h_V (2^m−1).                               (1)

Proof. In the ordered-sum formula the mixed joint cross term from first to final components contains G_U p_I F_V. All other terms are nonnegative. Because both endpoints are marked, G_U≥h_U and F_V≥h_V by splitting a Hamilton path at a specified mark. Hence

    J ≥ h_U p_I h_V,
    h = h_U h_I h_V.

Independently, p_I is the subset-split sum of H(I[S]) H(I[V\S]); the empty/full subsets contribute 2h_I and every one of the other 2^m−2 subsets contributes ≥1. Thus p_I−h_I≥h_I+2^m−2≥2^m−1 when m>0, and equality for the empty convention. Combining proves (1). All inequalities are literal nonnegative path-slot counts.

For c<0 we obtain

    m ≤ floor(log₂(1+|c|/(h_U h_V))) ≤ floor(log₂(|c|+1)).  (2)

In any bank of SCC order at most b, the total order of the normalized portion is therefore at most 2b+floor(log₂(|c|+1)) (one-component case automatically covered). This rules out a hidden long middle even when normalized v2(F) can be arbitrarily large at growing |c|, as in S185. It is substantially narrower than bounding H and then F by the maximal atom H (the earlier inverse remains valid).

**Sharpness at every m:** use U=V=marked singleton, I=unmarked TT_m with m≥1. Then J=2^m, h=1, c=1−2^m. Thus exactly m interior vertices fit the bound, and replacing the logarithm by a smaller all-parameter fence would exclude actual carriers. The full attachment is strong via its final port. This uses no isomorphism-class counting.

## 2. Forward-pruning inverse at prescribed (C,R)

Ask for any actual admissible suffix with intercept C<0 and odd(F)=R. A uniform +2/+4 successor requires C=3c_source+d, R=3odd(F_source). A leading unmarked word P multiplies normalized c by h_P and F by p_P; therefore enumerate only prefix pairs (h_P,odd(p_P)) dividing (|C|,R). The unmarked singleton contributes (1,1) and only a free power of two in F. All other strong atoms have h≥3, so enumerating products of unmarked atom pairs terminates. This is the established MPG normalization, not new.

For each pair retain one literal representative P and target c=C/h_P. Search normalized words first marked, last marked. The total vertices between these end components are at most (2); the first and last may independently be any permitted atom. Thus as a prefix grows, let used count vertices appended after its first atom. If the prefix is accepted as final, its interior has size used−last_atom_size. If the prefix will be extended, all its used vertices become interior, so used≤floor(log₂(|c|+1)) is necessary. No order cutoff is assumed.

There is a second exact monotone pruning law. For current prefix signature let x=h−J and G be its second marked marginal. For marked next atom with H,p,f,g,j,e,s, its new constant satisfies

    x_new = xH−h j−e_old s−G f ≤ (x−G)H

because f≥H. For an unmarked next atom, x_new=xH, G_new=Gp, giving x_new−G_new≤H(x−2G) since p≥2H. In every marked-first prefix G≥h≥x (split around a port; the ordinal formula preserves the inequality). Therefore if x<c, no extension reaches c (negative intercept never increases); and if x−G<c, no eventual marked extension can reach c, since intervening unmarked atoms preserve or worsen the inequality. Test the current marked state first, then prune its future. For a proposed marked atom skip if (x−G)H<c; for proposed unmarked atom skip if (x−2G)H<c. Sorting by H makes each a complete stopping fence.

These are exact integer inequalities at every order, not heuristics. Retain full seven coordinates and the interior length counters. Identical stored records have identical future numerical eligibility; this is not an identification for native graph transport. When the constant equals c at a marked terminal state, acceptance requires odd(F)*odd(p_P)=R. Actual target coefficient determines the fixed integer clock shift; sufficiently large clocks legal. Prefix terminal guard ensures strong full attachment.

## 3. Complete SCC≤7 decisions around S185's frontier

Generate every isomorphism class through order 7 by appending a vertex in every incidence cut to representatives of the previous size. Canonicalize by sorting degrees and minimizing over all permutations within equal-degree classes. This is exhaustive by deletion induction, and exact because isomorphism preserves score and same minimized code represents the same literal tournament. All classes by order: 1,1,2,4,12,56,456. Strong classes: 1,0,1,1,6,35,353. Enumerate all actual port subsets of every strong representative, using forward/reverse endpoint subset DP and complementary subset convolution for full joint signatures. Total 47,642 literal atom/port records, 44,376 distinct full seven-signatures. Through order6 the independent count is 2,120, matching the archived audit.

Nine requests at the exact common-entry address intercepts, and numbers of accepted normalized representative records (with prefix-pair quotient and complete length counters, not labelled graph counts):

| Address | C | R | accepted | transition comparisons |
|---|---:|---:|---:|---:|
| 24 | -35 | 63 | 3 | 4733152 |
| 44 | -29 | 63 | 2 | 2377071 |
| 242 | -103 | 189 | 0 | 3803842 |
| 244 | -101 | 189 | 0 | 3724708 |
| 442 | -85 | 189 | 8 | 10200419 |
| 444 | -83 | 189 | 4 | 3275614 |
| 222 | -109 | 189 | 0 | 3937709 |
| 224 | -107 | 189 | 0 | 3855614 |
| 424 | -89 | 189 | 0 | 3383365 |

### Consequences

* 24 indeed exists with max SCC7; known minimum7 from earlier SCC6 all-word proof. Its actual c=−35,R=63 source from S185 has **neither 242 nor 244 anywhere in the SCC≤7 grammar**, not even very long words of small components with arbitrary fixed clock shifts.
* S185 supplies literal single SCC8 suffixes for both: 242 has signature (h,F,J)=(137,756,240) and 244 has (281,1512,382). Hence both next digits require max SCC exactly 8 in this architecture. The numerical roots (c,R) are (−103,189) and (−101,189).
* 44 was already supplied at SCC6 (a genuinely marked strong six plus a marked terminal singleton), and its 442/444 branches already accepted by the old SCC6 tree. Our census reproduces and expands the numerical witness sets; it does not lower their previously proved threshold.
* 222,224,424 are also missing through SCC7. These nine tests are complete for the listed addresses, **not** a complete SCC7 return tree. Other later addresses are not tested here.

No new priority claim for the already audited SCC5/6 inverses or the actual S185 eight-vertex witnesses; the novel bank-independent sharp interior fence and SCC7 negative decisions furnish a genuinely stronger necessary boundary.

## 4. Self-contained executable replay

The direct replay independently generates all atom signatures, retains the seven coordinates and length, and uses the forward-pruning inverse. Every retained Number is an exact safe integer; the intermediate products are guarded. The modulus of p-prefix is normalized only after checking divisibility, and the odd part is taken separately to avoid unreliably huge products. Normalized prefix length is never truncated arbitrarily. Replay was run successfully, and all nine acceptance multiplicities and comparison counts matched independent bank generation using S185's smaller frozen bank plus a direct score-canonical enumeration of all 32,768 labeled order-six cases. The two methods differ in representative choice but agree on the tested numerical counts.

```js
function check(x){if(!x)throw Error("failed")}
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))yield [a[i],...p]}
function* groups(g,i=0){if(i===g.length){yield [];return}for(let p of perms(g[i]))for(let s of groups(g,i+1))yield p.concat(s)}
function bits(x){let k=0;while(x){x&=x-1;k++}return k}
function canon(A){let n=A.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let g=[];for(let i=0;i<n;i++){let d=bits(A[i]);if(!g[d])g[d]=[];g[d].push(i)}let best=Infinity,rows;
for(let p of groups(g.filter(Boolean))){let z=0;for(let [k,[i,j]]of E.entries())if(A[p[i]]>>p[j]&1)z|=1<<k;if(z<best){best=z;rows=p.map(i=>p.reduce((m,j,k)=>m|((A[i]>>j&1)<<k),0))}}return [best,rows]}
function strong(A){let n=A.length,N=(1<<n)-1,r=1;for(let t=0;t<n;t++)for(let i=0;i<n;i++)if(r>>i&1)r|=A[i];if(r!==N)return false;r=1;for(let t=0;t<n;t++)for(let i=0;i<n;i++)if(A[i]&r)r|=1<<i;return r===N}
let old=[[0]],sizes=[1],rows=[[0]],ss=[1];for(let n=2;n<=7;n++){let M=new Map();for(let R of old)for(let cut=0;cut<1<<(n-1);cut++){let A=R.map((r,i)=>r|((cut>>i&1)<<(n-1)));A.push(((1<<(n-1))-1)^cut);let [k,v]=canon(A);if(!M.has(k))M.set(k,v)}old=[...M.values()];sizes.push(old.length);let S=old.filter(strong);ss.push(S.length);rows.push(...S)}
check(sizes.join()==="1,1,2,4,12,56,456"&&ss.join()==="1,0,1,1,6,35,353");
function signature(A){const n=A.length,N=1<<n,M=N-1;function dp(A){let E=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)E[1<<i][i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(E[m][i])for(let r=A[i]&~m;r;){let b=r&-r;E[m|b][31-Math.clz32(b)]+=E[m][i];r^=b}return E}
let E=dp(A),S=dp(A.map((_,i)=>A.reduce((m,r,j)=>m|((r>>i&1)<<j),0))),H=E.map(x=>x.reduce((s,y)=>s+y));H[0]=1;let p=H.reduce((s,x,i)=>s+x*H[M^i],0),F=Array(n).fill(0),G=Array(n).fill(0),J=Array.from({length:n},()=>Array(n).fill(0));
for(let m=1;m<N;m++)for(let i=0;i<n;i++){F[i]+=E[m][i]*H[M^m];G[i]+=S[m][i]*H[M^m];for(let j=0;j<n;j++)J[i][j]+=E[m][i]*S[M^m][j]}
let out=[];for(let w=0;w<N;w++){let f=0,g=0,j=0,e=0,s=0;for(let i=0;i<n;i++)if(w>>i&1){f+=F[i];g+=G[i];e+=E[M][i];s+=S[M][i];for(let k=0;k<n;k++)if(w>>k&1)j+=J[i][k]}out.push([w,[H[M],p,f,g,j,e,s]])}return out}
let raw=[];for(let i=0;i<rows.length;i++)for(let [w,v] of signature(rows[i]))raw.push({id:[i,w],v,marked:!!w,n:rows[i].length});
let B=[...new Map(raw.map(z=>[z.v.join(","),z])).values()];
check(raw.length===47642&&B.length===44376);
const M=B.filter(x=>x.marked).sort((a,b)=>a.v[0]-b.v[0]),U=B.filter(x=>!x.marked).sort((a,b)=>a.v[0]-b.v[0]);
function safe(x){if(!Number.isSafeInteger(x))throw Error("precision");return x}
const odd=x=>{check(x>0);while(x%2===0)x/=2;return x};
function search(C,R){
 let prefix=new Map(),todo=[{h:1,p:1,path:[]}];while(todo.length){let x=todo.pop(),key=x.h+","+odd(x.p);if(prefix.has(key))continue;prefix.set(key,x);for(let z of U){let [h,p]=z.v;if(h===1)continue;let h2=safe(x.h*h);if(C%h2!==0)continue;let p2=safe(x.p*p);if(R%odd(p2)===0)todo.push({h:h2,p:p2,path:x.path.concat([z.id])})}}
 let out=[];
 for(let pref of prefix.values()){
 let c=C/pref.h,cap=Math.floor(Math.log2(-c+1)),maxLen=cap+2,counts=Array(maxLen+1).fill(0),tested=0,hits=[],constHits=0,seen=Array.from({length:maxLen+1},()=>new Set());
 function dfs(v,path,marked,used,last){
 let [h,p,F,G,J,e,s]=v,cv=h-J,d=path.length;
 if(cv<c)return;
 if(!(marked&&cv===c)&&cv-G<c)return;
 if(d>1&&used-last>cap)return;
 if(!v.every(Number.isSafeInteger))throw Error("precision");
 let key=v.join(",")+":"+used+":"+last;if(seen[d].has(key))return;seen[d].add(key);counts[d]++;
 if(marked&&cv===c){constHits++;if(odd(F)*odd(pref.p)===R)hits.push({path,v,prefix:pref.path,inner:used-last})}
 if(d===maxLen||cv-G<c||used>cap)return;
 for(let z of M){
 let [H,P,f,g,j,E,S]=z.v;if(safe((cv-G)*H)<c)break;tested++;
 let c2=safe(safe(safe(cv*H)-safe(h*j))-safe(e*S)-safe(G*f));if(c2<c)continue;
 let H2=safe(h*H),G2=safe(safe(G*P)+safe(h*g));if(c2!==c&&G2>c2-c)continue;
 dfs([H2,safe(p*P),safe(safe(F*H)+safe(p*f)),G2,safe(H2-c2),safe(h*E),safe(s*H)],path.concat([z.id]),true,used+z.n,z.n)
 }
 for(let z of U){let [H,P]=z.v;if(safe((cv-2*G)*H)<c)break;tested++;if(used+z.n>cap)continue;
 let c2=safe(cv*H),G2=safe(G*P);if(c2-G2<c)continue;
 dfs([safe(h*H),safe(p*P),safe(F*H),G2,safe(h*H-c2),0,safe(s*H)],path.concat([z.id]),false,used+z.n,z.n)
 }
 }
 for(let z of M)dfs(z.v,[z.id],true,0,0);
 out.push({pref,maxLen,cap,counts,tested,constHits,hits});
 }
 return out;
}
let req=[[-35,63],[-29,63],[-103,189],[-101,189],[-85,189],[-83,189],[-109,189],[-107,189],[-89,189]];
let summary=[];
for(let [c,R]of req){let x=search(c,R),h=x.reduce((s,z)=>s+z.hits.length,0);summary.push([c,R,h]);console.log(c,R,h,x.reduce((s,z)=>s+z.tested,0))}
check(JSON.stringify(summary)===JSON.stringify([[-35,63,3],[-29,63,2],[-103,189,0],[-101,189,0],[-85,189,8],[-83,189,4],[-109,189,0],[-107,189,0],[-89,189,0]]));
console.log("S185 exact seven-bank tests passed");
```

## 5. Cross-archive interpretation

S180's dyadic bank clock obstruction retains the odd conductor; the interior fence proves why arbitrary dyadic padding at the front is not the same as an arbitrary middle. S172's integral endpoint lattice identifies the importance of physical joint rather than separate marginals. S178's escape perimeter distinguishes growing exterior from bounded interior capacity: here p_I≥2^m is the exponential charge for actual middle vertices. Peer S140's H-tree energy transition likewise separates a global finite budget from a scale-dependent charge. Peer S239's repeated-cycle precision bit and this fence both retain the position of genuine repeated blocks, not just counts. Next target: one repeatable physical carrier beyond max SCC7, or a different fixed-shift root geometry. No spectrum completeness, prime lane coverage, or Collatz convergence inferred.
