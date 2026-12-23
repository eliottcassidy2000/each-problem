# All-odd-prime valuation filtration on the literal 422 strong ray (S185 extension)

Source [S185 prime lanes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/prime_lanes/PROOF.md) proves actual H_t=7(27*2^t−13) and full 7-adic lift. Here extend the cofactor valuation law to every prime, including singular/Wieferich clocks. This is an arithmetic sieve on an inherited physical family, not a new prime-infinitude claim.

Let q_t=27*2^t−13, t>=1. It is odd and coprime to 3,13. For any other odd prime p, let d=ord_p(2), κ=v_p(2^d−1)>=1. If 13/27 is not in <2> modulo p then every q_t is a p-unit. Otherwise there is one a mod d with q_a=0 mod p, choose 0<=a<d, and set v=v_p(q_a). Outside that phase all valuations vanish.

Inside t=a+dm, two exact possibilities:
- If v<κ then v_p(q_t)=v for every such integer m: 2^(dm)≡1 mod p^κ, so its change from q_a cannot cancel the lower valuation.
- If v>=κ then there is a unique p-adic m_* (specified by its compatible residues) such that
    v_p(q_(a+dm))=κ+v_p(m−m_*).
For each j>=0 the set v_p(q_t)>=κ+j is precisely one residue t=a+d m_j mod d p^j. Proof: 2^d=1+p^κ u with u a p-unit. Replacing m by m+h p^j changes q by p^(κ+j) times a unit times h mod p^(κ+j+1), by binomial expansion (p odd). Starting with all m modulo1, exactly one residue of h mod p lifts at every stage. This proves the valuation and the exact density
    Pr[v_p(q_t)=κ+j]=(p-1)/(d p^(j+1)) for j>=0;
    Pr[v_p(q_t)=0]=1−1/d.
In the lower-valuation singular case the probability mass 1/d stays permanently at v instead. For the actual H add 1 to every 7-valuation, recovering S185.

Exact clock controls (p,d,a): (5,4,2),(7,3,0),(11,10,7),(19,18,2),(23,11,5),(29,28,3),(37,36,5),(41,20,1), all κ=v=1. At primes17,31 no phase exists; at1093,3511 κ=2 (orders364,1755) but neither has any phase for this cofactor. These two singular tests are not silently treated as ordinary lifts.

The eight listed active prime phases have common period 13,860. Direct enumeration retains exactly 4,240 clocks, density 212/693=.305916..., distinct from the product of marginal survival fractions ≈.344105. This is a clean smaller wheel on the 422 ray; it does not replace the peer's larger joint q/P wheel. A prime cofactor may equal a sieve prime at early clocks, so the sieve describes candidates beyond all listed prime values. Failure to pass then certifies composite. Passing merely survives the finite wheel.

S154's mixed 7/13 tangent clocks, S177's role-dependent LCM closure, and S173's all-modulus triangular clock show why local lifts and joint clock compatibility are separate. Peer anticorrelated two-lane sieve S185 gives the larger interacting example. This proof takes all odd primes individually, but does not assert independence or positive density after infinitely many exclusions.
