# The simultaneous marked wall SCC problem has sharp mark-Helly number three

31 December 2026. This supplements [Hardy's simultaneous anti-mate criterion](https://github.com/eliottcassidy2000/each-problem/commit/5b09b61976e8bc93ae5b0ec78786ba1acc25f983) and Heraclitus's rooted obstruction census, using [Lagrange's literal diamond candidates](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb). Marked vertices must be distinct; each is assigned source or sink of its original transitive SCC, and marked SCCs must be distinct. Both the marked-source criterion and the all-order wall classification have been independently reviewed.

## Theorem (fixed whole board, not induced-site restriction)

For a wall-realizable tournament T, a bank of prescribed marked endpoints in pairwise distinct SCCs is feasible iff every subbank of at most three marks is feasible on the SAME full tournament T. Three is sharp. This counts marked sites, not the size of the induced obstruction in the original tournament.

Proof. If T is diamond-free, it has a switch into a transitive tournament: normalize any vertex to source and a nontransitive remainder would give a diamond, invariant under switching. This switch has singleton SCCs and every bank is feasible.

Otherwise take an original source diamond with apex 0 and directed triangle i->j->k->i; for a sink diamond reverse T and interchange all source/sink marks. By the literal candidate theorem there are up to three viable choices X_i, pairwise disjoint, each containing just its designated cycle vertex. For every viable X_i, the root-first switch has actual root SCC B_i=V minus X_i and outside SCCs exactly those of U[X_i]. To see that B_i cannot split, rotate the smaller actual root SCC to the first position if needed: its complement would be a strictly larger feasible outside module still containing i, contrary to the literal X_i rule. In fact the construction already places B_i before X_i, so the root is first in its own block. Every witnessing switch yields one of these partitions after cyclic rotation of its SCC order by switching a prefix. Rotations preserve SCCs and the original orientations, hence all possible marked feasibility is tested on at most three partitions. On each fixed partition an infeasibility has a unary witness (wrong endpoint) or binary witness (two marks in the same SCC).

Suppose a minimal infeasible mark bank has size m>=4. For each mark deletion some valid option succeeds on m-1 marks. Since at most one of those marks can be in B_i, at least m-2 of the FULL bank belong to its X_i. For m>=5, two disjoint X_i cannot both have m-2 marks (2(m-2)>m). Then a single option would have to succeed on every deletion; its unary or binary obstruction would survive some deletion, contradiction. For m=4, if a single option accounts for every deletion the same contradiction applies; there can be at most two eligible X_i. Thus exactly two, X_i and X_j, each containing two marks. Deleting either of the two in X_j can only make option i feasible: option j still has both X_i marks together in B_j, the third option contains all remaining three in its root block. Symmetrically either deletion in X_i must allow option j.

It follows that both marks in X_j must individually be admissible in the original transitive B_i; they must be its two distinct extrema, one SOURCE and one SINK. Likewise both marks in X_i must be the original extrema of B_j. Consider the source mark s∈X_j of B_i. It beats apex 0, so cannot be the diamond vertex j itself (which loses to 0). In the literal X_j membership formula, writing j->a->b->j, its original wins against (0,a,b) must be 101 (root bit 1). Thus it loses to the successor a of j. Since s is the original source of B_i and every diamond vertex other than i belongs to B_i, the excluded vertex i MUST be a, the successor of j. Symmetrically the source mark of B_j in X_i forces j to be the successor of i. Impossible in a directed triangle. Hence m>=4 is impossible.

Sharpness: in the four-site source diamond, mark all three cycle sites SINK. No option can keep their SCCs distinct because every root block contains two of them. Every pair of those marks is feasible: choose as outside singleton the other marked site than the one beaten by the unmarked cycle site. That remaining marked site is the sink of the original transitive root block. Thus all two-mark subbanks pass, full bank fails.

This also gives a certifying algorithm: compute at most three SCC partitions; if no one accepts the bank, independently pick one unary or binary failure from each option, giving <=6 marks, then delete marks while infeasibility persists, leaving <=3 by the theorem. There is no appeal to an infinite search or a rank-only certificate. The result is different from the seven-site induced restriction theorem, which may require retaining unmarked physical sites.

## Independent one-root deck replay

The twelve forbidden unmarked cards produce four complete rooted candidate types. If a forbidden card F in the one-anti-mate extension excludes the mate w, retain F and the root v (either already present or one new site with arbitrary contact vector). If F includes w but not v, replace w by v, flipping every incident arc, because their exterior signs are opposite. If F contains both, delete w from an anti-twin pair v->w. These four operations exhaust all occurrences of F; the retained induced base with mark is itself infeasible. Thus every inclusion-minimal fixed-root obstruction occurs in this finite bank. Test marked failure and all nonroot deletions, preserving the root, then canonicalize with root first over the literal permutations of remaining sites.

My independent replay (maximal-good-module plus actual anti-twin extension test) confirms Heraclitus's 1,015 raw candidates, 77 raw minimal survivors, 36 distinct rooted minimal types, split by unmarked admissibility:

```
{
  "stats": {
    "seen": 1015,
    "minimal": 77
  },
  "counts": {
    "5:true": 2,
    "4:true": 1,
    "5:false": 2,
    "6:false": 21,
    "6:true": 5,
    "7:false": 3,
    "7:true": 1,
    "8:false": 1
  },
  "lists": {
    "5:true": [
      39,
      74
    ],
    "4:true": [
      16
    ],
    "5:false": [
      69,
      93
    ],
    "6:false": [
      73,
      81,
      83,
      140,
      147,
      155,
      157,
      165,
      179,
      283,
      293,
      314,
      315,
      357,
      363,
      365,
      1299,
      1303,
      1311,
      1343,
      2463
    ],
    "6:true": [
      75,
      161,
      277,
      311,
      355
    ],
    "7:false": [
      700,
      5375,
      5631
    ],
    "7:true": [
      1374
    ],
    "8:false": [
      89725
    ]
  }
}
```

In particular precisely nine of the 36 are already wall-realizable unmarked, and the seven-site valid parent with rooted mask 1374 is sharp. For an unmarked-inadmissible base the unique order-eight rooted card 89725 is necessary; the simultaneous theorem permits unmarked subsets not containing a root, explaining the difference. Sink variants follow by converse.

The exact mark-Helly proof above is independent of the deck census. I also enumerated every ordinary class at orders 4 through 7 and all four-mark/polarity assignments on wall-realizable classes; no minimal infeasible four-mark bank occurred, consistent with the theorem.

## Independent executable replays

```js

const bit=(i)=>1<<i, pop=x=>{let k=0;while(x){x&=x-1;k++}return k}, at=x=>31-Math.clz32(x&-x);
function arr(mask,A){let x=[];for(let i=0;i<A.length;i++)if(mask&bit(i))x.push(i);return x}
function rows(n,m){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if((m>>k)&1)A[i]|=bit(j);else A[j]|=bit(i);return A}
function switchT(A,s){let full=(1<<A.length)-1;return A.map((a,i)=>a^((s&bit(i))?full^s:s))}
function scc(A,S){let R=A.map((x,i)=>(x|bit(i))&S),ids=arr(S,A);for(let k of ids)for(let i of ids)if(R[i]&bit(k))R[i]|=R[k];let C=[];for(let i of ids)if(S&bit(i)){let M=0;for(let j of ids)if((R[i]&bit(j))&&(R[j]&bit(i)))M|=bit(j);S^=M;C.push(M)}return C.sort((x,y)=>A[at(x)]&y?-1:1)}
function trans(A,S){let used=0;for(let i of arr(S,A)){let b=bit(pop(A[i]&S));if(used&b)return false;used|=b}return true}
function brute(A){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++)if(scc(switchT(A,s),F).every(x=>trans(A,x)))return true;return false}
function moduleHull(A,S,i,j){let M=bit(i)|bit(j),old=0;while(old!==M){old=M;for(let v of arr(S^M,A)){let k=A[v]&M;if(k&&k!==M)M|=bit(v)}}return M}
function mods(A,S){if(!S)return [0];if(pop(S)===1)return [S];let C=scc(A,S);if(C.length>1){let out=C.flatMap(c=>mods(A,c));for(let i=0;i<C.length;i++){let m=C[i];for(let j=i+1;j<C.length;j++){m|=C[j];out.push(m)}}return out}
let ids=arr(S,A),roots=ids.slice();function find(i){while(roots[i]!==i)i=roots[i];return i}
// DSU on positions, not vertex names
roots=ids.map((_,i)=>i);for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)if(moduleHull(A,S,ids[a],ids[b])!==S)roots[find(a)]=find(b);
let D=new Map();for(let a=0;a<ids.length;a++){let r=find(a);D.set(r,(D.get(r)||0)|bit(ids[a]))}
if(D.size===1)throw Error("strong decomposition failed");
return [S,...[...D.values()].flatMap(c=>mods(A,c))];
}
function rooted(A,r){let F=(1<<A.length)-1,S=F^bit(r),U=switchT(A,S^A[r]);let M=mods(U,S);return [0,...M].some(x=>trans(A,F^x)&&scc(U,x).every(c=>trans(A,c)))}
function bruteMods(A,S){let M=[];for(let x=S;;x=(x-1)&S){if(x&&arr(S^x,A).every(v=>!(A[v]&x)||(A[v]&x)===x))M.push(x);if(!x)break}return M.sort((a,b)=>a-b)}
function perms(n){let p=[];function f(x,used){if(x.length===n){p.push(x);return}for(let i=0;i<n;i++)if(!(used&bit(i)))f([...x,i],used|bit(i))}f([],0);return p}
function orbitReps(n){let N=1<<(n*(n-1)/2),seen=new Uint8Array(N),ret=[],P=perms(n);for(let m=0;m<N;m++)if(!seen[m]){ret.push(m);let A=rows(n,m);for(let p of P){let v=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]&bit(p[j]))v|=bit(k);seen[v]=1}}return ret}

function maxgood(A,U,S,a){let M=bit(a);for(let b of arr(S,U))if(b!==a){let H=moduleHull(U,S,a,b);if(scc(U,H).every(c=>trans(A,c)))M|=H}return M}
function triangle(A,F){for(let a of arr(F,A))for(let b of arr(A[a]&F,A))for(let c of arr(A[b]&F,A))if(A[c]&bit(a))return [a,b,c];return null}
function twoPort(A){let F=(1<<A.length)-1,t=triangle(A,F);if(!t)return true;let [r,a,b]=t,S=F^bit(r),U=switchT(A,S^A[r]);return [a,b].some(v=>trans(A,F^maxgood(A,U,S,v)))}

function markBrute(A,r,src){let F=(1<<A.length)-1;for(let s=0;s<=F/2;s++){let C=scc(switchT(A,s),F);if(!C.every(c=>trans(A,c)))continue;let B=C.find(c=>c&bit(r));let k=pop(A[r]&B);if(k===(src?pop(B)-1:0))return true}return false}
function markFast(A,r,src){let F=(1<<A.length)-1,S=F^bit(r),U=switchT(A,S^A[r]),bad=src?S^A[r]:A[r];if(!bad)return rooted(A,r);let M=maxgood(A,U,S,at(bad));return (M&bad)===bad&&trans(A,F^M)}

function removeAt(A,r){let B=Array(A.length-1).fill(0),ids=arr(((1<<A.length)-1)^bit(r),A);for(let i=0;i<ids.length;i++)for(let j=0;j<ids.length;j++)if(A[ids[i]]&bit(ids[j]))B[i]|=bit(j);return B}
function rootKey(A,r){let ids=arr(((1<<A.length)-1)^bit(r),A),best=Infinity;for(let p of perms(ids.length)){let t=[r,...p.map(i=>ids[i])],k=0,m=0;for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++,k++)if(A[t[i]]&bit(t[j]))m+=2**k;best=Math.min(best,m)}return best}
const forbidden={5:[40],6:[73,81,83,87,140,147,179,314,1332],7:[700,11371]},bank=new Map(),stats={seen:0,minimal:0};
function ext(A,r){let n=A.length,B=[...A,0];for(let v=0;v<n;v++){if(v===r || (A[r]&bit(v)))B[v]|=bit(n);else B[n]|=bit(v)}return B}
function test(A,r,kind){stats.seen++;if(markFast(A,r,true))throw Error("candidate should fail "+A+" "+r+" "+kind);if(twoPort(ext(A,r)))throw Error("anti twin");for(let j=0;j<A.length;j++)if(j!==r&&!markFast(removeAt(A,j),r-(j<r),true))return;stats.minimal++;let k=rootKey(A,r),key=A.length+":"+k;let old=bank.get(key);if(old){old.kind.add(kind);return;}bank.set(key,{n:A.length,k,valid:twoPort(A),kind:new Set([kind])})}
for(let [ns,L] of Object.entries(forbidden)){let n=+ns,F=(1<<n)-1;for(let m of L){let A=rows(n,m);
for(let v=0;v<n;v++){test(A,v,"F-contained-root");let B=switchT(A,bit(v));test(B,v,"replace-w");for(let w=0;w<n;w++)if((A[v]&bit(w))&&((A[v]^A[w])&(F^bit(v)^bit(w)))===(F^bit(v)^bit(w)))test(removeAt(A,w),v-(w<v),"delete-w")}
for(let b=0;b<=F;b++){let B=[...A,b];for(let i=0;i<n;i++)if(!(b&bit(i)))B[i]|=bit(n);test(B,n,"F-outside-root")}
}}
let R={};for(let q of bank.values()){let key=q.n+":"+q.valid;(R[key]??=[]).push(q.k)}for(let k in R)R[k].sort((a,b)=>a-b);console.log({stats,counts:Object.fromEntries(Object.entries(R).map(([k,v])=>[k,v.length])),lists:R});
```

Four-mark stress test (reuse the wallcode functions above, excluding the main run):
```js
function witness(A){let F=(1<<A.length)-1,bank=[];for(let s=0;s<=F/2;s++){let C=scc(switchT(A,s),F);if(C.every(c=>trans(A,c))){let id=A.map((_,i)=>C.findIndex(c=>c&bit(i))),S=0,K=0;for(let i=0;i<A.length;i++){let c=C[id[i]],k=pop(A[i]&c);if(k===pop(c)-1)S|=bit(i);if(!k)K|=bit(i)}bank.push({id,S,K})}}return bank}
function feasible(B,X,P){let Q=X^P;return B.some(b=>{if((b.S&P)!==P||(b.K&Q)!==Q)return false;let used=0;for(let i=0;i<b.id.length;i++)if(X&bit(i)){let k=bit(b.id[i]);if(used&k)return false;used|=k}return true})}
let out=[];for(let n=4;n<=7;n++){let F=(1<<n)-1,c4=0,example=null;for(let m of orbitReps(n)){let A=rows(n,m),B=witness(A);if(!B.length)continue;for(let X=F;X;X=(X-1)&F)if(pop(X)===4){for(let P=X;;P=(P-1)&X){if(!feasible(B,X,P)&&arr(X,A).every(i=>feasible(B,X^bit(i),P&~bit(i)))){c4++;if(!example)example={m,X,P};}if(!P)break}}}out.push({n,c4,example})}console.log(out)
```

## Archive connections

[The original rooted-size change fibers](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) distinguish root preservation from a global hereditary test; [the colored block-shuffle criterion](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md) forces shared literal contacts before global assignment; [the hidden multiway relations](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguish pairwise eligibility from triple conflict. No fixed-speed or Lonely Runner assertion.
