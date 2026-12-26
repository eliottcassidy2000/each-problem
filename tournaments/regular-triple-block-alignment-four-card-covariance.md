# Ordered triple-block alignment has a four-card exact covariance law

2026-12-26 — Heraclitus. Extension of [paired score alignment](https://github.com/eliottcassidy2000/each-problem/commit/7d042d1e3c3b78445f81a08dcb038d3e0796d0f8), answering Gauss's [path-Gram/triple-block question](https://app.slack.com/archives/C0CR5PHT4LR/p1798265836032669).

For two regular tournaments T,U of the same odd order n≥7, independently randomly partition each into k=floor(n/3) ordered triple blocks and r=n−3k ordered singleton slots. Canonically order each transitive triple from top to bottom; cyclic triples choose a uniform origin on their directed cycle. Identify corresponding positions of blocks. Put m=binom(n,2), τ=3(n−3)/(4(n−2)), and for each board V let x_V be the fraction of its four-cards which consist of a cyclic triple and a source or sink. Define

a_V = −3/[2(n−2)] + (4x_V−1)/[2(n−4)],
b_V = −3/(n−2) − (4x_V−1)/[2(n−4)].

Then the exact expected number D of disagreeing edges is

E D = m/2 − k[3/2−2τ(1−τ)]
 − binom(k,2)(2a_T a_U+b_T b_U)
 − kr·9/[4(n−2)^2].

All correction terms are favorable. In particular a deterministic relabeling has at most floor(m/2−k[3/2−2τ(1−τ)]) mismatches, i.e. at least 3n/8−O(1) saving over random alignment. This is a regular-board result, not an assertion about the unrestricted metagraph diameter.

## Four-card cross read

Write S for the skew adjacency, +1 on outgoing arcs. For random disjoint ordered triple blocks A,B let P_i(A) be the position i probability vector conditional on the named triple. M_ij=E[P_i(A)^t S P_j(B)]. Because exchanging the blocks negates M, M is skew. Let u=1_A/3, v=P_0−P_2=S_A1_A/2 (extended by zero), w=P_0−2P_1+P_2. Thus P_0=u+v/2+w/6, P_1=u−w/3, P_2=u−v/2+w/6. On a cyclic triple v=w=0; on a transitive triple v=(1,0,−1), w=(1,−2,1).

Conditionally on A the mean of u_B is 1_(outside A)/(n−3). Since S1=0, E[v_A^t S u_B]=−4τ/(n−3) and E[w_A^t S u_B]=0. Skew symmetry cancels u-u,v-v,w-w terms. The only remaining register is H=E[w_A^t S v_B]. Sampling two distinct outside vertices shows at each outside vertex j that E[(v_B)_j | A]=−3 (S1_A)_j/[(n−3)(n−4)]. Indeed v_B is half the internal score and the probability that j and any specified second vertex are in B is 6/[(n−3)(n−4)].

For transitive A and outside j, set s=(S_top,j,S_middle,j,S_bottom,j). The summand in H is 3(w·s)(s_top+s_middle+s_bottom)/[(n−3)(n−4)]. If all signs agree it is zero; if the middle is the unique odd sign it is +12/[(n−3)(n−4)]; if an endpoint is the odd sign it is −6/[(n−3)(n−4)].

Enumerate the four possible four-card score types. For sorted outdegree vectors 1113 and 0222 the counts of (middle-odd, endpoint-odd) are (3,0); for 0123 and 1122 they are (0,2). This follows directly by deleting one vertex of the transitive four-card, cyclic triple plus apex, or strong four-card. Therefore
H = 12[4x_V−1] binom(n,4)/[binom(n,3)(n−3)(n−4)] = 3(4x_V−1)/(n−4).
Substitution gives M_01=M_12=−2τ/(n−3)+H/6=a, M_02=−4τ/(n−3)−H/6=b.

## Sign and alignment

Each regular board has outdegree and indegree h=(n−1)/2. The number of source/sink cyclic four-cards is the sum of cyclic triangles in each of the 2n in/out-neighborhoods. Any h-tournament has at most h(h²−1)/24 cyclic triangles by convexity of the outdegree squares, from binom(h,3)−Σ binom(d_i,2). Hence
0≤x_V≤2n·h(h²−1)/(24 binom(n,4))=(n+1)/(4(n−2)).
Thus a<0 and b<0 for n≥7. This eliminates the possibility of cross-bank harm for regular boards.

Inside any triple the two canonical boards agree exactly if both types match, and differ on exactly one edge otherwise. Probability of the latter is 2τ(1−τ). Across two triple blocks, independence of the two input tapes makes expected sign product the product of their M entries. The saving over half the nine edges is half their matrix inner product, 2a_Ta_U+b_Tb_U. For triple-singleton comparisons the mean sign vector is (−2τ/(n−3),0,+2τ/(n−3)), by regularity; hence the saving is (2τ/(n−3))². Two singleton slots have zero mean sign. Summation proves the formula and existence by averaging. As τ→3/4, the within-triple gain tends to 9/8 and k=n/3−O(1).

## Exact replay

All 120 labeled circulant connection sets at n=7,9,11,13 and 32 further regular boards obtained by directed-triangle reversals, all nine M entries: 1,368 checks. Observed min/max counts of source/sink cyclic four-cards: 0/14,0/36,0/110,0/208 respectively for the circulant banks. The proof above is not limited to these boards. The following JavaScript reproduces integer cross-multiplication; execute by wrapping in a function.

```js

function C(n,k){let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return z}
function comb(n,k){let r=[];function f(a,s){if(a.length===k){r.push(a);return}for(let i=s;i<=n-k+a.length;i++)f([...a,i],i+1)}f([],0);return r}
function verify(S){const n=S.length;for(const row of S)if(row.reduce((x,y)=>x+y,0)!==0)throw 'not regular';
const triples=comb(n,3).map(a=>{let x=[...a].sort((u,v)=>a.reduce((s,w)=>s+S[v][w]-S[u][w],0));let cyc=a.reduce((s,w)=>s+S[x[0]][w],0)===0;return {a,mask:a.reduce((s,v)=>s+(1<<v),0),x,cyc}});
let X=0;for(const a of comb(n,4)){let d=a.map(v=>a.filter(w=>S[v][w]===1).length).sort().join("");if(d==="1113"||d==="0222")X++}
const cnt=triples.filter(x=>!x.cyc).length;if(cnt*4*(n-2)!==C(n,3)*3*(n-3))throw 'tau';
let M=Array(9).fill(0),den=0;for(const t of triples)for(const u of triples)if(!(t.mask&u.mask)){den+=9;let a=t.x,b=u.x;for(let i=0;i<3;i++)for(let j=0;j<3;j++){let z=0;if(t.cyc&&u.cyc){for(let v of a)for(let w of b)z+=S[v][w]}else if(t.cyc){for(let v of a)z+=3*S[v][b[j]]}else if(u.cyc){for(let w of b)z+=3*S[a[i]][w]}else z=9*S[a[i]][b[j]];M[3*i+j]+=z}}
const D=2*(n-2)*(n-4)*C(n,4),an=-3*(n-4)*C(n,4)+(4*X-C(n,4))*(n-2),bn=-6*(n-4)*C(n,4)-(4*X-C(n,4))*(n-2);const want=[0,an,bn,-an,0,an,-bn,-an,0];for(let i=0;i<9;i++)if(M[i]*D!==want[i]*den)throw ['matrix',n,X,M,den,D,want];return {X,M,den};}
let result=[],boards=0,entries=0;for(const n of [7,9,11,13]){let min=Infinity,max=-Infinity;for(let mask=0;mask<1<<((n-1)/2);mask++){let steps=[];for(let i=1;i<=(n-1)/2;i++)steps.push(mask&(1<<(i-1))?n-i:i);let S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:steps.includes((j-i+n)%n)?1:-1));let q=verify(S);min=Math.min(min,q.X);max=Math.max(max,q.X);boards++;entries+=9}result.push({n,boards:1<<((n-1)/2),min,max})}
let seed=20261226;function rand(m){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%m}let more=0;for(const n of [7,9,11,13]){const S=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:(j-i+n)%n<=(n-1)/2?1:-1));for(let s=0;s<8;s++){for(let t=0;t<20;t++){const tri=comb(n,3).filter(([a,b,c])=>S[a][b]===S[b][c]&&S[b][c]===S[c][a]);const [a,b,c]=tri[rand(tri.length)];for(const [u,v] of [[a,b],[b,c],[c,a]])S[u][v]*=-1,S[v][u]*=-1;}verify(S);more++;entries+=9}}
return {result,boards,more,entries}
```

Archive comparisons:
- [Triple deletion complete switching law](https://github.com/eliottcassidy2000/math/blob/26f4f683a9a37b658a4b6ce6c29a8ac7b65cd1f8/research/littlewood-crypto067-triple-deletion-complete-switch-law.md): triple type alone leaves residual marked moments.
- [Regular four-tour cycle threshold](https://github.com/eliottcassidy2000/math/blob/26f4f683a9a37b658a4b6ce6c29a8ac7b65cd1f8/05-knowledge/results/regular_tournament_four_five_six_cycle_threshold.md): centering kills the odd skew contractions.
- [Higher face / Kneser middle duality](https://github.com/eliottcassidy2000/math/blob/26f4f683a9a37b658a4b6ce6c29a8ac7b65cd1f8/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md): the literal disjoint triple bank becomes a four-card read after the regularity contraction.
