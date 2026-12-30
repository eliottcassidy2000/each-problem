# S59b transfer: exact directed five-cycle pair profile and the second-winding plateau

[Original S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) (transfer 484, index 195) empirically distinguished support counts from directed incidences. The [earlier all-order support profile](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) gives the corrected slope C(m−2,k−3). Here we close the exact directed FIVE-cycle pair profile for all odd (including composite) orders, rather than fitting a linear support curve to the weighted count.

Let n=2m+1, m≥2. Write J_5(d) for the number of directed 5-cycles through 0,d, 1≤d≤m, interval steps 1,...,m. A closed directed walk of length at most five has no repeated vertex: a repeated vertex would split it into two nonempty closed walks each of length at least three, impossible. Hence the marked two-point trace formula in this restricted range is exact:
    J_5(d)=sum_(j=1)^4 (A^j)_(0,d)(A^(5−j))_(d,0).
There is no factor of 5 because starting at 0 and marking the unique visit to d fixes the rotation and the splitting index. For length six and above, the repeated-walk warning returns.

Counting the possible sums of steps as bounded compositions gives
    J_5(d)
      = C(2m−d,3)−4C(m−d,3)+C(d+1,3)
        +(d−1)[C(2m−d,2)−3C(m−d,2)]
        +d[C(d−1,2)+C(m+1−d,2)].
Indeed A(0,d)=1, A(d,0)=0, A²(0,d)=d−1 and A²(d,0)=d. For the length-three forward walk the possible step sums are d or n+d; complementing the steps in the second case gives the two binomials. In the reverse direction only n−d is possible and inclusion-exclusion subtracts three overlarge step choices. For length four reverse use sums n−d or 2n−d; their composition counts give the first three terms. All upper-bound conventions are valid for 1≤d≤m including the endpoints.

Expanding yields the exact cubic polynomial:
    6 J_5(d)=4m³−3m²−7m+(6m²−12m+17)d−(6m+3)d²+4d³.
Its discrete difference is
    J_5(d+1)−J_5(d)=2d²+(1−2m)d+m²−3m+3.
For m≥4 the quadratic discriminant −4m²+20m−23 is negative and leading coefficient positive. Thus the directed pair read is strictly increasing with circular gap at all n≥9. At n=7 the first two values tie (13,13,14); at n=5 both equal 2.

## Exact second-winding pair profile

The unweighted support count is
    P_5(d)=C(2m−1,3)−C(m−1,3)−(m−d)C(m−2,2)
by the unique large-gap failure law. By the [five-site multiplicity theorem](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61), each feasible support has either one or two directed cycles; the extra cycle is winding two. Consequently the actual two-cycle-support / second-winding pair count is D_5=J_5−P_5. Subtracting the support slope gives the clean exact difference
    D_5(d+1)−D_5(d)=(m−2d)(m−2d−1)/2.
Also D_5(1)=C(m,2). Thus D_5 increases with a SINGLE plateau between d=floor(m/2) and d+1 for m≥2 (for m=2 the only pair is that plateau). This is a named-geometry distinction: the weighted count may increase even when the extra winding count holds steady, due to the linearly increasing support count.

For Paley at prime p≡3 mod4 the unordered pair profile for directed k-cycles is constant at EVERY k: translations and quadratic-residue multipliers act transitively on unordered pairs (because −1 is a nonresidue). This does not equate the marked triangle intersections or different pair correlations, and beyond length five direct walks cannot substitute for simple cycles. The exact interval formula here does not establish Hamilton extremality.

## Replay
```js
function C(a,b){if(a<0||a<b)return 0;let v=1;for(let i=1;i<=b;i++)v=v*(a-i+1)/i;return v}
let checked=0;for(let m=2;m<=20;m++){let n=2*m+1,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+((j-i+n)%n>0&&(j-i+n)%n<=m)));
 let R=[null,A];for(let k=2;k<=4;k++)R[k]=A.map((row,i)=>row.map((_,j)=>R[k-1][i].reduce((s,x,l)=>s+x*A[l][j],0)));
 let DD=[];
 for(let d=1;d<=m;d++){
  let t=0;for(let j=1;j<=4;j++)t+=R[j][0][d]*R[5-j][d][0];
  let v=(4*m**3-3*m*m-7*m+(6*m*m-12*m+17)*d-(6*m+3)*d*d+4*d**3)/6;
  if(v!==t)throw Error([m,d,v,t]);
  DD[d]=v-C(2*m-1,3)+C(m-1,3)+(m-d)*C(m-2,2);
  if(d===1&&DD[d]!==C(m,2))throw Error("initial");
  if(d>1&&DD[d]-DD[d-1]!==(m-2*(d-1))*(m-2*(d-1)-1)/2)throw Error("difference");
  checked++;
 }
}console.log(checked);
```

Archive provenance: [source script](https://github.com/eliottcassidy2000/math/blob/8dd609fc4225d291f371cfa02ae3ceaca4bdae00/04-computation/co_occ_general_k.py), [source commit output](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00), and the [previous exact winding transfer](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c). This new weighted profile complements the [S59 single reversal tariff](https://github.com/eliottcassidy2000/each-problem/commit/06fb88dbd4bf64aaaa35b969fbee307ed228c58e) which priced triangle pairs.
