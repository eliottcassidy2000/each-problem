# Transfer 475 — exact top Omega of Paley19 and the mod-eight reflection gate

Source [KPS s54 sparse T19 computation](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-126-from-kind-pasteur-2026-03-10-kind-pasteur-2026-03-10-s54-e.md), which had exact dimensions through degree8 and requested the remaining grades plus the palindrome test. The top grade can be computed without forming an enormous forbidden matrix.

For a tournament on p vertices in the distinct-path convention, the [top basis theorem](https://github.com/eliottcassidy2000/each-problem/commit/44a173245a870fcfe984935b69257fe65f89e3ef) shows Ω_(p−1) consists of full 2-monotone Hamilton words. Normalize their first arc to (0,1) using the affine automorphisms x→a x+b, a a nonzero square. This action is free on full words and transitive on ordered arcs. DFS keeps the set of visited vertices and the last two; the next vertex must be a common out-neighbor of those two, not yet visited.

At p=19 the exact counts of normalized prefixes with 2…19 vertices are

    1,4,16,64,238,840,2778,8370,23097,57692,127064,
    244714,404476,553870,606660,498674,272293,73766.

Thus Ω_18 is a free integral module of rank **12,613,986 = 171·73,766** (over the affine group ring it has rank73,766). The translation-root rank is 663,894. Every characteristic gives this same dimension. Ω_1 rank171, so the actual proposed palindrome Ω_k=Ω_(p−k) fails dramatically. The [general top injection](https://github.com/eliottcassidy2000/each-problem/commit/cac7db8645c8adb50b1febf42d274c69c4b3f8ac) also gives H18=0 and torsion-free H17. Degree17 contains at least 46,562,103 singleton 2-monotone words on 18 vertices (171·272293); this is a lower bound, not its full dimension.

Exact replay:
```js
function topPaley(p){let R=Array(p).fill(0),Q=new Set();for(let j=1;j<p;j++)Q.add(j*j%p);for(let i=0;i<p;i++)for(let q of Q)R[i]|=1<<((i+q)%p);let cnt=Array(p+1).fill(0);cnt[2]=1;function go(mask,i,j,k){if(k===p)return;let c=R[i]&R[j]&~mask;while(c){let b=c&-c;c^=b;let l=31-Math.clz32(b);cnt[k+1]++;go(mask|b,j,l,k+1)}}go(3,0,1,2);return{p,normal:cnt[p],top:cnt[p]*p*(p-1)/2,arcs:p*(p-1)/2,counts:cnt}}
let r=topPaley(19);console.log(r);
if(r.normal!==73766||r.top!==12613986||r.counts[18]!==272293)throw Error("certificate");
```

## Mod-eight reflection gate for top affine orbits

The involution ρ on words given by negating and reversing preserves 2-monotonicity and acts on affine orbits. Extend [Gauss's general Hamilton orbit palindrome read](https://github.com/eliottcassidy2000/each-problem/commit/8c9b7fea194d935af9062d0192a0c1db110269ec). If an affine orbit is fixed, the intertwining affine multiplier has square1 (apply reversal twice); the multiplier belongs to the odd-order QR subgroup, so is1. After centering at the middle vertex, the word is exactly antipodally symmetric under reversal. With first outward step normalized to1, the central distance-two arc is from −1 to1 and must be forward. Thus a fixed top orbit exists only if 2 is a quadratic residue. Conversely, when 2 is a square, every 2-monotone half-path starting (0,1) selecting exactly one vertex of each antipodal pair extends uniquely to a fixed full orbit: the only extra distance-two arc crossing the center is the stated central skip.

Hence at every Paley prime p≡3 mod8 the number of top affine orbits is even (the involution has no fixed orbit), while for p≡7 mod8 its parity equals the exact antipodal half-path count. In particular the arithmetic-progression full orbit is 2-monotone precisely in the latter case, and it gives one fixed orbit there. This is a structural mod-eight gate, not a claim that the fixed count is universally odd.

The fixed counts for p=7,11,19,23,31 are respectively 1,0,0,6395,9292373, by this direct half-path enumeration. Therefore top affine-orbit parity at p23 and p31 is odd without enumerating their full paths.

```js
function fixedTop(p){let Q=new Set();for(let i=1;i<p;i++)Q.add(i*i%p);if(!Q.has(2))return {p,fixed:0,reason:"central skip"};let R=Array(p).fill(0);for(let i=0;i<p;i++)for(let q of Q)R[i]|=1<<((i+q)%p);let pair=x=>1<<(Math.min(x,p-x)-1),m=(p-1)/2,n=0,M=(1<<m)-1;
function walk(mask,a,b){if(mask===M){n++;return}let c=R[a]&R[b]&~1;while(c){let v=c&-c;c^=v;let j=31-Math.clz32(v),q=pair(j);if(!(mask&q))walk(mask|q,b,j)}}walk(1,0,1);return{p,fixed:n}}
for(let p of [7,11,19,23,31])console.log(fixedTop(p));
```

This computes one previously missing T19 grade by a compressed *different* path language, not by extending the degree9+ sparse forbidden rank procedure blindly. The middle dimensions, Euler characteristic, and other Betti ranks of T19 remain open in this transfer.
