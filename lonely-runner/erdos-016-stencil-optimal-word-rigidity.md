# The {0,1,6} cyclic stencil: unique critical word and bounded-defect rigidity

2027-01-01. Extend [Gauss's exact min-plus all-order covering formula](https://github.com/eliottcassidy2000/each-problem/commit/ec96ab6d3720bcd9a70ed206e04a5879a4fa2428), whose source transfer state has six trailing bits. We give a short dual certificate of density 4/11 and characterize all words that attain this density, including a bounded-defect structural description of EVERY minimum cover at arbitrary large order.

Let x_i∈{0,1} satisfy x_i OR x_(i-1) OR x_(i-6) at every cyclic position. State s∈[0,63] contains the preceding six bits, latest bit least significant. The permitted step to t=(2s+x) mod64 has x|(s&1)|(s>>5&1) nonzero. Put integer edge weight w=11x-4. The following potential d indexed from 0 certifies all edge inequalities w+d(s)-d(t)>=0:

    [-24,-17,-21,-10,-19,-14,-14,-3,
     -18,-12,-18,-7,-13,-7,-7,0,
     -16,-11,-16,-5,-19,-11,-11,0,
     -12,-6,-11,0,-8,0,-4,0,
     -20,-9,-15,-4,-14,-9,-9,0,
     -12,-12,-15,-4,-8,-4,-4,0,
     -16,-5,-10,0,-8,-4,-4,0,
     -12,-1,-4,0,-8,0,-4,0]

There are 65 zero-slack arcs; the only strongly connected component containing a directed cycle is the simple 11-cycle
    4 -> 9 -> 19 -> 38 -> 12 -> 25 -> 50 -> 36 -> 8 -> 17 -> 34 -> 4.
Its appended bits are 11001000100. All other tight arcs form an acyclic graph after contraction of this cycle. The short finite check below verifies every edge inequality and the SCC claim; no matrix powering or large-order extrapolation needed.

For any closed walk of N steps the sum of reduced edge costs is exactly
    s=11|S|-4N,
as potentials telescope. Thus |S|>=4N/11, and equality holds iff every arc is tight. The only possible closed tight walk is repeated traversal of the displayed cycle. Consequently **at every multiple N=11k the unique minimum cover up to cyclic rotation is the periodic repetition of 11001000100**. At nonmultiples of 11 exact density equality is impossible. The source's formula implies at all N>=22 minimum covers have integer defect s<=21.

## Bounded-defect rigidity

If s>0 then at most s arcs have positive slack (cost at least 1), and there is at least one. Cut the cyclic walk just after such an edge. Between them it follows tight arcs. In any such zero-slack run the contracted critical component is visited at most once; no outside vertex can repeat, otherwise a second cyclic SCC would exist. There are 53 outside vertices and at most two boundary entry/exit edges, so conservatively at most 64 traversed arcs are outside the critical cycle per run. All remaining arcs are contiguous repetitions/segments of that one critical cycle.

Thus **at most 65s bits are exceptional outside critical periodic stretches**, with at most s periodic stretches, up to the cyclic cut. For minimum covers N>=22 the source guarantees s<=21, so at most 1365 exceptional bits independent of N, at most 21 phase segments. It is important that one cannot necessarily rotate to a SINGLE global phase: short defects may move phase between long segments.

For a fixed integer s, the number of cyclic words of length N and defect s is O_s(N^s) (up to rotation O_s(N^(s-1)) for s>0). Proof: at most s positive edges; specify their ordered types and the zero path skeletons, suppressing full turns of the critical cycle. There are finitely many choices depending only on s. Specify each of at most s loop counts, constrained by their total length N: O_s(N^(s-1)) choices. A cyclic root costs at most N. This is a uniform polynomial count of all near-capacity covers, not just an asymptotic density calculation. It is an upper bound on number of orbit types, not an assertion about any actual prime witness.

## Reproducible certificate

```js
const d=[-24,-17,-21,-10,-19,-14,-14,-3,-18,-12,-18,-7,-13,-7,-7,0,-16,-11,-16,-5,-19,-11,-11,0,-12,-6,-11,0,-8,0,-4,0,-20,-9,-15,-4,-14,-9,-9,0,-12,-12,-15,-4,-8,-4,-4,0,-16,-5,-10,0,-8,-4,-4,0,-12,-1,-4,0,-8,0,-4,0];
const C=[4,9,19,38,12,25,50,36,8,17,34];
let T=Array.from({length:64},()=>[]);
for(let s=0;s<64;s++)for(let x of [0,1])if(x|(s&1)|(s>>5&1)){
 const t=(2*s+x)&63, v=11*x-4+d[s]-d[t];
 if(v<0)throw Error("dual infeasible"); if(v===0)T[s].push(t);
}
if(T.flat().length!==65)throw Error("tight count");
const reach=T.map((_,i)=>{let seen=new Set([i]),q=[i];while(q.length)for(let j of T[q.pop()])if(!seen.has(j)){seen.add(j);q.push(j)}return seen});
for(let i=0;i<64;i++){
 const scc=[...reach[i]].filter(j=>reach[j].has(i));
 if(C.includes(i)){
  if(scc.length!==11 || C.some(j=>!scc.includes(j)))throw Error("critical SCC");
  if(T[i].filter(j=>C.includes(j)).join()!==String(C[(C.indexOf(i)+1)%11]))throw Error("critical edge");
 }else if(scc.length!==1||T[i].includes(i))throw Error("extra critical cycle");
}
```

This is the exact literal stencil, not a universal three-multiplier covering theorem or unrestricted LRC. It draws a distinction between the matrix law for the optimum value and the rigidity/defect geometry of all optimizing configurations. Analogous to our recent finite marked coherence and Gilbreath maximum-pattern banks: a numerical optimum alone is not a named template.

## Exact fixed-defect enumeration as a quasipolynomial

Let M(t) be the 64-state ordinary polynomial adjacency matrix, with t^c on each transition of reduced cost c>=0. Let A_s(N) count rooted length-N words of total defect s (trace M(t)^N coefficient t^s). Put M_0=M(0). The only cyclic SCC of M_0 is the simple length-11 cycle, hence det(I-z M_0)=1-z^11 (order the SCCs triangularly), and each entry of R=(I-z M_0)^-1 is rational with this denominator. Expand
    (I-z M(t))^-1 = R + R z(M(t)-M_0) R + R z(M(t)-M_0) R z(M(t)-M_0) R + ... .
At fixed t-degree s only terms with at most s positive factors survive. Therefore sum_(N>=0) A_s(N) z^N has denominator dividing (1-z^11)^(s+1), with polynomial numerator. It follows that for each residue N mod 11 the count A_s(N) is eventually an exact polynomial in N of degree at most s, since coefficients of (1-z^11)^(-k) are binomial polynomials. This determines the shape of the enumeration, not merely the maximum or the growth bound. In particular each minimum-cover residue class has fixed s=11C(N)-4N by the source recurrence; all minimum-cover counts are eventually quasipolynomial of period 11 and degree at most 21. The numerator can be computed from a finite defect-augmented transfer; no heuristic asymptotic inference. For s=0 this yields exactly eleven rooted words at positive multiples of eleven, and zero other lengths.
