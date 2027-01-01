# One-apex Hamilton spectrum: exact bit compiler, all dyadic residues, and height law
2027-01-01, Cauchy. Source [mac-mini 2026-06-16 S1](https://github.com/eliottcassidy2000/math/commit/7a3a1884dc42ea1329dc9576cd78a0aece4917b3), [octal reflection](https://github.com/eliottcassidy2000/math/blob/7a3a1884dc42ea1329dc9576cd78a0aece4917b3/07-reflections/the-octal-H-spectrum-and-the-triangular-tilecount-mac-mini-S1.md). The source's finite n<=6 gap evidence cannot establish HYP-2558. Also odd squares are contained in 1 mod8, not equal to that residue class as literal integers. The much larger known finite unrestricted coverage through 80555 is recorded in [Grinberg's lecture note](https://www.cip.ifi.lmu.de/~grinberg/t/22s/lec12.pdf#page=5), so we do not repeat it. We analyze a constructive restricted family at all heights.

## Exact all-order compiler
Take a transitive base in increasing order 0,...,L-1, and add a single apex x. Use bit b_i=1 iff x beats i. Put R=0,h=1,last=0. Read bits left to right:
```
if b=0: h <- h+R+last
R <- 2R+b
last <- b
```
The final h is exactly the number H of directed Hamilton paths (not an approximation). In particular
H=1+#{adjacent 10}+sum_{j<i} b_j(1-b_i)2^(i-j-1).

Proof. Removing the apex splits a Hamilton path into two increasing subsequences. With nonempty left and right the last vertex i on the left has b_i=0, the first j on the right b_j=1. If i<j only consecutive i,j can work, with every other position forced; if i>j the positions strictly between j,i are free independently and the exterior is forced. The latter gives 2^(i-j-1) paths. If the apex is first or last there are respectively b_0 or 1-b_(L-1) possibilities. The number of adjacent 01 transitions plus these boundary terms equals 1+#{adjacent 10}, since the difference of the two transition counts is b_(L-1)-b_0. Group payments by their right endpoint, and the prefix register R gives the displayed update. Each added R+last is even, agreeing with Redei.

Leading zeros and trailing ones do not affect h; strip them. If no 10 inversion remains, H=1. Otherwise the unique trimmed active word starts in 1 and ends in 0, and the two extremal sites contribute 2^(L-2) to H-1. Consequently a given integer H>1 is realizable in this entire unbounded family iff one of the normalized words of length at most 2+floor(log2(H-1)) generates it. This is an exact finite decision and literal constructor for this family only.

Independent replay: 254 labeled apex words of base lengths 1..7 compared to literal endpoint subset DP, all matched. Enumeration of all 131071 trimmed words of lengths 2..18 (plus H=1) proves the full one-apex spectrum up to H=80555 has 20259 distinct odd values. Numbers in residue classes 1,3,5,7 mod8 are 5052,5070,5064,5073; corresponding available odd counts 10070,10070,10069,10069. In particular 41,49,57,89,105,113,137,161 in residue 1 are impossible for ANY one-apex transitive-base tournament. Several are well-known unrestricted realizations; the statement is strictly family-relative. The source's observed octal preference does not survive as a gap-free one-apex construction.

## All fixed dyadic residues become uniformly distributed
For every fixed k>=2, sample a uniform normalized word of length L (first bit 1, last bit 0, all other bits independent fair). Then H mod 2^k tends exponentially to the uniform distribution over odd residues.

Proof: the exact recurrence modulo 2^k is a finite Markov chain on (R,h), where last=R mod2, h odd. Its uniform distribution over all R mod2^k and odd h is stationary: for each target R' the new bit is determined by its parity and there are exactly two prior R values; for each there is one prior h after subtracting the even increment. Thus every target has the same total incoming mass.

From ANY current state, feed k zeros, setting R=0 while changing h by some even amount. Two loops of equal length k+2 start and finish at R=0: all-zero word leaves h unchanged; 11 followed by k zeros changes h by 1+3(2^k-1)=3*2^k-2, hence -2 mod2^k. Using q-1=2^(k-1)-1 loops, choosing the nonzero loop j times and padding other positions by zero loops, realizes every odd target h at R=0 in length K=k+(q-1)(k+2), from any state. Each path has probability 2^(-K). This gives a shared minorization of weight q*2^(-K) toward the uniform odd h law at R=0. Elementary coupling contracts total variation every K steps by at least that fraction. Hence stationarity is unique and approached exponentially (very conservative rate). Fixing the first bit changes only the initial state, and appending a fixed final zero to the stationary limit keeps h uniform. This proves the residue claim, not that every value in those congruence classes occurs.

## Exact normalized height distribution and independence from each fixed residue
For normalized bit length L define
X_L=sum_{j=0}^{L-1} b_j 2^(-j),
Y_L=sum_{i=0}^{L-1} (1-b_i) 2^(i-(L-1)).
Both lie in [1,2]. Multiplying gives the full signed-direction sum
2^(L-2) X_L Y_L = sum_{j,i} b_j(1-b_i) 2^(i-j-1).
The diagonal vanishes. The omitted terms with j>i have total at most L/2 (sum a geometric tail for each i); the adjacent-transition term is at most L and there is a constant one. Therefore |H/2^(L-2)-X_L Y_L| <= (2L+1)/2^(L-2). Under the uniform normalized word, X_L and Y_L converge jointly to independent uniform [1,2] variables: their first ell binary digits are independent on disjoint physical end blocks for any fixed ell and L>2ell, with tails bounded by 2^(1-ell). Thus H/2^(L-2) converges to their product Z, with density log z on 1<z<2 and log(4/z) on 2<z<4, zero elsewhere. This follows by conditioning on the first uniform variable and integrating dx/x over [max(1,z/2),min(2,z)].

The height limit and fixed dyadic residue limit are independent. Condition on any two fixed end blocks; the increasing-length free middle feeds the same mixing chain, uniformly over the finitely many conditions. Deterministic suffix transitions preserve uniform h conditional on any R, so H mod2^k remains asymptotically uniform for each pair of end blocks. Then approximate X_L,Y_L through these blocks, let L grow before ell, and use the uniform geometric tail. This is an all-order split of magnitude and finite 2-adic marks for the restricted family, neither a uniform-tournament statement nor a solution of the unrestricted H-spectrum conjecture.

Finite replay:
```js
const F=new Set([1]);let words=0;
for(let L=2;L<=18;L++)for(let mask=0;mask<1<<(L-2);mask++){
 let R=1,last=1,H=1;
 for(let k=0;k<L-1;k++){
  const b=k===L-2?0:(mask>>k)&1;
  if(!b)H+=R+last;
  R=2*R+b;last=b;
 }
 words++;if(H<=80555)F.add(H);
}
const dist=[0,0,0,0];for(const h of F)dist[(h%8-1)/2]++;
console.log(words,F.size,dist); // 131071 20259 [5052,5070,5064,5073]
```

Three archive lenses: [fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [two clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peers' even antipodal H1-maximal phase and the exact order24 spectral/H aliases similarly separate literal bit order from one scalar spectral register. Here a single possible residue is not evidence of full-spectrum coverage.
