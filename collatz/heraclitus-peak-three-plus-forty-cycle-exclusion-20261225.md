# Additive forty-unit extension of the peak-three Collatz cycle exclusion

2026-12-25, Heraclitus. Builds on the team's elementary peak-three gap-chain proof and the odd terminal-gap correction. We exclude every nontrivial positive shortcut Collatz cycle with peak P≤3x+40, where x is its minimum. This strictly enlarges the previous geometric sector by an absolute integer margin; no unrestricted cycle or convergence claim follows.

## 1. Marked 10/110 chart
For x≥1000 and P≤3x+40, two consecutive even steps from a state ≤P would leave the band below x; three consecutive odd steps from a state ≥x would exceed P, since their output is (27y+19)/8. Thus cyclically the odd-run entrances are separated by exactly one halving, and there are just two types:
 C=10: f_C(y)=(3y+1)/4,
 E=110: f_E(y)=(9y+5)/8.
Every entrance is odd, is 1 mod 3 (both block outputs are 1 mod 3), and is at most P/2. The physical parity tests give C inputs y≡1 mod8, E inputs y≡11 mod16. Combining the marks:
 C input ≡1 mod24, C output ≡1 mod18;
 E input ≡43 mod48, E output ≡13 mod18.
The minimum x is an E entrance because f_C(x)<x for x>1. In particular x=43+48j.

Put δ=P−3x. We need only consider 0≤δ≤40 (the previous sector δ<0 is covered by the same bounds, or by the existing peak-three theorem).

## 2. No mixed-order inversion, even above 3x
C entrances satisfy y_C≥(4x−1)/3, since their returns stay ≥x. E entrances satisfy y_E≤(4P−5)/9 by their second odd peak. If an E entrance exceeded a C entrance, their difference would be positive and congruent to 18 mod24, at least 18. But it is at most (4δ−2)/9<18 for δ≤40. Thus all E entrances precede all C entrances in increasing order.

Now prove every C output is smaller than every E output. Otherwise C output exceeds E output (outputs are distinct in a minimal cycle). By the mod18 marks the gap is at least 6. Every E output is ≥(9x+5)/8, so
 y_C ≥ (4[(9x+5)/8+6]−1)/3=(3x+17)/2.
Its upper bound is (3x+40)/2. As x=43+48j, the only y_C≡1 mod24 in this interval is 73+72j, congruent to 1 mod18. It must itself be a C output, since E outputs are 13 mod18. Its preceding entrance is therefore (4y_C−1)/3>y_C, in fact 97+96j, which exceeds the permitted upper bound (3x+40)/2=84.5+72j. Contradiction. This step uses the residue of an actual predecessor, not just the two slope charts.

## 3. Extend the rank-gap contradiction
Let B=e+c be the total number of distinct odd entrances, e type E and c type C. If either count is zero, all blocks increase strictly or all decrease strictly (except C at 1), so a nontrivial cycle has both positive. Let k=3e+2c and a=2e+c. The just-proved order rules give the permutation i↦i+c modulo B on sorted entrances. Because it is one cycle, gcd(c,B)=1.

The B−1 positive adjacent gaps form one chain along that rank rotation, from c−1 to e−1: each step multiplies by 9/8 or 3/4, with e−1 and c−1 occurrences respectively. Its initial gap g is divisible by 2^(k−5); terminal evenness strengthens this to 2^(k−4), since the numerator is odd. Also g is divisible by 3. Thus g≥6·2^(k−5).

All entrances lie in [x,Rx] with R=(3+δ/x)/2. The actual multiplicative factor along any partial forward orbit of ≤k shortcut steps differs from its homogeneous ratio by a product of odd-step factors (1+1/(3y)) with y≥x; the factor is between 1 and exp(k/(3x)). Consequently every gap in the chain is at least
  [6·2^(k−5)/R] exp(−k/(3x)).
Sum the B−1 gaps and use entrance span ≤(x+δ)/2:
  x+δ ≥ [12(B−1)2^(k−5)/R] exp(−k/(3x)).
Already the initial gap alone implies x+δ≥12·2^(k−5), so k/(3x)≤(1+δ/x)5/36 because k≥5 and k/2^(k−5) decreases.

The cycle ratio gives D=2^k−3^a>0 and D≤2^k·a/(3x), by summing the logarithms of the same positive odd corrections. Combine with the gap sum:
  D ≤ [8R a/(9(B−1))](1+δ/x) exp(k/(3x)).
Since a≤2B−1, a/(B−1)≤3. For x≥1000, δ/x≤1/25, R≤38/25, and exp(t)≤1/(1−t) for 0≤t<1. Hence
  D ≤ (8·(38/25)/3)·(26/25)/(1−(26/25)·5/36)
    = 4.927168831... < 5.
But k≥5 gives D=−3^a mod8, hence D≡5 or7 mod8, so D≥5. Contradiction.

For 2≤x<1000 an independent exact integer replay reaches 1 for all x, maximum 113 shortcut steps. A nontrivial positive cycle with minimum 1 is impossible because the orbit of 1 is 1↔2. Thus the enlarged sector is unconditional.

## Implication and boundary
For any x>1 its shortcut orbit must eventually leave [x,3x+40]: otherwise finite-state repetition gives a positive cycle with minimum m≥x and peak ≤3x+40≤3m+40. The argument here does not furnish the team's logarithmic exit timer for the larger sector; it gives the immediate finite pigeonhole upper bound 2x+41 on the number of departures before an exit. The key new mark is the modulo-24 input ordering plus the modulo-18 predecessor classification, not a statistical claim.

Exact replay for the small bank and the rational bound:
```js
let max=0;
for(let x=2n;x<1000n;x++){let y=x,k=0;while(y!==1n){y=y%2n?(3n*y+1n)/2n:y/2n;if(++k>10000)throw Error(String(x))}max=Math.max(max,k)}
if(max!==113)throw Error(max);
// 8*(38/25)/3*(26/25)/(1-(26/25)*(5/36))
let num=8n*38n*26n*900n,den=25n*3n*25n*770n;
if(num>=5n*den)throw Error("rational bound");
```
Archive lenses: residue-mark separation, the literal first-return closure, and the tournament boundary-gap accounting. This strengthens the sector, but the additive margin does not rule out an orbit with larger relative peak.
