# Self-flip forces strong connectivity, with an exact palindromic blue-component renewal

Transfer 1496, [Oracle May 11 S1](https://github.com/eliottcassidy2000/math/commit/956cc30d71e7eb15e010a782a40e3a45ee571ffe). The archived SC∩SF recurrence is already disproved by [Gauss's exact order-eight result](https://github.com/eliottcassidy2000/each-problem/commit/3fd3d4af4df7117d09a6b86ae6ccc994a33f93f5): 5, not 12. The rare-self-flip theorem [f5583bee](https://github.com/eliottcassidy2000/each-problem/commit/f5583bee60535b090ba98d92cc49651e9728adad) concerns global counts rather than the per-pin SCC constraint shown here. The relevant abstract-structures move is [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): keep the actual paired components before averaging over whole boards.

Fix the forward Hamilton spine 0→1→...→n−1, n≥3, and let F complement exactly all nonspine arcs. Let a blue tape mean a fixed point of the ordinary grid reflection of all chord bits.

**Strongness gate.** At least one of T and F(T) is strong. More sharply, if T is not strong, F(T) contains the marked Hamilton *cycle* obtained by closing the same forward Hamilton spine with n−1→0. Proof: every SCC in a tournament with this spine is a contiguous interval, and any cut between distinct SCCs points wholly forward across the cut (as in [the literal cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a0775f0ac7f2cebb4519972dbac0c0d70049f4c)). In particular the corner 0→n−1 is forward; it is not a spine arc, so F reverses it, giving the claimed cycle. This argument is symmetric since F is involutory. Therefore every SF class must be strongly connected, even without SC or a reflected-SF pin. All reducible classes are excluded, independent of their H or automorphism size.

**Palindromic census.** Put t(j)=binom(j−1,2) for j≥2, t(0)=t(1)=0; g(j)=floor((j−1)^2/4) for j≥0. Write O_a for the number of strong ordinary marked tapes on a sites, including O₁=1 and O₂=0. Its first-component recursion is
  O_n=2^t(n)−Σ_(a=1)^(n−1) O_a·2^t(n−a).
The total number of blue tapes is G_n=2^g(n) (take G₀=G₁=1). Their number U_n of nonstrong tapes is exactly
  U_n=Σ_(a=1)^floor(n/2) O_a·G_(n−2a).
Indeed reflection is an anti-automorphism reversing the ordered SCCs. The first and last components therefore have the same size a. Choose the first component as any strong ordinary fixed-spine tape (O_a choices), force the reflected last component, choose an arbitrary blue central tape of size n−2a, and put all cross-block arcs forward. Conversely these choices are uniquely recoverable from every nonstrong blue tape, including the case of empty central block. This is the exact marked version of [the prior paired-SCC blue fraction law](https://github.com/eliottcassidy2000/each-problem/commit/c707180e442ccbcba00bd1d8fc2545c94051832d), now with an antipodal joint constraint.

Since F preserves the blue cube, the joint counts of (T,F(T)) strongness are exactly
  (strong,strong): G_n−2U_n,
  (strong,not strong): U_n,
  (not strong,strong): U_n,
  (not strong,not strong): 0.
In particular the physical self-flip bank can only lie within G_n−2U_n, and every nonsymmetric-but-reducible class in the full marked chart is similarly excluded. This does not assert that any sufficient fraction of the doubly strong bank is actually SF.

**Exact asymptotic shells.** The ordinary strong counts begin O₁,..,O₇=1,0,1,5,50,903,30773. Also g(n)−g(n−2a)=a(n−a−1), at either parity. Consequently
  U_n/G_n=2^(2−n)+2^(12−3n)+5·2^(20−4n)+O(2^(36−5n)).
There is *no* size-two SCC contribution. To bound the tail use O_a≤2^t(a); for a≥5 its term is at most 2^[3a²/2−(n+1/2)a+1]. For a≤n/4 this exponent decreases by at least n/4−1 per increment, so sum is O(2^(36−5n)), the exponent at 5. For n/4≤a≤n/2 the exponent is convex and its endpoint values are −Ω(n²); this entire tail is smaller. Thus the endpoint failure probability in the blue carrier has one leading copy of 2^(2−n), unlike two copies in the unreflected [ordinary reversal law](https://github.com/eliottcassidy2000/each-problem/commit/3a0775f0ac7f2cebb4519972dbac0c0d70049f4c). Its antipodal pair has exactly twice the blue failure probability, not the product of independent success factors.

## Finite replay

All 70,230 blue tapes through orders 3,...,9 were checked against the literal uncovered-cut strongness test before and after F. Counts (order,total blue,nonstrong blue,both strong):
(3,2,1,0),(4,4,1,2),(5,16,2,12),(6,64,5,54),(7,512,17,478),(8,4096,70,3956),(9,65536,519,64498).
The recurrence reproduces every bin exactly. This is a physical tape count, not an unweighted SC-class count.

Three archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) retains the first actual component; [paired deletion fibers](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9) motivate the mirror mate rather than independent blocks; [atomic marked SCC composition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) shows why a boundary can collapse upon recombination. The actual [finite Cayley induced deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/bbc0b862b87096edb78bfbf7a4b78daf95e64084) also retains the constituent intervals; our antipodal operation differs by reversing all chords and changes their global connectivity. The archived near-regularity conjecture for SC∩SF is not settled here.
