# Erdős #142: periodic one-hole compression forces a near-progression budget

Let A⊂[0,N) be 3-AP-free, with s=|A|, and let J count adjacent pairs in A. Fix an integer q≥4. For every ordered-by-size triple in A, reflect the triple if necessary so that its right gap exceeds its left gap. Write d for its shorter gap, δ>0 for the gap difference, and t=d mod q. Assign weight

    w_q(d,1)=min(q−t,t+1),
    w_q(d,2)=1 if t=q−1, else 0,
    w_q(d,δ)=0 if δ≥3.

Then the actual marked near-progressions satisfy

    Σ_(triples of A) w_q ≥ q s − J − Σ_(u=0)^(q−1) r_3(N−floor((N−1+u)/q)).

In particular, on the [good dyadic shells](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), for each fixed q and each near-extremizer whose relative deficit tends to zero, the weighted budget is at least (1/2−o(1))s. The formula uses physical gap residues, not just a distribution of block occupancies.

## Proof

Compress the integer line at phase u by f_u(x)=x−floor((x+u)/q). Its image of [0,N) is an interval of length L_u=N−floor((N−1+u)/q). Only adjacent pairs can collide. Each adjacent pair collides for one phase, and there is no triple of adjacent points in A. Thus the sum over phases of the number of lost points is J≤s/2.

For a triple x<y<z with right gap d+δ and left gap d, write r=(y+u) mod q. Its compressed second difference vanishes exactly when

    floor((r−d)/q)+floor((r+d+δ)/q)=δ.

Reflection of x,y,z merely permutes the phases. For δ=1 the displayed floors sum to one iff r≥max(t,q−t−1), giving the claimed weight. In that range the compressed left gap is positive: for d≥2 this is automatic, and for d=1 the condition r≥1 prevents collapse. For δ=2 a sum of two requires r=q−1 and both residuals zero, equivalently t=q−1; again the compressed distance is positive since d≥q−1. For δ≥3 the total rounding correction has absolute value strictly smaller than two, whereas the unrounded second difference (1−1/q)δ exceeds two. Thus the weights are exact literal phase counts.

At phase u let C_u count distinct nontrivial APs in f_u(A). Deleting one point per surviving progression suffices to make the image AP-free, so r_3(L_u)≥|f_u(A)|−C_u. Every image AP has a preimage triple of distinct A points. Summing gives the bound even when multiple marked triples hit the same image AP. In good shells L_u/N→1−1/q and the ratio comparison r_3(L_u)/L_u=(1+o(1))r_3(N)/N holds uniformly in the finitely many phases. Also Σ L_u=qN−(N−1). Together with J≤s/2 this gives the stated lower bound.

Replay: 237,640 triples, q=4,...,16, compared the closed weights with direct compression at every phase. The conclusion holds on all first records whenever the right side is positive; unlike the [gap-box certificate](https://github.com/eliottcassidy2000/each-problem/commit/3b044af4855e915112fab2ef78271ccb87721cd9), no first-record assumption is needed. The [mesoscopic blocker mean](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012) counts candidate insertion pairs, not the residues of these actual triples. Neither signed mean follows: a next question is whether the required mass can be supplied by the sparse δ=2 resonance for many q at once.

Three archive viewpoints: [residue-danger counts with multiplicity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19646-L19654); [separate mouth and new mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54108-L54116); [labelled endpoint words with metric sidecars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74360-L74370).
