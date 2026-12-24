# S263: a physical modular slot filter at every prime p>=5

Source [S263 physical filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/SYNTHESIS.md), [S262 spaced-mask transparent-root criterion](https://github.com/eliottcassidy2000/each-problem/commit/a77f75e3374c11c0e63710916f095f441657a111). This solves the latter's missing physical mask at every p>=7. It is a finite-field slot filter, NOT an integer length equalizer (S263's dyadic-only theorem remains intact).

## 1. Literal apex words and their two characters

Take an n-vertex transitive spine in order 0,...,n-1 and one apex beating site i iff its word bit x_i=1. Q_j counts ordered covering paths with j slots including empties. The inherited new-cycle expansion gives, for unit j modulo p,

 Q_j / j^(n+1) = 1 + j^(-2) [F_x(1+j^(-1))+F_x(1-j^(-1))],

where F_x(a)=sum_{i<l, x_i=1,x_l=0} a^(l-i-1). Indeed a cycle through the apex consists of a directed increasing old path from i to l with an even number of internal sites; summing its weight over those subsets gives the half-sum of the two characters. The cycle weight 2 cancels the denominator. Since every old cycle is absent and all new cycles share the apex, no extra packing term enters. Over odd p this is exact. The mask is symmetric under j->-j by Q_j's known parity, since all odd cycles lower its degree by an even number.

For normalized words of length divisible by p-1, concatenate blocks that each have p occurrences of X in each of two specified residue classes of positions, and no other X. Every nonzero a has sum_{X} a^(-i)=0 mod p in each block. Therefore every cross-block F_x(a) contribution vanishes. For a=0, F counts just adjacent 10 transitions. Choose each block with all X isolated and ending in 0: each contributes 2p transitions (zero mod p), and concatenation introduces no extra transition from its last 0. Thus F_x is additive mod p for these blocks, INCLUDING the zero character.

## 2. A two-residue word emits an antisymmetric character

For d in 1,...,p-2, choose a block with p X positions congruent 0 and p X positions congruent d mod p-1, all X separated by at least one zero. The normalized order of X residues is

   0 repeated p-1 times, d, 0, d repeated p-1 times.

Start the first X at position 0; each next X goes at the smallest position at least two later having the required residue. Pad the end with zeros to the next multiple of p-1, at least one trailing zero. Length O(p²) (2p X's, each gap at most p, final padding O(p)). Other positions are all Y. A concatenation begins 1 and ends 0, so its actual apex tournament is strong.

For a nonzero a≠1, sum all potential successors of each X before subtracting X-X pairs:

 F_x(a)= sum_(i:X) (1-a^(n-i-1))/(1-a) - sum_(i<l:X,X) a^(l-i-1).

The first sum vanishes by the p multiplicities and a^(p-1)=1. In the second, same-residue pairs have counts binom(p,2)=0 mod p. In a word with all residue-0 X before all residue-d X, the mixed pair count p² also gives zero. Our actual order flips exactly one comparison of distinct residues, so changing the negative X-X sum gives

             F_x(a)=h_d(a)=a^(d-1)-a^(-d-1).

At a=0 the isolated X run count 2p vanishes; define h_d(0)=0. We never need a=1 in the apex formula at nonzero slots. Repeated blocks give arbitrary nonnegative multiples (mod p) of h_d without cross-contamination.

## 3. Exact finite-field separation at every p>=7

Fix j not 0, ±1 mod p and put alpha=1+1/j,beta=1-1/j. Both nonzero and not 1; alpha+beta=2, alpha beta=1-1/j²≠1, and alpha≠beta. The two linear functionals on the d-bank

       U_d=h_d(2),       V_d=h_d(alpha)+h_d(beta)

are independent over F_p. Proof: on d mod p-1 the characters d->a^d for a in F_p^* are independent by the Vandermonde matrix (equivalently finite-field Fourier inversion). The omitted index d=0 has h_0=0 for all a, so independence on all indices is equivalent to independence on 1,...,p-2. h_d(a)=a^(-1)(a^d-a^(-d)) has support on the pair a,a^-1 if a≠±1, and is zero otherwise. If neither alpha nor beta is -1, their respective support pairs are disjoint (alpha beta≠1, alpha≠beta), giving four nonzero coordinates compared to U's two. If exactly one is -1, the other is 3; its support pair cannot be {2,2^-1} for p>=7 (3=2 impossible, 3=1/2 only at p=5). Both cannot be -1. Since 2≠±1 for p>=7, U is nonzero. This proves rank two without assuming primitive-root status of 2 or 3.

Choose two indices d1,d2 with nonzero determinant. Solve

       c1 U_d1+c2 U_d2=0,
       c1 V_d1+c2 V_d2=-j²

over F_p. Use their representatives 0,...,p-1 as actual repetition counts of the two preceding blocks. They are not both zero. By additivity and the apex formula, its actual strong tournament M_j satisfies

       Q_1(M_j)=1 mod p,        Q_j(M_j)=0 mod p.

At j=1 the two characters are 2 and 0, so normalized Q1=1+sum c U=1. At requested j it is 1+j^-2 sum c V=0. A module needs O(p³) vertices; no abstract signed subtraction or nonphysical coefficient list has been used.

Take the ordinal join B_p of these modules for j=2,...,(p-1)/2. Q_k multiplies across ordinal blocks. Its exact nonzero mask is {1,-1} mod p and H(B_p)=1 mod p. Its order is O(p⁴); this is a polynomial bound, not an optimized size claim. For p=5 the existing literal five-site B=(24,1,3,6,14) already has mask {±1}. For p=2 the singleton suffices. For p=3 this particular spaced-mask method cannot have a nonempty mask, since the parity symmetry forces both nonzero residues together and they are adjacent.

## 4. All-depth primitive strong roots, now at every p except 3

The S262 proof did not require B itself strong for the modular divisibility; strongness was used only to ensure a starting u can reach every vertex of the first B and every vertex of the last B reaches v. An ordinal word of nonempty strong modules has these reachability properties when u lies in its first module and v in its last. So use B_p (a possibly nonstrong ordinal word) in the S262 construction B_p^m -> z -> B_p^m with one extreme u->v arc reversed. The resulting tournament is strong using u,v's stated reachability, exactly as in S262. Its four marked port functions vanish modulo p^(m-1) and H remains a unit. Thus depth a uses O(a p⁴) vertices for every p>=7, with explicit source decoder and no search over orientations. At 2 and 5 use earlier smaller seeds. This extends the modular transparent connector to almost all primes. The p=3 special-case obstruction is to the mask-spacing argument, not a proof that no transparent strong root can exist there.

## 5. Finite exact controls

{"checks":541,"direct":1260,"out":[{"p":7,"totalN":1094,"maxN":781,"examples":[{"j":2,"d1":1,"d2":2,"c1":2,"c2":2,"n":313},{"j":3,"d1":1,"d2":2,"c1":5,"c2":5,"n":781}]},{"p":11,"totalN":7524,"maxN":3761,"examples":[{"j":2,"d1":1,"d2":2,"c1":1,"c2":4,"n":1021},{"j":3,"d1":1,"d2":2,"c1":8,"c2":10,"n":3761},{"j":4,"d1":1,"d2":2,"c1":1,"c2":4,"n":1021},{"j":5,"d1":1,"d2":2,"c1":6,"c2":2,"n":1721}]},{"p":13,"totalN":21317,"maxN":5161,"examples":[]},{"p":17,"totalN":69351,"maxN":14177,"examples":[]},{"p":19,"totalN":93932,"maxN":18685,"examples":[]},{"p":23,"totalN":202322,"maxN":31637,"examples":[]},{"p":29,"totalN":489509,"maxN":50457,"examples":[]},{"p":31,"totalN":823394,"maxN":93181,"examples":[]},{"p":37,"totalN":1575665,"maxN":165529,"examples":[]},{"p":41,"totalN":2576819,"maxN":233441,"examples":[]},{"p":43,"totalN":3587744,"maxN":267877,"examples":[]},{"p":47,"totalN":4113434,"maxN":317309,"examples":[]},{"p":53,"totalN":6925489,"maxN":454065,"examples":[]},{"p":59,"totalN":12878928,"maxN":713053,"examples":[]},{"p":61,"totalN":13016909,"maxN":784561,"examples":[]},{"p":67,"totalN":17687768,"maxN":1027357,"examples":[]},{"p":71,"totalN":22973474,"maxN":1244321,"examples":[]},{"p":73,"totalN":25268435,"maxN":1315585,"examples":[]},{"p":79,"totalN":37570766,"maxN":1690417,"examples":[]},{"p":83,"totalN":41658172,"maxN":1783993,"examples":[]},{"p":89,"totalN":53740763,"maxN":2288529,"examples":[]},{"p":97,"totalN":83915951,"maxN":3225601,"examples":[]},{"p":101,"totalN":101681049,"maxN":3497601,"examples":[]}]}
Direct chronological inversion evaluation F_x(a) for each base word through p=23 (1260 tests), targetwise rank-two/solution checks at primes through 101 (541 target cases). In addition concatenate actual chosen spine words and scan both characters at all nonzero slots through p=23, checking final ordinal-mask intersection:
[{"p":7,"verts":1094,"checks":12,"mask":[1,6]},{"p":11,"verts":7524,"checks":40,"mask":[1,10]},{"p":13,"verts":21317,"checks":60,"mask":[1,12]},{"p":17,"verts":69351,"checks":112,"mask":[1,16]},{"p":19,"verts":93932,"checks":144,"mask":[1,18]},{"p":23,"verts":202322,"checks":220,"mask":[1,22]}]
These use modular integer arithmetic and the exact spine formula, not full Hamilton enumeration on these deliberately large carriers. The proof is all-order.

Three archive lenses: [June 3 S581o regular orbit versus dichromatic number](https://github.com/eliottcassidy2000/math/commit/106182118af0e3ee4ec884d2a3c59f6081c05f6a) separates observers invisible to scalar symmetry; [July 8 S158 block-plus-tail resonance](https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb) distinguishes exact block decomposition from empirical decorrelation (here cross-block terms vanish algebraically); [July 13 S287 autocorrelation peeling](https://github.com/eliottcassidy2000/math/commit/e9ca51ae9320a9ef01aae6c43f83dda7aff6065a) retains the true overlap instead of imposing independence. Peer [Euler all-marked positional character](https://github.com/eliottcassidy2000/each-problem/blob/e37428501e4488b2e836b9006a8cba986c471693/research/littlewood-opus-s35-multipoint-position-character-Walsh-shuffle.md) similarly makes a character physically visible; our residue filter uses isolated apex marks and modular addition, not its Walsh law. Chan–Pak remains open. Next: much smaller masks, or a p=3 mechanism without adjacent-mask independence.
