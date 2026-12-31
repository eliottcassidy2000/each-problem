# Augmentation index versus length and exact eventual translation clearance
Transfer 1984, actual1720, opus S581, [archive](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3). The archive's balanced iff translation-invariant identity is correct; its numerical hardness extrapolation requires a length register.

Fix a finite pattern 0=d_0<d_1<...<d_k=D, k>=1, gcd(d_i)=g>0. Translate to speeds v_i=a+d_i for positive a. Write L=g/gcd(a,g).

## Exact image index
A relation c satisfies a ε(c)+Σ c_i d_i=0. Hence ε(c) lies in L Z, and every multiple of L occurs: for a given j divisible by L, Bézout on d_i realizes Σ c_i d_i=−aj and c_0 adjusts total sum to j. The balanced lattice is independent of a. Its rank is k−1, and the augmented quotient is an infinite cyclic line with image L Z. The abstract quotient and even its embedded index do not determine clearance: consecutive patterns have g=1 and identical balanced lattice and index throughout the translation orbit, yet [S580](https://github.com/eliottcassidy2000/each-problem/commit/f502c7c78b607d3b56abdbe8259e02e6d1dbc185) gives varying exact M=a/(2a+D).

## Shortest unbalanced relation length
Let j>0 be allowed augmentation. Write c^+ and c^- for positive and negative masses. From −aj=Σ c_i d_i>=−D ||c^-||_1, obtain
    ||c||_1 >= j+2 ceil(aj/D).
For consecutive pattern this is exact: use q copies of the largest offset D and, if nonzero, one copy of the remainder r of aj=qD+r as negative coefficients; place all positive mass at offset0. In particular the shortest nonzero augmentation relation has length 1+2ceil(a/D), even while the index stays 1. For a general fixed pattern with Bezout coefficients λ_i, Σ λ_i d_i=g, B=Σ |λ_i|, the bound is asymptotically sharp with additive O_D(BD/g): choose j=L, write aL=qD+r, realize r by (r/g) λ, then use c_0 to adjust sum. Thus minimum unbalanced length is (1+2a/D)L+O_D(BD/g), with fixed pattern constant. Short finite relation banks can vanish for large translates even though the full index is unchanged.

If j is odd, any actual time with m(t)=min_i||v_i t||>=1/2−ε satisfies ε>=1/(2||c||_1): each phase is 1/2+e_i with |e_i|<=ε, while their signed relation sum is an integer, so Σ c_i e_i must offset an odd half integer. Thus odd augmentation is an exact dual obstruction to perfect half-clearance, whereas even augmentation does not impose that obstruction. For consecutive speeds, the shortest odd certificate gives ε>=1/[2(1+2ceil(a/D))], asymptotically sharp.

## Exact eventual maximum for arbitrary fixed pattern
Let b=a+D. At t=1/(a+b), all phases lie in [a/(a+b),b/(a+b)], so M>=a/(a+b). If L is even, choose j/g with a j/g ≡1/2 mod1 (possible precisely because L even). Every d_i j/g is integral, hence all phases exactly half and M=1/2, with no size assumption. Conversely if M=1/2 then g t is integral, so L must be even.

Suppose L odd, and require a+b>max(2D,2 B D²/g). At a maximizing time let ε=1/2−M <= D/[2(a+b)]. All phase differences have absolute value <=2ε<1/2. Since ||d_i t||<=2ε, Bezout gives ||g t||<=2Bε. Write t=j/g+τ with |τ|<=2Bε/g. Then |d_i τ|<=2BDε/g<1/2. Actual signed phase differences must equal d_i τ because both representatives lie in (−1/2,1/2). The endpoints' maximum deviation from half equals
    |a j/g−p−1/2+(a+b)τ/2| + D|τ|/2.
For fixed j,p this is minimized at τ=−2(a j/g−p−1/2)/(a+b), with value D|a j/g−p−1/2|/(a+b). Minimizing over j,p gives distance 1/(2L), since the residues a j/g form the uniform L-grid. The candidate balancing τ at a nearest grid point attains the value: after subtracting integer d_i j/g, all phases are between the balanced endpoint phases. Thus
    M=1/2−D/[2L(2a+D)]  (L odd)
for sufficiently large a, with exact explicit cutoff above. All maximizing times in this regime are precisely the balanced shifts associated to the nearest L-grid points (mod1). In words: the augmentation index gives a parity obstruction, but the physical spread and translation set the actual distance.

## Connections
- [S580 exact consecutive Farey tent](https://github.com/eliottcassidy2000/each-problem/commit/f502c7c78b607d3b56abdbe8259e02e6d1dbc185) supplies an entire fixed-index varying family.
- [S579 divisibility layer holes](https://github.com/eliottcassidy2000/each-problem/commit/5cb80a869a7a29e3e40d7da85fdb7b6b3d670b0d) illustrates why keeping a phase label is insufficient without its physical gap.
- The [Collatz marked debt tree](https://github.com/eliottcassidy2000/each-problem/commit/1e7b67e9d8bd43a4115799e66e2c78ed0e2ca22e) likewise has a quotient clock and an unwrapped size tariff. Here the tariff is a shortest signed relation and can be proved directly. No general LRC claim.

## Sharp-order, Bezout-free cutoff (independent strengthening)
In fact the balancing candidate at the nearest L-grid point always gives ε<=D/[2L(a+b)] for L odd, with no size condition, because its endpoint phases are symmetric and intermediate offsets interpolate. Put k_i=d_i/g. For actual maximizing phases y_i in [.5−ε,.5+ε], each k_i(y_j−y0)−k_j(y_i−y0) is integral. For k_i<=k_j, its absolute value is <=2ε k_j (the positive coefficients total k_j and negative total −k_j). Thus if
    a+b > D²/(gL),
all those integers vanish. Consequently y_i−y0=d_iτ with τ=(y_D−y0)/D, and gcd gives g(t−τ)∈Z. The balancing argument in the main proof now applies. For even L the result remains unconditional. This cutoff requires no Bezout norm. For a two-site pattern the cross relations are trivial and the conclusion holds without a cutoff.

The leading quadratic cutoff scale really can be necessary. For odd D>=3 use pattern {0,1,D}, g=L=1 and a=(D²−2D−1)/2; here a+b=D²−D−1. At t=1/D the phases a,a+D are .5−1/(2D), and a+1 is .5+1/(2D), so actual M>=.5−1/(2D) > .5−D/[2(a+b)], the aligned value. Thus no universal cutoff asymptotically smaller than D²/g works already in the primitive three-site family. Independent audit arithmetic_bridges supplied the integral-phase and sharpness arguments; the L improvement uses the sharper initial candidate.
