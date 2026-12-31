# S461: pair-handoff majority is always transitive, with exact signed count

**PROVED** for all positive integer speeds, labelled endpoints, and threshold 1/N (N≥2). This closes the sample observation in the [S461 two-neighbor handoff reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-tournament-two-neighbor-lift-s461.md) and [HYP-1921](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1921-lrc-two-neighbor-handoff-tournament.md), using the source's [actual owner-label count convention](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_tournament_two_neighbor_s461.py). Source codex:2026-05-31:S461.

For owner a and protector b, denote by P(a,b) the number of **labelled** endpoints (Nm+ε)/(Na), 0≤m<a, ε=±1, strictly protected by b. Coincident values in different owner/sign labels are counted with multiplicity. Write g=gcd(a,b), A=a/g, B=b/g.

## Exact pair count and tournament orientation

    P(a,b)=2g[ floor((A−1−B)/N)+floor((A−1+B)/N)+1 ].

Indeed b times the named endpoint has numerator B(Nm+ε) modulo NA after reduction by g. As m runs over a=gA residues, these values cover precisely the residue class εB mod N in Z/(NA), each g times: multiplication by B is a permutation modulo A. Strict protection selects the signed residues r with |r|<A. For a fixed sign the count is thus g times the number of integers in [−A+1,A−1] congruent to εB mod N. A signed interval of that length cannot duplicate residues modulo NA, including N=2. The two signs give equal counts by negation. Taking floors gives the formula.

Subtract the reversed count, noting the common sum A+B cancels:

    P(a,b)−P(b,a) = 2g[ floor((A−B−1)/N)−floor((B−A−1)/N) ].

For a>b let d=A−B. Writing d=Nq+r, 0≤r<N, this is exactly

    2g [2q + 1[r≠0]] > 0.

Thus any distinct speeds have strictly ordered majority by numerical size: the compressed majority tournament of the S461 source is **always the transitive descending-speed tournament**, not merely often transitive. It cannot detect any LRC obstruction, regardless of the number of speeds. Its signed difference is completely arithmetic and needs no nearest-neighbor enumeration. The symmetric total is also exact:

    P(a,b)+P(b,a)=2g[2 floor((A+B−1)/N)+1[(A−B) not divisible by N]].

The latter follows since the floors on opposite d sum to −2 when d is a multiple of N, else −1.

## Directed support graph and contiguous SCCs

For a>b, the owner a always has an arc to protector b since both m=0 sign endpoints are strictly protected. The reverse direction (from smaller b to larger a) exists exactly when the distance from A to N Z is strictly below B. This is the signed residue interval criterion with swapped arguments. Consequently every directed handoff graph has all descending arcs, plus exactly these arithmetic ascending arcs; its SCCs are **contiguous intervals in sorted speed order**. To see contiguity, if smaller v_i and larger v_k belong to one SCC, every intermediate v_j lies between descending arcs v_k→v_j→v_i and hence in the same SCC.

Strong connectivity is equivalent to at least one ascending arc crossing every prefix cut of the sorted ascending speed list: without one the lower shore cannot reach the upper; if SCCs are nontrivial their condensation has a contiguous cut without one. This is the actual named-cut analogy proposed in S461/S430, but it is strictly weaker than protecting every owner endpoint. Even unprotected boundary witnesses can coexist with a single SCC, as seen in S461's seven-ladder and S380 examples. The missing data are the exact row distribution of each P(a,b), not its scalar count or direction.

## Exact finite replay

109,740 ordered distinct-speed cases for N=2..32 and 1≤a,b≤60. Compare literal all labelled endpoints and both signs to the floor formula and difference. 93,984 positive directed arc incidences.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0,arcs=0;
for(let N=2;N<=32;N++)
for(let a=1;a<=60;a++)for(let b=1;b<=60;b++)if(a!==b){
 let g=gcd(a,b),A=a/g,B=b/g,count=0;
 for(let m=0;m<a;m++)for(let e of [-1,1]){
  let z=((b*(N*m+e))%(N*a)+N*a)%(N*a);
  if(Math.min(z,N*a-z)<a)count++;
 }
 let pred=2*g*(Math.floor((A-1-B)/N)+Math.floor((A-1+B)/N)+1);
 if(count!==pred)throw Error("count");
 let rev=2*g*(Math.floor((B-1-A)/N)+Math.floor((B-1+A)/N)+1);
 let D=A-B,k=Math.floor(Math.abs(D)/N),r=Math.abs(D)%N;
 if(count-rev!==2*g*Math.sign(D)*(2*k+(r>0?1:0)))throw Error("difference");
 checks++;if(count)arcs++;
}
console.log({checks,arcs});
```

Three complementary archive mechanisms: [S410 composite unit cut](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) keeps exact residue layers, [S452 minimal sign register](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158) retains individual paired distances, and [S430 arbitrary endpoint-incidence submatrix](https://github.com/eliottcassidy2000/each-problem/commit/1cedd2b4cfaa01dba00eb47103120043a7b0e23e) demonstrates why arbitrary row patterns are more general than scalar majority. Nemenyi's [joint-label Markov lumping obstruction](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075) gives an exact peer analogue of the insufficiency of majority projections. No full LRC or Chan–Pak theorem follows.
