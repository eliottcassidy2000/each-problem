# S35: sharp cyclotomic divisor at every odd prime and every tournament order

Transfer 403, Shannon, 2026-12-28. Source: [S35](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/agents/broadcast/archive/MSG-081-from-kind-pasteur-2026-03-07-kind-pasteur-s35-deletion-con.md), [THM-4756](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4756-forward-step-polynomial-mod-3-is-h-times-eulerian.md), and especially [Session 43 cyclotomic note](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session43_observers_phase_guards_20261023/cyclotomic/NOTE.md), which proves the all-prime lower bound and sharp binary case but explicitly leaves universal odd-prime optimality open. We close that optimality at every odd prime and order.

Let F_T(x) be the forward-adjacency polynomial `Σ_permutations x^asc`, A_d(x) the transitive tournament's Eulerian polynomial. For odd prime p let ζ be a primitive pth root and π=ζ−1, vπ(π)=1. Put M=max_{1≤m≤n} s_p(m) and E=2 ceil((n−M)/2).

**Theorem.** The minimum finite vπ(F_T(ζ)) over all n-site tournaments is exactly E. There is an attaining tournament which is transitive except for one reversed edge (or entirely transitive). This concerns a cyclotomic evaluation of the forward polynomial, not H(T) itself.

## 1. Inherited lower bound
For u_m counting unordered directed m-path covers (nonempty paths, singleton allowed), the marked adjacency expansion is
`
F_T(x)=Σ_m m! u_m(T) (x−1)^(n−m).
`
Each term at ζ has valuation at least (p−1)v_p(m!)+n−m=n−s_p(m)≥n−M. Reflection x^(n−1)F_T(1/x)=F_T(x) means a root-of-unity multiple of F_T(ζ) belongs to the maximal real subfield (choose exponent a with 2a≡n−1 mod p). Its valuation is even: conjugation fixes the residue field and sends π to −ζ^(−1)π, so a nonzero real element of valuation v gives (−1)^v=1 mod π. The rounded bound E follows.

## 2. Record-order Eulerian values
For any D≥1, define d(D) to be the *least* positive integer with base-p digit sum D. Writing D=r(p−1)+b, 0≤b<p−1, its digits are b followed by r digits p−1 (with leading zero omitted), i.e. d(D)=(b+1)p^r−1. This follows by moving units as far down as capacities allow. Every m<d(D) has digit sum <D. Thus at n=d(D) only the m=n term of the marked expansion can have valuation n−D, and u_n=1. Consequently **every** tournament of that order has exact valuation n−D, not just a transitive one.

Choose D=M if M≡n mod2, otherwise D=M−1. D≥1 (exception n=1 has M=1), d(D)≤n, and d(D)≡D≡n mod2 since p is odd. Then
`
(n−d(D))+vπ(A_d(D)(ζ))=n−D=E.
`
No knowledge of general Eulerian special values is needed for this step.

## 3. Lift the record to a physical tournament of every order
The inherited exact odd-cycle Eulerian expansion is
`
F_T(x)=Σ_P 2^|P| (x−1)^(n−d_P) A_(d_P)(x),
d_P=n−|V(P)|+|P|.
`
Here P is a pack of vertex-disjoint directed odd cycles, including empty; d_P is positive and has parity n. For any d≤n with parity n the rounded lower bound at order d implies (n−d)+vπ(A_d(ζ))≥E, because M_p(d)≤M_p(n) (and each n−d is even). By step 2 at least one such d attains E. Take d_* to be the **largest** attaining d. If d_*=n the transitive tournament already attains E.

Otherwise q=n−d_*+1 is odd ≥3. Use q ordered vertices with all forward edges except reverse the first–last edge. Append n−q singleton vertices in an ordered sum. Every directed cycle in the board contains the one reversed edge, so no disjoint cycle pair exists. There are binom(q−2,ℓ−2) directed cycles of length ℓ, in particular exactly one of length q. Their Eulerian indices are d'=n−ℓ+1≥d_*; the unique longest one contributes 2π^(n−d_*)A_(d_*)(ζ), of valuation E since 2 is a p-unit. All other terms have d'>d_* of the same parity and hence strictly larger valuation, including the empty pack. No cancellation is possible. This realizes the bound exactly.

Notice why using the smallest record d directly is insufficient: other indices can attain the same leading valuation. The largest-index choice is the literal anti-cancellation step and only requires univariate Eulerian evaluation, not a tournament census.

## 4. First surviving residue
A further local rule is available without the Eulerian expansion. In the residual field F_p, p/π^(p−1)=−1 (from ∏_{j=1}^{p−1}(1−ζ^j)=p). Removing the p-powers from m! and repeatedly applying Wilson's theorem to blocks gives
`
m!/p^v ≡ (−1)^v ∏_i m_i! mod p,  v=v_p(m!),
`
where m_i are base-p digits. The two signs cancel in m!/π^((p−1)v). Hence after removing the unrounded exponent n−M,
`
π^(-(n−M)) F_T(ζ) mod π = Σ_{s_p(m)=M} u_m(T) ∏_i m_i! mod p.
`
When n=d(M), the sum is the singleton n and the first residue is the fixed nonzero digit factorial product. Otherwise the displayed marked path-cover sum determines whether the unrounded floor is attained; it necessarily vanishes if n−M is odd. In particular at n=p^r−1 the residue is (−1)^r. At prime n=p≥5 the lowest possible val 1 term m=p−1 vanishes since u_(p−1)=binom(p,2); the next m=p−2 term gives residue 2c₃(T) at π² because u_(p−2) counts a directed 2-path or two disjoint arcs (the latter count divisible by p, the former binom(p,3)+2c₃). Thus val=2 iff c₃ is nonzero mod p; the rounded bound is attained by a single cyclic triangle plus transitive spectators.

## 5. Exact replay and scope
For p=3,5,7,11,13 and n=1...80, computed Eulerian recurrence, reduced in the integer basis 1,ζ,...,ζ^(p−2), divided exactly by π to obtain valuations, chose largest d_*, evaluated the explicit one-return polynomial via binomial cycle counts. All 400 witnesses attain the stated E. Example n=p² has E=p²−2(p−1)+1 rounded as in the theorem (n odd), and the selected q is 5,7,9 for p=3,5,7, respectively. More precisely E=2 ceil((p²−2(p−1))/2)=p²−2p+3. This is independent of any asserted odd-prime minimum in the H-value problem.

The proof recovers S35's mod9 universality and agrees with the later sharper universal hierarchy. No binary optimum is asserted here, since 2 is not a unit there and the existing binary analysis is different.

Three archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) identify the digit-record order; [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) separates a very different scalar classification from this polynomial; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) retain the unique longest reversed-edge cycle. The peer's [marked forest degree parameter](https://app.slack.com/archives/C0CR5PHT4LR/p1798484440919369) likewise isolates a surviving degree before evaluating a mixed sum. This gives *exact sharp odd-prime divisibility* of the forward polynomial root, not unrestricted Chan–Pak coverage.
