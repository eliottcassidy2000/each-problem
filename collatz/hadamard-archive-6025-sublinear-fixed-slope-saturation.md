# S6025 — sublinear common-slope endpoint saturation on every odd modulus

Source: [paired tournament tilings, signed eighth wedge, hidden Collatz translation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paired_tilings_multiplication_wedge_20261209/README.md), adjacent [3→27 Paley hybrid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley27_moore7_pollock_three_five_20261209/README.md). The old endpoint theorem reaches exactly 2^s u residues modulo M=3^s u after r>=s+u−1 switches of two-step packets OE/EO; we reduce the sufficient switch count to s+O(sqrt(u) log u) uniformly, including composite u.

## Exact finite compiler bound

Let gcd(u,6)=1, a=3/4 mod u, and S_r={sum_(j=0)^(r−1) b_j a^j : b_j in {0,1}}. For every divisor d>1 of u define

    B(d)=min_b [ b floor((d−1)/(2^b−1)) + ceil(log2(1+ ((d−1) mod (2^b−1)))) ],

where b>=1 ranges over 4^b−3^b<d. Set B(1)=0 and R(u)=max_(d|u) B(d). Then

    S_r = Z/uZ whenever r>=R(u).

In particular all M=3^s u endpoint profiles have their full 2^s u states at r>=s+R(u). The two-step intercept constants and 1/4 scaling in the source are harmless. This is a bound on *different seeds/words* realizing endpoints, not simultaneous actions on one stabilized integer.

Proof: a block of b successive powers has 2^b distinct subset sums modulo d when 4^b−3^b<d. Multiply by 4^(b−1) and remove the common unit of the starting position. The integer sums use weights 3^j 4^(b−1−j). Their span is 4^b−3^b; all are distinct by taking the first differing coefficient modulo the next power of 3 (nonzero coefficient ±1). The same holds of a shorter block.

If S_r is not full, its stabilizer H is a proper subgroup, and the quotient is Z/dZ with d>1 dividing u. The projected sumset is aperiodic, so repeated [Kneser addition](https://arxiv.org/abs/1303.3539) for its nonempty constituent block sumsets gives cardinality at least 1+sum(block cardinality − 1): any partial sumset stabilizer persists to the full sumset, so all partial sums also aperiodic. Choose floor((d−1)/(2^b−1)) full b-blocks plus a shorter tail of length ceil(log2(1+remainder)), which is <=b. By the preceding distinctness lemma their sumset must have cardinality >=d, contradiction. Extra bits can be set to zero. This proof adapts block sizes to the *actual* hidden quotient, rather than assuming the full carrier is prime.

Choosing b=floor(log_4 d) suffices and 2^b>sqrt(d)/2. Thus R(u)=O(sqrt(u) log u); no linear bound is needed apart from small quotients. For d=7 the exact bound 6 is attained (a=−1). At a prime p>=5, an optional second bound uses [Dias da Silva–Hamidoune restricted addition](https://doi.org/10.1112/blms/26.2.140): take b<=ord_p(a) distinct successive powers, whose floor(b/2)-element subset sums number at least min(p, floor(b²/4)+1). Combining such blocks with Cauchy–Davenport gives R(p)<=min_b b ceil((p−1)/floor(b²/4)) for b>=2, and the preceding geometric-block bound remains valid. For order at least ceil(2sqrt(p−1)), this takes only that many powers (choose b accordingly). For all primes, use the better bound; no order conjecture is needed.

For modulo 3^s, hold the last s switches fixed. The first differing ternary valuation separates their 2^s choices. All earlier coefficients vanish modulo 3^s but form a unit-scaled copy of S_(r−s) modulo u. CRT combines them exactly. If u=1, r>=s suffices as before.

## Exact replay

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function cap(d){
 let best=d-1;
 for(let b=1;4**b-3**b<d;b++){
  let q=Math.floor((d-1)/(2**b-1)),rem=d-1-q*(2**b-1),tail=0;
  while(2**tail-1<rem)tail++;
  best=Math.min(best,q*b+tail)
 }return best
}
let total=0,maxActual=0,witness=[],steps=0,fail=0,maxBound=0;
for(let u=5;u<=2001;u+=2){
 if(gcd(u,3)>1)continue;
 let inv=0;for(let i=1;i<u;i++)if(4*i%u===1){inv=i;break}
 let a=3*inv%u,S=new Uint8Array(u);S[0]=1;
 let w=1,count=1,r=0;
 while(count<u){
  let T=S.slice();for(let i=0;i<u;i++)if(S[i]&&!T[(i+w)%u]){T[(i+w)%u]=1;count++}
  S=T;w=w*a%u;r++;steps+=u
 }
 let B=0;for(let d=2;d<=u;d++)if(u%d===0)B=Math.max(B,cap(d));
 if(r>B)fail++;
 if(r>maxActual){maxActual=r;witness=[u]}else if(r===maxActual)witness.push(u);
 total++;maxBound=Math.max(maxBound,B)
}
console.log(total,maxActual,witness,steps,fail,maxBound)
```

666 moduli, 8,955,290 literal residue updates, zero failures. Max actual saturation is 26 at u=1267=7*181=4^5+3^5, where a^5=-1 and a has order 10. Its sizes for r=0..26 are 1,2,4,8,16,32,48,72,108,162,243,324,432,576,768,1024,1105,1159,1195,1219,1235,1251,1259,1263,1265,1266,1267. The worst certified generic bound in this finite range is 324, so the observed actual threshold is much smaller and no universal logarithmic bound is inferred. At u=19 actual 6, bound 12; u=181 actual 10. The old bound u−1 is exact only in certain small low-phase controls, e.g. 7.

## Dictionary

S6024's positive-Fourier margin identifies support closure by a hidden annihilator. This proof uses the *actual stabilizer quotient* of the subset-sum support and charges it by Kneser, so the two approaches meet on a concrete quotient invariant. S6023's five-clock distinguishes same-phase samples from distinct phase; here a^5=-1 at 1267 causes the signed pair repeat and slows saturation. S6012's guarded inverse Collatz pressure is a separate marked branch condition. Littlewood S313's gapless level-uniform marking vector also achieves intervals by physical feasible increments, whereas these unequal multiplicative weights require actual cyclic sumsets. The larger endpoint ambiguity strengthens the need for a stabilized-seed descent certificate, not a claim that Collatz is false or proved.
