# Transfer 479 — Mac-mini S46: semiconvergent escape density and the cotangent threshold

Source [Mac-mini S46](https://github.com/eliottcassidy2000/math/commit/b87769d147743d6c21987bb07a4362da728c13f3) identifies the marked dense-core observer's escape with a continued fraction. The identity n/(n²-n+1)=[0;n-1,n] and its unimodular matrix are correct. The general conclusion that the covering problem reduces to best approximation or the nonexistence of PG(2,6) is not established. Best approximation minimizes a different quantity, and the archived universal covering-min extrapolation has counterexamples. The following result gives an actual asymptotic law for the entire literal semiconvergent rail, rather than choosing the final term by analogy.

Let q>=2, core {1,...,q-1}, tail speed qk, k>=1. At t_j=j/(qj+1) the exact clearance is
    M_j = min(j, c_(qj+1)(k))/(qj+1),
where c_D(k)=min(k mod D,D-k mod D). This is the named law proved in [Klein S29 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e381394b9cf1b748dc4cd526be12c2c8443aae59). Core speed one binds iff c_D(k)>=j. Only j<=k can do this, and j=k always does. The global maximum for the covering subfamily k divisible by q+1 is consequently k/(qk+1) by the actual Farey localization proof, not by projective-plane or Jacobi extremality.

## Exact count of successful observer addresses

Define C_q(k)=#{1<=j<=k: c_(qj+1)(k)>=j}. The condition iff some integer m>=0 satisfies
    m(qj+1)+j <= k <= (m+1)(qj+1)-j.
As q>=2 these disjoint windows are separated by dead intervals. Hence, with [x]_+=max(x,0),

    C_q(k)=sum_{m=0}^{floor(k/(q+1))}
      [ min(k,floor((k-m)/(mq+1)))
        - max(1,ceil((k-m-1)/((m+1)q-1))) +1 ]_+.

This is exact including both endpoints. There is no independence assumption about the congruences. It also counts the genuinely covered tails k divisible by q+1 with no change.

## The limiting successful fraction is pi/q cot(pi/q)

For fixed q and large k, restrict first to m<=sqrt(k). Replacing the two rounded endpoint ratios by k/(mq+1) and k/((m+1)q-1) costs O_q(1) per interval: the omitted m in the numerators is comparable to the denominator. For q=2 these intervals have equal limiting endpoints, so the same error bound applies after positive clipping. All remaining m correspond to j=O_q(sqrt(k)), so their total contribution is O_q(sqrt(k)). The discarded analytic series also has tail O_q(1/sqrt(k)) since its positive terms are O_q(m^-2). Therefore

    C_q(k)= k * sum_{m>=0} [1/(mq+1)-1/((m+1)q-1)] + O_q(sqrt(k))
          = k * (pi/q) cot(pi/q) + O_q(sqrt(k)),

by the elementary partial-fraction expansion of cotangent, equivalently the digamma reflection identity. This holds along arbitrary sequences of k including the actual covering tail multiples. A fixed finite address bank can still be blocked completely as in the linked S29 result; this density is over the GROWING marked interval [1,k].

For q=2 there is a sharper exact exceptional formula. The speed-one binding condition forces residue k mod (2j+1) equal to j or j+1, equivalently 2j+1 divides 2k-1 or 2k+1. The two odd integers are coprime, and every nonunit divisor yields exactly one j<=k. Thus
    C_2(k)=tau(2k-1)+tau(2k+1)-2.
The q=2 limiting density zero comes from a real divisor-board obstruction, not from a transition at a projective-plane order. For q>=3 the density is positive.

For large q the failure fraction has expansion pi²/(3q²)+pi⁴/(45q⁴)+O(q^-6), directly connecting the observer's missed semiconvergents to the Bernoulli/cotangent expansion and zeta(2), without asserting any unrelated zeta conjecture.

## Replay

All 13,050 (q,k) with 2<=q<=30, 1<=k<=450, formula versus direct circular-residue tests: zero mismatches. At k=100000 the ratios (computed; limit):
q=3: .60466; .604599788
q=4: .78535; .785398163
q=5: .86486; .864806266
q=6: .90683; .906899682
q=7: .93186; .931940623
q=13: .98039; .980457110
q=14: .98311; .983158339
q=30: .99628; .996341916.

Reproduce by looping j=1..k, d=q*j+1, r=k%d and accumulating min(r,d-r)>=j; compare the displayed floor/ceiling formula. This gives quantifiable information about the actual marked observer rail, not a global covering-min theorem.
