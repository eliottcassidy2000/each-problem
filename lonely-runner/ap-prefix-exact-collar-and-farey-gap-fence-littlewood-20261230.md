# Exact AP-prefix collar slice and Farey denominator fence (S552)

Transfer 1851, [Oracle S552](https://github.com/eliottcassidy2000/math/commit/ce868904d8c8a02098f23b94acfc49aba80fc4f4). The archive reports a finite-scan spectral gap and a doubled-apex candidate. Here we prove its entire one-parameter AP-prefix slice for every n and an exact denominator obstruction for arbitrary banks.

For n≥3 and integer s≥n−1 let V={1,...,n−2,s}; put M(V)=max_t min_{v∈V}||vt||. Then
M(V)=1/(n−1) if (n−1)∤s,
and M(V)=k/(k(n−1)+1) if s=k(n−1), k≥1.
Consequently within the slice the floor 1/n occurs only at s=n−1, the next distinct value 2/(2n−1) only at s=2(n−1), and every further value is larger. This is an all-order theorem for actual unbounded s, not a bounded scan.

## Proof

The prefix {1,...,n−2} has maximum clearance 1/(n−1) by the pigeonhole applied to the n−1 points 0,t,...,(n−2)t; at t=1/(n−1) it is attained. If s is not divisible by n−1 that same t gives a nonzero residue for the additional speed, so its clearance is at least1/(n−1). This proves the first branch.

For s=k(n−1), put δ=k/(k(n−1)+1). At t=δ the prefix phases lie in [δ,1−δ]: indeed (n−1)δ<1 and positive prefix speeds ≤n−2. The extra phase sδ equals k−δ, giving exactly δ. This proves M≥δ.

For the reverse, consider any t where the prefix clearance exceeds1/n. It cannot be a Farey vertex of order n−2 (one prefix phase would be zero). Let a/b<c/d be the surrounding neighboring fractions of that Farey order. Their determinant is bc−ad=1 and b+d≥n−1. The prefix minimum equals min(bt−a,c−dt). To see this, each rational l/j with 1≤j≤n−2 is outside the open chamber. Write (j,l)=r(b,a)+u(d,c) with integral r,u by unimodularity. If l/j≤a/b then u≤0,r≥1, so jt−l=r(bt−a)+u(dt−c)≥bt−a. If l/j≥c/d then r≤0,u≥1 similarly gives l−jt≥c−dt. Equality for the smaller of the two forms is attained using b or d. The chamber maximum is 1/(b+d) at its mediant t0=(a+c)/(b+d). Thus for the clearance to exceed1/n, b+d must equal n−1. On either side of the mediant, the prefix clearance is at most 1/(n−1)−|t−t0| (both side slopes have magnitude≥1), whereas s t0 is integral and the extra runner clearance is at most s|t−t0|. Hence
M≤max_{Δ≥0} min(1/(n−1)−Δ, sΔ)=s/((n−1)(s+1))=δ.
Any other t has prefix clearance≤1/n≤δ. This completes the proof.

## General-bank denominator fence

Suppose any finite positive integer speed bank has optimum M strictly between 1/n and 2/(2n−1), n≥3. These endpoints are Farey neighbors since 2n−(2n−1)=1. Every reduced rational a/q in that open interval has q≥3n−1, the sum of their denominators. Indeed write (q,a)=r(n,1)+s(2n−1,2) with positive integers r,s by unimodularity and strict interpolation. The first possible denominator 3n−1 is its mediant numerator3.

At an optimum M<1/2 and >0, at least two active runners have opposite local slopes: if all active slopes have the same sign, a small movement increases all active clearances and leaves inactive ones above the old M. Here active runners are on strictly linear pieces (away from zero and half-integer tent peaks). For an opposing pair u=gA,v=gB with gcd(A,B)=1, their phases are +M and −M. Compatibility of the two equations gives (A+B)M integral, so M is rational and its reduced denominator q divides A+B=(u+v)/g. Consequently an open-gap counterexample requires an active pair with reduced sum≥3n−1. In particular no bank with all reduced pair sums≤3n−2 can have its optimum in the proposed open gap. For distinct positive speeds with largest entry B, it is sufficient that 2B−1≤3n−2, i.e. B≤floor((3n−1)/2). This proves open-gap exclusion for those finite banks at every n, without certifying the lower bound1/n outside already resolved cases. The general gap statement and LRC remain open, and non-AP banks can attain exactly1/n as shown earlier.

The slice links the archive's doubling aperture, the two-wrap inverse three-gap phenomenon and the exact isolated witness opposite-pair compiler. The global denominator fence is a resource restriction on named active pairs rather than a conjecture based on numerical margin alone.
