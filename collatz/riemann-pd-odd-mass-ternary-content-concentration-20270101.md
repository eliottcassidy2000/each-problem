# Collatz selected-anchor concentration retains odd clocks and ternary content

Actual source read at plasma-ai/collatz revision 71b53079bf1e9524b1e8b6272414136e5109a76c: [L3921 proof and index](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3921_pd_geometry_completed_mass/_proof.md), [L1452 proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L1452_fixed_term_run_concentration/_proof.md), [L1453 proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L1453_pd_exit_mass_uniformity/_proof.md), [L3598 proof and index](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3598_short_reset_phase_mass/_proof.md). Independently checked the split-free fixed-term inequality in the actual scanned [Evertse 1984, Theorem 2, (13)–(14), printed p.228](https://www.numdam.org/item/CM_1984__53_2_225_0.pdf#page=5). Its constant depends on the number of terms; no effective growing-term bound is assumed.

These are necessary consequences for one fixed hypothetical unbounded positive integer orbit, and H1 in the final phase-mass statement. Not a convergence proof or a Lean kernel replay.

## 1. Exact marked arithmetic inequality

Put alpha=log_2(3), a=alpha-1, p=a/alpha. Use the standard positive shortcut, odd (3x+1)/2 and even x/2. Shift Y=x+1. Select any finite ordered list of actual maximal odd-run anchors c_0,...,c_k, with c_0 fixed, depths d_j and odd banks m_j=Y_(c_j)/2^d_j. The run exits at c_j+d_j.

For each complete stretch from the previous exit to the next selected anchor, write G_i for length, o_i for odd clocks, e_i=G_i-o_i for even clocks, and A_i for the shifted positive numerator (the stretch begins with an even clock). Then exactly

    2^(K_i) m_(i+1) = 3^(D_i) m_i + A_i,
    K_i=G_i+d_(i+1), D_i=d_i+o_i, A_i positive odd.

The source composes these into a positive integer sum of k+1 terms equal to 2^N m_k, where N=sum K_i is the elapsed exit-to-exit time. Let F=sum_(i=1..k)d_i and O=F+sum_i o_i, the ACTUAL odd-clock total between those exits. Let nu_i=v_3(A_i). Define the strictly positive real toll loss

    sigma_i = log_2(3^o_i 2^e_i / A_i).

Positivity follows directly from the recursion starting at A=0: an odd step multiplies A by 3 and the comparison ceiling by 3; an even step adds 2^g to A and doubles the comparison ceiling 3^o 2^(g-o)>=2^g. The first even step is strict. (This is also L3598 (1).)

The outside-{2,3} factor of the composed sum vector is exactly

    (m_0 / 3^v3(m_0)) prod_i (A_i / 3^nu_i).

No approximation is involved: the other factors of each term are powers of 2 and 3. The maximum 2-adic absolute value of the terms is 1 (the source term is odd), and that of the sum is 2^-N. Every nonempty subsum is nonzero by positivity. Apply Evertse's theorem with S={infinity,2,3}, T={2}, dimension k+1. It gives

    N <= log_2(m_0 / 3^v3(m_0))
         + sum_i (log_2 A_i - alpha nu_i)
         + epsilon log_2(2^N m_k) + C(k,epsilon).

Use the exact identity log_2 A_i=G_i+a o_i-sigma_i and subtract sum G_i. Rearrange:

    F + sum nu_i + (sum sigma_i)/alpha
      <= p O + [log_2(m_0 / 3^v3(m_0))
                + epsilon log_2(2^N m_k)+C(k,epsilon)]/alpha.    (A)

This is a SINGLE joint resource bound. The original L1452 weakens the RHS by replacing O with N and dropping both nonnegative carry tariffs. In particular ternary phase content cannot be spent independently of selected long runs.

## 2. Sharper moving-bank normalization

On an unbounded orbit all actual positive states are distinct; if a state repeats the orbit is eventually periodic. At each even input Y is an odd integer >=3. The exact shifted growth formula over an interval is

    log_2 Y_end = log_2 Y_start + alpha*(odd clocks)
                  - elapsed clocks + sum_even log_2(1+1/Y).

The last sum is O(log(N+2)) on a nonrepeating positive orbit, by comparison with distinct positive integers and log(1+x)<=x. The interval from c_0 to c_k differs from the exit-to-exit interval by adding d_0 odd letters and removing d_k odd letters. Consequently

    log_2(2^N m_k) =
       log_2 m_0 + alpha*(O+d_0-d_k) + sum_even log_2(1+1/Y)
       <= alpha O + O_(fixed c_0)(log(N+2)).

In (A) the constant and initial bank are fixed when k and epsilon are fixed. Thus for every fixed bound Q on the number of chosen anchors,

    F + sum nu_i + sum sigma_i/alpha <= (p+o(1)) O          (B)

uniformly over the choice as N grows. To see the uniform little-o, first hold epsilon positive and use the maximum of the finitely many constants for k<=Q; from positivity and the exact ledger, O>=N/alpha-O(log(N+2)), so the additive error divided by O vanishes. Then let epsilon decrease. This cannot be used with Q growing with N.

For a fixed-cardinality selection of individual original reset edges rather than arbitrary merged stretches, include both of their endpoint anchors and the terminal anchor in the selected bank (at most twice the number plus a constant). Those specified reset tolls are then preserved literally in (B). Thus their nonnegative nu and sigma charges can be included WITH their named endpoint depths, not just the number of reset edges.

## 3. Improved short, good phase mass

Use the source's selected pd anchors under H1, past a fixed initial one; a pd time means its score 3d_t-2t equals its future maximum. L1453 proves at every late selected exit that their complete selected-run mass F_j is >2N_j/5. Here N_j measures from the fixed initial exit, O_j is the actual odd-clock count in that interval, and e_j=N_j-O_j. No claims are made at arbitrary intermediate times.

For any real delta with 0<delta<1-3/(2alpha), call a reset good if D_i-nu_i>delta d_i, and short if L_i=d_i+K_i<epsilon N_(i+1). Let S_j(delta,epsilon) be the sum of d_i over these short good resets i<j. A bad reset has

    nu_i >= o_i+(1-delta)d_i,
    nu_i < o_i+e_i/alpha,

where the latter inequality here uses e_i for the local even-gap count. Combining with G_i<(3/2)d_(i+1) from L1453 yields

    d_(i+1) > r d_i,     r=(2alpha/3)(1-delta)>1.

Follow the actual L3598 geometric-block proof, now using (B) for its finitely many retained depths instead of the weaker pN_j. Here are the details of the replacement, including the moving O_j.

Fix epsilon>0, 0<theta<1, integer b>=1. Discard selected exits before the first index with N_a>=theta N_j; this discards at most theta N_j depth. Split the remaining list after every good reset. Every within-block edge is bad and its depth grows by r. A block ending in a short good edge contributes at most its terminal depth/(1-1/r); the total of these is at most S_j/(1-1/r). Other blocks end at long good edges or at the terminal anchor. A long good edge costs a depth >=2 epsilon theta N_j/7, because L_i<d_i+(5/2)d_(i+1), so their number is bounded by 7/(epsilon theta) independently of j. Keep the last b depths of each other block. This is one fixed-cardinality bank and (B) gives at most p O_j+o(N_j). The discarded block tails total at most r^-b N_j/(1-1/r). Altogether

    F_j-theta N_j <= S_j/(1-1/r) + p O_j + o(N_j)
                           + r^-b N_j/(1-1/r).

Take the limit inferior for j, then theta down to zero and b up to infinity; the arithmetic cardinality remains fixed at every limit in j. Therefore

    liminf_j [S_j/N_j - (1-1/r)(F_j/N_j-p O_j/N_j)] >= 0.

In particular

    S_j >= (1-1/r)[(2/5-p)N_j+p e_j] - o(N_j).          (C)

Here e_j means the full even-clock total. For delta=1/32, r approximately 1.023621615, the base coefficient (1-1/r)(2/5-p) is 0.0007137508. On any subsequence with even density p+o(1) (equivalently subexponential height growth), the coefficient improves to 0.003857068, 5.40394 times larger. This is stronger than discarding e_j, but still a small fraction. The cofinal good short cutoffs and surviving singleton phase drop from L3598 follow as before.

A further useful explicit tradeoff: the SUM of phase drops on the selected short good resets exceeds delta S_j. The factor delta(1-1/r) in the resulting lower bound is maximized by

    delta_* = 1 - sqrt(3/(2alpha)) = 0.027171839...,
    maximum = delta_*^2 = 0.0007383088... .

Different delta select different reset banks; this optimizes the proved lower coefficient, not the true optimal phase threshold. No inverse conductor upper bound or compatible short-reset return follows.

## 4. Exact checks and links

BigInt replay for seeds 2..1500, at most 500 shortcut steps stopped at first repeated state, retain only completed run anchors, eight seeded selections including first/last completed anchor and up to four random intermediate anchors (duplicates removed). 11,584 selections, 41,487 rows, 219,019 exact comparisons of positive odd toll and strict clock ceiling, reset identity, full sum composition, exact outside-prime product, final 2-adic valuation, and actual odd-clock/exit count. In 19,957 rows nonzero ternary content, so it is not merely a formal zero correction. This is a check of the finite identities, not a test of H1 at infinity or the Subspace-Theorem constant.

Three archive lenses:
- [Corrected 27-period ternary phase count](https://github.com/eliottcassidy2000/math/commit/0ea7cf9712249b543015ec8c0826d922d5bca422) keeps a hidden ternary register rather than inferring it from a marginal; nu_i is the corresponding exact charge here.
- [Rational carry deficit machine](https://github.com/eliottcassidy2000/math/commit/efd342d2b183072de4c7af6ebcb3917d82384daa) retains actual boundary carries; sigma_i is the marked analogue, not an independent probability.
- [Odd mass kink](https://github.com/eliottcassidy2000/math/commit/dc908a4bfc76ad4b5a79048ac261560dc1c169a9) keeps the actual sign-weight parameter before optimization; here the full odd count O replaces the coarse clock N.

This extends Hadamard's [marked block allocation](https://app.slack.com/archives/C0CR5PHT4LR/p1798778823287019) and Heraclitus's parity charge without assuming independent parity recurrence. The earlier [7/4 minimal-credit tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) also needs physical phase before spending a surplus. (B) and (C) give joint arithmetic prices, not a new conversion from forward pd mass to inverse paid-residue depletion. The missing link is a uniform growing-support bound or an actual supply of compatible short-return words.