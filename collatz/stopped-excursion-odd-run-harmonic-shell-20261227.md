# Odd-run pairing plus harmonic shells: one surplus letter and 48-bit high floor

Extends the [dyadic shell note](https://github.com/eliottcassidy2000/each-problem/commit/a872d5d793114e6a1f52fa701fd192ad06803a86) using the actual odd-run transport. Keep the exact shell bound v_n=n+E_n from that note. Distinct integer states in (2^(n-1),2^n] have reciprocal sum at most sum_{i=1}^{v_n}1/(2^(n-1)+i)<=log(1+t_n) with t_n=v_n/2^(n-1). Even if v_n exceeds shell size this remains an upper bound. Use the exact rational cubic majorant t-t²/2+t³/3 for t>=0 (differentiate the difference from log(1+t)).

For a contiguous segment whose states all exceed X, any maximal odd run starting x has odd reciprocal mass <=(1+2/3+...)/x=3/x. Every run except a possible first odd run has a distinct preceding even state 2x inside the segment; that even charge is 1/(2x). Writing O for odd mass and M for total mass gives O <=6M/7+3/(7X). This is literal orbit transport, not independence of odd/even occupancy.

For cutoff 2^24, exact summation of the cubic through n=512 gives <6.314343, and the previous geometric tail is <0.000044. Apply odd-run pairing to the PREFIX ending just before first entry <=2^24; all its states exceed the floor and the full orbit shell bounds overestimate its total. The finite suffix charge from the prior replay is <0.689864. Hence the whole proper excursion odd charge is

O < (6/7)*6.314387 + 3/(7*2^24) + 0.689864 < 6.103 < 9 ln 2.

Thus its port product is <8, and deep end u_l<4^l/(2*3^l) now implies 2^E<2^(2l+2), so **E<=2l+1**. Intersect with the old finite windows. This does not prove the diagonal floor or remove the depth-22 break.

Moreover for any nonrepeating actual shortcut segment all of whose counted states are >=2^48, the same stopped-shift count (at most n unavailable shifts) holds. There is at most one state equal to 2^48. For n=49..512 cubic sum <2.408778. Add 0.000044, 2^-48, then odd-run transport. Odd mass <2.065<3 ln 2, so the port product is <2 for a fixed 48-bit floor, independent of segment length. Final uncounted endpoint may be lower.

Exact certificate:
```js
const den=6n*2n**1533n;let sum24=0n,sum48=0n;
for(let n=25;n<=512;n++){
 let lo=2n**BigInt(n-1),comb=1n,ex=0n;
 for(let o=0;o<=n;o++){
  if(3n**BigInt(o)*(2n**BigInt(o)+1n)>lo*2n**BigInt(o))ex+=comb;
  if(o<n)comb=comb*BigInt(n-o)/BigInt(o+1);
 }
 let v=ex+BigInt(n);
 let poly=6n*v*lo*lo-3n*v*v*lo+2n*v*v*v;
 let add=poly*(den/(6n*lo**3n));sum24+=add;if(n>=49)sum48+=add;
}
if(sum24*1000000n>=6314343n*den)throw Error("24");
if(sum48*1000000n>=2408778n*den)throw Error("48");
```

Archive bridges: [critical integrated drift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-critical-discrepancy-moment-and-integrated-drift-fence.md), [actual logarithmic surplus](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-nonperiodic-plus-rail-logarithmic-surplus-frequency.md), and [marked Pell first-drop](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/ramanujan-collatz-marked-pell-first-drop-sharp-tail.md). Retaining integer shell order and pairing each odd run with its actual predecessor yields the stronger ledger; independent odd density would not justify it.
