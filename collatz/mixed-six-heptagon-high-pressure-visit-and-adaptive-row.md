# All six mixed heptagon patterns with a marked high-pressure visit budget

Extend [Shannon's common-target four-pattern bank](https://github.com/eliottcassidy2000/each-problem/commit/9ff2c6056fa4a014f0595fe07683fd60e2d89f9c). It gives exact maximum weighted row 336041298/128^4 for all six patterns containing two balanced blocks B (four odds) and two low blocks L (<=3 odds). The result here allows arbitrary choices among all six at *every* macro, provided the actual inverse word has a small number of visits to named high-pressure target rows. Separately, an adaptive deletion rule gives a genuinely contractive full-depth bank retaining almost all of the formal one-macro Haar weight.

Denote D=128^4, B0=336041298/D, g_min=3^8/D. Let R(y) be the full six-pattern reciprocal gain row at root y, periodic modulo M=3^14=4782969. Call a target high if R(y)>1/2. Exact joint rows give the following:
    threshold   # rows strictly above threshold
       1/2        245440  (5.13154068%)
       2/3         67488
       3/4         26740
       1             768
All counts refer to named ternary residues, not independent events at successive physical times. Integrating R gives 6(35/128)^2(64/128)^2; the integral is not a uniform bound.

## 1. Full six-pattern tape, bounded number of marked high visits

For any inverse history of m macros (28 shortcuts each), write h for the number of high **targets** along that history. All six patterns may mix arbitrarily. Put λ=(1/2)/B0. For s=39/40, multiply the gain of a history by λ^h. At each target y, sum the outgoing inverse G^s (where G is real forward multiplier); it is <=g_min^(-1/40)R(y), since G>=g_min. Including λ on high y turns this into a uniform bound <=g_min^(-1/40)/2. Iterate the actual nonnegative rows; no mixing independence used. Undo the discount on histories h<=2m/5. Their entire G^s mass is <=
    [g_min^(-1/40)(1/2)^(3/5)B0^(2/5)]^m < (19/20)^m.
Exact comparison at exponent 200:
    336041298^80 D^5 20^200
       < D^80 2^120 3^40 19^200.
Thus for every physical root y>12, all such histories with h<=2m/5 have total charge over all m <20/(y−12)^s. This keeps arbitrary switches, clusters, and all six patterns. At s=1 it instead permits h<=3m/4, since [(1/2)B0^3]^(1/4)<1 by the same integer comparison. The physical conversion is exactly as in Shannon: each macro contains only seven-blocks of <=4 odds, their affine forward offset is bounded by 12 in all compositions. Sources are larger than y>12 and identified by their actual word. This is a first-power or subcritical estimate for the specified high-visit sector, not a guarantee that any arbitrary history belongs to it.

## 2. Adaptive all-root grammar with almost no mean loss

For each actual target y, sort the six named pattern row numerators increasingly (ties by fixed order); take the largest prefix whose sum does not exceed a cap. This is a measurable, exact finite ternary table, independent of the preceding pattern. At cap 3D/4 the number of retained patterns is at least four at every target, and equals five on 26,729 of the 4,782,969 target residues, four on just 11, and six on 4,756,229. Since allowed zero-weight patterns are counted also, this is a pattern-alphabet count; positive-weight pattern count goes from 11,046,549 to 11,019,798 over the table. The exact removed integrated numerator is 2,723,397,459,336 out of 143,994,151,526,400, or 1.891325%. Uniform G^s row <= (3/4) g_min^(-1/40)<49/50 by the same exponent-40 comparison; total actual charge <50/(y−12)^s.

At cap floor(.99 D) (linear s=1), every target keeps six or five patterns: only 904 residues need a deletion, and the removed integrated numerator is 124,775,543,043, or 0.0866532%. Then every history in this adaptive forest pays the linear price <100/(y−12). This is more permissive on almost every row than a fixed four-pattern alphabet. It deliberately drops some actual arithmetic transitions at the rare pressure rows; it cannot establish that an unrestricted divergent orbit avoids them.

Exact integral row recurrence and replay: use Shannon's calc for all six pattern arrays; the following common-target scans were executed.
```js
let cap=128**4*3/4, hist=Array(7).fill(0),mass=0n,lost=0n;
for(let i=0;i<table[0].length;i++){
 let a=table.map(row=>row[i]).sort((x,y)=>x-y),s=a.reduce((x,y)=>x+y,0),k=6;
 mass+=BigInt(s);
 while(s>cap){let z=a[--k];s-=z;lost+=BigInt(z);}
 hist[k]++;
}
console.log(hist,String(mass),String(lost));
```
Use cap=Math.floor(.99*128**4) for the second scan. Count high rows directly by summing the six numerators, without sorting.

The difference between §§1 and 2 matters: §1 keeps the full grammar but selects whole histories by actual high-row visits; §2 modifies the local alphabet at particular target residues. Neither counts such visits along a single unknown positive trajectory. The remaining task for Collatz is an arithmetic bound on those recurrence visits or a connection to the unresolved physical first-birth marks. The [sharp positive-winding seam](https://github.com/eliottcassidy2000/each-problem/commit/95db9fa718b34a3f0cab57c05d1fccbf9cb412f5) gives a separate real-height fence.
