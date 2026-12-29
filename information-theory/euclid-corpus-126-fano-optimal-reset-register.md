# Eight states, shortest fault-tolerant linear bank, and sharp reset cost

Corpus pass 126, actual lines 47786–47917 (end of attachment): eight-state F2³ register, nested capability sets, alternating polarity, and activation threshold. The seven nonzero Fano characters can model named binary capabilities or reports, but cannot be identified with a literal developmental hierarchy without further assumptions. The following exact tradeoff uses only the binary register, not a psychological or strategic empirical law.

## Model and theorem

A bank of N nonzero linear bits ℓ(x), ℓ∈F2³\{0}, repetitions allowed, reports a state x in F2³. Set D≥1 to be the required minimum Hamming distance between different states. An e-adversarial-error code requires D≥2e+1 (or 2e+s+1 for e errors and s erasures). Read each physical bit once. We ask to visit every state exactly once, beginning at 0, and count every 1→0 change of a bank bit as a reset. No constraints on consecutive state differences are imposed unless stated.

The shortest bank has length

    N_min(D)=D+ceil(D/2)+ceil(D/4).

Among banks of that length, the smallest total reset count is

    R_min(D)=3D − 1[D≡1 or 2 mod4].

The same minima are attainable even if a prescribed nonzero linear polarity must alternate at every step (use GL(3,2) to carry the displayed polarity to the desired one). In particular a three-bit unfaulted register has two mandatory resets; one unknown wrong bit requires six reads and nine mandatory resets in this model. The seven-bit full simplex bank has distance four and exactly twelve resets along any ordering starting at zero. No monotone chain of all eight states is possible.

## Proof and all optimal-bank types

Let m_l be multiplicities of the seven nonzero characters, w_x be the Hamming weight at each nonzero x. Let F_{x,l}=l·x mod 2. Then w=Fm, every row and column has four ones, distinct rows meet in two, and F F^t=2I+2J. Hence

    sum w_x=4N,
    m_l=(1/2) sum_{x:l·x=1} w_x − (1/4) sum_x w_x.

Write D=4q+r, r∈{0,1,2,3}. The total weight gives N≥ceil(7D/4). For r=1 the one smaller candidate N=7q+2 would have total surplus exactly one, and hence one w_x=D+1 and the other six equal D. The inverse formula gives half-integer multiplicities on characters seeing that exceptional x, impossible. Thus N≥7q+g_r where g=(0,3,4,6). This is the claimed Griesmer length here by elementary Fano incidence, no general coding theorem required.

At equality put w_x=D+s_x, s_x≥0 with sum s_x=S_r=4g_r−7r=(0,5,2,3). Then m_l=q+(r−S_r)/4+(1/2) sum_{x:l·x=1}s_x. The integer condition is exactly XOR of all x with s_x odd equals zero, since characters separate points. Nonnegativity only further constrains r=1,q=0. The surplus profiles:
- r=0: all zero.
- r=1: either 3,1,1 on a Fano line (21 profiles, permitted only if q≥1), or 2 on one site and 1 on each site of a line not containing it (28 profiles).
- r=2: one surplus 2 (seven profiles).
- r=3: surplus 1 on a Fano line (seven profiles).

For r=1 the remaining partitions of five violate the XOR condition (five distinct odd sites have XOR equal to that of the two excluded sites). The Fano line profile 3,1,1 has its line-annihilating character multiplicity q−1. All listed types satisfy every other nonnegativity constraint. This proves length attainment and exact classification.

For a sequence x_0=0,x_1,...,x_7, every code-bit toggle is a gain or a reset. Telescoping the net gain gives

    R = (sum_{i=1}^7 w_{x_i+x_(i−1)} − w_{x_7})/2
      = 3D + (sum_i s_{x_i+x_(i−1)} − s_{x_7})/2.

The last term is integral. The maximum individual surplus is respectively 0,3,2,1 in the four classes. Since transition surpluses are nonnegative, the minimum is at least 3D−1 for r=1,2 and 3D otherwise.

Explicit attaining banks and paths: label nonzero binary vectors 1,...,7 as integers, dot is parity of bitwise AND. Add q copies of each of the seven bits to the residual bank below. For r=0 use q≥1. The final column is an alternating polarity ℓ, satisfying ℓ·(x_i+x_(i−1))=1.

|r|residual character labels|successive nonzero states|polarity|
|--:|--|--|--:|
|1|1,2,4|1,3,2,6,4,5,7|7|
|2|1,2,4,7|1,2,3,6,5,4,7|1|
|3|1,2,3,4,5,6|1,3,2,4,5,7,6|3|
|0|none|1,2,3,4,5,6,7|1|

Each residual bank gives stated minimum for D=r and surplus profile; each additional simplex copy adds 4 to every nonzero weight and adds 12 resets. These witnesses also attain subject to polar alternation. This proves the theorem.

## Finite checks

Enumerated every seven-coordinate composition of S_r for D=1,...,12, used the inverse formula to keep the integral nonnegative bank multiplicities, and tested all 7!=5040 rooted state orders for each retained bank. Also tested the displayed alternating-polarity witnesses. There were `861840` bank/order tests: the number of banks by D was 28,7,7,1,49,7,7,1,49,7,7,1. The predicted resets 2,5,9,12,14,17,21,24,26,29,33,36 all held. Scope: repetitions allowed, no nonbinary or nonlinear measurements, no dynamic decoding.

## Connections

- [Arithmetic braids and Fano code](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md): squareclass bits and Fano signs retain different flags; the reset count concerns the actual character coordinates.
- [Five-way Fano fault budgets](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/euler-five-way-fano-exact-all-fault-budgets.md): different hidden-state task, same need to price literal reads. This eight-state linear code should not be confused with the five-way fiber.
- [Rule 126 Gray-time cubes](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/rule126-gray-time-cubes-independent-bit-spectrum.md): Gray timing and state realizability are distinct; no CA orbit is asserted here.
- [Hardy's adaptive private read budget](https://github.com/eliottcassidy2000/each-problem/commit/bd80e245c3fc50487017ff60dfb782106f87fc9f) prices a different register: what labeled reads preserve all unlabeled tournament information. Here we require every state to be recoverable and price all changes between states. An information-protecting register is not a monotone-capability register.

Next test: optimize resets for dimension four with fixed shortest linear fault-tolerant bank, where the simple surplus types become a projective 15-point problem. No unrestricted developmental law, conjecture proof or guaranteed real-world threshold follows.
