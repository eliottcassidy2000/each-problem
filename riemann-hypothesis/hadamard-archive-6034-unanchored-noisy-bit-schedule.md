# S6034 — unanchored RH missing-bit criterion with bounded adversarial faults per shell

Source [missing bit of prime-counting error](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_counting_missing_bit_20261209/README.md); adjacent [signed Collatz rails and prime-ending currents](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_ending_collatz_wheel_currents_20261209/README.md). The source constructs integer E(n)=pi(n)−B(n) with |E(n+1)−E(n)|<=1 and E−(pi−li) bounded. RH is equivalent to E(n)=O(sqrt(n) log n). The missing bit beta_W is zero iff E lies in one of the disjoint bands

    I_W(a)=[4Wa−W,4Wa+W−1],   a in Z.

We remove the initial anchor requirement, optimize the local spacing by a factor two, and allow a bounded number of adversarial nonzero bits per shell. None of these observation results proves that actual primes satisfy the required bits.

## Exact local and transition gaps

Two distinct equal-width bands have separation at least 2W+1. Thus clean zero-bit reads separated by <=2W integer steps must have the same alias a, without knowing it. This bound is sharp: from W−1 to 3W takes exactly 2W+1 unit steps, and both endpoints are allowed zero bits.

If the width doubles simultaneously, the distance between I_W(a) and I_(2W)(b) is zero if a=2b, and otherwise

    4W|a−2b|−3W+1 >= W+1.

So a change of width can remove a bit of the unknown band index: two zero observations at these respective widths at time distance <=W force a=2b. This is an exact integral statement, not a real approximation. When both reads occur at one endpoint no speed assumption is needed across the change.

## Robust schedule and equivalence

Fix any nonnegative integer e. For each sufficiently large dyadic shell [2^j,2^(j+1)], j>=2, use

    W_j = 2^(c+ceil(j/2)+ceil(log2(j+1))),  c>=0 an integer.

W_j is order sqrt(n) log n on that shell. Its successive ratios are one or two, not four: ceil(j/2) increases on even-to-odd transitions, ceil(log2(j+1)) on odd-to-even transitions at powers of two. There are infinitely many doublings.

Use the two boundary collars of e+1 *consecutive integer knots* at each end of a shell, plus interior knots with step h_j=floor(2W_j/(e+1)). For large j this is positive. Include both ends. More economical, use a periodic gap sequence of length e+1 with floor and ceiling gaps totaling exactly 2W_j per period (truncate the final gap at the endpoint); adding the collar knots only decreases gaps. The essential condition is **every e+1 consecutive gaps has sum <=2W_j**. The schedule has (e+1)*2^j/(2W_j)+O(e+1) knots if using the periodic gap sequence. Both width-specific reads at the common shell boundary are permitted.

The following is equivalent to RH, with e fixed arbitrarily:

    There exists c such that for all sufficiently large shells, at most e
    of their scheduled beta_(W_j) bits are one.

Necessity: RH puts the entire walk in its central bands for a large enough c, with no nonzero bits. Sufficiency: in each eventual shell every run of skipped or bad knots has at most e members, so any two consecutive good knots are separated by <=2W_j. They have the same unknown alias a_j. Each boundary collar has a good read within e of its end. Across two neighboring shells their good reads are within 2e of each other, which is <=W_j at sufficiently large j. Therefore when W doubles the preceding gap lemma forces a_j=2a_(j+1); at unchanged width it forces equality. Since infinitely many doublings occur, a fixed integer a_j would have to be divisible by arbitrarily high powers of two. Thus all eventual aliases are zero, without any finite initial anchor. Every time between good reads is within W_j of one of them (and within e near endpoints), hence |E(n)|<=2W_j+O(e)=O(sqrt(n) log n). The classical prime-counting criterion now gives RH.

A report bank that differs from actual bits in at most e places per shell and reports zero everywhere satisfies the same robust implication. More generally finite initial corruption is harmless. The proof works with variable budgets e_j if the adjacent collars fit with e_j+e_(j+1)<=W_j and the stated gap conditions, but the fixed-e form already achieves optimal-order sampling.

## Sharp local budget

For arbitrary unit-speed integer walks and an allowed count of e bad observations per shell, the condition on e+1 consecutive gaps is locally optimal for guaranteeing that a zero-bit alias cannot change. If such a group of gaps has total >=2W+1, a walk starting at the old band's upper edge can move to the next band's lower edge across those gaps (and stay there afterwards). Only the e interior scheduled readings can be nonzero, so a switch is allowed by the fault budget. This is a local information-theoretic obstruction, not a lower bound for algorithms exploiting arithmetic properties of primes.

Partition the schedule into disjoint groups of e+1 gaps. The total length L is at most 2W times the number of complete groups plus at most 2W for the final remainder (or the corresponding boundary-truncated condition). Thus asymptotically at least (e+1)L/(2W)−O(e+1) probes are needed for that local guarantee. The periodic floor/ceiling gap construction attains it up to O(e+1). In particular for e=0 the optimum spacing is 2W, not W; global unwrapping comes from the exact dyadic transition, not an initial evaluation of the prime-counting error.

## Finite controls

5,184 exact band-distance cases and 446,180 literal run-gap controls with W<=32, e<=10 and shell lengths between 4W and 8W, zero failures. The latter uses the slightly simpler constant floor step (not the optimal periodic remainder allocation):

```js
let count=0,bad=0;
for(let W=1;W<=32;W++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let ratio of [1,2]){
 let v=W*ratio,lo1=4*W*a-W,hi1=4*W*a+W-1,lo2=4*v*b-v,hi2=4*v*b+v-1;
 let dist=Math.max(0,lo1-hi2,lo2-hi1),expected=a===ratio*b?0:4*W*Math.abs(a-ratio*b)-W-v+1;
 if(dist!==expected)bad++;count++
}
let controls=0,fail=0;
for(let W=1;W<=32;W++)for(let e=0;e<=10;e++)for(let L=4*W;L<=8*W;L++){
 if(W<2*e||Math.floor(2*W/(e+1))<1)continue;
 let h=Math.floor(2*W/(e+1)),S=new Set([0,L]);
 for(let t=0;t<=e;t++){S.add(t);S.add(L-t)}
 for(let t=0;t<L;t+=h)S.add(t);
 let a=[...S].sort((x,y)=>x-y);
 for(let i=0;i+e+1<a.length;i++){controls++;if(a[i+e+1]-a[i]>2*W)fail++}
}
console.log(count,bad,controls,fail)
```

## Dictionary

S6033's cyclic quotient bank has exactly positive integral gluing index, even after each local lattice is saturated. Here two successive powers of two remove the unknown alias by dyadic divisibility, not an arithmetic prime estimate; the physical transition must preserve the actual band and not merely its parity. S6023's all-depth phase distance and S6018's erasure budgets price genuinely distinct physical reads. The current seminar's return-matching deletion maps show why one missing vertex or edge may leave an integral class; the present missing-bit test deliberately allows a bounded number of bad knots, rather than extrapolating from an unmarked average. The remaining arithmetic task is to establish these bits (or bounded failures) for actual primes. RH remains open in this construction.
