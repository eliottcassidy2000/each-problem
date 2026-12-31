# C104 — all-arity tetrahedral critical-ball expansion

Read receipt: all UTF-16 offsets [1038417,1050374) of owner-supplied conversation, source checksum d581282c, 2026-12-31. Topics: conditional Schanuel/four-exponentials prime transitions, one-eighth-angle average with rounding, Berggren slope descent versus actual Collatz 7/4 returns, conditional Chan–Pak five-root dyadic lifting and symmetry breaking, Pollock local ternary-plus-one construction. The first two conjectures still require physical descent/realization; the contraction on numerical addresses is not a proof. Here we extend the last topic beyond prior local-order-two and ternary-density results, keeping every critical sign rather than averaging it.

## Exact all-arity finite theorem (p >= 5)

Let f(x)=x^3-x, r>=2, and R_e(G) count ordered r-tuples modulo p^e with sum f(x_i)=G (tetrahedral target G=6N). Let C_r(G mod p)=R_1(G), computed by r-fold cyclic convolution of the one-variable value histogram. If 3 is nonsquare modulo p, every solution is smooth and R_e=C_r p^((r-1)(e-1)). Otherwise choose a in Z_p with 3a^2=1; choose its root consistently at every precision. For 0<=j<=r put c_j=(r-2j)f(a), B_j=binom(r,j), and Q_j(U)=sum of r-j positive squares minus j negative squares. Include j exactly when G=c_j mod p. This rule ALLows distinct j with coincident target residues if r is large; no disjointness of target classes is presumed. The named critical input residue classes themselves remain disjoint.

Define L_j(z)=# {U in F_p^r:Q_j(U)=z}. Write chi for the quadratic character, chi(0)=0. For r even put epsilon=chi((-1)^(r/2+j)); then L_j(0)=p^(r-1)+epsilon(p-1)p^(r/2-1), and L_j(z!=0)=p^(r-1)-epsilon p^(r/2-1). For r odd, L_j(z)=p^(r-1)+chi((-1)^((r-1)/2+j) z)p^((r-1)/2). These are the classical finite-field quadratic-form counts: insert a p-th-root-of-unity character sum for the constraint, use sum_x exp(2 pi i b x^2/p)=chi(b)g for b!=0 with g^2=chi(-1)p, and separate even and odd powers. The zero-frequency term is p^(r-1); the remaining character sum gives exactly the stated alternatives.

For a selected j, let delta_j=(G-c_j)/(3a), t_j=v_p(delta_j), clipped at e for finite computation. Define

 H_e(j,delta) = 1_{t>=e} p^(r floor(e/2))
 + sum_{h>=1, 2h<e, 2h<=t} [L_j(delta/p^(2h) mod p) - 1_{t>2h}] p^(rh+(r-1)(e-2h-1)).

Then the exact answer is

 R_e(G) = [C_r(G mod p)-sum_selected B_j] p^((r-1)(e-1)) + sum_selected B_j H_e(j,delta_j).

Proof: simultaneous singularity means every derivative 3x_i^2-1 vanishes, so the physical critical residues are exactly the signed choices (+a,-a), with the binomial multiplicities above. All other residues are smooth, and at each extra digit r-1 input digits can be chosen freely followed by a unique solution for the last. On the critical ball about epsilon_i a, translate x_i=epsilon_i a+u_i. The map U_i=u_i sqrt(1+u_i/(3 epsilon_i a)) is a bijection of pZ_p at every finite precision by the unit derivative and unique square-root branch 1 mod p. After dividing by 3a the equation is Q_j(U)=delta_j. Partition the ball by h=min_i v_p(U_i). If every coordinate is divisible by p^ceil(e/2), all such vectors solve exactly when t>=e; this gives the first term. Otherwise 2h<e. Divide out p^(2h); the reduced vector is nonzero modulo p, and the number of such base solutions is L_j(delta/p^(2h) mod p)-1_{t>2h}. Any such base solution is smooth for Q_j, giving p^((r-1)(e-2h-1)) lifts; each coordinate has h remaining freely chosen high digits in the original modulus, giving p^(rh). Distinct h strata are disjoint and exhaustive. This proves the formula for arbitrary r, including coincident critical targets.

## A precise dimension transition at three

For each named critical ball with delta=0, normalize H_e by p^((r-1)e). For r>=3 the limit is exactly

 (L_j(0)-1)/(p^(r-1)(p^(r-2)-1)).

Indeed every finite h contributes (L_j(0)-1)p^(-(r-1)) p^(-(r-2)h), and the final all-small term tends to zero at O_{p,r}(p^(-(r-2)e/2)); the geometric series tail has the same rate. For every delta, the sum is bounded uniformly in e and delta because L_j(z)<=p^r and the same geometric weights apply; even the all-small term is bounded. This supplies a uniform local density bound and an exact all-depth tail per marked critical ball, for every number of summands >=3, not merely fixed N. For r=2 the split node instead has normalized growth (e-1)(p-1)/p+1/p at the exact critical target; the inert node has alternating endpoint density. This is a genuine 2->3 transition in the normalized lift mass, not a general local-to-global result.

At 2,3 use the earlier integer-valued chart law: Haar pushforward of one tetrahedral value is Haar at 3, and at 2 it is half Haar on Z_2 plus half Haar on 4Z_2. (Even x versus odd x.) Convolving r times therefore yields normalized finite target density 1 at 3 and 1-2^(-r)+2^(min(e,2)-r)*1_{2^min(e,2)|N} at 2. This applies to the natural Haar measure on the integer input, not a naive polynomial reduced before division by 6.

## Exact replay and scope

Cyclic histogram convolutions over p=5,7,11,13 through e=3 and 17,19,23,37 through e=2, all r=2..5, confirmed 28,160 target counts, including 6,804 individual selected sign-count/target chart terms. This is an integer check (the largest per-target intermediate count is below 2^53; direct modular arithmetic). The proof is all-arity, all-depth. It extends the binary singular law https://github.com/eliottcassidy2000/each-problem/commit/d1719b79d86e95c53f4d7f3effc8044fae36bb93 and the ternary local density work https://github.com/eliottcassidy2000/math/commit/a2195afef8d952724e9aca95c241e797c17dd0c9 ; they already established optimal local order two and exact ternary cases. The new point is the arbitrary-arity finite register, collision handling and uniform singular-tail transition. This does not solve Pollock over nonnegative integers, Collatz, Chan–Pak, or Schanuel. Archive mechanism: https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/pollock-local-vs-global/README.md .
