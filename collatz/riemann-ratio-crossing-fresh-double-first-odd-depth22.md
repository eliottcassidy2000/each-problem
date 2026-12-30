# Physical ratio-crossing double bins: first fresh merge at odd depth 22

Dec30 19:39 UTC. Independent extension of [Nemenyi's polynomial-time ratio-crossing owner compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca), cross-checking [Lagrange's first fixed-clock collision and inherited-family count](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f). That theorem's infinite inherited family does not require fresh final mergers. Here the three first physical examples are ALL genuinely fresh at the crossing, including the unit-unit pair.

## 1. Deterministic superset census, independent of the starting height

The ratio-crossing phase stops at the first drop below x, or first 3^n>=y. For x>1000 with no drop, every forward prefix containing j odd and t total shortcut steps satisfies 191*2^t<=192*3^j; in particular this holds just before each odd step. The first letter must be odd. Let 0=t_0<t_1<...<t_(n-1) be the odd positions. Define

    C=Σ_(j=0)^(n−1) 3^(n−1−j) 2^t_j.
    2^N y=3^n x+C.

For all n, enumerate every such prefix with 191*2^t_j<=192*3^j, even when it is not a physical no-drop source. This deliberately overinclusive shape bank is independent of N or y, and includes every phase satisfying the source's assumptions. If carries are distinct modulo 3^n, there cannot be two different sources with the same (y,n,N). Since a fixed odd-position list determines x from y,N, no multiplicity is lost.

Through n=21, ALL residues in this bank are distinct. Prefix counts n:count through twenty are 2:1, 3:2, 4:3, 5:7, 6:12, 7:30, 8:85, 9:173, 10:476, 11:961, 12:2652, 13:8045, 14:17637, 15:51033, 16:108950, 17:312455, 18:663535, 19:1900470, 20:5936673; n=21 has 13,472,296. At n=22 there are 39,993,895 words; 39,993,885 singleton bins and precisely five double bins, all quotient gaps 4. The full double-bin table modulo 3^22=31381059609 is:

    4015726592: 1,5
    4559922176: 1,5
    5240166656: 1,5
    8585544704: 1,5
    9875489792: 1,5

Both words in each bin have respective last odd positions 31 and 33. Thus a common N must be >=34. The prefix guard at the final N gives N<=34. All five therefore have only one possible common clock. The output must satisfy 3^n/2<y<=3^n, and has the unique residue y=2^(-N)C mod3^n. Two bins fail the physical output-shell criterion. The remaining three are genuinely crossing pairs, as checked by exact trajectories.

## 2. All three pairs fresh, including asynchronous check

- carry residue 4015726592; y=21632881628, starts 11843133439, 11843133435. Odd-position gaps before last odd: [1,1,1,1,1,1,1,1,1,1,1,1,3,1,2,1,2,2,1,4,3] and [1,2,1,2,1,2,1,2,2,1,2,2,1,2,1,2,1,2,1,2,2].
- carry residue 4559922176; y=27870404645, starts 15257926655, 15257926651. Odd-position gaps before last odd: [1,1,1,1,1,1,1,1,1,2,1,2,1,1,2,1,2,2,1,4,3] and [1,2,1,2,1,2,2,1,1,2,2,2,1,2,1,2,1,2,1,2,2].
- carry residue 5240166656; y=27822043514, starts 15231450879, 15231450875. Odd-position gaps before last odd: [1,1,1,1,1,1,1,2,1,1,1,2,1,1,2,1,2,2,1,4,3] and [1,2,1,2,1,1,3,1,2,1,2,2,1,2,1,2,1,2,1,2,2].

For each pair, iterate all 34 shortcuts on both starts using integer arithmetic. Comparing ALL 35×35 cross-time site pairs (not just synchronized positions) finds exactly one common vertex: the terminal (34,34). The predecessors of the terminal are respectively (43265763256,14421921085), (55740809290,18580269763), (55644087028,18548029009). Thus each enters by one even and one odd last edge. Only the middle pair consists of two 3-units, as its source residues are 2 and 1 mod3. This gives the first fresh witness by odd depth, and independently checks the previously reported first-clock census on these depths. It does not claim fresh-merger asymptotic counting.

## 3. A new general necessary gate for fresh equal-clock collisions

If two actual no-drop arms with the same N,n,y meet for the first time at their common terminal, their last letters differ (the same parity inverse is unique). In particular y≡2 mod3 and the arm ending odd has penultimate site (2y−1)/3 >= its source x_o. The compiler's bound C/3^n<n/2 gives

    2^N y /3^n <= x_o+n/2 <= (2y−1)/3+n/2,
    2^N/3^n <= 2/3 + (n/2−1/3)/y.

Thus fresh collisions require a strictly higher endpoint gain than a generic crossing: log2(3)*n−N >= log2(3/2)−O(n/y). This is uniform, without a mixing assumption. In particular at any clock with 2^N/3^n greater than the displayed right-hand side fresh collisions are impossible even if inherited collisions can be numerous. Both starting values must be 3 mod4 (odd followed by even would drop below the start), so their gap is at least four. The first examples attain that sharp smallest nonzero gap. If a putative fresh merger happens earlier than the crossing, this final-height gate does not apply.

## 4. Replay

Exactly 62,469,391 proper prefixes at depths 2..22 were evaluated and grouped. Use a typed array with entries (C%3^n)*64+floor(C/3^n), guarded quotient <64; within this range all integers are exactly representable by IEEE integer arithmetic. Sort numerically and group by integer division by 64. Recurrence:

```js
let M=3**n, A=new Float64Array(count), ix=0, lim=[0];
for(let j=1;j<=n;j++){
 let t=0;while(191n*2n**BigInt(t+1)<=192n*3n**BigInt(j))t++;lim[j]=t;
}
function f(j,t,c){
 if(j===n-1){let q=Math.floor(c/M);if(q>=64)throw Error("q");
 A[ix++]=(c%M)*64+q;return;}
 for(let u=t+1;u<=lim[j+1];u++)f(j+1,u,3*c+2**u)
}
f(0,0,1);if(ix!==count)throw Error("count");A.sort();
```
Counts computed by prefix-sum DP on t with the same limits. The ten carries in the five bins were recovered by a second exhaustive DFS restricted to these residues. Use BigInt modular exponentiation to invert 2^N and the literal bound 2y>3^n, then exact shortcut replay for each resulting pair. This stronger overinclusive-bank census means the no-collision result through n=21 is not a scan restricted to a source-height range.

Three actual archive lenses:
- [Odd-position ceiling](https://github.com/eliottcassidy2000/math/commit/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b) keeps the proper prefix position, not just total odds.
- [Marked first-hit wedge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) separates a literal first meeting from a shared final height.
- [Same-address descent budget](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf) keeps named source identification under changing clocks.

The [strict 7/4 depth-18 triple census](https://github.com/eliottcassidy2000/each-problem/commit/aff7fedbfffddb110b18d2be19f9096037ca9116) is distinct: its proper-prefix barrier is 7/4 rather than the logarithmic ratio-crossing barrier, and its early triples do not imply any same-clock ratio-crossing pair. The [peer first collision and inherited family](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f) provides the physical unit pair; the asynchronous check and general last-edge height gate answer the fresh-versus-inherited question. Next determine whether the fresh class has matching word-order growth or is provably thinner. This does not establish convergence on the canonical owner bank.
