# Arithmetic repetition tariff for named funded tight-return words
2026-12-27.

Work in the normalized register Z=(x+28)/18 of consecutive tight funded coast returns j>=9, where
F_j(Z)=3^(2j+1)Z/2^(3j+3)+1.
A finite named word W has total dyadic cost D=sum(3j+3), ternary cost A=sum(2j+1), and composition F_W(Z)=(3^A Z+C)/2^D with integer C>0. Its real slope >1. The results below concern the arithmetic code, not proof that general Collatz follows this language.

**Repetition theorem.** If a positive integer seed Z realizes W repeated successively ell times (all endpoints integer), then
2^(D ell) divides R=(3^A-2^D)Z+C,
and in particular
Z + K >= 2^(D ell)/3^A,
K=1/(3^19/2^30-1)=12.129... (fixed constant).
Thus
ell <= (log_2(Z+K)+A log_2 3)/D <= (log_2(Z+K))/D + (2/3)log_2 3.
There is no eventually periodic named label sequence on an infinite positive all-funded tight chain.

Proof. The transform R linearizes one full word:
R(F_W(Z)) = (3^A/2^D) R(Z).
Both R at the initial seed and R after ell repetitions are integers. Since 3 is odd, the stated divisibility follows. R>0 because Z>0, C>0 and slope>1, so R>=2^(D ell). Also the negative real fixed-point magnitude is C/(3^A-2^D)=b/(alpha-1), with alpha=product of the individual slopes alpha_j>=3^19/2^30 and b the positive affine additive constant of the composition. Writing b as sum of products of later slopes, and alpha-1 as sum of the same products times (alpha_j-1), gives b/(alpha-1)<=1/(alpha_min-1)=K. Hence R=(3^A-2^D)(Z+fixedpoint_magnitude) <3^A(Z+K). The inequality on A/D follows from each (2j+1)/(3j+3)<2/3. A genuinely infinite periodic suffix would repeat a fixed finite W at a fixed positive initial boundary for arbitrarily large ell, contradicting the bound. An eventual periodic suffix is no different after moving to its initial boundary.

The physical label period can be arbitrarily large and can change with time, so this exact integer repetition bound does not rule out nonperiodic funded chains. It is stronger than testing a finite CRT seam alone.

**Finite square-word address bank.** Independently of positivity, under the dyadic Haar forward model the event that the first 2r labels have their first r equal to their next r has exactly mass
[ sum_{j>=9} 2^(-2(3j+3)) ]^r = [2^-60/(1-2^-6)]^r
inside the reserved next-head register. This is the chronological repeated-word condition, distinct from matching a backward-reversed past label list against a future list. The bound above couples a chronological matched word to the ACTUAL starting height; equal address labels at an arbitrary finite seam need not give an infinite diagonal integer.