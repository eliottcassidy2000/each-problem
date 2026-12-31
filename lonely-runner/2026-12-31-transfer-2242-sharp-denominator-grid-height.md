# Transfer 2242 — Sharp logarithmic obstruction to denominator grids in the primitive 13-speed problem

Source mac-mini June17 S1, math 5cd008af5da432c227053dffe861ca8b624980e1. The source's q=2..14 divisibility witnesses give a necessary covering filter for counterexamples. This note proves a stronger explicit limitation: checking all rational denominators up to Q can miss even a uniformly strict lonely instance, and one can price its exact asymptotic height in a natural architecture.

Fix r>=2 for which LRC on r distinct nonzero speeds is known (in particular r=12 by Sungkawichai–Trakulthongchai, https://arxiv.org/abs/2604.23906). For all sufficiently large Q construct a primitive set of r+1 positive distinct speeds containing 1 with:
  (i) every rational time with denominator <=Q is blocked (some speed has integral phase);
  (ii) maximum clearance M>=1/(r+1)>1/(r+2);
  (iii) log V=(1/r+o(1))Q, where V=max speed.
In particular for 13 nonzero speeds, there are strict 1/14 instances whose least rational lonely-witness denominator exceeds (12-o(1))log V. This lower bound is optimal AS A DIVISIBILITY-COVERING HEIGHT COST with one speed fixed at1, not over all methods of blocking rational witnesses.

Construction. Let
 B= product_{p prime <=sqrt Q} p^{floor(log Q/log p)}.
Then log B<=sqrt Q log Q=o(Q). Every integer q<=Q factors as a divisor of B times either1 or ONE prime p>sqrt Q (to exponent1). Partition primes sqrt Q<p<=Q into r bins with sums of logarithms balanced to within log Q, e.g. greedily put each next prime on the lightest bin. Let P_i be the product in bin i, and take S={1,BP_1,...,BP_r}. For large Q every bin nonempty, so its product distinct by unique factorization; B>1 and the set is primitive since it contains1. Every q<=Q divides at least one BP_i. At every rational t=a/q with q<=Q the corresponding runner has phase zero, so no positive threshold witness occurs. The prime number theorem gives total large-prime log sum Q+o(Q), hence each bin log-sum Q/r+o(Q), and (iii) follows.

Yet by the r-speed theorem there is a t0 in [0,1) with every ||P_i t0||>=1/(r+1). Choose integer j with t=(t0+j)/B nearest to1/2 modulo1, error <=1/(2B). The parked phases are unchanged, BP_i t=P_i(t0+j). For B sufficiently large the slow speed1 has ||t||>=1/2-1/(2B)>=1/(r+1). This proves (ii) and a strict 1/(r+2) witness. Continuity gives rational strict witnesses, but all have denominators>Q.

Optimality of the covering tariff: if a set {1,v_1,...,v_r} has some v_i divisible by EVERY integer q=2,...,Q, then lcm(1,...,Q) divides product_i v_i. Consequently r log V >= log lcm(1,...,Q)=psi(Q)=Q+o(Q) by PNT. The construction attains this sharp leading cost while retaining a strict lonely witness. This result isolates the divisibility-only observer's limit: even the complete denominator grid, not merely a finite list of residue owners, is insufficient on unrestricted heights. It does not imply all general grid obstructions have this particular size, nor does it contradict finite bounded-speed verification of LRC.
