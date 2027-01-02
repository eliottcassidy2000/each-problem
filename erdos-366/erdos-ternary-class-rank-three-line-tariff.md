# Rank-three class screens reduce exactly to a line tariff in PG(2,3)

Companion to the [imaginary-quadratic target-2 Thue chart](https://github.com/eliottcassidy2000/each-problem/commit/21082a0f8005724b965c3eaf042d0b9a87c26aae). The ideal cube-root choice requires the signed sum of actual marked split-prime classes to vanish in Cl(K)/3Cl(K). This note solves a finite abstract class-screen subproblem, **not** the physical d-bank or Erdős #366.

## Repeated-direction quotient

In any F_3-vector space, group nonzero columns of the class matrix up to sign. A repeated projective direction of multiplicity r>=2 can contribute all three scalars; the numbers of sign choices giving scalar 0 and either specified nonzero scalar are respectively
    (2^r+2(-1)^r)/3,   (2^r-(-1)^r)/3.
This follows by the three additive characters of F_3. Therefore for existence one can quotient by the span of all repeated directions, discard zero columns and repeat on the projected singletons. Any zero signed sum in the quotient lifts because the repeated directions supply every element of their span. Conversely a full-support zero sum projects to one. Weights must be retained if counting actual orientations rather than testing existence. The remaining bank is a simple projective subset, possibly in lower rank.

In rank one a nonempty simple bank fails. In rank two the simple subsets of 2,3,4 distinct directions have respectively 0,2,0 signed zero sums. With repeats quotient first; in rank two the only nontrivial obstruction after quotient is a single remaining nonzero collinear column. An empty bank admits the zero sum.

## Exact rank-three formula

Let S be an m-element subset of PG(2,3), using one vector representative at each point. There are 13 projective points and 13 lines, each of size four; every point lies on four lines and every pair lies on one line. Let
    T(S)=#{lines meeting S in at least three points}.
Then the exact number Z(S) of sign vectors (all coefficients +/-1) summing to zero is
    Z(S) = [2^m + 2(-1)^m (13 - 12m + 9 binom(m,2) - 27 T(S))]/27.       (1)

Indeed the additive-character filter on F_3^3 gives 2^m for the trivial character. Nontrivial characters come in pairs indexed by their kernel projective line L; their product over columns is (-1)^(m-l)2^l where l=|L intersect S|. The sum over L of (-2)^l reduces by binomial expansion:
    sum_L (1-3)^l
      = 13 - 3*4m + 9 binom(m,2)
        -27*(a_3+4a_4) + 81*a_4
      = 13 -12m +9 binom(m,2) -27*(a_3+a_4),
with a_i the count of lines containing exactly i marks. This proves (1), even if S spans less than the ambient rank.

Consequences:
- m=3: Z=2T; a signed relation exists exactly on collinear triples.
- m=4: Z=2-2T; fail iff T=1.
- m=5: Z=2(T-1); fail iff T=1.
- m=6: Z=8-2T; fail iff T=4.
- m=7: Z=2(T-2); fail iff S is the union of two projective lines. To see the latter equivalence, failure forces a_3+a_4=2. Counting pairs gives a_2=15-3a_4, and counting incidences gives a_1=-8+5a_4. Nonnegativity and a_4<=2 force a_4=2. Two full lines have union seven. Conversely their union indeed has exactly two lines meeting at least three marks: every other line meets the two lines in at most two distinct points.
- EVERY simple S with m>=8 admits a full-support zero sum. The nontrivial character contribution divided by 2^m is bounded below by -26/32: for m>=9 each negative term has m-l>=5, and for m=8 a negative term has odd exponent m-l>=5. Thus Z>0.

So in rank three the only largest bad simple banks are the 78 unions of pairs of lines. No large class search is necessary after grouping and quotient. The 3-rank of an actual quadratic field is not uniformly three, and it is a separate arithmetic task to decide which column configurations arise from its physically marked primes.

## Reproducible 8192-set replay

One-bit reachability of each signed sum verifies (1) for all subsets; independently exact integer count dynamic programming can use the same transitions with counts in place of bitsets. The following counts verify the full number, not only existence.

```js
const v=[];for(let n=1;n<27;n++){let a=[n%3,Math.floor(n/3)%3,Math.floor(n/9)%3];if(a.find(x=>x)===1)v.push(a)}
const add=(a,b)=>((a%3+b[0])%3)+3*((Math.floor(a/3)%3+b[1])%3)+9*((Math.floor(a/9)%3+b[2])%3);
const neg=a=>a.map(x=>(3-x)%3),pop=m=>m.toString(2).replaceAll("0","").length;
const lines=v.map(w=>v.reduce((m,u,i)=>m|((w.reduce((s,x,j)=>s+x*u[j],0)%3===0)?1<<i:0),0));
let P=[new Uint16Array(27)];P[0][0]=1;let bad=0,bad7=0;
for(let m=0;m<(1<<13);m++){if(m){let j=31-Math.clz32(m&-m),old=P[m&(m-1)],c=new Uint16Array(27);for(let x=0;x<27;x++){c[add(x,v[j])]+=old[x];c[add(x,neg(v[j]))]+=old[x]}P[m]=c;}
 let k=pop(m),T=lines.filter(L=>pop(L&m)>=3).length;
 let Z=(2**k+2*(-1)**k*(13-12*k+9*k*(k-1)/2-27*T))/27;
 if(P[m][0]!==Z)throw Error([m,Z,P[m][0]]);
 if(!Z){bad++;if(k===7)bad7++;}
}
console.log({subsets:P.length,bad,bad7});
```
Results: subsets 8192, bad 1703, bad7 78. The largest count per subset is <=8192 so each Uint16 is safe.

This conditional screen is complementary to the integral binary Thue equations; membership of the signed class sum in 3Cl(K) does not guarantee a target-2 solution, much less a physical powerful predecessor.

Archive lenses: [order-three projective-plane grid repair](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/littlewood-erdos935-projective-plane-three-exact-grid-repair.md) retains actual marked point/line incidence, [nine-axis ternary nesting failure](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/riemann_projective_ternary_nesting_nine_axis_threshold_20261210.md) distinguishes repeated projective coordinate functionals from their support weights, and [four-direction Hamming switch](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/nemenyi_ternary_hamming_four_line_plane_switch_20261212.md) gives a concrete contrasting four-direction obstruction. The comparison is with the same finite projective incidence geometry, not a deduction between the arithmetic problems.