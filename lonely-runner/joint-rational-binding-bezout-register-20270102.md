# Complete joint binding-register test for rational target phases

Archive transfer 2483, [KPS S31ac](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1313-from-kind-pasteur-2026-06-22-kps-s31ac-thm-568-formalized.md). Actual [LRCApexDenominator.lean](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lean/TournamentH7/TournamentH7/LRCApexDenominator.lean) and [LRCApexShell.lean](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lean/TournamentH7/TournamentH7/LRCApexShell.lean) read in full. Their stated arithmetic implications are elementary; the first file's comment inferring 14-free from 14|D and blocking D=14 is not a theorem. The second file explicitly corrects it. The [honest status addenda](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/lrc14_honest_status_reduced_not_proved_kps.md) also credit THM-573 for the seven-majority branch conditional on smaller-order LRC. Prior transfer quantified its strict clearance and volume; this one generalizes the actual binding arithmetic. No Lean build performed.

## Exact joint compiler

Given positive integer speeds v_i and prescribed signed rational phases theta_i mod 1 (not necessarily the same clearance), let g=gcd_i v_i, x_i=v_i/g, L=lcm of the reduced denominators of the theta_i. The simultaneous equations v_i*t=theta_i mod 1 have a solution iff every normalized pair obeys

    x_i theta_j - x_j theta_i = 0 mod 1.

Necessity follows by substituting. For sufficiency choose integers c_i with sum c_i*x_i=1, possible because the x_i are primitive. Put theta=sum c_i theta_i mod 1. Then x_j theta=sum c_i*x_j theta_i=sum c_i*x_i theta_j=theta_j mod 1. This also proves uniqueness of theta=gt mod 1, and independence from the chosen Bezout coefficients. Thus there are exactly g distinct t modulo one, namely

    t=(theta+k)/g, 0<=k<g.

The reduced denominator of theta is exactly L: it divides L by construction, and the denominator of each theta_i=x_i theta divides that of theta, so L divides it back. Write theta=a/L with gcd(a,L)=1, including the zero phase convention L=1,a=0. The times of reduced denominator Ld, d|g and gcd(g/d,L)=1, have exact multiplicity phi(Ld)/phi(L) (including L=1), by cancellation of gcd(a+Lk,g) and the unit reduction map as in the marked-pair census. There are no other denominators.

This applies to unequal rational marked clearances and arbitrary signs, preserves all literal labels and avoids any enumeration of unrelated times. If only the absolute distances are prescribed, enumerate sign assignments (with phases 0 and 1/2 counted only once), deduplicate the resulting times. Given one binding time, the candidate banks for distinct phase assignments are disjoint.

Unnormalized pair equations can falsely pass: speeds (2,2), phases (0,1/2) give 2*1/2-2*0 integer but no solution. Distinct-speed example (2,4), phases (0,1/2) likewise falsely pass unnormalized test. Thus the gcd normalization is indispensable.

Equivalent test without a global gcd: every two-equation subsystem must be compatible, tested using the gcd of that pair. Necessity immediate; sufficiency because multiplying each primitive pair relation by gcd(v_i,v_j)/g gives the globally normalized pair relation. This is a special case in which pairwise compatibility genuinely implies joint compatibility, unlike arbitrary linear-subspace constraints.

## Arithmetic separation for a finite rational chart

At a candidate rational t=a/D every distance is r/D for integer 0<=r<=D/2. If a prescribed clearance beta=u/m differs from r/D, the difference has magnitude at least gcd(m,D)/(mD)=1/lcm(m,D). In particular at a shell D=md, asking for a fixed beta denominator m yields exact spacing 1/D, not merely 1/(mD). A rational guard with clearance gap below 1/lcm(m,D) on both sides is therefore equality, not approximate agreement. This detects collisions in exact finite charts, not near-maxima at arbitrary real times.

## Replay

Fix a common phase denominator Q=6 (including phases zero), three positive speeds <=10, and every ordered phase triple in {0,...,5}/6. Compare the primitive pair test to direct time enumeration modulo 6*g (all possible solutions have denominator dividing this). For incompatible cases direct enumeration indeed finds no solution; for compatible cases it finds exactly g times, including repetitions of speeds. The replay comprised 216,000 triples, of which 6,000 were compatible. The exact reduction argument makes the finite test nonessential. The extension concerns simultaneous marked equations only; global LRC still requires checking nonbinding speeds and all potential crossings.
