# Exactly one nonunit halving count cannot beat the original Mersenne seed, at any position
2026-12-28 · strengthening [one-count optimum](https://github.com/eliottcassidy2000/each-problem/commit/9b95e67dca1593f472a085771585cf4587317883) and [Euler's height-length floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798481337553269).

Let j≥5, e=2^j, M=2^e−1, P=(3^e−1)/2^(j+2). Consider all finite literal positive odd inverse paths from P with at most one halving count different from 1, in any position. **Their minimum seed is M, attained only by the original inverse word (j+3,1,...,1) of length e.** In particular an inverse witness merging at P below original Mersenne height must have at least TWO nonunit counts. The statement is all-length, not a finite search.

The case where the first count is the only arbitrary count (including all-one words) was proved in the linked prior note. It remains to consider a positive number r≥1 of inverse ones before a count a≥2, followed by t≥0 further inverse ones. Write
x+1=(2/3)^r(P+1),
K=2^a x+2,
n+1=(2/3)^t K/3.
We show n<M impossible. Every division is required to produce a literal positive odd integer.

## Bound the delayed location and size of the one exceptional count

Necessarily r≤v3(P+1). As P+1=(3^e+2^(j+2)−1)/2^(j+2), this valuation is 0 for odd j, and 1+v3(j+2) for even j by LTE (the term 3^e has strictly higher valuation). Thus r≥1 requires even j≥6 and r≤j.

The general integer divisibility 3^(t+1)|K gives n+1≥(K/3)^(log_3 2) as in the earlier note. If n≤M, then K≤3^(e+1). Since P≥3^e/2^(j+3) and (2/3)^r P>2 (use r≤j and P>2^(j+1) M from the [cooling theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f895f8117990b31eefdb78780b14c5e98cee5e0)), we have
x≥(2/3)^r P/2 ≥ (2/3)^r 3^e/2^(j+4).
Consequently 2^a<3·2^(j+4)(3/2)^r, hence a<j+6+r≤2j+6.

## A nonzero shifted carry prevents long repayment

Direct substitution gives
2^(j+2)3^r K = 2^(a+r)3^e + B,
B=2^(a+r)(2^(j+2)−1)−(2^a−2)3^r 2^(j+2).

We claim B≠0. If it were zero then
2^a[(3^r−2^r)2^(j+2)+2^r]=2^(j+3)3^r.
Because r≤j, the bracket has exact 2-adic valuation r, implying a+r=j+3. Substitution would give
(3^r−2^r)2^(j+2−r)=3^r−1.
But 2^(j+2−r)≥4, whereas (3^r−1)/(3^r−2^r)≤2 for r≥1, since 2^(r+1)≤3^r+1. Impossible.

Now |B|<2^(a+j+3)3^r, so
v3(B)≤log_3 |B|<(a+j+3)log_3 2+r≤(3j+8)log_3 2+j <3j+6<e
for j≥6 (use a≤2j+5 and log_3 2<2/3). The last strict inequality follows already at j=6 and grows thereafter. Hence the numerator above has valuation exactly v3(B). But the required inverse repayment means v3(K)≥t+1, so
g=r+1+t≤v3(B)<3j+6;
in particular g≤3j+5.

## Contradiction with the physical height budget

An accelerated odd Collatz step with halving count b≥1 has y+1≤(3/2)(x+1), because y=(3x+1)/2^b. Applying this to the g forward steps from n≤M gives P+1≤(3/2)^g 2^e. The exact P+1>3^e/2^(j+2) implies
(3/2)^(e−g)<2^(j+2).
For j≥6 and g≤3j+5, e−g≥2^j−3j−5≥2(j+2); since (3/2)^2>2, this is impossible. This excludes even equality n=M when the single exceptional count is delayed. Combined with the earlier first-position case, the unique optimum follows.

The decisive distinction is a vanishing versus nonvanishing *specific integer carry* B. A late nonunit count cannot zero it, so it cannot borrow the exponential 3-adic valuation of the main term 3^e. The short logarithmic repayment limit then contradicts the exponentially long necessary height budget. This does not yet exclude two or more nonunit counts nor a different meeting point on the ascent.
