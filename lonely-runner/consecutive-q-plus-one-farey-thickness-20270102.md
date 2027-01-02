# Consecutive q+1 marks: exact Farey-cell baseline and regular/nonregular thickness

In response to the [S86f gap boundary work](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) and the peer's general affine germ formula, here is a closed arithmetic specialization for q+1 consecutive marks E={0,1,...,q}. Let q≥2, G(t)=largest circular gap of the q+1 phases (duplicates allowed as zero gaps), and μ_q(ε)=meas{t mod1:G(t)≤1/q+ε}.

## Exact formulas

Write U(n)={b:1≤b<n,gcd(b,n)=1}. Then
- baseline μ_q(0)=2/[q(q+1)] · Σ_{b∈U(q+1)} 1/b;
- nonregular-core outward thickness N_q=2 Σ_{b∈U(q+1), b>1}1/b;
- regular-core outward thickness R_q=2 Σ_{b∈U(q), b<q−1}1/b.

For 0<ε<1/(2q²), μ_q(ε)=μ_q(0)+ε(N_q+R_q). Here a regular core means a q-subset of the actual marked phases forms a regular q-gon at the boundary time. These expressions count exterior affine germs individually, including both sides of isolated wells. They specialize the peer's general computation without enumerating shapes or requiring a candidate core.

## Farey proof

Take neighboring fractions a/b<c/d in the Farey sequence of order q; bc−ad=1, b,d≤q, b+d>q. For t strictly between them put Δ1=bt−a, Δ2=c−dt. At the marks j=0,...,q define successor j+b if j≤q−b, j−d if j≥d, and j+b−d otherwise. The three image ranges partition 0,...,q, so this is a permutation. The positive circular advances are respectively Δ1,Δ2,Δ1+Δ2. Their total across all marks is dΔ1+bΔ2=1. Each permutation cycle must have a positive integral total advance, so there is only one cycle and it winds exactly once. Thus these are precisely the sorted circular gaps.

If b+d=q+1 there is no middle range, G=max(Δ1,Δ2). Otherwise G=Δ1+Δ2. In the latter case the affine envelope has endpoint values 1/b,1/d≥1/q and is strictly above level except possible regular endpoints. In the former case the sublevel is the interval
[(c−1/q)/d,(a+1/q)/b], length 1/(qbd).
Such Farey cells correspond to all coprime denominator pairs b,d=q+1−b, one cell each. Summing reciprocals 1/(bd) gives the baseline.

For b+d=q+1, the left interior boundary contributes 1/d unless b=q (the left cell endpoint is then regular), and the right contributes 1/b unless d=q. For q≥3 any q-subset of q+1 consecutive offsets contains adjacent offsets, so regularity of the subset requires t∈(1/q)Z, and its distinctness forces t numerator coprime to q. At q=2 the two nonregular endpoints of the single-interval components are t=1/4,3/4; they do contain a regular **pair** with offset difference two. Thus the classification as nonregular below is for q≥3; for q=2 the same baseline and total slope formulas hold but the sole unit coefficient is regular. For q≥3 all interior boundaries above are nonregular. Summing their contributions gives N_q.

At a regular t=a/q, the two neighboring Farey denominator values range over the units mod q (each unit occurs once on each side across all such t); if the neighbor b=1 this side stays in a mediant sublevel and has no exterior germ. For b>1 the envelope grows with slope q−b, giving R_q after summing. These branches remain disjoint and no further changes enter below ε<1/(2q²), since all other endpoint heights exceed 1/q by at least 1/[q(q−1)] and mediant minima lie below it. This proves the formula.

## Infinite dominance family and physical cover threshold

For q=p−1 with any prime p≥5, N_q=2(H_q−1). Since q is even, R_q≤2 times the sum of odd reciprocals up to q−3. The nonregular contribution is strictly larger: for q=4 the difference is 1/6, and for every even q≥6 the half harmonic sum through q/2 plus 1/(q−1) exceeds 1 (direct at q=6; for q≥8 the half harmonic alone exceeds 1). The dominance fraction is at least 2/3−o(1) along this infinite prime-indexed family. This is the unique anchored shape at width q, so in the minimal-width extremal family there is no competing shape. Nonregular dominance does not require width beyond the consecutive set. This complements, rather than replaces, the peer's all-nonregular nonconsecutive construction.

For q+1 far integer speeds V,V+1,...,V+q, the common fast translate Vt does not change their phase gaps. On the open Farey interval t∈((q−1)/q²,1/q), maximum gap=max(t,1−qt)<1/q, so the q+1 bad bands of length 1/q cover the entire phase circle, for every V. Thus the critical q-clock fixed-interval positivity theorem is *sharp in number of far clocks*; no such theorem for arbitrary fixed J can hold at q+1. For q=7, J=(6/49,1/7) is an actual interval of complete coverage for all positive V. This is not an LRC counterexample on the entire time circle.

## Independent exact replay

All q=2..50 at level 1/q and level 1/q+1/(4q²), 98 cases, 26,904 cells: sort actual q+1 marked phases at each Farey mediant, derive literal integer slopes/intercepts, clip all inequalities over that cell using BigInt reduced rational arithmetic. Every baseline and total coefficient formula matches. For q=7 baseline=44/735, nonregular N=142/105, regular R=137/30. The q=2 total slope is 1, with the regular-pair qualification above. No arbitrary-width or all-runner extremum follows.
