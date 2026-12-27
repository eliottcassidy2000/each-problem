# Affine carry prunes the non-tight Collatz wall strip at high starts

Use the local A=01, B=011, C=0011 grammar with A or C head from the [L298 non-tight word count](https://github.com/eliottcassidy2000/each-problem/commit/b4b7e7b51bffb81c5c07527ba2046fb63846a852). For prescribed block counts and head, the exact extrema of the affine carry occur at two sorted tails. Moreover, in each cell of fixed width below the unit-slope frontier except possibly the closest subunit cell, an exponentially high starting value can be funded by at most an exponentially small fraction of local word orderings. This is a necessary filter, not a count of realized integer segments.

## Literal affine swap order

With the even coast step applied first, the three shortcut maps on their proper parity classes are
```
A(x)=3x/4+1/2,  B(x)=9x/8+5/4,  C(x)=9x/16+5/4.
```
Thus the whole word takes x to αx+β, with α=(3/8)(3/4)^h(9/8)^b. For two consecutive letters i,j, the chronological order i then j gives minus the carry of j then i equal to (s_j−1)c_i−(s_i−1)c_j, where s,c denote slope and intercept. The differences for (A,C), (A,B), (C,B) are respectively 3/32, 3/8, 45/64, all positive. Swapping adjacent letters does not change the slope; later maps have positive slope and preserve the comparison. Hence for a fixed head the maximum is the sorted A,C,B tail, and the minimum the reverse. If both heads are legal, check the two candidates for each extremum. The replay checks every grammar word up to eight blocks against these bounds.

For α<1, a nondecreasing segment with start at least X must satisfy β≥(1−α)X. Thus it is enough to test the exact sorted maximum to rule out a whole count profile. For a specified word, the length-N shortcut parity prescribes a unique start class mod 2^N; the maximal possible positive start is β/(1−α). Also β≤(5/4)L(9/8)^b for L blocks. At a fixed number of cells below the frontier, with 1−α bounded below, this upper cutoff is smaller than 2^N for all sufficiently large h, since N=3b+2h+3. So every such word supplies at most one possible positive start even before imposing the endpoint coast constraints.

## Tail bound over orders in a single count profile

Let D=ln(9/8)+2ln(4/3), the range of the block log slopes, and C₀=ln 2+2ln(4/3). The word's carry is the sum of its letter intercepts multiplied by their subsequent suffix slopes. Consequently β≤(5/4)L exp(M_w), where M_w is the largest log-slope sum over suffixes of the tail, including the empty suffix. Every such suffix is sampled without replacement from the fixed multiset of tail log slopes when the order is uniform. Its mean is at most C₀ because the full block log slope sum is at most ln 2 and the head log slope is at least −2ln(4/3).

For a uniform sample of k distinct positions of a real population in an interval of length D, the centered upper tail at u>0 is bounded by exp(−2u²/(kD²)). Indeed, for a positive exponential tilt, the sample moment is an elementary symmetric mean of the tilted population, at most the corresponding power of its arithmetic mean. The mean inequality follows by repeatedly averaging two entries (their product increases while their sum stays fixed). The log moment for one centered draw is at most D²t²/8: its second derivative is the variance of a tilted draw supported in the same interval, at most D²/4. Optimize the exponential Markov bound.

Apply this to each suffix and take a union bound. The fraction of local words of this count profile that can have a nondecreasing actual realization starting at some x≥X is at most
```
min(1, L exp(−2u²/(L D²))),
u = max(0, log(4(1−α)X/(5L)) − C₀).
```
The same bound holds after weighting the profiles and allowed heads by their exact number of words, using an upper bound for L in the formula or the maximum fraction over profiles.

In a constant number of b-cells below the unit-slope frontier, b=(ln(4/3)/ln(9/8))h+O(1) and L≤b+h+1=O(h). All except the closest strict subunit cell have α≤8/9 because each downward b-step multiplies α by 8/9. Hence, for any fixed η>0 and X≥exp(ηh), the surviving fraction in those cells is at most exp(−c_η h) for all sufficiently large h. The closest subunit cell retains the displayed bound with its actual 1−α; no uniform positive gap is asserted. This prunes orderings inside the previously identified strip, not the funding test for all real orbits.

Archive lenses: [three-block run transfer](https://github.com/eliottcassidy2000/math/commit/46125eaaade368718ae0e66c90aa1f128a0b01e0) retains the chronological block word; [marked-run grammar](https://github.com/eliottcassidy2000/math/commit/4def7fead3503a01b9daf7189af029840731d9c2) keeps the head available for a separate check; [Lucas and Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests distinguishing slope and return offset.

```js
const K=[[3n,2n,4n],[9n,10n,8n],[9n,20n,16n]];
const order=[0,2,1],rev=order.slice().reverse();
const value=w=>{let p=0n,q=1n;for(const i of w){let [s,c,d]=K[i];p=s*p+c*q;q*=d;}return p;};
let count=0;
for(let a=0;a<=8;a++)for(let b=0;b<=8-a;b++)for(let c=0;c<=8-a-b;c++)for(const head of [0,2]){
 const N=[a,b,c];if(!N[head])continue;N[head]--;
 const ext=R=>value([head,...R.flatMap(i=>Array(N[i]).fill(i))]);
 const lo=ext(rev),hi=ext(order),W=[head];
 function go(){
  if(W.length===a+b+c){const x=value(W);if(x<lo||x>hi)throw Error('sort');count++;return;}
  for(let i=0;i<3;i++){if(!N[i])continue;N[i]--;W.push(i);go();W.pop();N[i]++;}
 }
 go();
}
console.log({count});
```
