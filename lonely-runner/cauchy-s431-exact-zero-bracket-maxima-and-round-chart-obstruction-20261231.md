# S431: the exact two-sided zero bracket and what the round tournament loses

**PROVED** for positive integer speeds and literal circular positions. Source codex:2026-05-31:S431: [neighbor-tournament lift reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-neighbor-tournament-lift-s431.md) and [actual computational chart](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_neighbor_tournament_lift_s431.py). This upgrades the proposed zero-bracket criterion from analogy to an exact finite decoder, and supplies a counterexample to the unmarked orientation-based threshold test. It is not a proof of Lonely Runner.

## Complete candidate theorem (marked two-nearest bracket)

Let positive integer speeds v_1,...,v_k (normalize signs for the scalar problem) and f(t)=min_i ||v_i t||. If 0<f(t)<1/2, call an active speed one attaining f(t); positive/negative side means its phase is f(t) or 1−f(t), respectively.

A time with 0<f(t)<1/2 is a local maximum iff it has active speeds on **both** sides. Every such maximum is strict. Proof: each active distance has positive slope v on the right side of zero and negative slope −v on the left. At the given time all nonactive functions have positive slack; for sufficiently small perturbations their inequalities remain strict. If all active slopes have one sign, moving in that direction raises the minimum. If there are opposite active slopes, one active function strictly decreases in either direction. This proves necessity and sufficiency, including ties.

Thus the global maximum is among the times

    t=j/(v_i+v_l), 0≤j<v_i+v_l, i<l,
    or a common antipodal time.

For pair a,b, at such a rational time the two phases are opposites. Discard r=aj mod(a+b)=0 or (a+b)/2. The pair gives an actual strict local maximum exactly when every other speed has distance at least min(r,a+b−r)/(a+b). This is a closed rational comparison, retaining the named nearest threats. The number of nondegenerate candidates contributed by a,b before deduplication is

    a+b−g(1+[ (a+b)/g even ]), g=gcd(a,b).

This counts the zero residue and possible half residue, each attained g times. Every nonzero global max below half is obtained in this way. The common antipodal case occurs iff all v_i/g_0 are odd, where g_0=gcd_i(v_i); its times are (2j+1)/(2g_0). Indeed 2v_i t odd integer for all i forces 2g_0 t odd by Bézout, and conversely the displayed condition suffices. The k=1 case simply has this antipodal maximum.

This turns the two-nearest bracket into an exact finite candidate bank. It does not suffice to count brackets or their shapes: all others still have to pass the physical residue test.

## Exact SCC dichotomy of the half-distance chart

For distinct circular sites, join i→j when j is strictly within its clockwise half-circle; omit antipodal ties. The graph is strong iff the largest consecutive circular gap is <1/2. In that case every clockwise neighboring arc is present and the circular cycle spans all vertices. Otherwise the points lie in a closed semicircle, which can be linearly ordered; every present arc goes forward there, hence the graph is acyclic. With coincident sites the same criterion applies after quotient by collisions; duplicates of a strongly connected nontrivial quotient have directed paths through the other quotient vertices. These are purely angular statements.

## Fixed chart, variable actual clearance, even at local maxima

Fix n≥5 sites including stationary zero. For any rational h∈(0,1/4) choose rational ε>0 small enough that 2h+(n−3)ε<1/2 and put the moving positions at

    −h, h, h+ε, ..., h+(n−3)ε modulo one.

They are distinct, all contained in an arc of length <1/2, and their labeled half-distance tournament is exactly the same transitive order, from −h through zero to the positive sites. Use a common denominator Q for the phases, take their positive integer residue numerators as speeds, and set t=1/Q. All speeds are distinct; the nearest threats at ±h are active on opposite sides, so this is a strict local maximum of f. But h can be chosen below or above 1/n within the same labeled tournament chart. Letting ε shrink makes the pairwise minimum arbitrarily small without changing that local clearance. Dividing the speed set by its gcd and multiplying t accordingly makes the example primitive without changing phases or maximality.

For an equally sharp strong-chart example, fix integer c>n and M>2c, and choose moving positive residues M−c, M+c, M−c+i for 1≤i≤n−3 at time 1/(2M). The circular half-distance orientation is a fixed labeled strong tournament: 0→a→b→0 for the two bracket endpoints, and every intermediate positive site is on a directed cycle with zero and M+c; the moving sites lie in an arc shorter than a semicircle, ordered increasingly. The local clearance is (M−c)/(2M)→1/2 as M→∞ while the minimum pairwise gap is 1/(2M)→0 (n≥4). Thus the strongest possible near-maximal root clearance need not imply any positive normalized pairwise-separation bound, even when the full round orientation and SCC count are kept. The bracket necessity persists but its quantitative arithmetic is indispensable.

## Exact replay

For all 385 distinct speed supports of sizes 1..4 from [1,10], enumerate the independent piecewise-linear arrangement breakpoints: single distances' cusps and pairwise equalities from sum/difference denominators. Compare each positive local peak by exact neighboring midpoint values against the two-sided criterion. 22,135 candidate checks, 5,512 local maxima.

```js
let sets=0,checks=0,peaks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function test(S){
 let den=new Set(S.map(v=>2*v));
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
  den.add(S[i]+S[j]);den.add(S[j]-S[i]);
 }
 let P=new Map;
 for(let d of den)for(let k=0;k<d;k++){let g=gcd(k,d);P.set(k/g+"/"+d/g,[k/g,d/g])}
 let A=[...P.values()].sort((x,y)=>x[0]*y[1]-x[1]*y[0]);
 const val=(a,b)=>Math.min(...S.map(v=>{let z=v*a%b;return Math.min(z,b-z)}));
 for(let i=1;i<A.length;i++){
  let [a,b]=A[i],[p,q]=A[i-1],[r,s]=A[i+1]??[1,1],h=val(a,b);
  let l=val(a*q+p*b,2*b*q),rr=val(a*s+r*b,2*b*s);
  let peak=h*2*q>l&&h*2*s>rr;
  let active=S.map(v=>v*a%b).filter(z=>Math.min(z,b-z)===h);
  let pred=h>0&&(2*h===b||(active.some(z=>2*z<b)&&active.some(z=>2*z>b)));
  if(peak!==pred)throw Error("bracket");
  checks++;if(peak)peaks++;
 }
 sets++;
}
function rec(S,n){if(S.length)test(S);if(S.length===4)return;for(let j=n;j<=10;j++)rec([...S,j],j+1)}
rec([],1);console.log({sets,checks,peaks});
```

Three lenses: [S430 single-owner incidence universality](https://github.com/eliottcassidy2000/each-problem/commit/1cedd2b4cfaa01dba00eb47103120043a7b0e23e) warns that incidence alone may lose the arithmetic; [S421 Farey gap frontier](https://github.com/eliottcassidy2000/each-problem/commit/a3229ac2b00f239e6ed3cfe0b9baa07a6c52c057) keeps actual endpoint denominators; [S420 exact lift phases](https://github.com/eliottcassidy2000/each-problem/commit/d41f125f41bda27715428c0fa058c38e4c200a2f) retains the marked physical interval. Littlewood's [strict circular tournament least-clock chart](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075) is not assumed here; the actual score-lumping failure in that linked proof gives a parallel loss of named incidence. The next target is a bound on all other residual phases when the exact bracket numerator and denominator are fixed.
