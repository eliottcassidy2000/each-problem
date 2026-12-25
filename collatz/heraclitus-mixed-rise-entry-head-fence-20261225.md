# Pure 101 rise closure and a named homogeneous-head fence for mixed rises

Independent extension of [mixed 110 cooling closure](https://github.com/eliottcassidy2000/each-problem/commit/21eca9d5b67fc4e4812348fcab876a63bb438085) and the simultaneous [Lagrange](https://app.slack.com/archives/C0CR5PHT4LR/p1798212008810809) / [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798211990025899) / [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/039a96006971bfecdc2ae9162cc7a74770638957) independent closures. The new step allows 101 and mixtures of both rising blocks, with an explicit initial homogeneous-run certificate. This is a statement about actual integer trajectories in a restricted language.

Both shortcut blocks 110 and 101 have slope 9/8, but fixed points −5 and −7 respectively. In a rise of r blocks chosen from {110,101}, shift Y=x+7; the composition satisfies Y'≤(9/8)^r Y. If the FIRST m rising blocks are all identical (either kind), their parity requires x≡−5 or −7 mod 8^m, respectively; in either case Y≥8^m. Subsequent cooling over {0,10} has slope β and sends Y to ≤βY+8(1−β). Consequently for total slope α=(9/8)^rβ<1, a nondecreasing positive entry requires
  1−α≤8(1−β)/Y<8/8^m.
This retains the named initial homogeneous run, not the longest run at an arbitrary later point.

**Mixed-rise theorem:** Every such legal contracting phase strictly descends if
(i) 20≤m≤r<10^11, or
(ii) m≥2·10^9(1+log(7r)).
Proof: when m≥2 the necessary nondecrease condition implies α>7/8. For cooling counts a,b,
 a log2+b log(4/3)<r log(9/8)+log(8/7).
Thus a,b<r+1 because each of log(9/8),log(8/7) is smaller than both cooling losses. Let L=3r+a+2b<7r, K=2r+b<4r. The positive gap Λ=2^L/3^K−1 must be <8/(8^m−8)<10/8^m. If r<10^11, the independently verified rational log₂3 certificate in the previous proof gives log(1+Λ)>1/(4·4656193084598), contradicting the upper bound for m≥20. If (ii) holds, Matveev's bound logΛ>−2·10^9(1+log(7r)) contradicts logΛ<log10−m log8. This gives a nontrivial general mixed-run criterion even without a bound on the number of cooling letters, or an assumption of extra half-factor slack. Neither condition is claimed to hold universally.

**Pure 101 all-length theorem:** if the r rising blocks are all 101 and any cooling word over {0,10} makes their total slope strictly contracting, the phase strictly decreases unless x=1 (already in the trivial cycle). Set m=r=j. For j≥20, cases (i) or the direct Matveev inequality j log8−log10>2·10^9(1+log(7j)) at j≥10^11 and beyond apply. For j=2,...,19, a,b<j+1 if Q≥8^j−7 were possible. Enumerate a,b=0,...,j+1, reject B≥A or 8^j(A−B)≥8A, where A=8^j2^{a+2b}, B=9^j3^b. Only (j,a,b)=(2,0,1) remains. The exact max intercept N=7B+A−8·8^j3^b gives N/(A−B)=421/13<57. Thus no failure. For j=1 an actual rise starts at x≡1 mod8. At x=1 the ordinary orbit is already trivial; otherwise x≥9. The first cooling letter suffices to contract, giving fixed point 15/7 (0) or 29/5 (10); subsequent cooling maps [0,x] into itself for x≥9, and preserve strict decrease at that endpoint.

This proves all pure-rise codes for both signs of the shift. It also eliminates mixed phases with a sufficiently long initial unbroken run, even with no uniform margin from critical contraction. The eventual parity code of a hypothetical counterexample can still mix both rise types from the start of each phase, contain other words, or allow expanding phases. No global Collatz claim.

Source for two-log bound: [Matveev (2000)](https://doi.org/10.1070/IM2000v064n06ABEH000314), explicit rational form in [Bordelles–Luca–Moree–Shparlinski Lemma 2.1](https://arxiv.org/pdf/1706.09804#page=6). Exact small mixed-count check computed as above. The single j=2 remainder has numerator 421 (7·243+256−8·64·3) and denominator 13.

## A verified-height bridge with NO homogeneous-head assumption

For any legal mixed rising phase of r triples (both 110 and 101 allowed in arbitrary order), any subsequent cooling word over 0,10, and total slope α<1, the same shift bounds its fixed point by Q<8/(1−α)−7=8/δ+1, δ=1/α−1. If α≤1/2, Q<9. Otherwise βγ>1/2 gives b log(4/3)≤r log(9/8)+log2, hence b<r/2+3 because (9/8)^2<4/3 and 2<(4/3)^3. Thus K=2r+b<5r/2+3.

Take the exact rational approximation to log₂3
 p*=123139092617126647266, q*=77692117359936589403.
The SAME 160-term integer log certificate gives |q* log₂3−p*|<1/q* and gcd(p*,q*)=1. For r≤15·10^18, K<q*/2. Consequently |L−K log₂3|>1/(2q*) and δ>log2/(2q*)>1/(3q*) (log2>2/3). Therefore Q<24q*+1<2^71. This proves every such contracting phase strictly descends at any positive integer entry x≥2^71, with no assumption about order of rise letters, pure head, switches or repetitions, and no minimum contraction margin. The rational check is exact:
```python
p,q=123139092617126647266,77692117359936589403
assert gcd(p,q)==1
assert abs(p*(l+161)-q*h)*q<l+161
assert abs((h+161)*q-p*l)*q<l
assert 2*(5*15*10**18//2+3)<q
assert 24*q+1<2**71
```
Here l and h are the scaled log2,log3 lower sums from the earlier proof. [Barina's published 2025 verification to 2^71](https://doi.org/10.1007/s11227-025-07337-0) means smaller entries already converge. Thus any actual infinite counterexample segmented into these contracting mixed phases must contain at least one phase with more than 15 quintillion rising triples; indeed infinitely many such oversized phases are needed or the tail would decrease down to the verified range. This imports an existing computer verification, not an independent rerun and not a proof of general convergence. If the phase syllables have other parity words or expand in slope, this criterion does not apply. No appeal to Matveev is necessary in this finite-height bridge.
