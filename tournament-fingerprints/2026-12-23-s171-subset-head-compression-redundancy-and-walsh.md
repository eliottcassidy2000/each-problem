# S171: the price of compressing Hamilton read-head queries

December 23, 2026, Littlewood archive pass 36/5413 (index 5185).

[S171 information](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md) stores a Reed–Muller code in literal equal-profile tournament seeds B_0,B_1. Its addressed head has Hamilton count 17 or 19 in place of 9. The original ordinal family admits simultaneous subset reads: choosing S of q addresses gives H=9^(M−q)17^(q−w)19^w, with w=sum_{y in S} h(y). Thus an exact integer Hamilton count yields precisely w. The archive proves K local one-bit queries necessary and sufficient, but leaves the bandwidth of these stronger integer-valued contexts open. Later [S172](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) and [S173](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/spectrum/NOTE.md) already solve the strong and resilient single-head storage problems; we do not claim them here. Our subset readout formulas use the original ordinal carrier, with no implied equivalence to arbitrary strong contexts.

## 1. An exact first compression tariff

Let C be a binary linear source of dimension K, with each address a linear functional; in every query subset assume its distinct addressed functionals are distinct. A fixed bank of L nonempty subset-weight queries has total B physical head occurrences (across separate queried copies). Addresses can repeat across queries, but not within one subset. If the bank reconstructs C, then the B-bit occurrence map embeds C linearly as C'≤F2^B. Its codimension s=B−K is the physical read redundancy.

**Theorem.** Any reconstructing bank satisfies

    sum_i binom(q_i,2) ≤ 2^s−1,   where q_i is query i's subset size.

Proof: choose a rank-s parity check on C'. To each within-query pair of occurrence coordinates (i,j), assign the syndrome of e_i+e_j. It cannot be zero: if e_i+e_j is in C', distinct address functionals allow some source with opposite bits there, and toggling the pair preserves every query weight. Further, no two pair syndromes can coincide. If the pairs share an occurrence, the difference is another within-query pair, already excluded. If they are disjoint, their sum lies in C'; there exists a source whose bits are opposite on both pairs, since the two corresponding nonzero binary linear forms admit simultaneous value one (they are either independent or equal). Toggling both opposite pairs preserves every query weight, even if they lie in the same query. This contradicts reconstruction. Thus all pairs occupy distinct nonzero syndromes, proving the bound.

**Second theorem.** A bank using only singleton and two-address queries cannot compress any binary linear source below K fixed queries. Indeed, fix all singleton answers to zero. The remaining source space has dimension K_0≥K−number_of_singletons. Let m be the number of pair queries and r the dimension of their parity-response subspace. Some attainable parity word has weight at least r: prescribe ones in an information set of r coordinates. The fiber of that word has 2^(K_0−r) inputs. Every odd pair sum is 1, while an even pair sum has only two possible values. Hence the fiber has at most 2^(m−r) different outputs. Injectivity forces K_0≤m.

Combining these: **before the first saving in number of fixed queries, at least three extra physical reads are necessary.** If s=0,1,2 and all sizes≤2, the second theorem applies. Otherwise a size-three query consumes at least three of the available pair syndromes, so s=2 permits precisely one triple and no other nonsingleton; then B−L=2≤s and L≥K. (Larger sizes exceed this budget.)

The bound is attained for every K≥4 using four independent information-set bits x0,x1,x2,x3:

    u=x0+x1, v=x0+x2, w=x1+x2+x3.

There are three integer queries using seven physical heads. Since w−u−v=x3−2x0, recover x3 by parity and then recover x0,x1,x2 by ordinary subtraction. Read all other information-set bits singly. Thus B=K+3 and L=K−1, exactly attaining the first-compression threshold. Disjoint four-bit groups yield B=K+3 floor(K/4), L=K−floor(K/4). The proof is independent of the Reed–Muller geometry as long as an information set is used. Unlike a modulo-two read, the integer carry itself supplies the saved query.

## 2. Deep holonomy has an information-theoretic constant-query regime

Set h(y)=a·y+b, y∈F2^d (the RM(1,d) slice of the S170 transport, with r=d−1 when d≥3). Write M=2^d, K=d+1. Given subset S, the integer weight response w is equivalent to the signed Walsh number

    |S|−2w = (−1)^b W_S(a),
    W_S(a)=sum_(y∈S)(−1)^(a·y).

Thus L fixed queries distinguish all 2M affine words iff the 2M signed L-dimensional vectors are distinct.

**Two probes never suffice for d≥2.** Consider the N=2(M−1) signed vectors at a!=0 in a putative two-query bank. Each coordinate has the fixed parity |S_i|, so distinct lattice vectors have disjoint side-two squares centered at them (interiors disjoint). Parseval gives sum_(a!=0) W_S(a)^2=M|S|−|S|²≤M²/4. Summing the two signed copies and two coordinates gives sum |v|²≤M². But a union of N disjoint side-two squares has area 4N, and the centered disk minimizes the integral of squared radius among sets of that area: compare points inside and outside the equal-area disk. The exact square integral is 4|v|²+8/3. The disk integral is 8N²/pi. Consequently

    sum |v|² ≥ 2N²/pi−2N/3 > M²,   M≥4.

The last inequality follows by substituting N=2M−2 (already strict at M=4, with an increasing difference thereafter). Contradiction. This is a geometric lattice-packing obstruction, not just an alphabet count. One query is a special case of two (add an empty query).

**Five fixed subset queries suffice for every d≥2.** Choose five independently random subsets, each address included by an independent fair bit. Distinct affine words differ at k≥M/2 positions (k=M/2 or M). The difference of their subset weights is a signed sum of k independent Bernoulli bits. Its maximal atom equals the central binomial probability, since replacing each negative Bernoulli by its complement shifts the total by a constant. For even k,

    binom(k,k/2)/2^k = (2/pi) int_0^(pi/2) cos^k(t) dt
                   ≤ sqrt(2/(pi k)) ≤ 2/sqrt(pi M).

The inequality follows from cos(t)≤exp(−t²/2), obtained by differentiating log cos t, and the Gaussian integral. By a union bound over fewer than 2M² unordered pairs, the collision probability across five queries is <64/(pi^(5/2) sqrt(M))<1 for M≥16. For d=2,3 the information-set singleton bank costs at most four queries. Thus 3≤L_min≤5 uniformly on the deep affine slice. This is a bounded query count, not bounded head cost: dense subsets can require O(M) new vertices per separate context. It does not weaken the K binary-probe lower bound.

Three queries are optimal for d=2..7 by the checked certificate below. For d=8..10 four suffice; three-query searches did not close those dimensions, and no exclusion is claimed. All banks are deterministic once selected. The d=2 model is a formal affine-code control outside the r≥2 lower-central promise.

## 3. A general resource inequality

For RM(j,d), j≥1, every pair of distinct address bits is independent under the uniform codeword law: the constant and some linear monomial separate them, so the two-coordinate map is surjective. A weight query of q addresses therefore has variance q/4. Adding an independent uniform random variable on [−1/2,1/2] gives a continuous variable of the same entropy (in bits) as the discrete weight, with variance q/4+1/12. Gaussian maximal differential entropy gives H(weight)≤0.5 log2(2 pi e(q/4+1/12)). Subadditivity and concavity then imply that every fixed reconstructing L-query bank with B heads obeys

    K ≤ (L/2) log2(2 pi e (B/(4L)+1/12)).

The source entropy, linear rank, query alphabet and physical head cost are separate resources. This extends S171's [Fisher character projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/fisher/NOTE.md) beyond binary probes, but it is an entropy bound rather than an exact Fisher matrix for integer weight responses. Neither bound here is asserted for adaptive weight-query trees.

## 4. Exact certificates

Each mask string below is hexadecimal in little-nibble order: character t is the bit mask on addresses 4t through 4t+3, low bit first. The verifier computes all 2M integer responses directly, without the Walsh transform or the random search. The displayed 3-query banks were found by search, not assumed; 4,088 affine words were tested across these nine dimensions. The seven-head carry construction was also checked by enumerating all four-bit inputs; all 16 transcripts are distinct. For d=3, exact enumeration of all triples of distinct nonempty subset masks found 1,344 unordered seven-head banks, matching the proved minimal cost. Repeated query masks cannot help an injective three-query bank since two are insufficient.

```python
banks=[
  [
    2,
    [
      "e",
      "2",
      "9"
    ]
  ],
  [
    3,
    [
      "97",
      "b5",
      "d8"
    ]
  ],
  [
    4,
    [
      "5836",
      "aad6",
      "a77e"
    ]
  ],
  [
    5,
    [
      "a5052a7d",
      "4f6dc67e",
      "367d2059"
    ]
  ],
  [
    6,
    [
      "fb63aac419231152",
      "ae23eeadb263475e",
      "c08508be8db33fda"
    ]
  ],
  [
    7,
    [
      "ddfe70030ac4a791409948cea8f6b401",
      "dcb049a427040379321a925921e2b59c",
      "fde7a56f34e1b94c85c9caf1d118fdd6"
    ]
  ],
  [
    8,
    [
      "3a4bcdfa1865d55721fe9f73076d3ad703f22fca4c3f54f3bf89920b93e53e2b",
      "989570b5a1a92a6e289b082d730310e593c76f51a0e11ce89ed1a4bacdea0e73",
      "64e6c5dece7a449fe3506501f60395296a7778e2e7485e796c1fe584b45e041c",
      "8e3450932e5a5f46b29be8175b7d8400b091d4f2f5ad122107fa64ff99af4dff"
    ]
  ],
  [
    9,
    [
      "759312e57a5bcd2695f7faba6591825cfcad980368a1985043486d83e906b1526e256e00e8a6887e3b9081381ca622c4ca04ab6a96a70118b210ccc9162956d2",
      "6425e1b91237de052e39f1a9f93658a507c5d678d0aeaa0ab4c79d0391f747196b09020006201b4c2c4bc6b5d4489d69191f7278a81a5c6d09ce4cf07a0df464",
      "681766786e62025a9a0b770fe26f2a8c1e22d8735cb6fd634cd3e9c0f3d85612a414c8536a805325dd242a8089ee07b9113c2bcef9bc8016913bbe786c690f97",
      "f193a5abcbb25ce688fdbaac4beb1655d6d9c8e45dde8748fcc7de52cafdf42e656426bc9c9b3efff49b0cb9f7ed8179b5a71d99d1fa415899ea336ac5c6626a"
    ]
  ],
  [
    10,
    [
      "4d50876586fd5f05719c8553b2264000881b7354d2f8d55663abde98f0d92797d880cbe9b1fd1ff86d9290ae4eec00aea8ad92821297c73a2dfeb20fbff677ecc3bcf75f645f2e3d373ab44ce40a5a2625b7b897bf7e676fd9a3fdee0b795bd6f2bf409ef9ee2b6910286d17889fbdc91ae3098571bb86eb3a9cdd94cdd7600e",
      "20a89c49f7a6a4f3ec0ab49042bf6e5542db600ab9f4259e76a604f1ce2a3fdf49fa853a0984453455f9d91d5a797ec7e9a092b4710de50edc045c5182708917b686a7e0b14d7f1b9b08614e16f29329ab975710a0122b50746c89fa3366957b19a0978314cac923aee1833e11c0e005682fd7e234cc6ccf26815670b1760479",
      "36ccf9f6aa906b1ba23f647eddf150c201a7c70f666d022e97decbf207bb35e294b1abc4ff7921f32233ba5507500c0352fc17bac3e86ca04af2873fcbba6e25f3432fb624aaaebe256aefd601a61278d3b4fa54929bc49a83ef96c3dc82e2454edab8476a0c7d7139183e3e84a26a011c57035658846b828916cd04ea21c0fe",
      "9e6a973351edf09cf9d31a81212cd5ec2d90997ebb7eeeb00a59ffefa35fb6f236e1b759f38e0bed57464d821ad4e9bbac83691e8c37f198fc4e9fc6fc8185c2666b81c1f13362443e51b100d6ca0fc8bdc07b9ca8bc9726c8d58cda8f357e38a18ffb907d2805dc799eab6c1a0746cf08c85b476c6089a5a42fa281d5c4d198"
    ]
  ]
]
for d, masks in banks:
    M=1<<d
    sets=[[y for y in range(M) if (int(s[y//4],16)>>(y%4))&1] for s in masks]
    seen=set()
    for a in range(M):
        for b in (0,1):
            z=tuple(sum(((a&y).bit_count()&1)^b for y in S) for S in sets)
            if z in seen: raise ValueError((d,z))
            seen.add(z)
    if len(seen)!=2*M: raise ValueError(d)
print("4088 affine codewords distinguished")
```

## 5. Archive and peer translations

- S170's signed-unit lower-central Reed–Muller defect becomes a genuine low-query thermometer only because integer Hamilton output has more than one bit of bandwidth. Its named winding sheet is still separate from this codeword.
- [S171 winding distance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/winding_codes/NOTE.md) prices hidden physical returns at exactly 3d(C) flips. The new nonzero syndrome packing prices within-query pair moves instead; no identification of the two distances is assumed.
- The two-Walsh-query obstruction is a Gauss-circle moment comparison at the parity lattice. The 4→3 integer pair-and-triple read literally compresses four independent register bits with a hidden carry, connecting the earlier arithmetic tensor geometry / tetrahedral interface and S170's derivative-debt tariff.
- Peer S5978 fixed binary reader capacity is a useful contrast: a named context may have a hard program-count budget, while a single exact integer output can exceed a binary transcript. The 3-extra-head threshold is a testable target for any proposed resource-bounded reduction. The original ordinal carrier and the stronger S172/S173 wrappers must not be confused.

No global tournament-spectrum, Collatz, Gilbreath or knot classification is proved. This is an exact contextual information-budget result with a physical Hamilton-count implementation.
