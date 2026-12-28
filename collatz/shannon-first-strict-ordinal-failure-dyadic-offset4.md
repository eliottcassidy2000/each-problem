# First strict ordinal reversal: exact fourth-step dyadic boundary

Extension of [early ordinal tournament](https://github.com/eliottcassidy2000/each-problem/commit/58f1cd4aea508928195239b6cfc14597f68eed3c) and [Heraclitus's sorted-carry full dyadic bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798466747338259). The distinction is between equal heights after entering the trivial cycle, and a strictly reversed physical comparison.

Let C be shortcut Collatz, L=floor(log_2 n), x_i=C^i(n), K_i cumulative odd steps. The multiplicative proxy comparison for i<j uses 3^(K_j−K_i) versus 2^(j−i), never equal. Actual comparisons may tie or reverse its downward inequality.

**Theorem.** For every positive integer n:
1. Through L+2 steps there are no mismatches except actual ties for powers of 2.
2. Through L+3 steps there are still no strict reversals. The seeds with any tie are precisely n=2^a(4^r−1)/3, a≥0,r≥1.
3. Through L+4 steps there is a strict reversal iff n is in one of three disjoint rays 18·2^a, 19·2^a, 25·2^a (a≥0). Each first such comparison is the eight-step interval starting at 18,19 or25 and ending at 20,20 or26 respectively. Its proxy says down (5 odd steps), actual says up. These rays are exact at all heights, not a finite large-seed sample.

## Finite reduction, all lengths
For a shortcut interval of length l with k odd steps, x_j=3^k x_i/2^l+C_l. Interchanging an odd step followed by an even with the reverse order raises the affine constant by 1/4 (before applying the positive slopes of later steps). The maximum constant is obtained by all evens then all odds, C_l≤(3/2)^k−1. Upward proxy comparisons can never reverse. For a downward one, a tie or reversal requires
x_i/2^l ≤ R(l,k)=((3/2)^k−1)/(2^l−3^k).
This is increasing in k among integers with 3^k<2^l. Since x_i≥n/2^i, any mismatch at j≤L+h requires R≥2^(−h).
For k≥1 put ε=l log2−k log3>0. [Simons–de Weger, Lemma 12](https://www.impan.pl/shop/publication/transaction/download/product/82263?download.pdf=) derives from Rhin's lower bound ε>exp(−13.3(0.46057+log k)). In particular ε>1/(457 l^14) (using k≤l); 1−exp(−ε)≥min(ε,1)/2. Because k<l log_3 2 and 2^(log_3 2)>3/2, the resulting R is bounded by 1200 l^14(2/3)^l. The k=0 case has R=0. The tail bound decreases for l≥256 and is already <1/16 there (integer check 16·1200·256^14·2^256<3^256). Thus all h≤4 reduce to l≤255, not merely an empirical truncation.

## Exact replay and classification
For every l≤255 take maximal k with 3^k<2^l. Enumerate x from ceil(2^l/2^h) through floor[2^l R(l,k)], run the literal l-step orbit, compare with its own odd count. Results:
h=2 only (l,x,x_j)=(2,1,1),(2,2,2).
h=3 adds (4,2,2).
h=4 adds (4,1,1) and (8,18,20),(8,19,20),(8,25,26). All other candidates fail the necessary inequality or direct test.

For h=2, i≤L and x_i≤2, any preceding odd step would give x_i≥3n/2^i≥3. Hence n is a power of two; conversely every power reaches the trivial cycle. For h=3 the four-step tie at 2 requires i≤L−1, so also powers of two. Two-step ties require i≤L+1, x_i≤2; at most one odd step could have preceded, and one odd is possible only for x_i=2 with i=L+1. If that odd step follows a halvings, the rest of the prefix is halving and
2=(3n+2^a)/2^i.
Rearranging yields n=2^a(2^(i+1−a)−1)/3, so i+1−a=2r even and n=2^a(4^r−1)/3. Conversely on each such ray the odd core immediately maps to 2^(2r−1) and reaches 2 in the required time (r=1 gives powers of two).
For h=4, strict reversals require l=8 and x_i∈{18,19,25}. Then i≤L−4, and a preceding odd would imply x_i≥3n/2^i≥48, impossible. Thus n=2^i x_i exactly. Each such ray has L=i+4 and j=L+4, proving both directions.

Replay in JS, entirely integer except the human-readable explanation:
```js
for(let h=2;h<=4;h++){
 let pairs=[];
 for(let l=1;l<256;l++){
  let D=2n**BigInt(l),k=0;
  while(3n**BigInt(k+1)<D)k++;
  let a=3n**BigInt(k)-2n**BigInt(k),
      b=2n**BigInt(k)*(D-3n**BigInt(k));
  let low=(D+2n**BigInt(h)-1n)/2n**BigInt(h),high=D*a/b;
  for(let x=low;x<=high;x++){
   let y=x,j=0;
   for(let t=0;t<l;t++){if(y%2n){j++;y=(3n*y+1n)/2n}else y/=2n}
   if(3n**BigInt(j)<D&&y>=x)pairs.push([l,String(x),String(y),j]);
  }
 }
 console.log(h,pairs);
}
```
Independent replay through n=100000 of every pair through L+4 (small-safe integer arithmetic) matched the strict-ray classification and the L+3 tie description.

## Archive lenses
- [Multiplicative versus additive diagonal](https://github.com/eliottcassidy2000/math/commit/76c4b9d7039f2f0a9a0a5c06885d579d4efdd393) separates slope ratios from joint additive corrections. Here exactly the carry reverses three eight-step comparisons.
- [Freiman equality chain](https://github.com/eliottcassidy2000/math/commit/138746e29aea4a4ae65acc72d223be82c6c99d31) suggests exhausting the equality geometry before generalizing a bound. Here the finite l-bank gives an all-height ray theorem.
- [Merged metagraph descent observer](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b) is a distinct descent measure; a single ordinal reversal cannot determine convergence.

This is a boundary for the *ordinal observer*, not proof of eventual convergence or a statement about independent later parity bits.
