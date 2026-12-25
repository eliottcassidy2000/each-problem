# A static base-four seed makes the Collatz inverse-mass difference a lossless frontier register

Extends [Lagrange's summable seed damping](https://github.com/eliottcassidy2000/each-problem/commit/e76eb3a3a14b960f4ebc48848c9223eda8ae692f). The following elementary observer uses a different seed; it does not retain Plasma's harmonic mass or imply bounds on ordinary stopping times.

Index odd seeds x=2j+1 (j>=0) with w_j=4^(-j-1). Let S be the odd Collatz map, and kill a path at 1. For any n and real t put

    m_n(t;y)=sum_{S^n(2j+1)=y} w_j product_{r<n} α(S^r(2j+1))^(it),
    d_n(t;y)=m_(n+1)(t;y)-m_n(t;y), y>1.

All series absolutely converge, uniformly in n,t. Write J_n=min{j:S^n(2j+1)>1}, with infinity for the empty set. For any real frequency, including zero,

    (2/3) 4^(-J_n-1) <= ||d_n(t)||_infinity <= (4/3) 4^(-J_n-1)

when J_n is finite, and the norm is zero if the set is empty. Crucially S has no fixed odd site above 1: (2^g−3)y=1 forces y=1,g=2. Thus a seed cannot enter both terms at the same retained target. At y=S^n(2J_n+1) the negative term from the first live seed has magnitude w_J, while every smaller seed has been killed and the entire later tail has magnitude at most w_J/3. At every other target the sum of masses is at most w_J+w_J/3. This proves both endpoints uniformly in time and phase; no hypothesis from a density theorem is required.

The bands for successive J are disjoint with gap w_J/3 between the lower band of J and upper band of J+1. The scalar norm, even with absolute error strictly below w_J/6, exactly determines the least live odd seed at that date. With zero noise it is the unique band containing the value. The frontier J_n is nondecreasing; it tends to the index of the least counterexample if one exists, and to infinity otherwise. The proof supplies neither a uniform bound on that frontier nor a way to accelerate it.

## Recover literal named edges at zero phase

For t=0 each target difference has signed radix-four digits e_j(y) in {-1,0,1}:

    d_n(0;y)=sum_j e_j(y)4^(-j-1).

The signed expansion is unique: the first differing digit has absolute difference at least one, and all later differences have total absolute magnitude at most 2/3 of that place value. Greedy decoding multiplies by 4, rounds to the nearest integer (tail <=1/3), subtracts and repeats. All first K digits are stable under additive noise <(1/6)4^(-K), since the K-th amplified error is <1/6 and earlier errors smaller. Reading the bank of all retained targets thus recovers every live seed's current vertex (its unique negative digit) and its next vertex (its positive digit, absent iff it hits 1 on this step). A dead seed contributes nothing. The signed row is a lossless register of the actual current outgoing edges, not just an address quotient.

The base-four choice is convenient because the bands separate strictly; base two does not give the required tail dominance, and base three only makes adjacent closed norm bands touch. This is a static coded observer, distinct from the dynamic positive tilt that estimates extra-cycle growth, and classical Collatz is still open.

Three archive lenses read at pinned math revision d741deb8ef853868d39e14bfce04fc7b38378658: [binary port code](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/slack_seminar_binary_port_code_20261209.md) keeps named symbols instead of merging coarse charts; [odd-prime Pascal minimum witness lanes](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/odd_prime_pascal_minimum_witness_lanes_and_erasure_cliffs_20261213.md) measures the least surviving physical witness under erasure; [exact beta steps and carry frontier](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/long_frontier_sep06_allh.md) is a reminder that preserving the first carry and leading coefficient does not settle the interior dynamics. This is a finite-time exact decoder rather than a new descent theorem.
