# S116k5 transfer 676: a Petersen two-port has an exact deletion polynomial and ring resistance

[Archive S116k5](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4) compares snarks to primes and proposes a two-edge gluing as multiplication. Its claims r(Petersen)=1 and oddness(Petersen)=1 are false. Here r is the minimum number of edges left uncolored to properly edge-color the remainder with colors 1,2,3; oddness is the minimum number of odd cycles in a spanning 2-factor. This note concerns connected cubic graphs with named two-edge cuts, not the stricter cyclically 4-edge-connected snark class.

## The marked two-pole polynomial

Use Petersen P=KG(5,2), index its ten vertices as lexicographic 2-subsets of {0,1,2,3,4}, and delete edge [0,7], keeping both ends as two named ports. At each port let the stub color be in {0,1,2,3}, where 0 means uncolored. Internally require all nonzero colors incident at a vertex to be distinct, including the stub; let x count each uncolored INTERNAL edge. Denote its exact polynomial Q_(a,b)(x). By color symmetry and the automorphism swapping the port endpoints it depends on just four types D=Q_(0,0), C=Q_(0,1)=Q_(1,0), A=Q_(1,1), B=Q_(1,2). Exact coefficients in increasing degree 0..14, for every fixed assigned pair of colors:
- D: (0, 240, 5016, 41592, 178830, 444204, 674142, 647040, 401328, 162492, 42834, 7212, 741, 42, 1).
- C: (0, 80, 1936, 17924, 85590, 235208, 392846, 412192, 277528, 121164, 34230, 6142, 669, 40, 1).
- A: (0, 0, 520, 6688, 38126, 119220, 222102, 256816, 188720, 89184, 27082, 5192, 601, 38, 1).
- B: (0, 40, 852, 8064, 41190, 123392, 225714, 258696, 189260, 89260, 27086, 5192, 601, 38, 1).

In particular D=240x+…, C=80x+…, A=520x²+…, B=40x+…. There is no completion with all internal edges colored even when both stubs are free or uncolored. Indeed if P−e were fully 3-edge colored, the missing color at its two degree-two ends would be the same: each color meets an even number of vertices, all other eight vertices meet every color. Adding e with that color would color P. The DFS above (or its six perfect matchings whose complementary cycles are both length 5) rules this out. With both stubs fixed to the same nonzero color, the additional conclusion that one deletion cannot suffice follows from the same missing-color parity applied to that one additional edge. These are actual minimum costs, not lower bounds alone, because the listed positive first coefficients count explicit completions.

For P itself, e can be colored or not: the second case pays x, so its deletion polynomial is tr(Q diag(x,1,1,1))=xD+3A. Hence r(P)=2 and there are 240+3·520=1800 optimal labeled partial edge-colorings, including the choice of deleted edges. As a separate check the perfect matchings of P number six and every complementary 2-factor consists of two 5-cycles. Thus oddness(P)=2, not one.

## Arbitrary ring lengths and a real failure of multiplicative resistance

Take a cyclic ring of k copies of the deleted-edge Petersen two-pole, joining right port i to left port i+1 modulo k with an actual edge. k=1 restores P; k≥2 gives a simple bridgeless cubic graph on 10k vertices. The edge-deleted P is connected and has no bridge (direct all 14 single-edge deletion tests), and every link lies on a cycle through the ring. For k≥2 there is a cyclic 2-edge cut, so no claim that these rings are snarks in the stricter definition.

For k≥2 the exact resistance is **k**, even though the naive additive cost of k disconnected Petersen components is 2k. Every block must delete at least one internal edge. This lower bound is attained by retaining every link and coloring successive links with different nonzero colors; a cycle of k links admits such a 3-coloring, including the two-link case. Each block then uses its local distinct-color one-deletion profile. The number of optimal labeled partial colorings is
**40^k(2^k+2(−1)^k)**,
since a proper sequence of link colors has 2^k+2(−1)^k choices (trace of the 3-by-3 all-off-diagonal-one matrix to the kth power), and there are 40 local completions for each ordered distinct pair. For k=1 the separate value is r=2, count1800.

The full deletion polynomial of the ring is tr(T(x)^k), T=Q diag(x,1,1,1), because neighboring blocks must agree on the glued color, and a zero link is charged exactly once. Two independent directions among the three nonzero colors have eigenvalue A−B. The remaining two-dimensional sector (color 0 and the common nonzero coordinate) has matrix
[[xD,3C],[xC,A+2B]].
Thus only this 2-by-2 polynomial matrix plus the antisymmetric eigenvalue is needed for the full ring enumerator. This transfers every coefficient, not just the optimum.

Oddness of the same ring is exactly **k+(k mod 2)**. In any spanning 2-factor, a block uses either both links or none, by even crossing of its two-edge cut, hence all blocks have the same link state. When links are omitted, each block has its usual two odd 5-cycles. When all links are used, the local restriction has a path between its two terminals and cycles. Closing that path by the cut edge gives a 2-factor in P containing this edge, so it consists of a path of length four and a separate 5-cycle. The long ring cycle has length 5k; the k other cycles each have length five. Both cases are realizable (perfect matchings containing and excluding the marked edge exist). Minimum gives the stated oddness. Consequently resistance and oddness coincide for positive even k and differ by one for odd k≥3. The k=1 value is two for both.

## Mixed rings

One may insert any number of connected 3-edge-colorable cubic 2-poles obtained by cutting an edge. Their zero-deletion positive-color state requires equal terminal colors, and every such color is possible. If the number of Petersen blocks is k, these ring resistances are exactly
- 0 for k=0;
- 2 for k=1;
- k for k≥2.

For k=1 a putative one-deletion global coloring would need a distinct-color transition on the sole Petersen block, with equal-color transitions on all other blocks, impossible when every link is retained. If a link were deleted there would already be at least two deletions. Cost2 is achieved by the equal-color Petersen state. For k≥2 choose colors changing only at Petersen blocks as above. For oddness, the same all-links/none argument gives the lower bound k if k is even, k+1 if k is odd (oddness is always even in an even-order cubic graph), or 2k in the no-links case. It is attained by choosing even 2-factors in each colorable block, including or excluding its marked edge as needed by choosing the complementary color class. The total length of the ring cycle is the sum of the corresponding closed-cycle lengths in all the pieces; thus its parity is k mod2, even for additional colorable pieces. This proves oddness=k+(k mod2) also for mixed rings, including k=0,1.

This is a genuine gluing law with a global marked color register: resistance is neither simple size multiplication nor the sum of individual resistances, and local defect costs cannot be composed without their port-color states.

## Exact replay

```js
let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push((1<<i)|(1<<j));
let es=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j]))es.push([i,j]);
let e=es[0],E=es.slice(1);
function hist(a,b){
 let used=new Uint8Array(10);if(a)used[e[0]]|=1<<(a-1);if(b)used[e[1]]|=1<<(b-1);
 let out=Array(15).fill(0);
 function rec(i,k){
  if(i===E.length){out[k]++;return}
  let [x,y]=E[i],avail=7&~(used[x]|used[y]);
  for(let c=1;c<=3;c++)if(avail&(1<<(c-1))){
   let v=1<<(c-1);used[x]|=v;used[y]|=v;rec(i+1,k);used[x]^=v;used[y]^=v;
  }
  rec(i+1,k+1);
 }rec(0,0);return out
}
for(let [a,b] of [[0,0],[0,1],[1,0],[1,1],[1,2]])console.log(a,b,hist(a,b));
let match=[];function gen(m,cur){if(m===1023){match.push(cur);return}
 let i=0;while(m>>i&1)i++;
 for(let k=0;k<es.length;k++){let [a,b]=es[k],j=a===i?b:b===i?a:-1;
 if(j>=0&&!(m>>j&1))gen(m|1<<i|1<<j,[...cur,k])}
}gen(0,[]);console.log(match);
for(let M of match){let adj=Array.from({length:10},()=>[]);
 es.forEach(([a,b],i)=>{if(!M.includes(i)){adj[a].push(b);adj[b].push(a)}});
 let seen=new Set(),ls=[];
 for(let i=0;i<10;i++)if(!seen.has(i)){let u=i,k=0,prev=-1;do{seen.add(u);k++;
 let v=adj[u].find(x=>x!==prev);prev=u;u=v}while(u!==i);ls.push(k)}
 if(ls.join()!=="5,5")throw Error("2-factor")
}
```

Archive lenses: [Petersen planar repairs](https://github.com/eliottcassidy2000/math/commit/b649aaa66099779a7954438293d84d63f384e8ab) separates the choice of deleted edges from mere cardinality; planarity and chromatic deletion are different observables. [Weighted nowhere-zero dipole flows](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010) provides the parity-state analogue, not an identification with runner constraints. [Two-terminal matching transfer](https://github.com/eliottcassidy2000/math/commit/53726d1a9d8f12382e7c1a502e020d51f8d9bee7) suggests the finite endpoint matrix. The [peer arbitrary-fiber gate](https://github.com/eliottcassidy2000/each-problem/commit/58faa2d8e85e9be084b0b79ce690118d5eda3ca1) likewise needs two parity stocks rather than a single count; the [cross-fold seam atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) explains why the boundary remains marked. This does not classify cyclically four-connected snarks, establish the Petersen-minor theorem, or solve an unrestricted tournament count problem.
