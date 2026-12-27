# Two-edge modular AP blocks improve the three-lane entropy bound

This extends the [modular matching lane entropy product](https://github.com/eliottcassidy2000/each-problem/commit/d309400e5782f417272140ee0e3016c11ef56e25), not the separate two-parent hybrid. Uniform assignments of three lanes on a fixed named support are counted; this is not a claim about extension entropy of actual extremizers.

Let M be odd, S⊂Z/M have size s, R=r_3(3M), and p be the fraction of assignments of one lane in {0,1,2} to every residue in S that are AP-free on the physical interval [0,3M). Then

    p <= (179/243)^((s-floor(R/2))_+/5).

In particular if s>=12R/13, the loss exceeds 0.04042 bits per named site, compared to 0.03534 from the single-triple matching.

## Proof

As in the linked theorem, a modular-AP-free T⊂S yields an actual AP-free product T+M{0,1}, so its size is at most floor(R/2). Indeed reduction modulo odd M of a nontrivial physical AP is either an AP on three distinct residues or all residues coincide. In the latter case two chosen distinct lanes cannot contain a three-term AP. Write alpha=floor(R/2).

Build the simple hypergraph of distinct unordered modular AP triples of S, remembering one arbitrary eligible center per triple. Greedily choose two distinct intersecting hyperedges and remove their union, recording a block. Repeat until the residual hypergraph is a matching (including isolated vertices). The chosen blocks have 4 or 5 vertices and are pairwise disjoint; they are also disjoint from all e remaining hyperedges. Let b4,b5 count the two block sizes. Remove every selected block and one vertex of each remaining hyperedge. The leftover, by construction, is modular-AP-free. Hence
    4b4+5b5+e >= s-alpha.

Each pair block has two named lane equations of form x+z-2y=c in independent ternary coordinates, with c in {-1,0,1}. Ignore any modular restrictions on the pair of c values: the following stronger universal local minima suffice. Over four sites the union of the two bad events contains at least 20 of 81 lane strings. Over five sites it contains at least 64 of 243. The exact finite proof is the replay below; each of the possible ordered roles of the second triple and all nine carry pairs are checked. This intentionally includes impossible modular placements, which can only weaken the lower bound.

An isolated matched triple excludes at least 4/27. Independence of all these named disjoint blocks gives
    p <= (61/81)^b4 (179/243)^b5 (23/27)^e.
The rational comparisons (61/81)^5 <= (179/243)^4 and (23/27)^5 <= 179/243 now give the claim using the bound on 4b4+5b5+e. If s<=alpha, the trivial p<=1 applies. At s>=12R/13, s-alpha>=11s/24, giving p<= (179/243)^(11s/120). These are finite exact rational constants; the bits/site decimals are just evaluations of the logarithms.

This proof does not require the selected triples in different blocks to have no additional modular APs between them: additional restrictions only reduce the probability. The residue support stays named throughout. Distinct center roles on one unordered triple do not count as intersecting distinct hyperedges; choose one, rather than charging its vertices twice.

## Exact replay for local blocks

```js
function perm(a){
  if(!a.length)return [[]];
  return a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x,...p]));
}
let checks=0;
for(const v of [4,5]){
  let best=Infinity;
  for(const t of perm(Array.from({length:v},(_,i)=>i)).map(p=>p.slice(0,3))){
    if(new Set([0,1,2,...t]).size!==v)continue;
    for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
      let n=0;
      for(let m=0;m<3**v;m++){
        let a=Array.from({length:v},(_,i)=>Math.floor(m/3**i)%3);
        if(a[0]+a[2]-2*a[1]===b || a[t[0]]+a[t[2]]-2*a[t[1]]===c)n++;
        checks++;
      }
      best=Math.min(best,n);
    }
  }
  if(best!==(v===4?20:64))throw Error([v,best]);
  console.log(v,best);
}
if(!(61n**5n*243n**4n<=81n**5n*179n**4n))throw Error("four-site");
if(!(23n**5n*243n<=27n**5n*179n))throw Error("single");
console.log(checks); // 91854
```

Cross-archive mechanisms: [privateless modular coset charts](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_erdos19_privateless_modular_coset_charts_20261212.md) distinguish connected intersection components; [five-core incidence web](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/five_core_web_20261111/history/INCIDENCE_AND_HISTORY.md) keeps shared owners separate from private arcs; [two odd hubs](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hadamard_erdos19_two_odd_hubs_cyclic_fixed_ends_20261212.md) keeps both shared endpoint coordinates. The distinction here is analogous: build pair blocks first, then price their whole union rather than treating their local tests as independent. No signed mean or actual near-extremizer size bound follows.

## Good-shell improvement and two-lane control

The independent [nearby-scale comparison](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2) supplies a stronger alpha on good dyadic shells. In fact unconditionally alpha can be replaced by min(r_3(M),floor(R/2)), since modular-AP-free implies ordinary-AP-free on [0,M). On good shells r_3(M)=(1/3+o(1))R, and for s=(1-o(1))R the two-edge bound becomes (179/243)^((2/15-o(1))s), losing (0.05879956-o(1)) bits/site rather than the single matching's (0.0514019-o(1)). This uses the actual-scale comparison, not an assumed asymptotic for r_3.

The same local enumeration for k=2 gives minima 6/16 on four sites and 12/32 on five sites. The worst five-site block then has too weak a per-site charge to improve the original single matching. Thus this specific proof improves the three-lane tariff, not the two-lane tariff. The near-extremizer implication is still only a bound on the number of possible valid assignments for a given support. It does not conflict with the existence of an actual near-extremizer on that support, nor supply the exponential lower multiplicity absent from the [two-seam transport obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a66cdeea30a96429a368ee13a4be8d11323098db).
