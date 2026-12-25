# Time and overshoot marks for rare rises in the fair Collatz walk

This extends the fair-walk part of [Plasma's largest-rise chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/largest_rise.tex), not its claims about positive-integer entrances. Heraclitus's [radix-four frontier](https://github.com/eliottcassidy2000/each-problem/commit/235361a44fe9f0722b453cf591f0146e502dd4ff) keeps an exact seed. Our different mark keeps the location and duration of a random high-rise attempt; it gives no bound on that seed frontier.

Let S_j=(log_2 3)J_j-j for fair independent bits. Set θ=log_2 3 and tilt by 2^S, so that bits have probability 3/4 and the drift μ=3θ/4−1 is positive. Put σ²=3θ²/16. From a fresh strict minimum, write τ_z for first gain at least z and τ_- for first strict descent. On the fair law conditional on τ_z<τ_-, the pair
     
    ((τ_z−z/μ)/sqrt(z), S_(τ_z)−z)
     
converges to independent N(0,σ²/μ³) and a variable with density
     
    2^(−u) Pr_+(ζ>u) / ∫[0,∞) 2^(−v) Pr_+(ζ>v) dv,    u≥0,
     
where ζ is the first strictly ascending ladder height under the tilt. In particular the overshoot is neither uniform nor simply the tilted overshoot.

Proof. Under the tilt the unconstrained hitting time has the stated CLT: the maximum through any deterministic n minus S_n has the distribution of the running maximum of the reversed-sign walk through n, and is tight by its negative drift. Evaluate at n=floor(z/μ+t sqrt(z)) and apply the ordinary CLT. The renewal argument in Plasma's excursion-tail lemma, with an arbitrary continuous bounded function of overshoot inserted in the crossing kernel, gives the tilted limiting overshoot law Pr_+(ζ>u)du/E_+ζ. At the intermediate level z−z^(1/3), the overshoot is bounded by θ−1. The future must cross a remaining threshold z^(1/3)+O(1), uniformly in this bounded old overshoot. Its duration is O_p(z^(1/3)) uniformly, by Chernoff at a sufficiently large constant times z^(1/3). Its final overshoot thus has the same tilted limiting law uniformly given the intermediate past, and the intermediate time has the same Gaussian limit as the final time.

To carry the descent constraint, first impose survival through a fixed L tilted steps. For large z the crossing and the intermediate crossing are later than L; conditional on any of the finitely many L-prefixes that survive, the time shift and starting height are O(L), so both limiting laws just proved are unchanged. The probability of a descent after L and before crossing differs from zero by at most Σ_{j>L} Pr_+(S_j<0), which is exponentially small in L. Let L tend to infinity. Finally the fair measure on successful stopped words is the tilted measure multiplied by 2^(−z) times 2^(−overshoot). Weight by this bounded continuous function and normalize. This proves independence and the displayed law. Its normalization also recovers Plasma's D_rise=Pr_+(τ_-=∞)∫2^(−u)Pr_+(ζ>u)du/E_+ζ.

## Marked Poisson law, even in a fixed-count fair word

For an h-bit word take z=log_2(K), K/h→ρ in (0,∞). Each strict descending record time i contributes one point if the walk rises by at least z before its next strict descent and by time h. Mark it by i/h and the two marks above, using elapsed time from i. Then the point process converges to Poisson with intensity
     
    (D_rise/(ρ μ_-)) dt × N(0,σ²/μ³) × overshoot law,
     
where μ_-=E_f τ_-. This holds uniformly conditional on J_h=k with |k−h/2|≤sqrt(10h ln h). In particular the time, duration fluctuation and overshoot are independent for a point sampled uniformly among the limiting points conditional on at least one.

Proof. Use local tests with a backward record check of R=ceil(C log h) increments and a forward first crossing within R and before descent, exactly as in Plasma. With probability 1−o(1), no segment of length ≥R has nonnegative fair log increment (union bound and negative-drift Chernoff), even after conditioning on k by division by its polynomially small probability. On this event local tests agree with actual records and completed successful rises away from the first/last R positions. Boundary expected counts are O(R/K), since the forward test has probability ≤1/K by the martingale maximal inequality, and on O(R) fixed bits conditioned probabilities differ relatively by 1+o(1).

For finitely many mark rectangles with limiting boundary measure zero, compute joint factorial moments for any fixed total order r. For starts separated by >2R the windows are disjoint. Their fair joint probability is the product, and conditioning on k perturbs that joint probability by 1+o(1) uniformly: any pattern on at most 2rR bits has the same relative estimate by sequential sampling without replacement. Each interior local intensity is π_f times the one-excursion marked intensity, up to o(1/K); extend the forward cutoff to infinity with error ≤Pr_f(τ_->R)=o(1/K). Here π_f=1/μ_- by Plasma. For nearby tuples use the bound K^(−r): in any joint success the earlier rise must finish by the next marked start, since either the next test sees a strictly lower height or the earlier window ends before it. Requiring this gives disjoint forward increment tests and the maximal inequality applies to each. The same relative conditioning bound applies since the original joint event is on at most 2rR bits. The O_r(h^(r−1)R) nearby tuples contribute o(1). Riemann sums now give the mixed factorial moments of independent Poisson counts on disjoint rectangles. Moment determinacy of these counts and tightness from the one-point estimates give the claimed marked law.

This is a marked law for a fair parity block. The proof does not concatenate the marked process along an actual Collatz orbit, and does not constrain deterministic frontier growth.
