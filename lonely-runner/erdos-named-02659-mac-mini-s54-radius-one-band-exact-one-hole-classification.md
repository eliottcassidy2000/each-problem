# The radius-one band does not force the consecutive base: exact one-hole patch rule

Transfer 377/5399, source index 2659, [mac-mini S54/HYP-3737](https://github.com/eliottcassidy2000/math/commit/05ee40b924659b9d5a83e89ff7c08c28a4ef04d2).
Source claims (with a caveat) that the radius-one band n<D<=2n−2 forces the consecutive core at n>=12. It also says a single outlier covers at most three time residues, and assumes the smallest joint divisibility outlier is the only one. Both require correction: a nonunit covers gcd(v,D) zero residues, and any multiple of the lcm covers the joint obligation. In fact infinitely many nonconsecutive cores pass the **whole composite-inclusive band** even with speed cap n(n−1).

## 1. Exact modular patch theorem

Let n>=5, m=n−1, A=[1,m] without i, and let b be any positive integer outside A. Define the band radius at modulus D as max over x mod D of min_{v in A union {b}} |vx|_D, with absolute least residue |.|_D. The set covers q=2,...,n by divisibility and every modulus n<D<=2n−2 with radius <=1 **if and only if**:

(i) n|b; and i|b if 2i>m.
(ii) For every D in [n+i,2n−2] with gcd(i,D)=1, b is congruent to 0, i, or −i mod D.

Proof. In the zero-radius layer q<=n, n is absent, and the only additional missing divisibility obligation is q=i when i>m/2. For the band, divide time residues x into units and nonunits. For a nonunit, with order q=D/gcd(x,D)<=D/2<=m, the only way to reach absolute residue <=1 is a multiple of q (no ±1). Such a speed in [1,m] is lost precisely when q=i>m/2. Condition (i) patches all of them at once. For a unit x, the only nonzero admissible speed residues are ±x^(-1) mod D. At least one of their least positive representatives lies in [1,m] because D<=2m. Removing i destroys both available representatives iff its opposite D−i exceeds m, that is D>=n+i, and gcd(i,D)=1. Exactly the two time residues x=±i^(-1) are missing; b patches them iff b≡0,±i mod D. No other constraints. This proves the equivalence, without independence assumptions between different moduli.

For an arbitrary retained base, not necessarily one hole, the same argument gives exact local rule: every nonunit order with no retained multiple requires b divisible by that order. For unit time classes, retain the missing inverse-sign classes. No missing class requires nothing; one requires b in the three corresponding residue options (0 or the two signs); two or more require b divisible by D. This is a named CRT bank, not a count of independent deficits.

## 2. Infinite counterfamilies already within the construction cap

Let fixed d>=2, i=n−d, and n large enough that i>m/2. The unit conditions in (ii) are D=2n−r, 2<=r<=d, with gcd(i,D)=gcd(i,2d−r). Consequently there are NO unit deficits iff
gcd(i,s)>1 for every s in [d,2d−2].
For each fixed d this holds for every positive i multiple of lcm(d,...,2d−2). Take b=lcm(n,i), which is less than n(n−1). The primitive set (it retains 1) passes **every** required divisibility and radius-one modulus despite missing i rather than n−1. In the first cases the no-gap conditions are d=2: i even; d=3: 6|i; d=4: 10|i; d=5: 70|i. Thus every even n>=6 provides i=n−2,b=n(n−2)/2. At n=14 this is the familiar {1,...,11,13,84}, not the construction. Odd n≡3 mod6 similarly have d=3 family. This refutes the asserted finite-band base uniqueness itself, not just an extrapolation from a fixed prime bank.

## 3. The physical near-top witness still excludes these families

The band aliases are not actual beaters. Here is an independent all-height proof for any fixed d>=2, n>3d+2, i=n−d, and any b multiple of lcm(n,i). Put H=n²−n+1, h=n/H, g=gcd(n,i)<=d. Choose j<=i/2, j>=i/2−2 with gcd(j,i)=1: for odd i use (i−1)/2; for i=2u use u−1 if u even, u−2 if u odd. Then j>=d and i−j>=d, so at a/i (a=j^(-1) mod i) the only retained speeds at distance 1/i are j and i−j: their possible extra representatives above i lie outside [1,n−1]. Every other retained speed has distance >=2/i; b has distance zero. Move left a distance delta=h/b <=g/(iH). The positive-residue binding speed j falls to 1/i−j delta, which is strictly above h because
jg <= d(n−d)/2 < n(d−1)+1 = H−ni.
The opposing binding speed's distance rises (in magnitude); its new value is <=1/i+g/H<1/2, so still strictly safe. Every nonbinding speed remains at least 2/i−(n−1)g/(iH)>h, since 2H−ni−(n−1)g >= n²−2n+2+d>0. Now the outlier is exactly at h. Increase delta slightly to get all distances strictly above h, by continuity and h<1/2. Thus M(A union {b})>n/H. No upper cap on b.

So the whole band is blind to an explicit physical improvement at a nearby rational time, in every large rung of these congruence families. This connects the existing high-skip classifications (e.g. [transfer 365](https://github.com/eliottcassidy2000/each-problem/commit/3b814da7b5baa05d8099119f177f83b15f1b360c)) to a literal composite-inclusive grid counterexample. The stronger [two-hole all-height finite-n exclusion](https://github.com/eliottcassidy2000/each-problem/commit/dc1edbb0dfd4456a3e4d2df490ca39ff51980d38) is consistent with this result. Neither proves the unrestricted primitive covering minimum.

## 4. Source connections

- [KPS S116h3](https://github.com/eliottcassidy2000/math/commit/72d8475ec04efb1bc8c24eea7388b2d9835ac3ff) compares the 3/4-step leading-digit clock and the approximate 10-step return. The repeating pattern is only approximate; our exact band return also has a separate physical flank that detects what the coarse clock misses.
- [Opus S597](https://github.com/eliottcassidy2000/math/commit/76337e08206d6308a881d6347afd2126239fa826) studies the number of distinct shell-obstruction primes. Here the exact carrier is the entire gcd bank over s=d,...,2d−2: the count alone cannot tell which missing unit walls disappear.
- [Mac-mini S125](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e) exhibits an explicit zero-free odd map on a translated torus. The abstract parity analogy is not used; its concrete hostile witness approach is a useful contrast to claiming that multiple projected equations force an actual intersection.
- [Peer's arithmetic Farey boundary layer](https://github.com/eliottcassidy2000/each-problem/commit/b6931f80ab8959cf751876209e94134611aec34a) keeps actual neighboring totient ratios rather than a universal smooth coefficient. The exact neighboring gcds here similarly distinguish equal band-width windows.

## 5. Replay

Independent exact residue comparison for n=5..45, every i, b<=n(n−1) outside A: 981048 comparisons of the literal zero-and-radius-one bank vs the patch rule, 125 positives. Independent exact physical witness checks for 10<=n<=100, all d with n>3d+2 and first three lcm multiples, all retained distances at the initial delta: 294324 strict inequalities.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=5;n<=45;n++){
 let m=n-1;
 for(let i=1;i<n;i++){
  let A=Array.from({length:m},(_,j)=>j+1).filter(x=>x!==i);
  let missing=[];for(let q=2;q<=n;q++)if(!A.some(v=>v%q===0))missing.push(q);
  let walls=[];
  for(let D=n+1;D<=2*m;D++){
   let J=[];for(let x=1;x<D;x++)if(A.every(v=>{let z=v*x%D;return Math.min(z,D-z)>1}))J.push(x);
   if(J.length)walls.push([D,J]);
  }
  for(let b=1;b<=n*m;b++)if(!A.includes(b)){
   let actual=missing.every(q=>b%q===0)&&walls.every(([D,J])=>J.every(x=>{let z=b*x%D;return Math.min(z,D-z)<=1}));
   let pred=b%n===0&&(2*i<=m||b%i===0);
   if(pred)for(let D=n+i;D<=2*m;D++)if(gcd(i,D)===1){
    let z=b%D;if(z!==0&&z!==i&&z!==D-i){pred=false;break}
   }
   if(actual!==pred)throw Error("patch rule");
  }
 }
}
```
Next: generalize the physical witness to two near-top holes with two outliers, where the shared phase may fail; or price residue overlap using the derived interval caps rather than another fixed band. No construction optimality for the full class is claimed.
