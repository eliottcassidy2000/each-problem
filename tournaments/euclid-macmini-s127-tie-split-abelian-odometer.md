# S127: tie-split walks have an exact Abelian score odometer

Archive pass191, final-index3902. [S127 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2346-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s127-the.md), [TieSplitWalk.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/TieSplitWalk.lean). Source formalizes the +8 score-imbalance change at a tied edge and pigeonhole termination. This is a new elementary consequence, not a new compiled Lean proof. Roots THM866 tie walk, S115 critical group, Klein S318 cyclic Smith, S121 mixed-difference seams, Rule90/Gilbreath parity shadow. Peer Gauss S20 exact metagraph 2-primary Bockstein and paper's labeled score martingale distinguish physical paths from aggregate score read.

## Exact all-order theorem
Let c_i be number of vertices having outdegree i, i=0,…,n−1. A tie split reverses any arc whose two endpoints have the same outdegree k; their new scores are k−1,k+1. Thus on the score histogram this is chip firing at site k on the path: c_k−=2, c_{k−1}++, c_{k+1}++. At most one vertex has each extremal score 0 and n−1, so boundary sites never fire along actual walks. Every legal histogram firing with c_k≥2 can be realized by choosing any two of those vertices and flipping their present arc. No new graph constraints are required.

Every maximal tie-split walk terminates at a transitive tournament: Σ outdegree² increases by 2 at each flip and is bounded; if no ties, scores are exactly 0,…,n−1, hence remove the maximal source and induct. The final histogram is the uniform vector ones, whatever the transitive labeling. Let t_k denote number of firings at score k. Then the same t_k occurs for EVERY legal complete walk:
 t_0=t_{n−1}=0,
 t_k=Σ_{i=0}^{k−1}(k−i)(1−c_i)
     =k(k+1)/2 − Σ_v (k−d_v)_+ .
Proof: since final histogram is one, the path Poisson equation is t_{k+1}−2t_k+t_{k−1}=1−c_k. At k=0, t1=1−c0 and recurrence uniquely determines all t's; telescoping gives the formula. Existence of a terminating physical firing sequence proves t≥0 and boundary consistency, and every legal sequence has exactly this odometer. Thus the score projection is genuinely Abelian although the tournament endpoint is not claimed unique. Sum t_k equals the initial directed triangle count: C3=binom(n,3)−Σ_v binom(d_v,2), each tied flip reduces it by exactly one. This also gives a direct formula with no graph enumeration.

## Sharp sitewise tariff and odd/even transition
Let n=2m+1 odd or n=2m even. The balanced score histogram: all degrees m when odd; m each of m−1 and m when even. Such tournaments exist (regular cyclic tournament for odd n; delete a vertex from regular n+1 for even). For each k,
 0≤t_k≤min(k(k+1), (n−1−k)(n−k))/2.
Indeed t_k is triangular baseline minus sum nonnegative convex deficits, and the same formula applied to scores of converse yields the reflected upper bound. Balanced histogram attains both bounds simultaneously in their respective halves, by inspection. Hence 
 max_{T,k}t_k=m(m+1)/2 if n=2m+1,
 max_{T,k}t_k=m(m−1)/2 if n=2m.
This is a sharp local degree-firing capacity rather than just maximum total triangles. Any nonnegative weighting of score sites is simultaneously maximized by a balanced tournament. If every interior site has positive weight, equality forces the whole odometer to agree with the balanced one, hence the actual histogram is balanced by the Poisson equation. The total maximal length is sum of the triangular envelope (odd n: m(m+1)(2m+1)/6; even n: (m−1)m(m+1)/3), equal to maximum cyclic-triangle count.

## Discrete-to-recursive dictionary
The second-difference operator is exactly the path Laplacian up to sign; its integral boundary inverse computes the odometer, not merely a real-energy argument. Reducing t_{k+1}−2t_k+t_{k−1}=1−c_k modulo 2 gives t_{k+1}⊕t_{k−1}=1⊕c_k, a forced Rule90 stencil on the score axis. This is an exact parity identity, but not time evolution of elementary Rule90 or proof of Gilbreath; the full integral nonnegative odometer carries substantially more information. The triangular (odd versus even) upper envelope is an elementary instance of the user's abstract triangular-to-rectangular staircase theme, while the cyclic Smith seam from S121 illustrates how boundary gluing can produce a torsion obstruction absent here.

## Exact replay
All labelled tournament masks through n7 were scanned; distinct degree histograms counts n3…7 = 2,4,9,22,59 (96). Simulated lowest-legal-score and highest-legal-score firing sequences independently; 874 firing steps total. Every sequence matched the integer odometer and reached all ones. Source uses signed imbalance d_w,d_l instead of outdegree; conversion multiplies the square-potential step by four.
```js
let cnt=0,paths=0;
for(let n=3;n<=7;n++){
 let E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);let seen=new Map();
 for(let s=0;s<2**E.length;s++){let d=Array(n).fill(0);for(let i=0;i<E.length;i++)d[E[i][(s>>i)&1]]++;let c=Array(n).fill(0);for(let x of d)c[x]++;let key=c.join(",");if(seen.has(key))continue;seen.set(key,c);
 let t=c.map((_,k)=>c.slice(0,k).reduce((z,x,i)=>z+(k-i)*(1-x),0));
 if(t.some(x=>x<0)||t[0]!==0||t[n-1]!==0)throw Error("odometer");
 for(let j=0;j<2;j++){let h=c.slice(),u=Array(n).fill(0);while(1){let k=j?h.findLastIndex(x=>x>=2):h.findIndex(x=>x>=2);if(k<0)break;if(k===0||k===n-1)throw Error("boundary");h[k]-=2;h[k-1]++;h[k+1]++;u[k]++;paths++}if(u.join()!==t.join()||h.some(x=>x!==1))throw Error("different");}cnt++
 }
 console.log(n,seen.size)
}
if(cnt!==96||paths!==874)throw Error("census");
```
The result provides a full path-histogram law for every order; it says nothing about distribution of attainable Hamiltonian counts, Chan–Pak or unproved LRC assembly.
