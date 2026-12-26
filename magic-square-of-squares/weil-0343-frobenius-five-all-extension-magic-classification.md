# Exact extension-degree classification of the F5 Frobenius magic packet

Transfer 343/5415 (S143; both original [magic-square/cyclic packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/SYNTHESIS.md) and [Frobenius-cube follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_frobenius_magic_followup_20261103/README.md)). The source's nine base traces t=-4..4 occur on actual elliptic curves over F5. For positive extension degree m, put
```
s_0(t)=2, s_1(t)=t, s_m(t)=t*s_(m-1)(t)-5*s_(m-2)(t).
N_m(t)=5^m+1-s_m(t).
```
These are the ordinary Frobenius power traces and extension point counts from the source, not symmetric powers.

**Theorem.** The entire nine-entry multiset N_m(-4),...,N_m(4) has a 3x3 magic rearrangement if and only if m=1 or 3. This excludes all even degrees even if repetitions are permitted, and all odd degrees>=5. The m1 and m3 arrays are the inherited positive examples. No claim of a magic square of nine squares.

Since translating and negating all entries preserve the magic predicate, work with the traces s_m.

## 1. Magic center and four-pair criterion
Every 3x3 magic grid has center its mean and opposite pairs summing to twice the center. After subtracting its center it has precisely the array
```
 a      -a-b     b
 b-a      0      a-b
 -b      a+b    -a
```
up to its chosen entries a,b. So a nine-entry symmetric multiset with center0 is magic iff its four signed pair amplitudes can be ordered as a,b,a+b,a-b up to separate signs. Even repeated amplitudes are allowed in this criterion: count pair multiplicities rather than demanding distinct values. If a symmetric multiset about zero has zeros among the four pairs, their multiplicities are still paired after the one center is removed.

## 2. Odd m: a fourth 5-adic digit kills the entire bank
For odd m, s_m(-t)=-s_m(t), s_m(0)=0. Thus the four amplitudes are s_m(i), i=1..4. Try every choice of two of the four as a,b and the other two as a+b,a-b, with signs; fixing the sign of a and ordering its index before b loses no solutions. This gives exactly 6*2*8=96 named relation pairs.

Modulo 625, for i=1..4 the quadratic X^2-iX+5 has a unique unit root lambda_i congruent i mod5, and a second root divisible5. They are distinct modulo5; lift each root by elementary Hensel recursion. For m>=4,
```
s_m(i) ≡ lambda_i^m mod625
```
because the other root's mth power vanishes. Euler's theorem gives period500. Repeatedly lift the allowable residues of odd m while retaining each named relation pair:
```
modulus      period     surviving m residues (# named relation pairs)
5              4        1(8),3(8)
25            20        13(2),3(2)
125          100        53(2),3(2)
625          500        none
```
Here the unit-root bank applies for m at least the modulus exponent. No requirement for lower m to satisfy a higher-precision unit-only bank is imposed. At level4 the complete odd residue set has no solution at all, so no odd m>=5. Independent direct Lucas recurrence mod625 for m=5,7,...,503 (250 consecutive odd residues) verifies zero of the 96 pairs and the period after m>=4. For m1 the amplitudes are 1,2,3,4; take a=3,b=1. For m3 they are -14,-22,-18,4; take a=18,b=4. Both are actual magic by the displayed form.

## 3. Even m: the center condition alone never holds
Write m=2a. Now s_m(-t)=s_m(t), so there is exactly one trace value of odd multiplicity in the nine-entry multiset, namely s_m(0)=2(-5)^a; coincidences with other values add even multiplicities and do not change this. In a magic grid the center value must have odd multiplicity, since every other occurrence of that same value is paired with itself. Therefore the center is s_m(0). The mean condition is
```
sum_(i=1)^4 s_m(i) = 4 s_m(0).
```
For a>=1 reduce modulo5^a. The nonunit root vanishes (m=2a>=a), giving sum lambda_i^m=0 mod5^a. We prove its exact exponent test:
```
even m: sum lambda_i^m ≡0 mod5^a
iff m ≡ 2*5^(a-1) mod (4*5^(a-1)).
```
Existence: the four lambda_i^(5^(a-1)) are fourth roots of unity modulo5^a, distinct modulo5; their squares consist of +1 and -1 twice each (only those roots of X^2=1, since 2 is a unit). Hence the indicated exponent gives sum0. Necessity: at level1 sum i^m is zero iff m=2 mod4 for even m. To lift a residue r from modulus5^a through the five possible exponents r+j*4*5^(a-1), write lambda_i^4 ≡1+5c_i mod25. The four unit roots modulo25 and c_i respectively are
```
lambda_i : 21,12,18,9
c_i      : 1,2,0,2
```
So the change of the sum at the next level divided by 5^a is j*sum i^2 c_i = j mod5, by the binomial theorem and r=2 mod4. Exactly one lift can solve it. The indicated root-of-unity exponent already supplies it. This proves the result by induction, not an unbounded congruence scan.

For a>=2 the least positive permitted m is 2*5^(a-1)>2a, a contradiction. For a=1, m=2 explicitly gives s_2(0)=-10 and sum s_2(i)=-10, not -40. Hence no even degree.

## Standalone exact odd-degree replay
```js
let p=625,trace=Array.from({length:4},(_,i)=>[2,i+1]);
for(let m=2;m<=1003;m++)for(let j=0;j<4;j++)
 trace[j].push(((j+1)*trace[j][m-1]-5*trace[j][m-2]+5*p)%p);
for(let m=4;m<=503;m++)for(let j=0;j<4;j++)
 if(trace[j][m]!==trace[j][m+500])throw Error("period");
for(let m=5;m<=503;m+=2){
 let s=trace.map(x=>x[m]);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  let R=[0,1,2,3].filter(x=>x!==i&&x!==j);
  for(let k of R){let l=R.find(x=>x!==k);
   for(let b of [-1,1])for(let c of [-1,1])for(let d of [-1,1])
    if((s[i]+b*s[j]-c*s[k])%625===0&&(s[i]-b*s[j]-d*s[l])%625===0)
     throw Error("unexpected magic");
  }
 }
}
```
The period proof uses unit roots, not just the two sampled periods. The even proof uses exact unit-root lifts, checked through level7 but valid at all a by the derivative calculation. The result is restricted to the SAME nine trace classes over F5, then their ordinary extension counts. It does not classify arbitrary finite-field packets or integer magic squares made of squared entries.

Archive lenses: [wild cyclotomic step valuations](https://github.com/eliottcassidy2000/math/commit/09003a2e916744ee0312fb7d87cfb4bb42c832bc), [Cayley–Mersenne ladder](https://github.com/eliottcassidy2000/math/commit/864c31d3a1cdfb05a7ba675c71ed477d2b97a781), [primitive norm-clock lattices](https://github.com/eliottcassidy2000/math/commit/51cd593a3ef755f65d0d0014ff52922e183a34de). The peer's [multinacci integral Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/2347cd4c83d46a838bb55975fa71892da229c981) illustrates the same need for an actual local valuation or quotient coordinate. Here two signed 5-adic equations, not the mean alone, price odd-degree magic; the even mean has its own exact exponent lift.
