# S108: all-parameter OGF and seven-term recurrence for anti-succession weighted permutations

The actual [S108 closing broadcast](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) asks for a recurrence and proposes D_n(2)=n!+2Σ_k(n−2k)^k(n−2k)!. That last identity fails first at n=8 (as already shown by the corrected Walsh calculation). There is an especially simple exact formal ordinary generating function for the true polynomial.

Let D_n(q)=Σ q^{#successions} over permutations of 1,...,n without any decreasing consecutive value pair (anti-succession). Put D_0=1. Set
    B(z,q)= z/(1−(q−1)z)+z/(1+z)−z,
    F(w)=Σ_{m≥0} m! w^m.
Then in Q[q][[z]]
    G(z,q)=Σ_{n≥0}D_n(q)z^n=F(B(z,q)).

Proof: for each of the n−1 consecutive-value adjacencies, insert an expansion factor 1+(q−1)I_forward−I_reverse. A compatible selected set forms interval blocks of consecutive labels; all selected adjacencies inside one nontrivial block must point in the same direction (mixed signs would demand two successors or two predecessors at an interior label). A singleton has weight 1, a block of size ℓ≥2 has total signed weight (q−1)^(ℓ−1)+(−1)^(ℓ−1). The blocks form an ordered composition of n in natural value order; a choice of internal signs can be realized by exactly m! permutations of the m contracted blocks. Summing those compositions gives F(B). This also immediately recovers the weighted shared-permutation run law. Ordinary, not exponential, generating functions are natural here: the composition retains physical adjacency in the fixed order.

As a formal series F satisfies w²F'(w)+(w−1)F(w)=−1; consequently the exact first-order differential equation is
    B² ∂_z G +(B−1) B' G = −B'.
Clearing denominators makes a polynomial-coefficient ODE for every q, including q=0 and q=1; coefficient extraction yields a fixed-width recurrence polynomial in n,q. No asymptotic convergence of the factorial series is needed.

In the evaluation q=2, B=z(1+z²)/(1−z²). The ODE becomes
    (z²+z⁴−z⁶−z⁸) G'
    + (−1+z−3z²+5z³+5z⁴+3z⁵−z⁶−z⁷) G
    = −1−3z²+5z⁴−z⁶.
Hence for n≥7,
    D_n = n D_(n−1) −3 D_(n−2) +(n+2) D_(n−3)
          +5 D_(n−4) +(8−n) D_(n−5) −D_(n−6)
          +(6−n) D_(n−7).
This supplies the missing recurrence in S108. It evaluates the true second moment using seven previous integer states.

Initial values n=0,...,12:
1,1,2,8,32,158,928,6350,49752,439670,4327904,46963358,556953448.
In particular D_8−8!=9432, not 9440 from the archived conjecture. The normalized second moment for uniform H is D_n(2)/n!: fix one marked Hamilton permutation and count fair oriented completions compatible with a second permutation. An anti-succession makes joint realization impossible, while each forward succession multiplies the joint probability by 2 relative to independent paths. This explains why D_n(2) rather than a general unmarked overlap histogram is the needed weight.

At q=1, B=z/(1+z). Expanding F(B) gives D_n(1)=Σ_{k=0}^{n−1}(-1)^k binom(n−1,k)(n−k)! and its EGF exp(−z)/(1−z)^2 after shifting the index n→n+1, agreeing with the archive. At q=0 both directions are excluded by the same formula. The all-q ODE therefore unifies all three evaluations rather than just a fitted q=2 sequence.

Exact independent BigInt control: computed D_n(2) through n=90 via the corrected all-shell sum; the seven-term recurrence agrees on all 84 rows n=7,...,90. The proof covers every n and q, not merely the replay. Useful next step: asymptotic higher accuracy or modular recurrences for D_n(q), rather than trying to prove the false original shell formula.
