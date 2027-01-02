# Prime witness classification for a consecutive core plus one speed

Chronological transfer 2557: [actual S36](https://github.com/eliottcassidy2000/math/commit/e00d928e4bde1fbd4b54193bb8aca11ffc71069e) conjectures that primitive covering 13-sets cover only a bounded number of primes, contrasting them with the tight consecutive family. Without an additional bounded-height hypothesis this is false even with a uniform strictly positive margin, as the prior [divisibility bank construction](https://github.com/eliottcassidy2000/each-problem/commit/cd56024510b5c50d1fa2de39b2f0cc36b9a57a81) already suggests. The new result is an exact large-prime residue classifier for a specific primitive covering family.

For m>=3 consider S={1,...,m-1,V}, V>=m. The desired threshold is 1/(m+1). For a prime p, call p blocked if there is no numerator a mod p with min_{s in S} ||sa/p||>=1/(m+1).

## Theorem

For every prime p>2(m-1)(2m+1)(m+1),

p is blocked iff V=0 or V=+m or V=-m mod p.

For m=13, the cutoff improves to the SHARP p>337 by finite exact replay up to the theoretical cutoff 9072. At p=337, V=26 mod337 is an additional blocked phase. Therefore for all p>337 and V>13, all blocked primes are exactly the large prime divisors of V(V-13)(V+13). The assertion concerns the complete literal prime grid, not a random phase model.

## Proof

1. Reduce the apex V mod p to its least absolute representative v in [0,p/2], since sign does not change a distance. The consecutive+apex grid is identical to the consecutive+v grid. If v=0 it fails everywhere; if v=m it is the full consecutive family {1,...,m}, whose maximum is 1/(m+1) and whose equality times are reduced fractions with denominator m+1. The latter follows by the m+1 mutually separated circle points 0,t,...,mt: equality forces a regular (m+1)-gon. No prime p>m+1 can witness equality.

2. The consecutive core is safe throughout the literal interval
I=[1/(m+1), m/((m+1)(m-1))],
of length 1/(m^2-1), because j*t lies between 1/(m+1) and 1-1/(m+1) for all 1<=j<m. If p is blocked, all L consecutive integer numerators a with a/p in I must have their centered apex residues strictly between -p/(m+1) and p/(m+1). Consecutive such residues differ by a number in (-2p/(m+1),2p/(m+1)), which lies inside (-p/2,p/2) for m>=3. Thus each difference is the SAME centered representative of V. The whole progression stays within a range of length 2p/(m+1); consequently (L-1)v<2p/(m+1). But L>=p/(m^2-1)-1, and p>=4(m^2-1) implies L-1>=p/[2(m^2-1)]. Hence v<4(m-1). This converts a potentially huge discrete phase into a bounded physical runner.

3. If 1<=v<m, the added runner is redundant and the maximum is 1/m. If v>=m and m does not divide v, the same value is attained at t=1/m. If v=rm, r>=1, the exact integer apex theorem of [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/48fd0ed0de8a81dc14d22d63ad5ee954a5acd53e) gives maximum r/(rm+1) (for r=1 this is the consecutive case, for r>=2 the cited proof applies). For completeness the elementary circle gap proof is: if h=min ||s t||>1/(m+1), the m old points 0,t,...,(m-1)t have all gaps >=h and <2h. Inserting mt, which is separated by h from all old nonzero points, must place it in a gap with 0 as an endpoint, yielding ||mt||<=1-mh. Then h<=||rmt||<=r(1-mh), as required, and t=r/(rm+1) attains equality. Consequently except v=0 or m, the maximum exceeds 1/(m+1) by at least epsilon=1/[(2m+1)(m+1)], the gap at v=2m.

4. Since the reduced runner speeds are <=4(m-1), moving to the nearest p-grid point costs at most 2(m-1)/p in the minimum distance. For the asserted cutoff, this is smaller than epsilon. This contradicts blockedness. The cutoff implies p>=4(m^2-1) since 2m+1>=2. Both directions proved.

## Sharp finite cutoffs for m<=13

Check every prime m+1<p<=H=2(m-1)(2m+1)(m+1). For p<4(m^2-1) check all centered phases 0<=v<=floor(p/2); above that threshold only 0<=v<4(m-1) need checking by step 2. Literal integer test is (m+1)*min(a*s mod p,p-a*s mod p)>=p for every runner. There are 215,546 prime/phase comparisons over m=3,...,13, no unexpected successful phase where the theorem predicts blocked, and the following last additional blocked phases:

| m | count of exceptional (p,v) beyond the two residue conditions, p>m+1 | largest exceptional p | witness centered v |
|---:|---:|---:|---:|
|3|4|17|6|
|4|15|41|13|
|5|22|43|10|
|6|54|79|19|
|7|56|97|14|
|8|110|127|16|
|9|187|151|18|
|10|260|211|31|
|11|320|241|22|
|12|474|313|37|
|13|545|337|26|

Here the two centered forbidden phase conditions are v=0 and v=min(m,p-m), valid even for m+1<p<2m. The all-prime theorem handles the infinite tail, so the last exceptional primes are certified cutoffs rather than a finite extrapolation.

```js
let f=new Uint8Array(9073),ps=[];
for(let p=2;p<=9072;p++)if(!f[p]){ps.push(p);for(let j=p*p;j<=9072;j+=p)f[j]=1;}
let checks=0,rows=[];
for(let m=3;m<=13;m++){
  let H=2*(m-1)*(2*m+1)*(m+1),count=0,last=null;
  for(const p of ps){
    if(p>H)break;if(p<=m+1)continue;
    let G=[];
    for(let a=1;a<p;a++){
      let ok=true;
      for(let j=1;j<m;j++){let z=a*j%p;if((m+1)*Math.min(z,p-z)<p){ok=false;break}}
      if(ok)G.push(a);
    }
    let vmax=p/2|0;if(p>=4*(m*m-1))vmax=Math.min(vmax,4*(m-1)-1);
    for(let v=0;v<=vmax;v++){
      let hit=G.some(a=>{let z=a*v%p;return (m+1)*Math.min(z,p-z)>=p});
      let expected=v!==0&&v!==Math.min(m,p-m);
      if(hit!==expected){if(hit)throw Error("unexpected");count++;last=[p,v];}
      checks++;
    }
  }
  rows.push([m,count,last]);
}
if(checks!==215546||rows.at(-1)[1]!==545||rows.at(-1)[2].join()!=="337,26")throw Error("census");
console.log(rows);
```

## Consequences for the archived prime-basis route

For m=13, take V a sufficiently large multiple of lcm(1,...,B) with B>=14. The 13 distinct speeds are primitive (1 is present) and cover all denominator divisibility tests <=14, yet every rational denominator <=B is blocked, including every prime there. The exact maximum V/[13(V+1)] tends to 1/13, so the strict margin tends to 1/182 and is uniformly positive, for example >=1/(2*182) when V>=28. Thus no uniform bounded prime bank can certify the arbitrary primitive covering family even with strict margin; the bounded-height escape hypothesis is essential.

Meanwhile for this very family after 337 the blocked primes come from the three residue classes 0,+13,-13, not just 0. For V>13 they have total log mass <=log[V(V^2-169)], since their product divides that positive integer. This yields a deterministic finite-height prime budget and suggests a small CRT bank with three marked target phases. It does not classify all covering tuples, prove the unrestricted LRC, or imply any prime occurrence for the Sierpiński sequences. It is a local structural analogue of keeping actual guard phases rather than an unmarked count.
