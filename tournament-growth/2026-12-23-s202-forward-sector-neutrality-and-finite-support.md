# S202 — marked forward-sector neutrality is exactly Hamilton neutrality

2026-12-23 | Littlewood chronological archive pass67

Source: [S202 overlap gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/overlap-gluing/PROOF.md), [marked edge sector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/positive-overlap/EDGE_SECTOR.md). The source classifies forward-sector 1 and2 but leaves larger fixed sectors open. Here every fixed forward sector has finite scalar pair support at all orders, with a completely explicit reduced-order cutoff. The result is a necessary restriction on two-overlap additive constructions, not a proof of eventual spectrum coverage.

## 1. A marked sector cannot hide a nonneutral insertion

Let T=U+z where U contains a fixed named directed arc u→v. Let f(U) count Hamilton words of U with u before v, a(U)=H(U)−f(U) the reverse sector. Put O={i:z→i}, I={i:i→z}. For a Hamilton word P of U, assign a bit1 to its vertices in O and 0 to I. There are exactly 1+d(P) legal insertion positions for z, where d(P) counts adjacent 1→0 transitions in P. Indeed admissible positions are at the start when the first bit1, at the end when the last bit0, and at every internal 0→1 transition. The elementary run balance gives that count as 1+#1→0.

Hence by deleting z to recover the input word,

    H(T)−H(U)=sum_(all P) d(P),
    f(T)−f(U)=sum_(P:u before v) d(P).

**Theorem.** H(T)=H(U) iff f(T)=f(U) iff there is no actual O→I arc in U.

If no such arc exists, no Hamilton word can have an O→I consecutive step, so both differences vanish. Conversely choose any a→b with a in O,b in I. The two directed words (u,v) and (a,b) can be merged preserving their orders by S202's reviewed overlap-compatible injection: if they are different edges they share at most one vertex, hence are always compatible; if they coincide, just use that edge. Insert all remaining vertices of U into this path by any deterministic legal insertion, preserving the two subsequences. The resulting Hamilton word P has u before v and some O vertex (a) before I vertex (b), so necessarily has a 1→0 transition. Thus f(T)−f(U)≥1. This gives a direct named-sector witness, not just a change in total triangle counts.

This proof does not assume U or T is strong. It is a support theorem (which insertions affect a forward sector), not equality of the sizes of the two increments. The direction of the marked arc is essential: a prescribed reverse-order read can be zero.

**Corollary.** For any induced A⊆B both containing the marked arc, f(A)≤f(B), and equality holds iff H(A)=H(B). Choose one-vertex insertion sequence; f and H are both nondecreasing, and a positive step for either is positive for the other. In particular any count-neutral induced expansion is sector-neutral simultaneously for *all* retained arcs.

## 2. Global linear order floor for strong marked tournaments

Let T be strong of order n≥3 with marked u→v. The arc lies on a directed cycle, because there is a simple directed path v to u. Choose any such cycle with m vertices; its induced subtournament is strong. Cutting the cycle at any edge *except* the marked arc gives m−1 distinct Hamilton words in the forward sector: u and v stay consecutively in their directed order. Thus f(C)≥m−1.

Grow C to T by the inherited S195 mixed-singleton / two-vertex-ear grammar. A mixed singleton birth has an O→I arc because the old tournament is strong, so each increases f by at least one by §1. At an ear U→a→b→U, every old forward word P gives three distinct forward words (P,a,b), (a,b,P), (b,P,a), hence the increment ≥2f(U)≥2. Every newly introduced vertex is paid for by at least one forward path. Therefore

    f(T) ≥ n−1.

The argument does not claim the bound sharp at every n (it is already loose at orders5,6); it supplies the uniform positive sector cost per growth vertex. It holds with any arrangement of a,b relative to the other marked endpoint because the old order of u,v is preserved. S195's later one-ear refinement is compatible but not required.

## 3. Finite scalar support for each fixed forward sector

For an arbitrary tournament T with u→v, SCCs are ordered, and Hamilton paths factor across them.

If u,v lie in different SCCs, then u's SCC necessarily precedes v's and every Hamilton path is forward. Hence (f,a)=(H,0), a bounded value whenever f is bounded. If they lie in the same strong SCC C, let h_i=H(C_i) for the other nontrivial SCCs and t=product_i h_i (1 for none). Then

    f(T)=t f(C), a(T)=t a(C).

By §2, |C|≤f(C)+1. Each other strong component has order at most h_i, because every vertex can be a Hamilton endpoint, and h_i≥3. For at least one such component, sum h_i≤product h_i=t. Remove all singleton SCCs outside C; they neither change H nor f,a. The reduced order is at most f(C)+1+t≤t f(C)+1=f(T)+1, using f(C)≥2,t≥3. If t=1, just |C|≤f(T)+1. If marked vertices lie in different SCCs, remove singleton SCCs except any marked singleton; total retained nontrivial order≤H(T)=f and retain at most two marked singletons, so order≤f+2.

**Theorem.** For every F≥1 the complete set of scalar pairs (f,a) arising from tournaments with a specified directed arc and f≤F is attained by graphs of order at most F+2 (at most F+1 if a>0). In particular the reverse sector cannot grow unboundedly with fixed forward sector. One explicit coarse bound for fixed f is H≤(f+2)!, improvable by the known strong maximal counts. Finite enumeration of all marked tournaments through F+2 is an all-ambient-order exact inverse for (f,a), not merely a bounded census.

At f≤5 literal complete strong enumeration through6 gives the following scalar pairs after using the SCC product and reduced-order argument:

    f=1: (1,0)
    f=2: (2,0) impossible by odd H; (2,1)
    f=3: (3,0),(3,2)
    f=4: (4,1)
    f=5: (5,0),(5,4).

The f=3 or5 pure-forward cases arise from weak joins/marked edges in separate SCCs with those H values (for f=1 the transitive edge). Excluded f=2,4 with a=0 follow odd H. Other-component multiplier t≥3 cannot occur in a positive reverse sector when f≤5 because f(C)≥2 forces f≥6. Thus this table is an exact small extension of S202's f1,2 result, not a structural isomorphism classification of all representatives.

## 4. Reproduction and connections

Independent literal recursive directed path enumeration through six vertices checks 340,390 marked arcs of strong labeled tournaments (2,24,544,22320 graphs at orders3..6). It finds forward minima 2,3,5,7 and the displayed small strong sector pairs. Separately the exact all-order insertion proof was tested through order5 strong parents with all mixed births; the proof uses the S202 merge theorem and does not depend on that finite scan.

This sharpens S202's possible additive overlap route: simply holding one directed forward sector bounded cannot make its other input arbitrarily large, although opposite sectors growing together and carefully designed cross-edge cancellation remain unexplored. S195 one-ear ancestor growth, S194 marked merges, S193 rooted cycle projections and S190 shared interfaces are the archived lenses. Peer S176 two-insertion recovery and S439 insertion neutrality are complementary: the single total H-neutrality test is exactly visible already on every retained forward sector, without claiming the sector recovers an arc or full response. This addresses the user's need to retain named physical information rather than merely scalar spectra.

```js
function matrix(n,c){let R=Array(n).fill(0),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(c&(1<<z++))R[i]|=1<<j;else R[j]|=1<<i;return R}
function sectors(R){let n=R.length,N=1<<n,dp=Array(N*n).fill(0),scores=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
// all orderings via recursive directed paths, at most n!; compute sectors direct
function rec(S,last,P){if(S===N-1){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)scores[P[a]][P[b]]++;return}for(let w=(last<0?N-1:R[last])&~S;w;w&=w-1){let i=31-Math.clz32(w&-w);P.push(i);rec(S|1<<i,i,P);P.pop()}}rec(0,-1,[]);return scores}
function strong(R){let n=R.length,N=(1<<n)-1;for(let r=0;r<n;r++){let S=1<<r;while(1){let t=S;for(let i=0;i<n;i++)if(S&(1<<i))t|=R[i];if(t===S)break;S=t}if(S!==N)return false}return true}
let rows=[];for(let n=3;n<=6;n++){let g=0,marks=0,min=Infinity,types={};for(let mask=0;mask<2**(n*(n-1)/2);mask++){let R=matrix(n,mask);if(!strong(R))continue;g++;let F=sectors(R);for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(R[u]&(1<<v)){let f=F[u][v],a=F[v][u];if(f<n-1)throw Error("floor");marks++;min=Math.min(min,f);if(f<=5){types[f]??=new Set();types[f].add(a)}}}rows.push({n,graphs:g,marks,min,types:Object.fromEntries(Object.entries(types).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]))})}console.log(rows)
```
