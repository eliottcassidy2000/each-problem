# Imaginary-half Hamilton evaluation: spanning-cycle 2-adic filtration

**Status:** exact all-order formula, not a Hamilton extremal characterization. Extends archived [S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac). The archive's W(i/2)=0 observation fails to characterize maximizers in general; the following retains the actual pack support.

Use the established master formula W_T(r)=sum_P 2^c F_{n-d}(r), where P ranges over packs of vertex-disjoint directed odd cycles, c=number, L=total covered vertices, d=L-c. The [master EGF](https://github.com/eliottcassidy2000/each-problem/commit/85429f067c2165d99164c14bbcf7fd17ea985712) is G(z,r)=2 tanh(z/2)/(1−2r tanh(z/2)). At r=i/2, rationalizing exactly yields
 G(z,i/2)=tanh z + i(1−sech z).
Thus, writing T_q for positive tangent numbers and E_{2q} for the signed Euler numbers from sech z,
 F_{2q−1}(i/2)=(-1)^{q−1}T_q, F_{2q}(i/2)=−i E_{2q}.

## Even orders

Every E_{2q} is odd, and E_{2q}≡(-1)^q mod 4: multiply sech z by cosh z and use the recurrence for coefficients, with sum_{h=0}^q binom(2q,2h)(−1)^h=Re(1+i)^{2q}, which vanishes modulo 4 for q>=1. Hence W_T(i/2)/i is an odd integer, always nonzero. More precisely
 W_T(i/2)/i ≡ H(T)−1+(-1)^{n/2+1} (mod 4).
The empty pack gives (-1)^{n/2+1}, the one-cycle packs each give 2 mod 4, and the higher packs give zero. H=1+2(number of directed odd cycles) mod4 via the ordinary OCF. Thus the archive's nonzero claim is exact at all even sizes, with a stronger congruence.

## Odd orders

Let n>=5 be odd. For a pack with c cycles, set q=(n−L+c+1)/2. The earlier [tangent valuation lemma](https://github.com/eliottcassidy2000/each-problem/commit/8a3f6dd7e06acc2909a1dc8d7d2f57f750c3dee7) gives the exact 2-adic valuation of its imaginary-half contribution:
 v2=c+2q−2−v2(q)=n−L+2c−1−v2(q).
Thus to compute W modulo 2^b only packs with c+2q−2−v2(q)<b matter. Since v2(q)<=q−1, this implies q<=b−c and vacancy n−L<=2b−3c−1. The first bits see near-spanning packs, not small-cycle counts, regardless of n.

Let c_j be the number of actual directed j-cycles (not merely supports) and p_{a,L} the number of packs of a cycles covering L sites. Explicitly
 W_T(i/2)≡2c_n−4c_{n−2}−8p_{2,n−1} (mod 16).
This follows from q=1,2: T1=1,T2=2, whereas T3=16 and every later tangent number has valuation >=4. The empty T_m term for n>=5 also has valuation >=4. A one-cycle pack with q=1 is a spanning cycle, with q=2 covers n−2. A two-cycle pack with q=2 covers n−1. Every other pack contributing nontrivially mod16 is excluded by the valuation formula. For example W=0 forces c_n congruent 2c_{n−2} modulo 4, and the stronger congruence modulo 8 after including the two-cycle term.

The next digit is equally explicit:
 W_T(i/2)≡2c_n−4c_{n−2}−8p_{2,n−1}−16p_{3,n}+16[n=5 or n=7] (mod 32).
Here q=2,c=3 gives spanning three-cycle packs; q>=3,c>=1 has valuation >=5. The only empty pack with tangent valuation exactly 4 is n=5 or n=7. This is a second independent support threshold.

At n=3 the empty term must be kept separately: W(i/2)=−2+2c3. At n=1 W=1. The formulas give a direct necessary condition for the imaginary-half zero test at odd orders and a literal weighted pack read at any resolution. Neither a finite modulus nor the zero test proves the H-maximizing property.

## Finite illustration

All sixteen cyclic step-set tournaments of order 9 have W(i/2)>0: the three distinct (H,W) pairs are (3267,360),(3357,342),(3159,486). Computed by exact subset-path recurrence with Gaussian weights (S_ij+i)/2, clearing 2^(n−1). In particular vanishing cannot be inferred from rotational symmetry. This is only a circulant census at order nine, not a claim about all maximizers or all tournaments.

The archived H=21 search also used a cycle-support approximation in one script. The path polynomial and all congruences above must count distinct cycles on the same support separately. That distinction is material exactly when near-spanning cycles first have multiplicity.
