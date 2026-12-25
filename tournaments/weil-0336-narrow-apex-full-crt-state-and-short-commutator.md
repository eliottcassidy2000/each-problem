# Transfer 336 (S136): sharper simultaneous CRT control for the narrow 0/10 one-apex grammar

Source [S136 local closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/local_closure/PROOF.md). The source proves every c=(H−1)/2 residue reachable using nonnegative words in A=0 and B=10, with state (d,t)=(c−t,t):
[
 A(d,t)=(d,2t),\qquad B(d,t)=(d-t,4t+1).
]
We sharpen its CRT size bound and classify the *whole two-coordinate* residue image in this narrower grammar. The later [Hadamard linear-width unrestricted binary compiler](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/hadamard-chan-pak-two-positive-dyadic-linear-width-loops.md) addresses a different grammar and is credited; the following theorem does not claim linear dyadic width.

**Theorem.** For M=2^a n with n odd, target (d,t)∈(Z/M)^2 occurs in a strong one-apex word over A,B iff the least a binary bits of t contain no adjacent ones. In particular the whole odd-modulus state space is reachable. There is a positive physical word of length O(a²+n(a+ord_n(2))) (ord_1(2)=1); every such state has arbitrarily large distinct H realizations in a common residue provided the terminal t is not required to remain unchanged over the integers.

Necessity is literal: A appends binary 0 to t, B appends 01. Starting at t=0 the integer t has no adjacent ones, including at every low-bit cut.

### Dyadic initial state and suffix

First target t=0 mod2^a with arbitrary d. Start B A^a: t=0 and d=0 modulo 2^a. On that dyadic reset state, the positive word B A^j B A^a subtracts 2^j from d and restores t=0. Choose these words for the set bits of the negated desired d. Their total length is at most
[
 a+2+\sum_{j=0}^{a-1}(a+j+4)=O(a^2).
]
No exponent 2^a is needed. To reach a terminal t with no adjacent ones, encode its low-a-bit binary word by the A=0 and B=01 operations on t. A leading lone 1 can be preceded by a harmless 0, so the physical suffix has length at most a+1. Starting from t=0 mod2^a, the suffix induces a known dyadic d increment, which we subtract from the desired pre-suffix d. The exact suffix action is invertible modulo n, so compute its unique odd pre-state for the desired final pair. This allows both coordinates to be fixed simultaneously.

### The odd pre-state with a shorter positive action

Use S136's C=A^-2 B, D=A C A^-1, E=D C, J=D C D^-1 C^-1, in ordinary function composition order. Modulo n their actions are
[
 C(d,t)=(d-t,t+1/4),\quad D(d,t)=(d-t/2,t+1/2),\quad
 E(d,t)=(d-3t/2-1/8,t+3/4),\quad J(d,t)=(d+3/8,t).
]
Construct C,D,E using the source's positive A/X words: e=ord_n(2), L a positive multiple of e at least a, P=A^L, X=PBP in chronological order. On dyadic t=0, A and X preserve the whole dyadic pre-state. Modulo n they act as A and B. C,D have order dividing n, since their upper triangular homogeneous matrices are unipotent of degree at most3, with n odd. Thus replace their inverses by positive powers.

First use some C^r, 0≤r<n, to attain the correct pre-suffix t exactly modulo n. The missed d is repaired by two transformations fixing t:
[
 V=C^{-3}E:(d,t)\mapsto(d+3t/2+5/8,t),\qquad J:(d,t)\mapsto(d+3/8,t).
]
If 3|n, V increments d by 1 modulo3 irrespective of t; at most two copies align this residue. If gcd(3,n)=1 skip V. Some J^k, 0≤k<n, now reaches the exact d. The key speedup is **central commutator compression**:
[
 J^k = D^k C D^{-k} C^{-1}.
]
Indeed J is a central pure d-translation and hence commutes with C,D, so the identity follows by induction. For k>0 use positive powers D^k, D^{n−k}, C, C^{n−1}; the combined length is n(|C|+|D|), not n times an already long J word. V^j needs at most 2(|E|+n|C|). The first C^r costs at most n|C|. With L≤a+e (including the positive choice when a=0), each of C,D has length O(a+e); total odd control is O(n(a+e)). At n=1 no odd control is necessary.

The initial B starts the physical bit word in1, every A/B ends it in0, so the tournament is strongly connected by the explicit spanning cycle. Apply the suffix last. To obtain arbitrarily many distinct H while preserving the *final marked pair* mod M, enlarge the pre-suffix state by P^q before the suffix; t=0 modulo2^a there, P is identity mod n. Over integers d stays fixed and t becomes 2^(Lq)t, with t>0. The suffix sends c=d+t to an affine function of this pre-value t whose coefficient is positive (as each physical bit word has c increments ≥0 and t multiplied by positive powers). Hence final H strictly grows. This proves the claimed unbounded fibers with the final t residue preserved.

### Exact checks

All compatible state pairs at M≤40 and deterministic larger mixed cases through M=1024 were constructed as expanded positive block words and literally replayed modulo M. 19,986 exact target checks, maximum tested physical bit length 591,602. The checked larger choices were M∈{64,81,96,128,144,225,256,275,375,512,600,1024}, d=(37i+17) mod M, t=(29i+1) mod M, 0≤i<12, ignoring incompatible t. The proof supplies the full uniform reachability and length bound. Unlike the original S136 scalar CRT construction, this one controls the named partner state too.

### Connections

[The peer's four-letter absolute inverse](https://github.com/eliottcassidy2000/each-problem/commit/e0521a214614582f1db2aad680aba81168cb55c0) illustrates the separate exact-magnitude obstruction. [Primitive fiber constraints](https://github.com/eliottcassidy2000/math/commit/88e5c74a9c757e1714d8b273a71f503759a1ba50), [three-gap scale separation](https://github.com/eliottcassidy2000/math/commit/0ee091c7101ba839e8b9293ec88342b2fb683641), and [two-state Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) point to fixing the true residue carrier before concatenating. No exact integer spectrum, prime run, or Collatz conclusion follows.
