# Cap-free Collatz: a six-state joint exception pressure and stronger polynomial-height fences

In the first T shortcut steps let U and V count overlapping occurrences of 111 and 011011011, respectively. These are the two marks in the sharp symbolic ledger 8O≤5T+5U+V+8. For a nonrepeating positive orbit, on any hypothetical subsequence M(T)≤T^d, the following are necessary lower bounds for liminf (5U+V)/T on that subsequence:

| d | bound |
|---|---:|
| 2 | 0.1780 |
| 3 | 0.0960 |
| 4 | 0.0690 |
| 5 | 0.0570 |
| 6 | 0.0504 |

There is no odd-run cap in this theorem. The d=6 bound is larger than the previous [bit-length transfer bound](https://github.com/eliottcassidy2000/each-problem/commit/e70059c5a51d19a933b49c1813259517660cf45c) for these same markers. No polynomial upper record is assumed outside the named subsequence, and faster growth is not excluded. The [cap-free four-B result](https://github.com/eliottcassidy2000/each-problem/commit/c8a2426bc640840169f0d80bd6208b4edef17ab5) marks a different event.

## Six odd-end states

Use the longest suffix that is a proper prefix of either marker. At an odd output all but the first two odd visits live in the six-state register
```
01, 011, 11, 01101, 011011, 01101101.
```
Group each even gap g followed by an odd step into one transition. The classes g=0, g=1, and g≥2 have weights 1, t, t²/(1−t); the last class erases all older suffix information and returns to 01. A marker can occur only at the terminal odd step. Let each 111 occurrence multiply by v⁵, and each 011011011 occurrence multiply by v, where 0<t,v<1. For g=0 the six target states (in the indicated order) are 011,11,11,011011,11,011011; the middle three moves into 11 that originate at 011,11,011011 carry 111, and the last row carries the longer marker. For g=1 only rows 011 and 011011 differ from a reset, going to 01101 and 01101101. The replay verifies the literal graph by the listed transitions; the graph is strongly connected via the g≥2 reset and has a self-loop.

Write λ for the Perron root of this odd-step matrix. A fixed r-odd word of gaps determines one physical ending residue modulo 3^r. For r=floor(log₃ M), at most three distinct endpoints in the box have that same gap word. The weight of a word is t^s v^W where s is its even duration and W=5u+w its weighted marker count. Set ρ=log₂3−1, c=s+(log v/log t)W and e_T=(5U+V)/O. Over the sliding r-odd histories, the average c is at most r(ρ+(log v/log t)e_T)+o(1) on polynomial records. Each interior even step or occurrence belongs to at most r histories, and the log telescope and distinct-state harmonic error give O/T=1/log₂3+o(1) and Z≤ρO+O_seed(log T). Losing the first r windows is an O(r²/T) error in the mean. Prefix and suffix marker boundary omissions can only lower the sliding sum.

A weighted counting bound alone yields the displayed table by Jensen. A sharper finite inequality retains the lattice prefactor:
```
T ≪_(t,v) λ^r t^(−ρr) v^(−e_T r) / √r .
```
To verify the sharpening, independently shrink every g≥2 matrix edge by a fixed factor in (0,1). Irreducibility makes its Perron root strictly smaller; undoing this factor for words with at most εr such edges shows they have total tilted mass O((λ−δ)^r) for sufficiently small ε>0. Conditional on a category pattern with at least εr long gaps, the excess g−2 in those gaps consists of independent geometric variables in the tilted counting measure, and the marker counts are fixed. The geometric characteristic function bound gives O(r^−1/2) tilted mass in each unit cost interval, by the same Fourier argument as the [cap-two lattice refinement](https://github.com/eliottcassidy2000/each-problem/commit/9a03dd7066171e5dc369fceafa8d752272be35d1). Summing a hinge at the actual average-cost upper bound plus 1 now gives the asserted inequality after the factor of three for physical endpoints. This is not a stochastic assumption on orbit gaps.

## Integer comparisons

For t=2^−k and v=2^−j, the limiting bound from Jensen or the hinge is
```
liminf (5U+V)/T ≥ [1/d − log₃(λ(3/2)^k)]/j .
```
In the table, use (k,j)=(7,2),(10,3),(14,4),(19,5),(24,6). Integer positive-vector certificates bound λ by the rationals in the replay, and raising to 10000d makes each threshold comparison integer-only. A check uses h>0 and Mh<Lh; no promise of numerical convergence of the iteration is needed for the certificate.

## Archive lenses

- [Two-sided marker panels](https://github.com/eliottcassidy2000/math/commit/5aeb1f4359a2cd90cdd2fdefee0361879fab1edd) motivate retaining named events in a common physical window rather than replacing them by two independent marginal assays.
- [Enlarged integer return component](https://github.com/eliottcassidy2000/math/commit/50879851e51d283f840f9760fdfe977cd46347ae) suggests checking an exact positive-vector inequality after state compression.
- [Finite-state physical Collatz carriers](https://github.com/eliottcassidy2000/math/commit/782b499278b5be25bd0696ff786eb522aa2fc21a) distinguish a compressed symbolic audit from a carrier for the complete orbit; here only two named marker counts survive.
- [Infinite alphabet pressure atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/0cbf2faa31bd6160efaefda8481e630d8e1780a5) keeps the separate endpoint count: summing arbitrarily long gaps is useful only after named ternary endpoint capacity is also checked.

```js
const A=[
 [[1,0,0],[0,0,0],[0,0,0]],
 [[2,1,0],[3,0,0],[0,0,0]],
 [[2,1,0],[0,0,0],[0,0,0]],
 [[4,0,0],[0,0,0],[0,0,0]],
 [[2,1,0],[5,0,0],[0,0,0]],
 [[4,0,1],[0,0,0],[0,0,0]]
];
const tests=[
 [2,7,2,68448,1000000,1780],
 [3,10,3,181857,10000000,960],
 [4,14,4,332106,100000000,690],
 [5,19,5,410731,1000000000,570],
 [6,24,6,51138,1000000000,504]
];
for (let [g,k,j,l,e,c] of tests){
 [g,k,j,l,e,c]=[g,k,j,l,e,c].map(BigInt);
 const t=1n<<k,v=1n<<j,D=t*(t-1n)*v**5n;
 const M=Array.from({length:6},()=>Array(6).fill(0n));
 for(let a=0;a<6;a++)for(let b=0;b<3;b++){
  let [dest,U,V]=A[a][b];
  const weight=b===0?D/v**BigInt(5*U+V):b===1?D/t:D/(t*(t-1n));
  M[a][dest]+=weight;
 }
 const S=10n**24n;let x=M.map(()=>S);
 let mul=x=>M.map(row=>row.reduce((s,m,i)=>s+m*x[i],0n));
 for(let i=0;i<500;i++){let y=mul(x),m=y.reduce((a,b)=>a>b?a:b);x=y.map(q=>S*q/m);}
 if(mul(x).some((y,i)=>e*y>=D*l*x[i]))throw Error("Perron bound");
 // lambda*(3/2)^k < 3^(1/g-j*c/10000), compare by raising 10000*g.
 let n=10000n*g,p=k*n+10000n-j*c*g;
 const rhs=p>=0n?3n**p:1n,lhs=p>=0n?1n:3n**(-p);
 if(lhs*l**n>=rhs*(e*t)**n)throw Error("density bound");
}
console.log(tests.length);
```
