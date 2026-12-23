# KPS S26: a permanent 19 veto on one inventory class of the physical 317 clock

Source: [KPS S26 audited proof, section 5](https://github.com/eliottcassidy2000/math/blob/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md). The physical exact pair X,Y has H=317 and Q_Y(2)=9280; the M=TT3 frame gives
    H(r,k)=1620*9280^r*2^(r-k)*3^k+317^r, 0<=k<=r.
The archive already has the mod-7 one-phase criterion. We classify shared 7/19 phases and all prime-power lifts. No assertion of prime distribution.

Divide by 317^r at either prime. The relevant character equation is
    1620 A^r B^k=-1, A=18560/317, B=3/2.
Modulo 7, A=B=5, ord(B)=6 and 5^4=2=-1/1620. Hence 7 divides iff r+k=4 mod6.
Modulo 19, A=10 has order18, B=11=A^6 has order3, and -1/1620=15=A B. Thus 19 divides iff r+6k=7 mod18, equivalently r=1+6t and k=1-t mod3.
If a row has any 19 hits it has r=1 mod6, and its 7 hits are k=3 mod6. They coincide iff t=1 mod3, i.e. r=7 mod18. Therefore:
* Exactly the inventory class r=7 mod18 has EVERY 7 hit simultaneously divisible by 19, and no term of that row can be 7 times a prime. H>133 for r>=1 so the exceptional 7*19 itself cannot occur.
* Every other inventory class has NO simultaneous 7 and 19 hit. This removes a uniform obstruction but does not prove that its 7 hits are prime times 7.
The first shared hit is (r,k)=(7,3). The known (2,2) prime-times-7 example avoids the veto.

All-depth refinement. ord_(7^j)(B)=6*7^(j-1), ord_(19^j)(B)=3*19^(j-1), since 3^6-2^6=665=5*7*19 and 3^3-2^3=19. The order lift follows directly by expanding (1+p u)^p; at each step valuation increases exactly one. Thus for fixed r every 7^a constraint has one k class modulo 6*7^(a-1). Every 19^b constraint has one k class modulo 3*19^(b-1) iff r=1 mod6: B spans exactly the full preimage of its three-element mod-19 subgroup by order. Compute the unique lifted phase by testing p next digits at each rung. Their period gcd is always 3, so simultaneous solutions exist iff the mod-7 and mod-19 phases agree mod3, exactly r=7 mod18. In that case their intersection has period 6*7^(a-1)*19^(b-1) in k by generalized CRT. Counts in the physical interval [0,r] are floor((r-k0)/period)+1 when least nonnegative k0<=r, otherwise zero. This is a full two-prime joint clock, not multiplication of unconditional marginal probabilities. In a vetoed row, asymptotic over a full joint period conditional on 7 and 19 both dividing gives independent excess valuations (geometric tails 7^(1-a),19^(1-b)); this concerns formal periodic indices at fixed r, not a claim about finite physical runs.

Literal modular checks: all 80,600 physical indices 1<=r<=400,0<=k<=r; 13,467 hits at7, 4,467 at19, 715 simultaneous. Every congruence matched modular exponentiation. At r=43 all seven 7 hits (k=3,9,15,21,27,33,39) have 19; k=27 also has 49. An exact future target selector must avoid an entire inventory class, not merely skip a single transfer index.

Three past roots: S279 exact periodic Burnside threshold (phase dependence survives size growth), S287 critical p-adic C5 phase (higher local precision cannot repair an integer obstruction), S275 receiver fusion (named physical trajectory length matters). Hadamard's S5955 arithmetic-tournament conductor criterion is an independent analogy: two local prime registers can jointly erase a phase. Here the gcd of the two orders is 3 and the disappearing lane is completely explicit. Lagrange's shared-exponent 110 rail is another useful distinction from multiplying marginals. The result is new for the 317 clock and does not claim an infinite family of primitive pairs, prime hits, or Chan–Pak coverage.
