# Pure covering design near the disjoint-complement threshold

25 Dec 2026. Actual source-reading passage [notes/000001-threshold-ml-dsa/map.md L581–660](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L581-L660): modified-verifier atlas, assumptions/evidence columns and first lower-bound entries. The finite set-containment count in B7 inspires the following *pure extremal set-system theorem*. This note specifies no protocol, key sharing scheme, implementation or security claim; none of the cryptanalytic examples or parameters is used.

## An exact two-level covering design threshold
For n≥k≥f≥1 and r=n−k≥1, let C(n,k,f) be the minimum number of k-sets whose union of contained f-sets covers every f-set of [n]. Taking complements reformulates this as the smallest number of r-sets E_i with transversal number τ({E_i})≥f+1: an f-set must fail to hit at least one complement. Throughout repeated blocks can be omitted.

**Theorem.**
- If n≥(f+1)r, C(n,k,f)=f+1.
- If (f+2)r−floor(3r/2)≤n<(f+1)r, C(n,k,f)=f+2.
- If n<(f+2)r−floor(3r/2), at least f+3 are required.

The condition n≥k≥f prevents vacuous coverage and ensures an actual covering exists. The statements are exact for all these integer parameters, not asymptotic.

Proof: with e edges, τ≤e; for e=f+1, they must be disjoint, since any overlapping pair is hit by one point and all other edges by at most e−2 more. The first threshold follows.

Now let e=f+2. If a point belonged to three or more complement edges, selecting it and one point per uncovered edge would hit all with ≤e−2=f points. Hence every point has membership at most two. Define the overlap graph G on the e block names, joining two if their intersection is nonempty. If G contains two vertex-disjoint edges, select one intersection point for each pair, and one from every other edge, again using at most e−2=f points. Therefore G has matching number≤1. Conversely when every point has membership at most two and G has matching number≤1, every transversal can save at most one point relative to e (assign each block to one of its hitting points; points assigned two blocks produce disjoint edges in G), so τ≥e−1=f+1. This proves the exact named condition.

A graph with matching number≤1 is a star or a triangle plus isolated block nodes. For a star, the intersections of its central r-set with the other blocks are disjoint, so their total overlap is ≤r and union size ≥(e−1)r. For a triangle, its three pairwise intersections are pairwise disjoint (no triple incidence), and every block's two overlap cardinalities sum to ≤r. Thus total overlap ≤floor(3r/2), and the union size ≥er−floor(3r/2). Since floor(3r/2)≥r for r≥1, both cases imply the claimed lower bound. Conversely choose three blocks with disjoint pair-exclusive regions of sizes floor(r/2),floor(r/2),ceil(r/2), padding each block to size r using its own private sites. All pair sums≤r, and their total overlap is floor(3r/2). Take the other e−3 blocks disjoint from each other and from those three; use extra universe sites arbitrarily. This achieves the threshold and has τ=e−1 when r≥2. For r=1 the second interval is empty, so it needs no such construction. The proof is exact.

The result is dual in spirit to the previous [one-sided union chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/b7d7b800ff3133c661d384f907a89df15f0830a6), but this is a uniform covering design with a hitting-number constraint rather than an approximation diameter. Its graph obstruction is the same elementary star-or-triangle classification, now on named blocks and with an actual site overlap capacity r. It is stronger than the plain counting lower bound binom(n,f)/binom(k,f) on the specified parameter interval.

## Small exact check
The following enumerates all complement families with e=f+2 for modest n, using the exact support criterion rather than testing all transversals; it verifies the capacity threshold when the number of possibilities is small.
```js
function pop(x){let i=0;while(x){x&=x-1;i++}return i}
let checks=0;
for(let n=3;n<=8;n++)for(let r=1;r<n;r++)for(let f=1;f<=n-r;f++){
 let e=f+2,V=[];for(let m=1;m<1<<n;m++)if(pop(m)===r)V.push(m);
 // restrict to the cases with a small finite family bank
 let comb=1;for(let j=1;j<=e;j++)comb=comb*(V.length-j+1)/j;if(comb>80000||e>V.length)continue;
 let found=false;
 function rec(a,start){if(found)return;if(a.length===e){
  let hits=true;for(let h=0;h<1<<n;h++)if(pop(h)===f&&a.every(x=>x&h)){hits=false;break}
  if(hits)found=true;return}
  for(let i=start;i<=V.length-(e-a.length);i++)rec([...a,V[i]],i+1);
 }
 rec([],0);let expected=n>=(f+2)*r-Math.floor(3*r/2);
 // if an f+1 cover already exists, padding by one distinct complement is allowed
 if(found!==expected)throw Error([n,r,f,found,expected]);checks++;
}
```

Archive parallels: [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [named physical contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), and [Johnson orbit saturation](https://github.com/eliottcassidy2000/math/commit/46e4d8540202294491ee096be6c4497412b480c6). Euler's recent exact wheel barriers likewise require pairwise disjoint repeated-site matches, rather than summing marginal residue capacities. The next mathematical question is the f+3 phase, where points of multiplicity three and a two-edge matching may coexist. No operational interpretation is made.
