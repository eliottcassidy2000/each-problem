# Off-center paired tetrahedral cores fill every prime residue

Independent extension of the [four-address reflection and common edit limit](https://github.com/eliottcassidy2000/each-problem/commit/a3729fac04efedb784335ad2c095369b774cf244). This is residue surjectivity, not full Pollock coverage.

Use the tetrahedral number T_(x-1)=(x³−x)/6. Choose centers p+h and p−h for an odd prime p>2h+11, h>=1, and four distinct shifts p+h±u,p−h±v with 1<=u<=p−1, 1<=v<=p−h−2. Their sum is

S=2(p³−p)/3 + 2ph² + (p+h)u²+(p−h)v².

All indices x−1 are positive integers. Because p>3, S≡h(u²−v²) mod p. For *every* target residue r mod p, there are at least p−2h−11 different ordered pairs (u,v) whose four shifted indices are even pairwise distinct modulo p and S≡r.

Proof. Set R=r/h in F_p. With a=u−v and b=u+v the equation is ab=R. There are p−1 solutions for R≠0 and 2p−1 for R=0. The u interval excludes one residue and the v interval excludes h+2 residues; each excluded coordinate removes at most two solutions. Within each pair there is no collision because u,v nonzero mod p. Cross collisions require u±v=±2h; each of the four lines removes at most one solution since 2h≠0 mod p, including R=0. Hence at most 2(h+3)+4 solutions are lost. All survivors satisfy literal positivity and distinctness.

The rank-two quadratic form has changed while the total linear center remains 4p. For h=0 it forces S≡0 (mod p); already h=1 removes that entire local obstruction for every prime p>=17. The residue count leaves the actual integer values of S widely separated and does not prove that every target is reached. A further requirement would be a uniform overlapping interval theorem for the positive binary quadratic forms with varying p and h, not another residue-only test.

Replay through p<=97 with p>2h+11: 26,086 residue checks, zero violations, observed minimum surviving number of pairs 4. Python: iterate p in [17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97], positive h satisfying the strict inequality, u in range(1,p), v in range(1,p-h-1); count residue of sum((x**3-x)//6 for x in [p+h+u,p+h-u,p-h+v,p-h-v]) only if all four x mod p distinct; assert every bin is >=p-2*h-11.
