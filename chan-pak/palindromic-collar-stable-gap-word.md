# The palindromic collar has a fixed infinite reverse gap word

For the [palindromic collar recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798379938691769), write N=2^(m−1), and list the increasing lower-half values G_m(0),...,G_m(N−1). Let g_m(r) be half the adjacent gap indexed by distance r from the right boundary, that is
```
g_m(r)=[G_m(N−r)−G_m(N−r−1)]/2, 1≤r<N.
```
Write q=r/2^v2(r). Then
```
g_m(r) = [3q−(−1)^((q−1)/2)]/2,
```
except at r=N/2, where it is 2. So every finite collar is a prefix of one infinite reverse gap word, with exactly a single midpoint correction.

## Proof

The recurrence on the lower half adds P_(m−1)(j) and its low bit to the symmetric inner G_(m−1), where P_l(j)=2^l j+rev_l(j). For the step ending at j=N−r with t=v2(j)=v2(r), the jump of P_(m−1) is 3·2^(m−2−t): reversing the t trailing ones subtracts their high-place values, while flipping the next zero adds its reversed place. Its low bit changes only at j=N/2. There inner complement symmetry gives zero jump, yielding g_m(N/2)=2.

Else, on dividing by two, the recurrence is
```
g_m(r)=(3/2)·2^(m−2−t)+sgn(r−N/2) g_(m−1)(|r−N/2|).
```
Set M=2^(m−2−t). If M=2, the inner gap is its midpoint 2 and the two values for q=1,3 are 3−2=1 and 3+2=5. For M≥4 the inner gap uses q'=|q−M|, with no midpoint exception. Since M is divisible by four, q' equals q mod 4 for r>N/2 and equals −q mod 4 for r<N/2. Substitution proves the formula by induction (m=2 has just the midpoint).

## Exact tail stabilization for difference sets

Let D≥2, B=floor((2D+1)/3), and take any m with N/2>B+1. Every contiguous sum of at least two gaps and total at most D contains an odd index r; at odd r the formula gives a value at least (3r−1)/2, so every odd index in that sum is at most B. The last index is thus at most B+1. All those indices coincide with the infinite gap word. A single gap at most D is represented in the infinite word by its odd core q≤B; the sole exceptional singleton 2 is already the sum of the first two infinite gaps. Conversely every infinite sum of size at most D is realized in the finite collar by the same argument (use the odd core in the singleton case). Thus the membership of every difference ≤D stabilizes at the indicated explicit scale.

Exact positive half-differences up to 100 miss precisely
```
3, 4, 9, 10, 27, 28, 33, 46, 63, 64, 81, 87, 100.
```
In particular all six originally highlighted omissions persist. The following integer replay computes the limiting set for any D:
```js
const B=Math.floor((2*D+1)/3), seen=new Set();
for(let a=1;a<=B+1;a++){
  let s=0;
  for(let r=a;r<=B+1;r++){
    let q=r; while(q%2===0)q/=2;
    s+=(3*q-(q%4===1?1:-1))/2;
    if(s>D)break;
    seen.add(s);
  }
}
```
This resolves finite-window stabilization of the marked collar difference set, not its asymptotic density or exact attainment of all odd Hamilton counts.
