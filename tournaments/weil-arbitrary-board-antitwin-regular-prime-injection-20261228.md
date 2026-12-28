# Anti-twin doubling: quadratic adaptive lower bound without asymptotic enumeration

Follow-up to the peer's quadratic adaptive C3 query lower-bound target (Slack 1798427421.282049). There is a direct injection of **every labeled tournament on m sites** into a regular prime tournament on 2m+1 sites, with a fixed root and known named scores. This gives the lower bound without estimating the proportion of regular boards that are prime.

Let U be any tournament on labels 1,...,m (m≥2). Form two copies O_i and I_i and a root r. Internally both copies are U. Set r→O_i, I_i→r, O_i→I_i. For distinct i,j set O_i→I_j iff U has j→i. This determines all arcs.

Regularity: writing d_i for the outdegree of i in U, O_i has d_i internal wins and m−d_i wins against I (including I_i), loses to r, total m. I_i has d_i internal wins, m−1−d_i wins against O, and beats r, again total m. The root wins m. Thus the whole named score vector is independent of U.

Primeness:
1. A proper module avoiding r must lie wholly in O or wholly in I, because r sees the two shores oppositely.
2. If a module in O contains O_i and O_j, its views of I_i and I_j must agree. Since O_i→I_i and O_j→I_j, this requires both j←i and i←j in U, impossible. The same argument on the I shore gives the reverse contradiction. No nonsingleton module avoids r.
3. Every proper module containing r and any O_i or I_i must contain the other one: the directed triple r→O_i→I_i→r cannot meet a module in exactly two vertices. Hence the module is r plus whole index pairs. For any included pair i and omitted pair j, the two vertices O_i,I_i have opposite orientations toward O_j: O_i→O_j iff i→j in U, whereas I_i→O_j iff j→i in U. They cannot both have the same view as r. Thus no nontrivial proper module contains r.

The injection is literal: restriction to O recovers U. All 2^binom(m,2) resulting labeled boards are distinct even modulo literal global converse, since all have r→O and I→r (the converse reverses those contacts).

Every adaptive yes/no query algorithm recovering the named board up to converse with all named scores known must distinguish these boards. Its worst-case decision tree depth is at least binom(m,2)=((n−1)(n−3))/8 for n=2m+1. This applies to arbitrary adaptive cyclic-triple bits, or any other single-bit queries. It matches the conjectured O(n²) scale, not the exact optimal constant, and does not give an upper algorithm. The root shores and even all root-incident arcs are known in this hard subclass, so the lower bound survives that additional side information.

There is also a local read identity: for distinct i,j, the rooted triple r,O_i,I_j is cyclic iff j→i in U. Thus in this subclass the root C3 bank directly contains a copy of every input orientation, and querying just those binom(m,2) selected cross pairs meets the information lower bound. This is a specialized exact decoder, not general O(n²) reconstruction.

Archive bridges: [named cut-cycle structure](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6), [paired reflected teeth](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18173-L18179), [rooted observation graph](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb). This is a constructive entropy bound, not a Chan–Pak or arbitrary tournament reconstruction theorem.
