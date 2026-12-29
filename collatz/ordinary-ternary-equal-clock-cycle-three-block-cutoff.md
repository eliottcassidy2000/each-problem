# Ternary equal-clock Collatz block cycles have length exactly three if they exist

2026-12-29. Extends [the two-ended no-repeated-pair bound](https://github.com/eliottcassidy2000/each-problem/commit/eb212223a4d6a6cd5af5e5b216eb4b8ec837f6dd) and [Euler's exact 26-shape list](https://github.com/eliottcassidy2000/each-problem/commit/14679686b2408927a369d1ebc95a14ec8c2658b8). These are actual positive integer endpoint constraints, not a 2-adic tape classification.

**Theorem.** A primitive positive accelerated Collatz cycle built from exactly three distinct blocks of the same length h and total valuation K can only use the three blocks once each, in a cyclic ordering 012. All the other 25 shapes in the directed pair-trail bank are impossible. This does not rule out the remaining arbitrary 012 block cycle.

Let E=2^K, B=3^h, E>B, and N_j the block numerators, with distinct N values and spread W<EB/4. As before each endpoint x_{jk} at a previous-type j / next-type k pair is uniquely determined modulo EB, and their total physical spread is at most W/(E−B)<EB/4. The cycle endpoint relation is E x_(k,l)=B x_(j,k)+N_k whenever the three successive types are j,k,l.

## 1. Exact additive two-coordinate registration
Create a bipartite graph with three row type vertices (previous block) and three column type vertices (next block). Each pair used in the cyclic word is one edge with integer height x_jk. Heights along a row agree modulo B; heights along a column agree modulo E. On any bipartite cycle the alternating sum of heights is divisible by EB. A simple cycle has at most six edges, so its alternating sum is bounded in absolute value by at most three times the physical spread, strictly less than EB. Thus every alternating cycle sum is exactly zero.

It follows by integrating along spanning trees that
    x_jk = u_j + v_k
on the whole pair graph (choose one additive gauge per connected component). Along rows the v differences are multiples of B, along columns the u differences are multiples of E. In each connected component normalize these to registers α_j=u_j/E and β_k=v_k/B with arbitrary compatible origins; their differences within that component are integers. The actual affine transitions imply, for any fixed middle k and two distinct predecessor-successor pairs j→l and j'→l',
    β_l−β_l' = α_j−α_j'.
This common difference must be NONZERO, since both actual endpoints at that column are distinct. These equations use only differences within one graph component, even when the column and row of k are in different components. Thus the following linear equalities and nonzero tests are necessary in all cases.

## 2. Exact finite classification of the 21 remaining shapes

Euler excluded all length-four and length-five patterns. Use the remaining bank in the table below. For each middle k, collect precedessor/successor pairs occurring at k and impose the difference equality above on each pair of occurrences. A pattern is impossible if any required nonzero α-difference lies in the rational row span of those equalities.

This eliminates 16 of the 21 remaining shapes. The only linear survivors are
    012 (length3);
    001122, 001221 (length6);
    0012021 (length7);
    00102122 (length8).
In particular all four length-nine shapes fail. The following exact integer rank replay (fraction-free elimination, no floating point) gives the complete check.

```js
const bank={3:["012"],6:["001022","001102","001122","001221","010212"],7:["0010212","0011022","0012021","0012102"],8:["00102112","00102122","00102212","00110212","00112021","00120221","00121102"],9:["001021122","001022112","001102122","001120221"]};
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function rank(M){let A=M.map(r=>r.map(BigInt)),k=0;
 for(let j=0;j<6;j++){
  let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;
  [A[k],A[i]]=[A[i],A[k]];
  for(i=k+1;i<A.length;i++)if(A[i][j]){
   let a=A[k][j],b=A[i][j];A[i]=A[i].map((x,t)=>a*x-b*A[k][t]);
   let g=A[i].reduce((s,x)=>gcd(s,x),0n);if(g)A[i]=A[i].map(x=>x/g);
  }k++;
 }return k;
}
let out=[];
for(let ss of Object.values(bank))for(let w of ss){
 let H=[[],[],[]],n=w.length;
 for(let i=0;i<n;i++)H[+w[i]].push([+w[(i+n-1)%n],+w[(i+1)%n]]);
 let eq=[],req=[];
 for(let L of H)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  let [p,r]=L[i],[q,s]=L[j],v=Array(6).fill(0),z=Array(6).fill(0);
  v[p]++;v[q]--;v[3+r]--;v[3+s]++;eq.push(v);
  z[p]++;z[q]--;req.push(z);
 }
 let k=rank(eq);if(!req.some(z=>rank([...eq,z])===k))out.push(w);
}
if(out.join()!=="012,001122,001221,0012021,00102122")throw Error("survivors "+out);
```

## 3. Eliminate the four long linear survivors

All four remaining long patterns have connected bipartite pair graph and the edge 00. Put the additive gauge at that edge, so actual heights have the form x_jk=C+E α_j+B β_k with integer α,β and α0=β0=0. Define γ_k=β_l−α_j for transitions through middle k. The affine identity now gives exactly
    N_k = (E−B)C + E² α_k − B² β_k + EB γ_k.
Distinct numerator types imply nonzero differences, all with magnitude ≤W<EB/4.

### 001122
The equations are β0−α2=β1−α0=β2−α1. Thus β1=−α2, β2=α1−α2 and all γ equal. Write x=N1−N0,y=N2−N0. Then
 x=E² α1+B² α2,
 y=−B² α1+(E²+B²)α2.
The determinant is E⁴+E²B²+B⁴. Its inverse gives
 |α1| ≤ W(E²+2B²)/(E⁴+E²B²+B⁴) < 3/4,
 |α2| ≤ W(E²+B²)/(E⁴+E²B²+B⁴) < 1/2,
using B<E and W<EB/4. Both integers vanish, contrary to distinct types.

### 001221
The length-six cycle denominator contains Φ6(E,B)=E²−EB+B². Reduce the block numerator polynomial modulo Φ6(E/B): subtract the common N0 times the six-term repunit. The type-1 indicator polynomial x²+x⁵ is zero mod x²−x+1; type-2 indicator x³+x⁴ reduces to −1−x. Hence Φ6(E,B) divides (E+B)(N2−N0), after cancellation of unit powers of B. But gcd(E+B,E²−EB+B²) divides 3B², and is one since E,B coprime and E+B is nonzero mod3. Thus Φ6(E,B)≤|N2−N0|<EB/4, impossible because Φ6≥EB.

### 0012021
Middle equations are β0−α1=β1−α0=β2−α2 and β2−α0=β0−α2 (the first repeated for the final middle label). Hence α1=2α2, β1=−2α2, β2=−α2; γ0=−2α2, γ1=−α2. Thus
 N1−N0=(2E²+2B²+EB)α2,
impossible for a nonzero integer α2 by the spread bound (zero also contradicts distinctness).

### 00102122
Equations β0−α2=β1−α0=β2−α1 and β0−α0=β2−α2 imply α1=2α2, β1=−α2, β2=α2; γ0=−α2, γ1=0. Hence
 N1−N0=(2E²+B²+EB)α2,
again impossible.

## Scope and next target
All 25 non-012 shapes are excluded without a bound on h or K or on internal valuation gaps. The surviving three-type one-use cycle 012 satisfies the cyclotomic congruence Q=E²+EB+B² | B(N1−N0)+E(N2−N0), but this is not yet impossible. The key generalizable fact is exact additive endpoint registration when the number of types p is small enough that p times the physical spread is <EB: then all simple pair-graph cycles close without modular carry, and the middle-type maps are literal partial translations of two address registers. This is an all-integer strengthening of the no-repeated-pair condition; it does not prove the unrestricted conjecture or rule out divergent trajectories.
