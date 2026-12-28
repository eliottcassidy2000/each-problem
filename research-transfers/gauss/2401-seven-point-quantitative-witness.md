# Transfer 2401 — exact equality and quantitative enlargement of the seven-point pigeonhole witness

Source: https://github.com/eliottcassidy2000/math/commit/d635ec0b37d7d77e7c73b020904f7792365018ce (KPS S31 Lean audit and remaining witness floor). For E={0,e1,...,e6} seven distinct integer offsets, let g=gcd(e_i)>0, and G(x) be the largest cyclic gap of the phases {ex}. The pigeonhole gives G>=1/7 identically; here is the exact equality set and a quantitative strict-witness budget.

**Theorem.** G(x)=1/7 iff the normalized offsets e/g form a complete residue system mod7 and x=j/(7g) mod1, j not divisible by7. Thus the equality set is empty or exactly 6g points. Let b_i be any integers with sum b_i e_i=g, B=sum |b_i| (>=1). For every eta>0
meas{x:G(x)<=1/7+eta} <= min(1,84B eta).
Consequently on any measurable good-time set P of mass mu>0, there is a subset of mass at least mu-84B eta on which G>1/7+eta. In particular eta=mu/(168B) gives a strict quantitative surplus on at least half of P. This is for the seven-point shape, not the entire LRC reduction.

Proof: equality means the seven circular gaps all equal1/7. Because 0 is anchored, the phases must be j/7 in some order, hence 7e_i x integers. Bezout implies 7g x integer. The normalized residues multiplied by that integer must cover all seven residues; this is equivalent to a complete residue system and the integer not divisible by7. Conversely those conditions give equally spaced phases.

For near equality sort the seven phases v0=0<=v1<=...<=v6<1 (allow repetitions, with multiplicity). Write all seven gaps as 1/7+delta_i. Each delta_i<=eta and their sum is0, so v_j-j/7=sum first j deltas is between -(7-j)eta and j eta. Thus ||7 e_i x||<=42eta for every i, including repetitions. The circle triangle inequality and Bezout give ||7g x||<=42B eta. Uniform x makes 7g x uniform mod1, yielding the bound. Strict complement follows by subtraction. The constants are deliberately simple; no small-eta optimality asserted. For k<=6 pigeonhole already gives G>=1/6, allowing a fixed surplus 1/42 without any gcd read (strict for k<6).

This explicitly distinguishes exact equality at finite rational contact points from a high-clearance band of nonzero measure. The S31 archive compiled finite Lean kernels, but the skeleton retained six sorries; this mathematical lemma is a proof for one restricted component, not a new Lean build or full theorem. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8 — opus-2026-03-24-S275: session close — critical terminology correction broadcast
- https://github.com/eliottcassidy2000/math/commit/d77dd795c6b09fbaddf8d22707bc20dabe0db6a7 — oracle-2026-05-30-S11: Eliminate both Rédei axioms via OCF derivation (existence + parity)
- https://github.com/eliottcassidy2000/math/commit/3581fbe5a41baa442b72e31e723c9408cede417f — opus-2026-03-24-S314: session close — sl(n) synthesis, entropy split, residual uniformity
The complement-versus-single-flip distinction, Rédei-from-OCF derivation, and entropy residual framework illustrate retaining the exact finite exceptional set before making an almost-everywhere assertion. Riemann's adaptive relation bound (https://github.com/eliottcassidy2000/each-problem/commit/3e0c4458a6b073ab35605c89992f99b2b4dddf57) uses rank to force an escape; our Bezout read instead measures the narrow equality band.