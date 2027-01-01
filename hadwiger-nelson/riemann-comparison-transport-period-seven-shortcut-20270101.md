# Hadwiger–Nelson comparison transport: exact phase period, and one degree-three shortcut

## Actual source and scope

Eliott supplied a 248-page PDF, *The chromatic number of the Euclidean plane is seven* (OpenAI, SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75, Slack file F0D12PL2C4F). Read pp. 1–8, 9–10, §36.3 Lemma 36.4 (p.196), and §41.3–4, including equation (37) and Lemma 41.3. The paper's introductory ideal tiling rule (1) transports a binary comparison between same-color regions across two contacts having the same pair of labels. The actual Edge–Face Rule admits a marked exception for opposite spokes of a wheel. The discrete Stokes equation then precisely charges nonzero squares, and the winding test detects a nonzero period modulo four.

Here we abstract the equality transport on a three-color directed contact graph. This is a new finite graph theorem, not an assumption that arbitrary tournaments supply the actual geometric contact graph or that the entire HN computer proof has been independently replayed. It complements Euler and Nemenyi's marked icosahedral ramification analysis in the same seminar.

## Exact phase classifier

Let D be a finite strongly connected digraph, with a coloring c into Z/3 such that every edge u→u' satisfies c(u')=c(u)+1. Let B(u,v) in {0,1} be defined on same-color ordered pairs, symmetric and reflexive. Impose the defect-free matching-contact rule:
    B(u,v)=B(u',v') whenever u→u', v→v' and c(u)=c(v).
A comparison is thus a bit on the synchronous direct product, restricted to equal colors.

Let d=gcd(lengths of all directed closed walks in D), necessarily divisible by 3. There is a cyclic class map phi:V→Z/d, unique up to translation, with phi(u')=phi(u)+1 on arcs; c agrees with phi mod 3 up to translation. Indeed choose paths from a base vertex; any two path lengths to one vertex differ by a multiple of d after closing them using the same return. The synchronous product consists of exactly d/3 strongly connected components indexed by the difference phi(v)−phi(u) in 3Z/d.

Proof of completeness: if pairs (u,v),(x,y) have the same difference, the lengths of u→x and v→y paths lie in the same congruence class mod d. All sufficiently large lengths in that class occur for each pair of endpoints. To see the latter, at any chosen vertex the closed walk lengths have gcd d (transport a closed walk at another vertex using fixed paths out and back, and subtract the unchanged round-trip length). Finitely many of those lengths already have gcd d; their nonnegative integer combinations contain every sufficiently large multiple of d. One proof is to divide by d, pick a positive generator a, choose a nonnegative combination for each residue mod a using the finite cyclic group, then add multiples of a. Append such closed walks to a fixed u→x path at x. Choose a common sufficiently large length. Synchronous transport gives a product path from (u,v) to (x,y), and the reverse direction follows identically.

Therefore B must be exactly an arbitrary even bit function f on Z/(d/3), with f(0)=1:
    B(u,v)=f((phi(v)−phi(u))/3).
Conversely every such f satisfies every matching-contact equation. There are precisely 2^floor(d/6) choices. In particular an independently imposed same-color far pair is forbidden exactly if the vertices have the same cyclic class. In the d=3 regime every comparison is near; there is no way to repair a mandated far comparison without at least one failed matched-contact equation.

This performs the analogue of a finite observer reconstruction: the actual synchronous phase relation, not the scalar number of colors, controls whether the discrete comparison transport can propagate to every pair.

## A literal 2→3 transition that eliminates the entire hidden phase register

Take a directed ring on n=3m vertices, labeled by i mod3. Its underlying contact graph has maximum degree two. It has d=3m and 2^floor(m/2) defect-free symmetric reflexive comparison patterns (one independent bit per nonzero offset up to reversal).

Add a single arc 0→1+3h, 1≤h<m. It follows the same cyclic color transition and creates a second directed cycle of length n−3h. Every closed walk is assembled from the two returns to 0, so d'=gcd(n,n−3h)=3 gcd(m,h). The underlying graph now has maximum degree three. The number of possible comparison patterns drops to
    2^floor(gcd(m,h)/2).
The exact ratio is 2^(floor(m/2)−floor(gcd(m,h)/2)). When h is coprime to m, one additional arc forces the whole same-color comparison register to be one.

For the odd-cycle construction choose h=2: a jump by seven sites preserves oddness of the new cycle when m is odd; gcd(m,2)=1 and the phase register is entirely forced. For even m≥4 the same jump retains exactly one binary phase bit, since d'=6. There is a real odd/even distinction in the equal-length return classes, not numerological matching of 3 and 7. This is a selected digraph of a tournament (the specified arcs may be completed arbitrarily); one must restrict the comparisons to these contact edges, and arbitrary completion may introduce more forcing equations.

## Exact cost of retaining the original ring's comparison

Suppose B is retained defect-free on the original directed ring. Write f(k)=B(0,3k), an even bit function on Z/m with f(0)=1. Compare the new chord 0→1+3h with every original arc starting at 3k. The endpoint comparison is f(k−h), so the **exact** number of violated such ordered comparisons is
    C_h(f)=sum_{k mod m} |f(k)−f(k−h)|.
This is a cyclic cut tariff, on gcd(m,h) disjoint residue orbits. It is even in each orbit. If h is coprime to m, any far comparison causes at least two violations; equality occurs for f=1 at 0 and 0 elsewhere. If gcd(m,h)>1, choosing f constant on each residue orbit with f symmetric permits far classes without cost. This is exact for the one marked chord tested against original arcs; counting the reversed ordered square as a separate equation doubles the tariff. It is not a bound on all possible repairs which may violate the original ring equations.

A general arbitrary contact graph with mandated near/far pairs has an additional exact relaxed min-cut formulation: form the equal-color synchronous product, identify reversed pair states if B is symmetric, impose every diagonal and near mark as a source terminal, every far mark as sink terminal. Count each required equality with its multiplicity as an undirected capacitated edge. The minimum number of failed equalities is exactly the minimum terminal cut (the cut's two sides are the bits). Physical HN configurations have extra geometric constraints, so a cut in this abstract relaxation need not be geometrically realizable.

## Three archive lenses

* [Rooted odd-cycle tree port budget](https://github.com/eliottcassidy2000/each-problem/commit/4278a805d172bc9670a70e179bc2ea853d6b75b1): same degree-two to degree-three distinction, but the phase forcing now comes from synchronization instead of port capacity.
* [Cyclic norm defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): scalar orbit projection can miss integral classes; here the mark is a phase difference rather than a norm.
* [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): transport must keep the named boundary and the congruence-class return times.

## Replay (JS)

780 chord placements (m=2..40), 1,950,780 same-color pair states, and 71,688 symmetric mask tariffs (m=3..21) checked with the following independent direct reachability computation.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let m=2;m<=40;m++)for(let h=1;h<m;h++){
 let n=3*m,j=1+3*h,d=gcd(n,3*h),rows=Array.from({length:n},(_,i)=>[(i+1)%n]);rows[0].push(j);
 let seen=new Uint8Array(n*n),reps=[];
 const comp=(u,v)=>((v-u)%d+d)%d;
 for(let u=0;u<n;u++)for(let v=0;v<n;v++)if((u-v)%3===0&&!seen[u*n+v]){
  let q=[u*n+v];seen[q[0]]=1;
  for(let k=0;k<q.length;k++){let a=Math.floor(q[k]/n),b=q[k]%n;if(comp(a,b)!==comp(u,v))throw Error("phase");
   for(let x of rows[a])for(let y of rows[b])if(!seen[x*n+y]){seen[x*n+y]=1;q.push(x*n+y)}
  }reps.push(q.length);
 }
 if(reps.length!==gcd(m,h)||reps.some(x=>x!==n*n/(3*gcd(m,h))))throw Error("classes");
}
for(let m=3;m<=21;m++)for(let h=1;h<m;h++)for(let mask=0;mask<1<<Math.floor(m/2);mask++){
 let f=k=>{k=(k%m+m)%m;if(k===0)return 1;return mask>>(Math.min(k,m-k)-1)&1};
 let c=0;for(let k=0;k<m;k++)c+=f(k)!==f(k-h);
 if(c%2)throw Error("parity");
 if(gcd(m,h)===1&&mask!==(1<<Math.floor(m/2))-1&&c<2)throw Error("cut");
}
```
