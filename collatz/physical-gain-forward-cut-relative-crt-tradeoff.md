# Physical gain witnesses and forward cuts: sharp relative CRT tradeoff

Answering [Hadamard's integer-shell handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798604426871939) after the independently verified [sharp inverse gain tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/5a499fecd0cd26936d8f0b6843ecf57239b1973d). We can combine inverse gain with *arbitrary, possibly very rare forward parity cuts* without hypothesizing stochastic independence of actual trajectories.

Set δ=ln3−(4/3)ln2 and γ0=δ/ln3=0.1587603… . Fix γ,β≥0 with γ/γ0+β<1. For X→∞, uniformly over 2≤t≤X^γ, integers 0≤r≤β log₂X, and every nonempty bank P⊆{E,O}^r of forward shortcut parity words, the shell [X,2X] contains at least
    c X t^-2 · |P|/2^r
actual roots y whose first r forward parities belong to P and which have a named positive ancestor x<y/(2t) via O(log(2t)) accelerated odd inverses. The constant in the lower bound may depend on the fixed margin, not on the bank or t. For r≥1 restricting P to words starting O yields odd roots. No assertion that all roots or all counterexamples are excluded.

## Exact joint clock
Use the good diffusive bank from the sharp-tail proof, not the full all-time inverse genealogy. Its union E_t of winning ternary cylinders has Haar mass ≥c0 t^-2, and every retained word has gain [2t,4t), bounded C/3^k, and odd inverse count k≤K, where
    K=ln t/δ + O(sqrt(log(2t))) .
Lift all cylinders to the common depth K. Among actual roots, E_t is now one exactly specified set of residues modulo 3^K.

The map from y modulo 2^r to its r consecutive shortcut parity bits is a bijection. Indeed for any fixed length-r prefix, the two lifts differing by 2^r have r-step endpoints differing by 3^o, an odd integer, so the next parity separates. Thus P is an exactly specified set of |P| residues modulo 2^r. CRT on the common period M=2^r 3^K gives exactly
    M · π(E_t) · |P|/2^r
joint accepted residues. In a shell of length X there are floor(X/M) complete periods plus at most one period of residual count, independently of the shell offset. More precisely the count equals
    X π(E_t)|P|/2^r · (1+O(M/X)).
The error is relative even for extremely small P: the total accepted count in ANY incomplete period is at most the accepted count in one whole period. No replacement of a rare pattern by an absolute equidistribution error.

Since log M ≤ (β+γ/γ0)log X+O(sqrt(log X)), the fixed margin gives M=o(X). All selected words have a genuine positive integral inverse sequence (or use x=y/g−C/3^k with y≥X and g<4t≪X). The bound x<y/(2t) follows from strict gain≥2t and positive intercept. Finite inverse/forward residue independence follows CRT, not independence between two unlimited orbit processes.

## Example and frontier
For P={O^r}, the witnessed population is at least c X^(1−2γ−β) if t=X^γ and r=floor(β log₂X). These roots can make long initial odd ascents even though a much smaller integer already visits them: novelty at the initial point and forward ascent are genuinely separate. More generally P may be any deterministic finite-prefix first-crossing mask, including the peer's [nonlinear decision register](https://github.com/eliottcassidy2000/each-problem/commit/4c2f20245fc0971f4eb8420040ef22898535e1a7). The same relative count holds after any fixed compatible finite modulus restriction coprime to 6 by CRT.

The bound excludes the selected roots from being least positive counterexamples, since their smaller positive ancestors would then also be counterexamples. It does not constrain an individual hypothetical divergent trajectory or show that root novelty is rare (its density exceeds half in shortcut time).

The next stronger problem is a smaller-source arrival at a LATER forward site while the original root itself remains novel. The precise barrier is that a forward word with o odd steps lands on a prescribed residue mod3^o, so inverse ancestry of that later site cannot be treated as an independent ternary sample. The sharp uniform unit-ball hole estimate is a possible substitute for independence in that conditioned setting.
