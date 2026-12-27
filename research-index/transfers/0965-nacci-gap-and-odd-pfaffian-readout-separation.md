# Pass 965 — The odd/even tournament readout: complete Pfaffian deck, and a sharp balanced-switch collision

Source [Kind-Pasteur S18p](https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6), pinned raw 702/index 701. The older source suggests adjoining an even Pfaffian sector to odd-cycle counts. Here is an exact marked redundancy theorem and a finite counterexample to the scalar version of that suggestion.

## Source audit

Write g_p(x)=x^p−sum_(j=0)^(p−1)x^j. Exactly g_(p+1)(x)=x g_p(x)−1, hence g_(p+r)(rho_p)=−sum_(j=0)^(r−1)rho_p^j. At 2, g_p(2)=1. Its literal combinatorial model: binary words avoiding p consecutive ones have initial counts 2^j for j<p and 2^p−1 at j=p; subsequent word counts follow the p-nacci recurrence, by the terminal run of ones. The missing word is precisely 1^p. The dominant real root rho_p is the growth rate of this word automaton. This recurrence does not identify geometric curvature: Schläfli curvature depends on both p and q. A bipartite perfect matching is not a Hamilton path, regular doubly stochastic matrices minimize permanent under its normalization but do not thereby solve a tournament extremum, and directed cycles in tournaments can have even length. OCF degree counts the number of disjoint odd cycles, not their length. There is no proof of a full odd/even Cartan identification in the old source.

## Exact marked observer hierarchy

Let S be the antisymmetric ±1 adjacency of a tournament (zero diagonal). A principal Pfaffian squared is det S[I] for even I, and every odd principal determinant is zero. Call the entire named squared-Pfaffian table D(T). On four points the squared Pfaffian is 1 or 9. Switching a cut conjugates S by a diagonal ±1 matrix and leaves D invariant.

Fix one anchor r and uniquely switch to make r a source (choose the switch signs with r positive). For distinct i,j,k away from r, the four-point Pfaffian, ordered (r,i,j,k), is S_jk−S_ik+S_ij. Its square is 9 exactly when the switched triple is cyclic. Therefore the rooted four-point table determines the complete cyclic-triple support of the normalized tournament N(T) on the remaining n−1 sites.

By [Boussaïri–Ille–Lopez–Thomassé, Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), two labeled tournaments have equal named cyclic triples iff they can be joined via clan reversals (a clan has uniform contacts with any exterior site). Every clan reversal preserves all principal skew determinants, including without anchoring: after any principal restriction its skew block is
```
S = [B, u v^T; -v u^T, C].
```
In xI+S, reverse B to −B. The Schur complement uses det(xI+B) and u^T(xI+B)^(-1)u, both unchanged under transposition, since B is skew. Thus the characteristic polynomial does not change. In the normalized tournament the root is a source, so each clan of the remaining nodes is still a clan with r included as an external site.

Consequently, for labeled boards the following are equivalent:
1. All principal squared-Pfaffian data agree.
2. All rooted four-point squared-Pfaffians agree (one fixed anchor).
3. The normalized nonroot boards have the same named cyclic triples.
4. They differ by cut switches and clan reversals.

The unnormalized complete cyclic-triple table already implies equality of D, by the same clan argument. In particular the entire *named* odd-cycle support (or all subset Hamilton counts) makes the proposed Pfaffian add-on redundant. Neither conclusion holds for just the single scalar H.

Exact fiber size: for the normalized nonroot cyclic-triple report, write k for the number of children at each transitive node of the canonical strong-clan tree, and b for the number of indecomposable quotient nodes. Each transitive node contributes k! possible orders, each indecomposable node two opposite quotient directions; the common decomposition and independent choices are the consequence of the cited inversion theorem described in the archive's [exact orientation reads](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/tournament_cycle_support_path_counts_and_exact_orientation_reads_20261214.md). Then the D-fiber has cardinality 2^(n−1) * 2^b * product k!. The extra 2^(n−1) is an actual independent switch word: every board has unique normalization, not an unmarked isomorphism count.

## Joint scalar H, full D, and scores still miss actual odd cycles

A pair of strong order-eight tournaments has row masks (bit j means i→j):
```
T  = [196,161,82,55,67,149,42,92]
T' = [52,81,162,199,76,154,37,83]
```
T' is obtained by switching the cut {0,1,2,3}|{4,5,6,7}. The cross block has row and column sums two, so every individual score stays unchanged: (3,3,3,5,3,4,3,4). The entire D table agrees, as do the full skew spectra, by diagonal similarity. Both H=571. Both have 42 Hamilton cycles, so strong connectivity is certified directly.

| quantity | T | T' |
|---|---:|---:|
|c3|19|19|
|c4|39|39|
|c5|71|71|
|c6|99|99|
|c7|91|87|
|c8|42|42|
|disjoint 3+3 pairs|31|31|
|disjoint 3+5 pairs|21|23|
|OCF|1+181z+52z²|1+177z+54z²|

Thus H=I(2) coincides by compensation of the 7-cycle and mixed disjoint-pair terms. This is the first possible order for such a *score-preserving single-switch* counterexample (a more general D-fiber can include additional clan reversals). To preserve the named scores, every site on either side of a nontrivial cut must have exactly half of the opposite side as out-neighbors. Both side sizes are even, so odd n cannot occur. For n=2,4,6 exhaust all normalized anchor boards and all switch words. Within one switch class group by named scores and H; in the complete census zero groups split the cycle vector. At n=6 one can already keep the sorted score multiset, but not specifically the named scores, and distinguish c5 by two: row masks [24,17,27,34,40,7] and [46,24,18,20,33,14] both have H=33.

Exact replay counts:
```json
{
 "smaller": [
  {
   "n": 2,
   "checks": 2,
   "ties": 0,
   "allDiff": 0,
   "collision": null
  },
  {
   "n": 4,
   "checks": 64,
   "ties": 12,
   "allDiff": 0,
   "collision": null
  },
  {
   "n": 6,
   "checks": 32768,
   "ties": 2640,
   "allDiff": 0,
   "collision": null
  }
 ],
 "eight": {
  "rows": [
   196,
   161,
   82,
   55,
   67,
   149,
   42,
   92
  ],
  "rr": [
   52,
   81,
   162,
   199,
   76,
   154,
   37,
   83
  ],
  "h": 571,
  "v": {
   "c": [
    0,
    0,
    0,
    19,
    39,
    71,
    99,
    91,
    42
   ],
   "tri": [
    7,
    21,
    67,
    73,
    97,
    137,
    145,
    38,
    50,
    134,
    138,
    146,
    194,
    76,
    100,
    88,
    168,
    112,
    224
   ]
  },
  "w": {
   "c": [
    0,
    0,
    0,
    19,
    39,
    71,
    99,
    87,
    42
   ],
   "tri": [
    7,
    133,
    25,
    81,
    35,
    41,
    161,
    22,
    26,
    70,
    98,
    44,
    52,
    148,
    196,
    104,
    152,
    112,
    224
   ]
  },
  "x": 2,
  "y": 18,
  "a": [
   12,
   10,
   5,
   3
  ],
  "tested": 4243,
  "ties": 1430
 },
 "odd": [
  {
   "a1": 181,
   "a2": 52,
   "pairs": {
    "3+3": 31,
    "3+5": 21
   },
   "scores": [
    3,
    3,
    3,
    5,
    3,
    4,
    3,
    4
   ],
   "H": 571,
   "cycleCount": 361
  },
  {
   "a1": 177,
   "a2": 54,
   "pairs": {
    "3+3": 31,
    "3+5": 23
   },
   "scores": [
    3,
    3,
    3,
    5,
    3,
    4,
    3,
    4
   ],
   "H": 571,
   "cycleCount": 357
  }
 ],
 "six": {
  "n": 6,
  "b": 2,
  "sw": 19,
  "rows": [
   24,
   17,
   27,
   34,
   40,
   7
  ],
  "h": 33,
  "scores": [
   2,
   2,
   4,
   2,
   2,
   3
  ],
  "c": [
   0,
   0,
   0,
   7,
   9,
   7,
   3,
   0
  ],
  "tri": [
   11,
   41,
   49,
   26,
   50,
   44,
   52
  ],
  "old": {
   "sw": 8,
   "rows": [
    46,
    24,
    18,
    20,
    33,
    14
   ],
   "scores": [
    4,
    2,
    2,
    2,
    2,
    3
   ],
   "c": [
    0,
    0,
    0,
    7,
    9,
    9,
    3,
    0
   ],
   "tri": [
    19,
    21,
    25,
    14,
    50,
    52,
    56
   ]
  }
 }
}
```

### Standalone finite replay

```js
function scan(r){
 const n=r.length, full=(1<<n)-1, pop=x=>x.toString(2).replace(/0/g,"").length;
 let H=0,c=Array(n+1).fill(0),m=new Map();
 function hp(v,s){if(s===full){H++;return}for(let a=r[v]&~s;a;a&=a-1){let u=31-Math.clz32(a&-a);hp(u,s|1<<u)}}
 function cy(z,v,s,k){if(k>=3&&(r[v]>>z&1)){c[k]++;m.set(s,(m.get(s)||0)+1)}
 for(let a=r[v]&~s&~((1<<z)-1);a;a&=a-1){let u=31-Math.clz32(a&-a);cy(z,u,s|1<<u,k+1)}}
 for(let z=0;z<n;z++){hp(z,1<<z);cy(z,z,1<<z,1)}
 let f=[...m].filter(([s])=>pop(s)%2),pairs={};for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){let [s,a]=f[i],[t,b]=f[j];if(!(s&t)){let key=[pop(s),pop(t)].sort().join("+");pairs[key]=(pairs[key]||0)+a*b}}
 return {H,c,pairs,scores:r.map(pop)}
}
for(let n of [2,4,6]){
 let full=(1<<n)-1,es=[];for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
 let hits=0,ties=0;
 for(let b=0;b<1<<es.length;b++){
  let a=Array(n).fill(0);a[0]=full^1;es.forEach(([i,j],k)=>b>>k&1?a[i]|=1<<j:a[j]|=1<<i);
  let bank=new Map();
  for(let w=0;w<1<<(n-1);w++){
   let mask=w<<1,r=a.map((x,i)=>x^((mask>>i&1)?full^mask:mask)),s=scan(r),key=s.scores.join()+"|"+s.H;
   if(bank.has(key)){ties++;if(bank.get(key)!==s.c.join())hits++}else bank.set(key,s.c.join());
  }
 }
 console.log(n,ties,hits)
}
console.log(scan([196,161,82,55,67,149,42,92]),scan([52,81,162,199,76,154,37,83]))
```

## Archive bridge and scope

The old [Coxeter gap](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/coxeter_three_infinity_s131.py) has the literal word-automaton interpretation above; the [clan split catalog](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/tournament_split_catalog_clan_readouts_20261204/README.md) provides the exact quotient tree; the [diamond edit stability](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/tournament_dictionary_diamond_edit_stability_20261211.md) gives the local anchor normalization. The [Gilbreath five-tiling card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-five-tilings-and-prime-first-row-screen.md) illustrates why a preserved chart is weaker than preserved arithmetic. This is a finite observer theorem, not a proof of Chan–Pak, Fermat, or a geometric curvature conjecture. The concrete next test is whether one can inflate the balanced switch while retaining H as well as the skew deck and the individual scores.
