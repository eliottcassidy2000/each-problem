# Same-prefix Collatz: exact two-sign overlap at all precision, and removal of the height cutoff

Status: proved finite arithmetic, not a global convergence theorem. Builds on Littlewood's exact one-step return and Euclid's independent all-length binomial formula:
- https://github.com/eliottcassidy2000/proven-conjectures/commit/fab4060ee2b8529d1b792ed34d2cb6717a61bb87
- https://github.com/eliottcassidy2000/each-problem/commit/3889c469593d44e9beba26a54350788b693a38d9
We independently recovered those counts; the new results here are the exact low-precision overlap, literal strict-growth certificate without a height cutoff for r>=ceil((m-1)log2(3/2)), and the primitive bounded-budget union.

Use shortcut Collatz U(x)=x/2 for even x, (3x+1)/2 for odd x; the accelerated odd map groups an odd shortcut and subsequent even shortcuts. Let m>=1 be the number of odd steps, r>=1 the prefix precision, K their total shortcut clock, L=floor(m log2 3). A periodic binary word of length K starts with 1, has m ones, and represents the unique 2-adic fixed address of the affine block:
```
y = (3^m x+C)/2^K,
C = sum_(i=1)^m 3^(m-i) 2^(k_1+...+k_(i-1)),
xi=C/(2^K-3^m).
```
Every physical same-prefix return has a periodic prefix in the shortcut parity chart (the first r+K bits match the periodic address); conversely every positive x congruent to xi modulo 2^(K+r) realizes this same-prefix return. This follows from the bijection of r-bit parity words and residues mod 2^r, proved by lifting each bit using the unit multiplier in the affine map after the previous shared prefix. It gives arbitrarily large physical witnesses in each admitted class.

## 1. Exact two-sign overlap, no assumption on r

Call a class G-admitted if some block has 2^K<3^m, D-admitted if some block has 2^K>3^m. These are coefficient signs; they give strict growing and descending actual witnesses at arbitrarily large x respectively. Define binom(n,k)=0 for impossible k. The exact disjoint partition of the odd residue classes is:
```
G-only  = binom(min(L,r-1),m)
Both    = 1_{L>=r} sum_(q=max(1,m-L+r))^min(m,r) binom(r-1,q-1)
D-only  = sum_(j=0)^m binom(r-1,j) - G-only - Both
Neither = 2^(r-1) - sum_(j=0)^m binom(r-1,j).
```
In particular, G total = G-only + Both. D total = all-admitted - G-only.

Proof: classify a length-r word with first bit 1 by its number q of ones. If q>=m+1, the (m+1)-st one has a unique zero-based position K<r. The whole word must repeat the length-K prefix and this prefix has m ones. Therefore each valid K is disjoint and has binom(K-1,m-1) possible prefixes. K<=L gives the G-only count by the hockey-stick identity. If q<=m, every such word permits a D completion (choose K large enough to place m-q extra ones). It permits a G completion iff there is K in [r,L] with at least m-q spare positions; equivalently L>=r and q>=m-L+r. This is the Both sum. Counting all high-weight periods K<r and low-weight prefixes gives sum_(j=0)^m binom(r-1,j). This extends the peer's high-precision formula precisely at the overlap.

## 2. Literal strict-growth sign without an asymptotic height assumption

Suppose K>L, so the affine multiplier is below one. For fixed m,K the maximum possible C is realized algebraically by placing all K-m surplus even clocks at the first odd step (all other k_i=1). Indeed each positive partial-exponent summand is then maximal. Summing the geometric progression gives
```
C <= 3^(m-1)+2^(K-m)(2·3^(m-1)-2^m).
```
For x>=1,
```
y-x <= (C+3^m)/2^K - 1
      < (3/2)^(m-1)-2/3.
```
Here (C+3^m)/2^K-1 bounds y-x since 3^m/2^K-1<0; the final strict inequality follows by 3^m/2^K<1. In a same-prefix return y-x is an integer multiple of 2^r. Therefore as soon as r>=ceil((m-1)log2(3/2)), no coefficient-shrinking return can be strictly growing, even at small x. This is a deterministic height-free statement, not a Haar or density assertion. Coefficient-growing returns are strictly growing at every physical witness because C>0. Thus in this precision range the strict-growth support is exactly G-only union Both, while strict-descending support is always exactly D-only union Both (existence of sufficiently large witnesses; no assertion about every representative). At high precision r>=L+1 the two strict-sign supports are disjoint and exhaust the admitted classes, apart from the possible existence of fixed points inside coefficient-shrinking classes. We do not rule out equality y=x. Also if K>L then any same-prefix return of length m with x<y violates the just derived physical increment gap.

## 3. Union over an entire bounded growing budget

Fix M, L_M=floor(M log2 3), r>=2L_M. All possible coefficient-growing templates with m<=M have length at most L_M, and distinct primitive periodic words cannot share this r-bit prefix by Fine-Wilf. Repetition of a primitive template changes neither its slope sign nor the fixed address; if some repeated template is permitted, its primitive ancestor also fits the budget. Count primitive marked words with K letters and m ones via Mobius inversion of repetition:
```
P(K,m)=sum_(d|gcd(K,m)) mu(d) binom(K/d-1,m/d-1).
B(M)=sum_(m=1)^M sum_(K=m)^floor(m log2 3) P(K,m).
```
Hence the exact number of classes admitting ANY strictly growing same-prefix return with odd budget <=M, at this precision, is B(M). The slope-growth count is automatically the literal strict-growth count by part 2. Every counted class has arbitrarily large physical witnesses. For r>=L_M+1 a simpler upper bound sum_(m<=M) binom(floor(m log2 3),m) does not need Fine-Wilf. Put alpha=log2 3, c=alpha H_2(1/alpha)=1.5056438879... . Since binom(floor(alpha m),m)<=2^(c m), this upper bound is O(2^(c M)), against 2^(r-1) possible odd classes. At the first precision r=L_M+1 the fraction is already O(2^(-0.0793186127 M)). The coefficient inequality follows from the monotonicity of nH_2(m/n) in n>=m. This is not a claim that an arbitrary integer's orbit returns within budget M, nor that the no-growth class includes all eventual dynamics.

## 4. Replay and scope

Independent modular census: r=1..9, m=1..6, enumerated every marked periodic shortcut word with m ones and K from m through r+m; computed its exact odd fixed residue using the affine expression. K<=r+m suffices for the full union, and for growing K<=L. All 108 comparisons (two per pair) matched the formula. At r=9, m=1..6 the full counts are 9,37,93,163,219,247; growth counts 1,3,4,15,21,84. No external stochastic assumption. The real period-length/clock distinction, not a numerical analogy, is responsible for the gap between low-precision overlap and high-precision rigidity.

Three pinned source lenses:
- https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d : two-ended ballot clocks (a first future-one fixes the return clock).
- https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 : adaptive dyadic prefix budgets (physical copy length versus prefix width).
- https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352 : clopen endpoint languages (overlap and full register).
