# A logarithmic-squared seed for asymptotically optimal balanced Collatz parity selectors

**Theorem (finite-prefix Haar model).** Let T be the 2-adic shortcut Collatz map, T(x)=x/2 for even x and (3x+1)/2 for odd x. The parity address x↦(T^j(x) mod 2)_j is a Haar-measure-preserving conjugacy with the one-sided fair binary shift: every first-r word determines one residue modulo 2^r by the affine parity induction. For every sufficiently large r there exists a balanced Boolean function f of the first r address bits with
```
P(f(Tx)=f(x)) <= 1/r + O(log(r)/r^2),
total influence <= 2 ceil(4 log_2 r).
```
Moreover f can be specified with O((log r)^2) bits of fixed parameters and evaluated using O(r log r) field operations over a prime field of O(log r)-bit elements. This compresses the arbitrary independent-priority bank in the preceding priority-selector proof, which established the same sharp leading rate with exponentially many priorities in the subword length. The proof below needs no correlation assumptions on overlapping physical subwords. Both the shorter priority data and the finite-depth defect bound are proved, not just asymptotic guesses.

## 1. Exact lower bound and collision register

For odd m>=r+1, sample m fair independent bits on a cycle. All its r+1 consecutive-bit reads have the Haar law, and an odd cycle of two labels must have at least one equal consecutive pair. Therefore every f has defect >=1/m, in particular >=1/(r+2). The asymptotic leading constant is one.

Put k=ceil(4 log_2 r), N=r-k+2. The union of two adjacent r-bit windows has N starts of k-bit subwords. Let c(w) be its canonical complement class, represented by the k-bit word whose leading bit is zero. It is naturally an integer in [0,2^(k-1)). For two starts a<b, their words coincide or are complements with probability 2^(1-k). For either fixed XOR relation, the k equations join bit positions at distance b-a; the constraint graph is a forest (each component is an increasing chain), with k distinct edges. They are independent. The two events are disjoint. This argument includes overlap and disjoint subwords. Thus the probability of any class collision on the union is at most N(N-1)2^-k<=r^-2.

## 2. Small-seed minimizer

Choose a prime P in (r^8,2r^8) by Bertrand's postulate (r sufficiently large). The complement-class integers are distinct elements of F_P. Choose an even ell=2 ceil(64 ln r) and t=ell+2. Pick a uniform polynomial H of degree <t over F_P. Values at any t or fewer distinct class integers are independent uniform field elements, by Vandermonde evaluation. Read its values as ordinary integer priorities 0,...,P-1; break ties by leftmost occurrence.

Independently select a uniformly random affine Boolean character B(c)=b+u·c mod 2 of the (k-1)-bit class integer. For a full word w use sign ξ(w)=(-1)^(B(c(w))+w_0). Thus ξ(complement(w))=-ξ(w); distinct complement classes have independent fair sign factors. Use the sign
```
f(window)=(-1)^j ξ(w_j),
j=leftmost start minimizing H(c(w_j)).
```
For every value of the fixed parameters this function is exactly balanced, by complementing the whole window. If a subword's selected occurrence remains the same when the window shifts, its position parity changes and the output flips. If no class collision occurs in the union, and the selected occurrence changes, the two chosen signs are independent under B, so the expected equal-color probability is 1/2. The selection changes only if the winning position in the union is at one of its endpoints. Even priority ties obey this implication because the same leftmost tie rule is used in both subwindows.

We need only a uniform upper bound on the probability a specified one of N distinct class IDs is chosen. For a fixed target ID condition on its hash value h. In this conditional distribution all other hashes have (t-1)-wise independent uniform values. Let u=h/P. If target wins, none of the N-1 other values is strictly below h. For any even ell, Bonferroni with ell+1 moments gives
```
P(no lower priority | h)
 <= (1-u)^(N-1) + C(N-1,ell+1) u^(ell+1),
```
using the convention the binomial is zero when ell+1>N-1. Indeed through order ell every intersection probability equals u^j, and the even truncated independent expansion exceeds the true independent probability by at most its next term. If all moments are available, this is exact. The statement is valid for every fixed distinct set, with no distributional hypothesis about that set.

Set a=8 ln r and h0=floor(a P/N). For h<=h0 the error term is at most (ea/(ell+1))^(ell+1)<=4^(-ell-1), since ell>=128 ln r and e<3. For h>h0, target selection requires no other hash strictly below h0. Conditional on h, apply the same bound at u0=h0/P<=a/N. Since N>=r/2 for large r, and (N-1)u0>=a/2-(N-1)/P, this tail probability is at most exp(r/P) r^-4 + 4^(-ell-1). Integrate h uniformly. The Riemann sum P^-1 Σ_{h=0}^{P-1}(1-h/P)^(N-1) is at most 1/N+1/P (upper sums for a decreasing function). Hence any specified distinct candidate wins with probability at most
```
1/N+1/P+exp(r/P)r^-4+2*4^(-ell-1).
```
No independent tie oracle is needed.

For two consecutive windows, average first over independent H,B conditionally on the actual bits. If collision-free, the two endpoint probabilities multiplied by 1/2 bound the defect; on collision allow defect one. Thus the average over fixed parameter banks is bounded by the last display plus r^-2. Some deterministic bank satisfies that bound. Since N=r-O(log r), this is 1/r+O(log r/r^2).

The influence estimate holds for every fixed parameter bank: flipping one address bit changes the output only if that bit is in the selected subword either before or after flipping. Otherwise both selected subwords and priorities are unchanged, so the leftmost minimizer is unchanged. Sum influences over all bits; invariance of uniform measure under each flip gives I(f)<=2k. This is independent of the defect estimate.

## 3. Actual resource counts and proof status

Store t field coefficients (each ceil(log_2 P) bits) and k affine-sign bits; k=O(log r), t=O(log r), log_2 P=O(log r). The bank thus needs O(log^2 r) bits instead of storing a separate priority and sign for each of 2^(k-1) classes. With sliding word encodings one computes the r-k+1 priorities by Horner evaluation, O(r log r) field operations, and chooses the leftmost minimizer. The selection of a good parameter bank is effective by exhaustive finite checking of all seeds (at most 2^{O(log^2 r)}) and all 2^(r+1) words with exact integer defect counts. This does NOT prove a polynomial-time seed-finding algorithm; evaluation after seed choice is the resource claim. No stochastic clock or noncomputable selector on physical integer orbits is assumed.

Independent arithmetic checks on the proof's two finite ingredients: for n=1..40, prime P in {7,11,17}, every h in [0,P), and even ell<=min(n,12), 8,540 integer checks confirm the even partial alternating binomial sum lies between (P-h)^n and that value plus C(n,ell+1)h^(ell+1) P^(n-ell-1) (zero when ell=n). For k=1..8 and 1<=d<=min(k+2,16-k), 50 exhaustive bit-word counts confirm exactly 2^(d+1) equal-or-complement pairs among 2^(k+d) words. These checks supplement the algebraic proofs.

```python
from math import comb
checks=0
for n in range(1,41):
  for P in (7,11,17):
    for h in range(P):
      for ell in range(0,min(n,12)+1,2):
        a=sum((-1)**j*comb(n,j)*h**j*P**(n-j) for j in range(ell+1))
        b=(P-h)**n
        error=comb(n,ell+1)*h**(ell+1)*P**(n-ell-1) if ell<n else 0
        assert b<=a<=b+error
        checks+=1
assert checks==8540
checks=0
for k in range(1,9):
  for d in range(1,min(k+2,16-k)+1):
    mask=(1<<k)-1
    count=sum(((w&mask)^((w>>d)&mask)) in (0,mask) for w in range(1<<(k+d)))
    assert count==1<<(d+1)
    checks+=1
assert checks==50
```

This extends [the independent sharp priority selector of Hadamard](https://github.com/eliottcassidy2000/each-problem/commit/8341878f34346e0eb51f4c040f2e0a7cc16075d0) and earlier Hardy odd-cycle lower bound, plus the logarithmic influence result. It is a finite-prefix repair for the obstruction to compact smoothing in [OpenAI's plane-coloring proof, Lemma 5.4](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), not a compact operator construction and not a theorem about positive-integer Collatz convergence.

Three exact archive tools:
* [Weil's singleton interpolation erasure bank](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/weil-singleton-interpolation-reed-solomon-optimal-erasure-bank.md) uses the same invertible named Vandermonde read; here evaluation provides conditional finite-wise uniformity instead of error correction.
* [THM-406 covering-depth factorial moments](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-406-covering-depth-master-object-factorial-moments-and-spectral-identity.md) identifies exact overlap sums; here we use the next omitted factorial term to certify the low-tail priority probability without full independence.
* [Gauss overlapping-stride boundary law](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gauss-gilbreath-overlapping-stride-uniform-balance-gap.md) retains the literal shared subwords. Here named overlapping equality equations form a forest, so the collision estimate requires no treating overlapping words as independent.

Next proof target: can one reduce the fixed parameter length from O(log^2 r) to O(log r) while retaining the leading constant one and exact balance, or choose an adequate seed by a polynomial deterministic algorithm without testing the full word table?
