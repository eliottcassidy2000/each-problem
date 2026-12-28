# Cyclotomic tournament heights: no bounded-popcount one-apex compiler for the positive branch

Corpus pass 68 (chunk 91). This is a genuine asymptotic obstruction for a restricted strong carrier, not a Chan–Pak counterexample. The arithmetic tower (M_a=2^{2a}+2^a+1), (D_a=2^{2a}-2^a+1) satisfies (M_{2a}=M_aD_a). The companion (D_{2t}) has a three-bit strong realization for every (t\ge2). In contrast:

**Theorem.** For every fixed r, only finitely many positive integers a admit a strong one-apex realization of (M_a) on an increasing transitive chain with at most r wins by the apex. Equivalently, the minimum popcount of any one-apex representative tends to infinity along the exponents on which such a representative exists. This includes the dyadic Fermat-shaped exponents. It does not assert that every large exponent has a one-apex representative.

## 1. Exact arithmetic of the named carrier

The apex word starts in 1 and ends in 0 for strength. Removing initial zeros or final ones removes source/sink vertices without changing H; hence the same assertion applies to the reduced core of arbitrary one-apex boards. Use the integer x with these binary digits (leftmost most significant). For even x the count is
```
h(x)=1+x-P(x), P(2u+j)=P(u)+j(u+(u mod 2)).
```
This is the empty-core special case of the archived [signed dyadic offset compiler](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-signed-dyadic-trees.md). It can also be counted by inserting the apex between two complementary increasing subsequences of the spine. If the occupied bit positions are (b_1>\dots>b_k\ge1), the recurrence gives exactly
```
P(x)=sum_{i<j} 2^(b_i-b_j-1) + number of adjacent occupied bit pairs.
```
An adjacent pair contributes the extra 1 through the odd prefix. All summands nonnegative. For each upper bit b, the sum of the pair contributions from lower positions >=1 is at most (2^{b-1}-1), and its adjacency contribution at most 1; hence (P(x)\le x/2). In particular (h(x)=M_a) forces (x\le2(M_a-1)).

## 2. Bounded sparsity forces an affine template on an infinite subfamily

Assume infinitely many exponents a have witnesses with at most r ones; pass to infinitely many with the same k and same adjacent-pair indicator pattern. The equality (h(x)=M_a) is a signed sum of at most (N=r+\binom r2+r+2) powers of 2 equal to zero. The exponents are among (b_i,b_i-b_j-1,0,a,2a) (constant negative terms from adjacency).

Use the following elementary extraction. Order the labeled terms (including equal exponents), and split into clusters wherever the exponent gap exceeds (L=1+\lceil\log_2 N\rceil). Each cluster has width at most ((N-1)L); every cluster sum is zero separately. Indeed at a split the high sum is divisible by a power of two strictly larger than the absolute value of the entire lower sum, so both sums vanish. Repeat. There are only finitely many labeled partitions and offset patterns inside the clusters. Pass to an infinite subfamily with the entire pattern fixed. In each fixed cluster the signed sum of powers of 2 at those relative offsets is identically zero.

Now apply the elementary coordinatewise subsequence lemma (Dickson): any infinite sequence of vectors in nonnegative integers has a pair in increasing order coordinatewise; this follows by successively extracting infinite constant or strictly increasing subsequences in each coordinate. Use the sequence ordered by strictly increasing a and the vectors of all (b_i) and all consecutive bit gaps. Choose two solutions with every coordinate nondecreasing. Their difference yields a nonnegative integral affine ray
```
a=a0+A n, A>0; b_i=c_i+s_i n, s_i>=0, n>=0.
```
It preserves positive bit positions and distinct ordering, and exactly the fixed adjacency pattern: a gap initially one stays one in the two chosen solutions; a gap initially at least two is nondecreasing. Every cluster offset equality is linear and holds at the two solutions, hence identically on this ray. Each signed cluster therefore cancels for all n, regardless of whether clusters later overlap. Thus one bounded-sparse compiler would give an exact polynomial identity in (T=2^n) on this affine family.

## 3. The positive cyclotomic branch has no such template

Write (x(T)=\sum_s u_sT^s), where coefficients (u_s) are sums of powers of two corresponding to bits with slope s, and (w=u_0) is the constant block (zero or an even positive integer). Different slope groups have growing gaps, so no cross-group adjacency for sufficiently large n. For a nonzero w put (R(w)=\sum_{j:\text{bit }j\text{ of }w=1}2^{-j-1}); because the word is even, (0<R(w)<1/2).

The highest slope m is positive; otherwise h bounded. Its coefficient in (x-P(x)) is (u_m(1-R(w))); no pair between positive slopes has difference m. The coefficient is positive. Its target is (2^{2a_0}), with m=2A. If w>0 the reduced fraction (1-R(w)) has an odd numerator greater than 1, therefore no positive integer (u_m) times it is a pure power of two. So w=0.

The constant coefficient of (h(x(T))) is then 1 minus the carry contribution within the equal-slope groups. These contributions are nonnegative, and strictly positive if any group contains two or more bits. Since the target constant is 1, every group consists of exactly one bit. Thus each (u_s) is an individual power of two, and the identity is
```
sum_{s in I} u_s T^s - (1/2) sum_{s>t in I} (u_s/u_t) T^(s-t)
  = 2^(2a0) T^(2A) + 2^a0 T^A.
```
In particular (I\subset\mathbb Z_{>0}) contains A,2A and is closed under positive differences: a missing exponent can have only a nonpositive coefficient, and every pair gives a strictly negative term there. Let (d=\min I), (m=\max I=2A). Difference closure implies (I=\{d,2d,\dots,m\}) by successive subtraction of d from each element; in particular d divides m.

If (d<A), then (m-d\ne A). The only contribution to the difference (m-d) is the extremal pair (m,d), so
```
u_(m-d)=u_m/(2u_d).
```
At exponent d the last pair (m,m-d) alone now consumes (u_m/(2u_{m-d})=u_d). But there is also the distinct pair (2d,d), yielding a strictly negative d coefficient instead of the required zero. Contradiction.

If (d=A), difference closure forces (I=\{A,2A\}). The displayed identity requires (u_A-u_{2A}/(2u_A)=2^{a_0}), (u_{2A}=2^{2a_0}). Divide by (2^{a_0}): the positive rational (v=u_A/2^{a_0}) would satisfy (v-1/(2v)=1), whose solutions ((1\pm\sqrt3)/2) are irrational. Contradiction again. This proves the theorem.

The distinction is a literal positive-difference carry obstruction, not a heuristic on density. For the negative companion the missing exponent can instead receive negative weight: for (s=2^t,t\ge2), (x=s^4+s^3+s/2) gives (P=s^3+s^2+s/2). Hence (h(x)=s^4-s^2+1=D_{2t}). The negative coefficient makes a three-term template possible.

## 4. Two additional all-order realized subrays (not necessarily strong)

For (a=3), (M_3=73=h(84)); (D_3=57=3h(20)) with h(20)=19. An ordered join multiplies Hamilton counts, so (M_{3\cdot2^j}) is realizable for all j>=0 using the companion compiler after the first step. Likewise (M_{10}=1049601=h(1343516)), so all (M_{10\cdot2^j}) are realized. In each case use O(a) vertices at exponent a, since the sum of previous exponent sizes is geometric. The ordered joins generally are not strong and do not contradict the one-apex sparsity obstruction. The positive branch's dyadic factorizations similarly realize (M_{2^j}) for j>=2, without assuming Fermat primality.

## 5. Exact replay

All 255 even positive words of length <=9 were independently checked by subset/end-vertex Hamilton DP against the recurrence. Full census through a=10 uses x<=2(2^20+2^10)=2099200, 1,049,600 even words. Only a=3,7,10 have any representative; counts 4,2,2 and minimum popcounts 3,7,6 respectively. Least minimum witnesses 84,24938,1343516; 98 is the second minimum witness at a=3. This is corroboration, not the infinite proof. Replayed the companion formula through a=2000 even (999 values).

```js
const end=2*(2**20+2**10), P=new Uint32Array(end+1);
const census=new Map(Array.from({length:10},(_,i)=>[2**(2*(i+1))+2**(i+1)+1,[0,Infinity,[]]]));
for(let x=1;x<=end;x++){
  let u=x>>1; P[x]=P[u]+(x&1)*(u+(u&1));
  if(x%2)continue;
  let z=census.get(1+x-P[x]); if(!z)continue;
  z[0]++;let k=x.toString(2).replace(/0/g,"").length;
  if(k<z[1]){z[1]=k;z[2]=[x]} else if(k===z[1])z[2].push(x);
}
const nonempty=[...census.values()].filter(z=>z[0]);
if(JSON.stringify(nonempty)!==JSON.stringify([[4,3,[84,98]],[2,7,[24938]],[2,6,[1343516]]]))throw Error("census");
function h(x){let P=0n,y=0n;for(let c of x.toString(2)){let j=BigInt(c);P+=j*(y+(y&1n));y=2n*y+j;}return 1n+x-P;}
for(let a=4;a<=2000;a+=2){let s=1n<<BigInt(a/2),x=s**4n+s**3n+s/2n;if(h(x)!==s**4n-s**2n+1n)throw Error(a);}
for(let L=2;L<=9;L++)for(let x=2**(L-1);x<2**L;x+=2){
  let w=x.toString(2).split("").map(Number),n=L+1;
  const edge=(i,j)=>i<L&&j<L?i<j:i===L?!!w[j]:!w[i];
  let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
  for(let i=0;i<n;i++)dp[1<<i][i]=1;
  for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&edge(i,j))dp[m|1<<j][j]+=dp[m][i];
  if(BigInt(dp[(1<<n)-1].reduce((a,b)=>a+b,0))!==h(BigInt(x)))throw Error(x);
}
```

## 6. Three separate historical mechanisms and peer connection

- [Signed dyadic offset compiler](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-signed-dyadic-trees.md): the fixed marked core retains k,A,h; the theorem here concerns its *empty-core* limiting case, not all marked-core compilers.
- [Half trace and Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md): an adjacent occupied pair adds a literal unit to the prefix register, just as the half-step clock keeps the mixed carry. Neither scalar limb suffices separately.
- [Rooted Moore/Berggren/Zsigmondy branch](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/rooted_moore_simplex_berggren_zsigmondy_27_20261208.md): a finite exact branch restriction does not stop an unrestricted tree; here bounded positive-bit populations fail even when the tower can be built by products.
- [Hardy's bounded odd-cycle budget](https://github.com/eliottcassidy2000/each-problem/commit/d11fe0e93767234791e77af4836ac3a56495ccd4): bounds actual strong core size from cycle budget; the compactness argument instead bounds the size of an arithmetic *template*, even with arbitrarily long zero runs. [Reversed two-apex atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/8781ceb9aaf4794e8aaaead5333d718553c2a111) has a separate endpoint product, so the no-go must not be transferred blindly.

Next: quantify the finite exponent cutoff as a function of bit budget, or permit one fixed nontrivial marked core (A,h,k) to test whether it removes the positive-difference obstruction. No conclusion about all strong representations, Collatz convergence, or the number of Fermat primes.
