# Exact time versus extra odd steps in the synchronized Collatz residue bank

The [minimal odd-budget theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798355891124659) gives common shortcut first-hit time q+3^q at exactly q odd applications for all residues modulo 2^q (q≥2). Allowing more odd applications gives a very different finite frontier. The exact minima below, with fixed total odd weight K, are for **positive integer first hits**, not formal tapes. Ordinary first-hit time is the displayed shortcut time plus K.

| q | K=q+1 | K=q+2 | K=q+3 | K=q+4 | K=q+5 |
|---|---:|---:|---:|---:|---:|
| 2 | 11 | 15 | 16 | 17 | 18 |
| 3 | 25 | 17 | 19 | 21 | 23 |
| 4 | 28 | 25 | 25 | 28 | 26 |
| 5 | 62 | 36 | 35 | 30 | 31 |
| 6 | 78 | 58 | 38 | 32 | 37 |
| 7 | 156 | 67 | 50 | 45 | 40 |
| 8 | 224 | 106 | 68 | 53 | 54 |
| 9 | 489 | 119 | 78 | 70 | 58 |
| 10 | 826 | 228 | 130 | 83 | 70 |
| 11 | >1011 | 308 | 139 | 96 | 83 |

For example, q=10 goes from shortcut time 59,059 at exact weight 10 to 70 at exact weight 15, across every one of the 1024 residues. Increasing the number of odd steps does not necessarily decrease the optimal time. There is no asymptotic upper bound for a fixed surplus asserted here.

## Reverse residue DP, with physical first-hit states

The shortcut maps use x/2 on evens and (3x+1)/2 on odds. From terminal 1, at reverse depth L and after j reverse odd moves, retain the residues modulo 3^(K−j) of all actual positive integers with first-hit depth L and j odds. The even predecessor doubles a residue in its current modulus; the odd predecessor is (2y−1)/3, allowed iff y≡2 mod 3, and then lowers the retained power of 3 by one. If j=K the odd move is not needed. The sole exception to positive first-hitting is the odd inverse of 2, which is 1. It appears only when going from depth 1 to depth 2 and is excluded. All other admissible predecessors of a positive first hitter have first-hit depth one larger. These transitions are exact on the quotient: for each retained state all representatives agree on allowed moves and on all required output residues, and each state has at least one actual representative.

For a prescribed length-q parity prefix with h odds and affine offset C, one must append a suffix of length L=T−q and K−h odds starting at an integer y with

    2^q y ≡ C (mod 3^h).

Conversely, a retained actual suffix y in that residue gives x=(2^q y−C)/3^h with the right prefix. One way to check this is that divisibility of the full inverse numerator gives every intermediate inverse divisibility: the last odd inversion is forced by reducing modulo 3, and then cancel that factor and proceed. The integral formulas ensure the right parity at each predecessor. For L≥2 the suffix has not yet reached 1 and cannot equal 2. Hence prepending any admissible prefix keeps every intermediate value positive and has no premature hit. For K>q, L=0 or 1 cannot suffice because the final shortcut step into 1 is even. Thus testing by increasing L gives exact minima, not merely an upper horizon.

## Replay

```js
function search(q,K,lim=1000){
 const M=Array.from({length:K+1},(_,j)=>3**(K-j)),needs=M.map(()=>[]);
 for(let p=0;p<2**q;p++){
  let h=0,c=0;
  for(let i=0;i<q;i++)if(p>>i&1){c=3*c+2**i;h++;}
  let m=3**h;c%=m;
  for(let i=0;i<q;i++)c=(c+(c&1)*m)/2; // invert 2^q modulo the odd modulus
  needs[K-h].push(c);
 }
 let d=M.map(()=>new Set());d[0].add(1);
 for(let L=1;L<=lim;L++){
  let e=M.map(()=>new Set());
  for(let j=0;j<=K;j++)for(let y of d[j]){
   e[j].add(2*y%M[j]);
   if(j<K&&y%3===2&&L!==2)e[j+1].add(((2*y-1)/3)%M[j+1]);
  }
  d=e;
  if(L>=2&&needs.every((a,j)=>a.every(x=>d[j].has(x))))return q+L;
 }
 return null;
}
for(let q=2;q<=11;q++)console.log(q,[1,2,3,4,5].map(s=>search(q,q+s)));
```

All stored residue operations are exact integers in this range. The code counts coverage of each named prefix separately even when different prefixes have the same required suffix residue. The lower bound >1011 at q=11,K=12 is the explicit search cutoff, not the exact value.

A simple analytic constraint on the opposite side: the all-ones prefix starts at x≡−1 mod 2^q and ends at y=(3/2)^q(x+1)−1≥3^q−1. Completing the suffix with K−q odds entails 2^L≥3^(K−q)y, so T≥q+ceil(log₂(3^(K−q)(3^q−1))). This bound is generally far below the finite minima measured here.

## Archive comparisons

- [The iterated small-prime fold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13856-L13864): one projection retaining all needed prime coordinates can work where a single coarse parity fold fails. Here the retained ternary precision changes with the number of actual inverse odd moves.
- [Semiconvergents versus additive achievability](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34324-L34328): an attainable frontier need not be monotone in the most obvious parameter. The fixed odd-weight slices here are indeed nonmonotone.
- [The all-zero interleaved staircase cycle split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57190-L57195): an exact count separates two literal families rather than averaging them. Here even and odd reverse moves likewise require distinct quotient transitions.
