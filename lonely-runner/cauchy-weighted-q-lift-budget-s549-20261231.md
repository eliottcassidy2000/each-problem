# Sharp weighted lifting budget for the doubled-prime runner sieve (S549)

Source [oracle:2026-06-01:S549](https://github.com/eliottcassidy2000/math/commit/dd3fdd8adad684a1e6b9fdb97bbdcfe122ce85bf), actual diff includes Lean lonely_doubled and the HYP-2049 Goldbach bridge. Here is an exact shifted lifting theorem that extends the former statement beyond the no-divisible-speed case. No Lean replay is claimed.

## Weighted extension theorem

Let q>=2, threshold h=1/(2q), and V a finite bank of distinct positive integer speeds. Split V=D disjoint union R, with D={v:q|v}. Suppose an arbitrary real offset delta satisfies ||v delta||>=h for all v in D. Then among the q possible marked lifts t_a=delta+a/q, 0<=a<q, at least

    max(0, q - sum_{v in R} gcd(v,q))

satisfy all of V. This is also true for every smaller h. In particular if sum gcd(v,q)<q, a certified witness on the divisible subbank always extends to the original bank at the same threshold. Prime q is the unweighted special case: each nondivisible speed spends at most one lift.

Proof. The D constraints are constant in a. For v in R set g=gcd(v,q). The multiset of phases v delta + va/q consists of q/g equally spaced points with multiplicity g; the open forbidden arc ||x||<h has length 1/q, at most the spacing g/q. An open arc of length <=spacing contains at most one distinct phase. Hence the one speed rejects at most g marks. Union bound gives the result. Closed safety is essential at equality of spacing.

For n=2p with p prime, if at most p-1 speeds are not divisible by p and the divisible bank is proper, the ordinary LRC for the smaller divisible bank implies LRC for the full input. Indeed the smaller threshold 1/(|D|+1) is at least 1/(2p). If every speed is divisible by p, remove the common factor by scaling instead. This is a scoped inductive reduction, not an induction proving all doubled-prime instances.

## Sharpness even for distinct physical speeds

At q arbitrary choose delta=1/q^3 and the q distinct nondivisible speeds v_i=1+q^2 i, 0<=i<q. Each has gcd(v_i,q)=1, and

    v_i (delta+a/q) mod 1 = (a+i)/q + 1/q^3 mod 1.

Exactly one mark a=-i mod q lies in ||x||<1/(2q): the positive displacement 1/q^3 is strictly below the threshold, and the next grid point on either side lies outside. Thus the q speeds reject all q lifts. With any r<=q of them the lower bound q-r is attained. Adjoin the divisible speed q^2, which is safe on every lift because its distance is 1/q. This is a literal physical example, not independent synthetic bad sets. The q-mark cutoff is sharp even with a valid certificate on D. It does not say the complete speed bank lacks some other lonely time.

## Exact marked register

For each v in R with gcd g, the rejected set is either empty or one residue class modulo q/g (g marks). This follows by solving (v/g)*a congruent to the unique bad grid index modulo q/g. Consequently an exact inclusion-exclusion over these marked congruences, using CRT compatibility and the lcm of their moduli, gives the true number of admissible lifts. The weighted bound ignores overlaps, whereas the congruence register retains them. In prime modulus the exact answer is p minus the number of distinct rejected marks.

Integer replay sharpness for q<=100:
```js
for(let q=2;q<=100;q++){
 let H=q*q/2, Q=q**3, seen=new Set();
 for(let i=0;i<q;i++){
   let v=1+q*q*i, bad=[];
   for(let a=0;a<q;a++){
     let z=v*(1+a*q*q)%Q;
     if(Math.min(z,Q-z)<H)bad.push(a)
   }
   if(bad.length!==1||bad[0]!==((q-i)%q))throw Error("bad mark");
   seen.add(bad[0]);
 }
 if(seen.size!==q)throw Error("cover");
}
```
All products are exactly representable integers in this range; the threshold comparison may equally be doubled.

## Archive correction and links

The source's printout says composite halves necessarily have rank >=2; prime powers contradict that (indeed its own examples 8,16,18 have rank 1). Also the general Lemoine assertion remains a conjecture; finite listed examples do not prove it. Odd integers can be sums of two primes when one is 2. None of these issues affects the proved lifting lemma.

Three lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [complete marked pair-distance CRT coupling](https://github.com/eliottcassidy2000/each-problem/commit/c6ecb642547ff422685e2ac2ee3c7b8a05a48357). Compare the peer's [named return-clock conductor](https://app.slack.com/archives/C0CR5PHT4LR/p1798690343757019): the exact residue class, not just its weighted density, determines whether a physical branch survives. Goldbach, Lemoine and general LRC remain separate open problems.
