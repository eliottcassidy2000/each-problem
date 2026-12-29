# Two probes suffice for prime strong unbounded zero Jordan chains

Independent extension of [Shannon's four-probe all-order construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb73f59a5f9a0ed61f64a49b31b8effec65ebf18), itself extending [Euclid S637](https://github.com/eliottcassidy2000/each-problem/commit/da0be5dfbeeb6c153ea845d25a19a5b93ca26120).

**Theorem.** For each b>=2 there is a prime strong tournament on 6b+2 vertices with zero Jordan block exactly b. Moreover two probes are necessary within this exact transitive-fiber seed / pole-annihilating probe construction.

Use the same six-site seed A, right and left zero vectors r,l and transitive b-fibers as in Shannon's proof. Add two vertices w0→w1. For each probe specify the fibers it beats at even and odd fiber positions (positions start at zero):
- w0 even {0,1,2,3}, odd {2,4}.
- w1 even {2,5}, odd empty.
All other core sites beat that probe. Let a_i and c_i denote even and odd incidence rows. Each annihilates r=(1,0,-1,0,1,1)^T, so both rows annihilate the entire nilpotent tensor summand, as in the four-probe proof.

## Exact spectral certificate
Set b=2k+ε. Π=I-r l^T/2; as before solve L' x=Π U on the complementary invertible summand. Put R_e=Π(1-a_j^T), R_o=Π(1-c_j^T) for probe column j. The fiber sum vector s_j satisfies A s_j=R_last, l^T s_j=0 (last parity is odd if ε=0, even if ε=1). Subtracting consecutive rows gives x_p=R_(p−1)−R_p for p>=1. The sum on even positions is precisely s_j+k(R_o−R_e), on odd positions −k(R_o−R_e), in both parities. Hence the zero-value Schur complement is kG+C_ε, where G_ij=(a_i−c_i)(a_j−c_j)^T and C_ε,ij=a_i s_j−W_ij. In particular
G=[[4,0],[0,2]],
C_0=[[1,1],[3,2]],
C_1=[[1/2,1/2],[-1,2]].
Integer replay certificate: 4s_j columns are (0,-4,4,4,4,8),(4,0,0,4,4,8) for ε=0, and (1,2,-1,0,1,-3),(5,-2,-1,4,1,9) for ε=1. Multiply by 2A+r l^T to verify 8 R_last for each. Its determinant is 128, so the solution is unique.
Thus det(kG+C_0)=8k²+10k−1>0 for k>=1, and det(kG+C_1)=8k²+9k+3/2>0 for k>=1. The Schur complement has no pole at 0 and is invertible there, so algebraic zero multiplicity is exactly b. Geometric nullity is one as in S637.

## Prime and strong
Use Shannon's classification of modules intersected with the core (all core, one transitive interval, singleton, empty). The two probes are nonuniform in the core and their differing support rows separate them. Every fiber is alternating under at least one probe: w0 distinguishes adjacent positions on fibers 0,1,3,4; w1 distinguishes those on fibers 2,5. A module containing a probe and a core vertex in one fiber is impossible because that probe is parity-mixed on at least two distinct fibers, so it has a mixed relation to some entire outside fiber, whereas the core vertex has a uniform relation. A pure proper core interval of size>=2 is separated by its alternating probe. A proper module containing all core vertices is excluded by any omitted probe. A module containing both probes alone is distinguished by a core vertex. Strong connectivity follows from one incoming and one outgoing core contact at each probe and the strong core.

## Minimality within the pole-annihilating probe architecture
A single probe annihilating ker A⊗C^b must at EACH fiber position have a binary row v with v·r=0. Its subset among the three positive coordinates {0,4,5} thus contains at most one element, balanced by coordinate 2. For any consecutive positions, the two rows can change at most two of these three positive coordinates. In the unchanged positive fiber, those consecutive twin vertices are still indistinguishable to the entire core and the sole probe, forming a module. Hence one probe cannot work if b>=2. The two-probe construction reaches the exact minimum for this architecture, not a global lower bound on tournament order.

Exact replay: pair-module closure on full boards for b=2..12 gave prime in every case. Modular characteristic replay mod101 gave exact b except b=6, correctly exhibiting the additional *modular* zero because det(kG+C_0)=101 at k=3. The characteristic-zero proof excludes that additional root. This is also a caution that a single finite-field spectral test can overcount multiplicity even when geometric nullity is controlled. No strong majority-root or Chan–Pak proof.
