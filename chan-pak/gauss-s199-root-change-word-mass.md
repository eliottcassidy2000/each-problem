# S199: exact asymptotic representation mass for every fixed root-change budget

**Proved:** the physical balanced-source word language with exactly r root-change letters has a precise N(log N)^r law, for every fixed r>=0. The r=0 result sharpens the archived positive-density omission bound. This counts actual construction words (with multiplicity), not distinct Hamiltonian counts. The four-block coverage lemma and general Chan–Pak coverage remain open.

Sources: [S199 guide](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S199.md) and [hidden-structure proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/hidden-structure/PROOF.md) (binary block transfer, chronological caterpillar, c=.431166... density upper bound, bounded J census); [S198 balanced graph inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/balanced-source-normal-form/PROOF.md) and rational-response coverage. Roots S183 dyadic reverse address, S165 growing-rank coupling, S188 return-multiset factorials. Peer Shannon Nov06 S82 [bilinear one-apex mass](https://github.com/eliottcassidy2000/each-problem/commit/6284c73c85829ccaaabaebb1c8748568753b125f) also sees pi^2/12 via the independent upper-square product. S83 [collision energy](https://github.com/eliottcassidy2000/each-problem/commit/62e51494cf84cd7c894c6b48d18acbfce56dba2b) concerns distinct counts and is not substituted for this word mass.

## 1. Exact definition of the counted language

Start at the actual nontrivial transitive-edge source t=(D,E,U,d)=(1,0,2,1). The actual physical O,Z,J moves and final balanced read G=D+2U are those of S199. Let W_r(N) be the number of chronological words in O,Z,J acting on t, with exactly r letters J, whose final G<=N. Each O/Z block can be empty. The final canonical OJ wrapper produces the actual balanced C=1 tournament of path count G; its extra J is not charged in r. Count words, not graphs, profiles, or distinct scalar targets.

**Theorem.** Write L=log_2 N. For r=0,
```
W_0(N)= N log(3/2)+O(sqrt(N)+log N).
```
For each fixed r>=1,
```
W_r(N) = [ log(3/2) * (pi^2/12)^r / r! ] N L^r
         + O_r(N (1+L)^(r-1)).
```
In particular the same leading term holds for at most r root changes, r>=1. Constants in big-O may depend on fixed r, not on N. This explains the growth of representation mass with root changes even though many words collapse to the same scalar.

## 2. Exact prefix and low-bit phase distribution

The initial O/Z block before any J is uniquely indexed by U=u>=2, according to S199. Put q=u−1. Its D=f(q), with
```
f(0)=1
f(2n+1)=f(n)
f(2n)=f(n)+n+(n mod 2).
```
The recurrence includes f(0)=1 as the boundary; for positive even q it agrees with the archive. Write b_i for the ith low-end binary bit of q and phi(q)=sum_i b_i 2^(-i-1). Repeatedly stripping bits gives the exact expression
```
f(q)=1+sum_{i:b_i=0} (floor(q/2^(i+1)) + b_(i+1)),
```
with zero summands omitted beyond the top bit. Compare termwise to q sum_{i:b_i=0} 2^(-i-1)=q(1−phi(q)). Each error is bounded by 1; the geometric infinite tail above the top bit is bounded by 1. Thus
```
D/u = 1−phi(u−1)+O(log(2u)/u).
```
This is quantitative, not an independence assumption about binary digits of actual primes.

Use the following elementary counting lemma. If F:[0,1]->[c,C] is positive Lipschitz with constants bounded uniformly, then
```
#{u>=2: u F(phi(u−1)) <= X} = X integral_0^1 1/F(t) dt + O(sqrt(X)+1).
```
For proof, group u−1 by residue modulo M=2^j, M of order sqrt(X). Within each residue class phi lies in a fixed dyadic subinterval of width 1/M, the subintervals appearing in reversed order and covering [0,1]. Replacing the threshold X/F(t) by its value at the low-bit endpoint changes it by O(X/M). Each class contributes its interval length divided by M plus O(1), and the Riemann sum differs by O(X/M). Sum to get O(M+X/M). A threshold perturbation ±Delta changes the count by O(Delta+sqrt(X+Delta)+1) for Delta>=0; when Delta is larger than X the crude O(X+Delta+1) suffices.

For r=0, G=u(3−phi(u−1))+O(log(2u)). As G>=2u, one may restrict u<=N and use the lemma with F(t)=3−t and Delta=O(log N). Hence W0 as claimed. The unique initial O/Z word per u includes every physical deletion-one profile by the S199 rebase. Since each such word can contribute at most one distinct odd target, the true omitted proportion among odd integers has liminf at least
```
1−2 log(3/2) = .189069783783...
```
rather than the archive's .137667... bound. No claim that log(3/2) is the distinct-image density.

## 3. One J followed by a long O/Z block

After a J on an arbitrary source (D,E,U,d), the new reserved cover and deletion counts are U*=D+U, d*=D, with D*=D−E+U and E*=D−E. Use the exact S199 block formula for a nonempty following binary word epsilon of length k:
```
B=2^k, A=sum_i eps_i 2^i, R=sum_i eps_i 2^(k−1−i)
C=sum_{j<i} eps_j eps_i 2^(i−j−1)+sum_i eps_(i−1)eps_i.
```
Put alpha=A/B, beta=R/B. The block gives
```
U_new = B(U+D−beta D)
D_new = D*−eps_0 E*+A(U+D)−CD.
```
Compare C to A R/B: the missing i<=j terms have total magnitude <=k, and the adjacent-one correction <=k, hence |C−A R/B|<=2k. The inequalities D<=U and E<=D apply to actual sources. Consequently
```
U_new = B U [1+(D/U)(1−beta)]       (exact)
D_new/U_new = alpha+O((k+1)/B)      (uniform)
```
since U_new>=BU and |D_new−alpha U_new|<=O((k+1)U). Every intermediate graph is physical by the inherited transfer. The point is that the next root-change step retains a product factor depending on the old slope and the new reversed word phase, while the new slope becomes its forward phase to a controlled error.

## 4. Iterate at fixed r and price the whole length simplex

Parse a word uniquely into its initial O/Z prefix, J, block1, J, block2,...,J, block r. Fix subsequent block lengths k_1,...,k_r>=1. Set B_i=2^k_i, Btot=prod B_i, X=N/Btot. For the actual initial u and each suffix combination the output is
```
G = Btot u F(phi(u−1)) + O_r(Btot [log(2u) + u sum_i (k_i+1)/B_i])
F(t)=(2+alpha_r) prod_{i=1}^r [1+rho_(i−1)(1−beta_i)]
rho_0=1−t, rho_i=alpha_i for i>=1.
```
This follows by substituting the preceding slope estimate in each exact multiplicative cover transfer. All slope ratios lie in [0,1] for actual sources, every factor is bounded between 1 and 2, and r is fixed, so the uniform product error follows by telescoping. The final read multiplies by 2+D_r/U_r. Moreover G>=2 Btot u, so the count only requires u<=X/2, and the model likewise has F>=2. In the counting lemma use a tolerance O_r(log(2X)+X sum_i(k_i+1)/B_i) on X, restrict u<=X, and bound any over-large tolerance by a crude O_r(X) count. The resulting error per suffix is O_r(sqrt(X)+log(2X)+X sum_i(k_i+1)/B_i); the F family has uniformly bounded positive Lipschitz constants.

Each length-k block has exactly B possible words and the pair (alpha,beta) is a dyadic bit-reversal grid. Truncating each phase after floor(k/2) bits reads disjoint halves of the word: the resulting joint grid is a uniform Cartesian product, and both truncation errors are <=2^(-floor(k/2)). Thus for any uniformly Lipschitz test function on the r pairs, the average over physical suffix combinations differs from the independent uniform integral by O_r(sum_i 2^(-floor(k_i/2))). Apply this to the integral of 1/F. In that limiting integral (rho_0, beta_1), (alpha_1,beta_2),...,(alpha_(r−1),beta_r), and alpha_r are disjoint independent registers; the integral factors exactly:
```
I_r = integral_0^1 1/(2+a) da * (integral_0^1 integral_0^1 1/(1+xy) dx dy)^r
    = log(3/2) * (pi^2/12)^r.
```
For the second integral, integrate first in x to get integral log(1+y)/y dy, whose alternating series yields eta(2)=pi^2/12 (dominated convergence or Abel limiting). Hence the count for the fixed length vector is
```
N I_r + O_r(sqrt(N Btot) + Btot log(2N/Btot)
             + N sum_i [(k_i+1)/2^k_i + 2^(-floor(k_i/2))]).
```

All words have Btot<=N/4 since u>=2, so sum over positive length vectors of total K<=floor(log_2(N/4)). Their number is binom(floor(log_2(N/4)),r)=L^r/r!+O_r((1+L)^(r−1)). At fixed K there are O_r((1+K)^(r−1)) vectors. The first two error terms sum to O_r(N(1+L)^(r−1)) by geometric decay away from the endpoint K≈L. For the third error term, fix one k_i, sum its exponentially decaying weight over all values, and bound the count of the other lengths by O_r((1+L)^(r−1)); again the result is O_r(N(1+L)^(r−1)). Vectors with any k_i=0 are only O_r((1+L)^(r−1)) in number, and each contributes O(N) by U_new>=B_i U and at most Btot choices, so they belong to the same error. This proves the full theorem.

## 5. Finite checks and useful limits

Independent exact integer recurrence/DFS for r=0 and r=1: compute f(q) on all prefixes, insert one literal J from (D,E,U,d)=(f(U−1),U mod2,U,1), then recurse by O,Z until the strictly increasing scalar G exceeds N. Exact counts:
```
[{"N":1024,"w0":415,"w1":2043,"distinct":407,"ratio0":0.4052734375,"ratio1":0.19951171875},{"N":4096,"w0":1658,"w1":10869,"distinct":1710,"ratio0":0.40478515625,"ratio1":0.22113037109375},{"N":16384,"w0":6645,"w1":54430,"distinct":7184,"ratio0":0.40557861328125,"ratio1":0.23729596819196427},{"N":65536,"w0":26573,"w1":261106,"distinct":30003,"ratio0":0.4054718017578125,"ratio1":0.2490100860595703},{"N":262144,"w0":106305,"w1":1219457,"distinct":123562,"ratio0":0.4055213928222656,"ratio1":0.2584366268581814},{"N":1048576,"w0":425180,"w1":5577219,"distinct":504152,"ratio0":0.4054832458496094,"ratio1":0.26594252586364747}]
```
Columns w0,w1 count chronological words with exactly that number of J; distinct is the union of scalar values produced with either 0 or 1 J (singleton boundary 3 excluded). The r1 coefficient tends slowly toward .33348168462270933, with an O(1/log N) normalized error allowed by the proof. These controls are not the asymptotic argument and don't reuse a higher-cost state as a new distinct target. The small case N=1,048,576 produces over 5.5 million one-J words but only 504,152 distinct odd values from both 0 and 1 J; a large number of representations is not a coverage certificate.

The S199 four-block lemma requires the complement of *distinct* targets for r<=3 to be finite. The new word-mass theorem proves that raw representation supply rises by a full logarithmic factor per root-change, with the same pi^2/12 link integral at every transition, but cannot control the support without a collision estimate. The next real task is a sharp joint collision bound in the entire bounded-J source language, not more positive cone or modular checks.
