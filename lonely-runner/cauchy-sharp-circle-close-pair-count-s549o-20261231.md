# Sharp number of close pairs on the circle, with distinctness and the grid exception (S549o)

Source [oracle:2026-06-01:S549o](https://github.com/eliottcassidy2000/math/commit/f8e5b03e962e83b7d3535d0acd1fc4b65c90f6d9), actual near_pair Lean diff: among n+1 reals two have fractional parts differing by <1/n. The source reports a clean axiom print and full build; we read the statement and proof change, but do not claim a new Lean run. There is a sharp all-cardinality circular refinement.

## Theorem

For N distinct points of R/Z, let F_q(N) be the minimum possible number of unordered pairs at circular distance strictly less than 1/q, where q>=2 is integer. Define T_k(N) as the number of within-class pairs in the balanced partition of N labels into k classes (empties allowed): if N=ak+r, 0<=r<k, then T_k(N)=k binom(a,2)+ra. Then

    q=2: F_2(N)=binom(N,2)-floor(N/2).
    q>=3: F_q(N)=T_(q-1)(N), except F_q(q)=0.

At N=q the unique zero-pair configuration up to rotation is a regular q-gon. At N=q+1 at least TWO close pairs are forced, not just one, and two are attainable. For N<q the formula gives zero as expected.

## Proof

Form the graph G whose edges are the close pairs. Every independent set has size <=q: cyclically consecutive gaps of an independent set are all >=1/q, so their sum is at least size/q. An independent q-set is necessarily a translated regular q-gon.

Partition into q-1 narrow distinct clusters around a regular (q-1)-gon. For q>=3 the center spacing exceeds 1/q, and cluster widths can be chosen sufficiently small that all within-cluster pairs and no cross-cluster pairs are close. Balanced cluster sizes realize T_(q-1)(N). Conversely if a configuration has independence number <=q-1, Turan's theorem applied to the complement gives at least T_(q-1)(N) close pairs.

If it contains an independent q-set, each remaining distinct point is close to EXACTLY TWO of the grid vertices: it lies in a unique open grid interval, and the endpoints of that interval, but no other vertices, lie at distance <1/q. Thus the minimum in this class equals 2(N-q)+F_q(N-q), attained by rotating a minimizing remaining configuration to avoid the finitely many grid vertices. For N>=q we obtain the sharp recurrence

    F_q(N)=min(T_(q-1)(N), 2(N-q)+F_q(N-q)).

For N<q the minimum is 0. At N=q the grid gives 0 rather than T_(q-1)(q)=1. For q>=3 and N>=q+1 define
D(N)=2(N-q)+T_(q-1)(N-q)-T_(q-1)(N).
Then D(q+1)=0, and
D(N+1)-D(N)=2+floor((N-q)/(q-1))-floor(N/(q-1))>=0.
Also D(2q)=q-2>=1, since T_(q-1)(2q)=q+3. Inductively the recurrence therefore gives the stated formula even when the subproblem N-q=q has the one-unit exception. For q=2 the only non-close pairs are antipodal pairs, and for distinct points there are at most floor(N/2) disjoint such pairs, achieved by choosing that many distinct antipodal pairs. This proves the theorem in every order.

The literal close-pair graph can be dense even when the half-turn orientation has no ties. E.g. points 0,1/10,3/10 have a close pair at threshold 1/3 but none of their differences is 0 or 1/2, so ordinary half-turn comparison gives a tournament. The archived interpretation of near_pair as forcing a half-turn tie needs a separate definition with an explicit near-distance tolerance.

## Exact recurrence replay

```js
function T(k,N){let a=Math.floor(N/k),r=N%k;return k*a*(a-1)/2+r*a}
for(let q=3;q<=100;q++){
 let f=[];
 for(let n=0;n<=1000;n++){
   f[n]=n<q?0:Math.min(T(q-1,n),2*(n-q)+f[n-q]);
   if(f[n]!== (n===q?0:T(q-1,n)))throw Error("formula");
 }
}
```
98,098 integer comparisons; the construction and Turan bound are the proof rather than sampling.

## Connections and limitations

Three archive lenses: [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's [named triangle-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) distinguishes a count from the physical overlap graph; likewise the q-grid exception depends on a marked independent set, not just the raw close-pair total. This is an unrestricted static circle-point theorem, not a lonely-runner orbit-existence result. The pair can omit the observer.
