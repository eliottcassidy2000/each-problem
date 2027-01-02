# Transfer 790: S19 cluster-gcd ladder with absolute prime-power caps

Chronological source logical index 3072, kind-pasteur:2026-07-06:S19, [269f99c18b2c6dc5bd448afa3c5eff9642efb295](https://github.com/eliottcassidy2000/math/commit/269f99c18b2c6dc5bd448afa3c5eff9642efb295). Read the actual LRCClusterGcdSharp.lean proof (periodic block split, coprime permutation, arc_grid_count, tooth_visit_count_sharp and gap_gcd_rung_sharp). Its upper bound (4/25)D+3w can be sharpened to an exact ceiling. More importantly a full set of prime-power cuts eliminates dependence on the size of the outsider speeds.

Assume the source's hypotheses: 12 nonzero integer speeds, gcd of their absolute values one, a cited lonely-runner margin at least 1/(m+1) for every smaller m-family, and no time with all distances at least 2/25. For a set of at most s<=6 outsiders let D divide all complementary speeds.

**Claim.** D divides the following fixed integer, indexed by s=1,...,6:
```
1
2
12
504
7469280
4476033299807002618520357268703756800
```
In particular the largest possible prime divisor of such a common divisor is 113, and the largest possible 2-adic valuation is 9. These are necessary caps, not existence assertions for the no-margin family or an unrestricted lonely-runner result.

Proof. On the D copies of a time, let g=gcd(|w|,D), P=D/g. The phase multiset visits a rotated P-grid exactly g times. An open arc of length 4/25 contains at most ceil(4P/25) grid points, by lifting the circular interval to a real interval of length 4P/25; the residues in that lifted interval are distinct. The bound is attained for some phase. Hence the exact maximal bad visits are g ceil(4P/25), independently of the speed's absolute height. In particular D<=sum outsider g ceil(4D/(25g)) whenever the complementary core is clear, as in the source proof. This alone replaces the original error term 3w by an error strictly less than g.

Apply this at EVERY p^e dividing D, making the core the complete set of speeds divisible by p^e. Because the speed tuple is primitive, at least one speed has valuation zero. The core contains the prescribed complement (at least six speeds), and its size is at most eleven, so the cited smaller-family margin is strictly above 2/25. Write the sorted valuations of the r_e<=s outsiders as v_i<e. At the grid of p^e copies centered at this core's clear time, coverage forces the literal inequality
```
sum_{i:v_i<e} p^v_i ceil(4 p^(e-v_i)/25) >= p^e.
```
Every e has its own allowed clear time; we did not require them to be the same. At e=1 all zero valuations contribute ceil(4p/25); if p>=150, the total proportion is strictly less than 6(4/25+1/p)<=1. Thus only the 35 primes <150 need be tested.

The finite recursion starts with r=1,...,6 zero valuations. At e=1 (and each successive e) reject if the displayed sum is too small; otherwise record e as a possible upper endpoint for every outsider count >=r, and append any number 0,...,6-r of new valuations equal to e before testing e+1. This exhausts every valuation profile of the necessary inequalities. The recursion terminates: if the greatest existing valuation is v and e-v>=8, all periods are at least 256, and each term's relative mass is less than 4/25+1/256; six are insufficient. No branch has more than six insertion groups. Hence no branch reaches e=50.

Exact census of the 592 visited states over all 35 primes gives the maximum surviving exponent for at most s outsiders (zero means the prime is disallowed):
```
p : caps(s=1,2,3,4,5,6)
2 : 0,1,2,3,5,9
3 : 0,0,1,2,3,5
5 : 0,0,0,0,1,2
7 : 0,0,0,1,1,2
11 : 0,0,0,0,0,1
13 : 0,0,0,0,1,2
17 : 0,0,0,0,0,1
19 : 0,0,0,0,1,2
23 : 0,0,0,0,0,1
29 : 0,0,0,0,0,1
41 : 0,0,0,0,0,1
47 : 0,0,0,0,0,1
53 : 0,0,0,0,0,1
59 : 0,0,0,0,0,1
71 : 0,0,0,0,0,1
83 : 0,0,0,0,0,1
89 : 0,0,0,0,0,1
101 : 0,0,0,0,0,1
107 : 0,0,0,0,0,1
113 : 0,0,0,0,0,1
```
Every unlisted prime has six zero caps. Taking products of the prime powers gives the claimed integer divisibility caps. The maximizing profiles, e.g. (0,0,1,2,3,5) for p=2 and e=9, only certify feasibility of this discrete tariff, not simultaneous coverage by geometric combs.

Replay (exact BigInt arithmetic):
```js
let primes=[];for(let p=2;p<150;p++)if(!primes.some(q=>p%q===0&&q*q<=p))primes.push(p);
let results=[],nodes=0;
for(let p of primes){
 let P=BigInt(p),powers=[1n];for(let i=1;i<=50;i++)powers.push(powers[i-1]*P);
 let Max=Array(7).fill(0);
 function rec(e,v){
  if(e>=50)throw Error("bound");nodes++;
  let m=powers[e],sum=0n;
  for(let j of v){let per=powers[e-j];sum+=powers[j]*((4n*per+24n)/25n)}
  if(sum<m)return;
  let r=v.length;
  for(let s=r;s<=6;s++)Max[s]=Math.max(Max[s],e);
  for(let q=0;q<=6-r;q++)rec(e+1,v.concat(Array(q).fill(e)));
 }
 for(let k=1;k<=6;k++)rec(1,Array(k).fill(0));
 if(Max[6])results.push({p,Max:Max.slice(1)});
}
console.log(results,nodes);
console.log(Array.from({length:6},(_,i)=>results.reduce((v,r)=>v*BigInt(r.p)**BigInt(r.Max[i]),1n).toString()));
```
The prime-power nested cuts differ from a single total-size bound. In particular for any fixed p, increasing valuation gaps cannot be compensated by increasing the outside absolute heights. A remaining question is whether different prime cuts can share their marked outsider coverage; the product cap does not assume that they can.
