# S252: constructive Fermat-return modular lifting in quadratic binary length

Source: [S252 arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/arithmetic/PROOF.md). The repeated-word (100)^(Lk) family proves full modular support with exponential-in-L word length, but the retained graph cost is huge. We replace it by an explicit O(L²)-bit construction for EVERY residue modulo 2^L−1 while still forcing the same full return address residue n=0 and final bit e=0. This is a much shorter modular witness, not an integer-height certification of Chan–Pak.

## 1. Return blocks and the two-variable mixed difference

Let M=2^L−1 (L>=3), and use S252's arithmetic state (g,n,e) with updates
0: (g+n+e,2n,0), 1: (g,2n+1,1).
All arithmetic below is mod M. A return block starting at n=e=0, with even value divisible by M, ends at n=e=0, and changes g by a constant offset independent of initial g. Concatenating returns adds their offsets.

Use the binary weighted-pair formula from S252:
```
g(n)=1+sum_(i<j) (1-b_i)b_j [2^(j-i-1)+[j=i+1]],
```
where the b_i are bits from least significant. For 1<=d<=L-1, construct four return blocks X_d(a,b), a,b in {0,1}, of exactly 5L+1 bits, from
```
N0 = 2*(2^(2L)-1),
i=1, j=1+L+d, K=3L,
N_d(a,b)=N0 + a(2^(i+K)-2^i)+b(2^(j+K)-2^j).
```
There is no carry: N0 has ones precisely in positions 1..2L, the two low bits are in this range and their high partners are outside it. All four numbers are even multiples of M, and are padded to the stated length. Thus each defines a true return.

The signed rectangle difference of their offsets is
```
delta_d = g(X_d(1,1))+g(X_d(0,0))-g(X_d(1,0))-g(X_d(0,1)).
```
(Here g(X) means g of its binary value.) Each variable changes one low bit by -1 and one high bit by +1. The mixed coefficient in the weighted-pair expression is exactly
```
w(K+Delta)+w(K-Delta)-2 w(Delta),
  Delta=L+d, w(s)=2^(s-1)+[s=1].
```
All three distances exceed one, so there are no adjacency corrections. Reducing using 2^L=1 gives
```
delta_d = 2^(-d-1)-2^(d-1) mod M.
```
This is the actual modular difference, not a claim that arbitrary subtracted offsets correspond to physical words.

## 2. Turn the mixed difference into selectable real words

Define the two concatenated return words R_d^+=X(0,0)X(1,1) and R_d^-=X(1,0)X(0,1). Their offset difference is delta_d. Form one selectable gadget for each d=1,...,L-2:
```
G_d^+=R_(d+1)^+ R_(d+1)^+ R_d^-;
G_d^-=R_(d+1)^- R_(d+1)^- R_d^+.
```
Both are actual words of length 6(5L+1), each returning n=e=0. The choice difference is exactly
```
2 delta_(d+1)-delta_d = -3*2^(d-1) mod M.
```
Thus there is one binary switch at each dyadic weight 3*2^j for j=0..L-3. Negative signs are implemented by choosing the opposing positive word, never by subtracting graph counts.

As a unit gadget use 1^L 0 versus 0^(L+1). Each is a return; the offset difference is M+1≡1. Include two such binary choices.

## 3. Exact target inversion and length bound

Let C be the g residue if every G uses the minus choice and both unit gadgets use zeros, starting from (1,0,0). The set of available residues is exactly inclusive of
```
C + u - 3 a mod M,   u in {0,1,2}
```
where a is a subset sum of the available powers of two. Add one extra copy of the largest dyadic gadget if L is even, six extra copies if L is odd.

For even L, gcd(3,M)=3. Choose u such that C+u equals the target mod3, then a=(C+u-target)/3 mod M/3. The dyadic weights 1,...,2^(L-3) plus one extra top weight realize every integer 0..3*2^(L-3)-1, an interval containing 0..M/3-1. For odd L, gcd(3,M)=1; u=0 suffices, invert 3 mod M and represent a in 0..M-1 using the same basic binary bank and six extra top weights, covering 0..2^L-1. Greedy largest-first subset decomposition works since the set includes the full lower binary bank and only repeats its highest denomination. All operations are explicit and require no search in the value range.

Total length in even L is
```
6(L-1)(5L+1)+2(L+1)
```
and in odd L at most 6(L+4)(5L+1)+2(L+1). L=2 is covered by the two unit gadgets alone (mod3). Leading zeros may be retained or deleted. Every constructed word is an actual K1 uniform-contact flank witness with A=0 and H=g(B), as in S252; not just a residue word. It satisfies the stronger joint return n=0 mod M,e=0.

For the five known Fermat primes product M=2^32−1, L=32, this is at most 30,012 binary positions instead of up to 96(M−1) for the inherited repeated-word witness. This is exponential improvement in the logarithmic cost parameter; the binary address/actual H can still be quasi-polynomial in M, not bounded by M. So residue-zero address and modular H coverage, even with this dramatically shorter length, still do not certify exact targets 7 or21 or any other integer. The Fermat compositeness question is untouched.

## 4. Exact controls and crosswalk

173 direct return-gadget differences checked at lengths 3..10,16,32,64; all 2,032 residues for L=3..10, plus 300 deterministic representative residues at L=16,32,64, constructed and evaluated via the exact three-state modular bit recurrence, with no failures. For each, g matches the requested residue, n=0,e=0. The proof applies to every integer L rather than only powers of two, so the Fermat factor clocks are a special case.
Three archival roots: S252's Fermat 32-clock and (100) drift, its recovered Lucas/submask binary addresses, and S251's joint-address cardinality bound. Peer Hardy's [physical fixed-score Moon switch bank](https://github.com/eliottcassidy2000/each-problem/commit/69c684201a6af6f91b93072595adf59d3333c377) similarly preserves a concrete graph register while prescribing another residue. Our rectangle identity compiles signed arithmetic into pairs of equally long positive return words, then combines them by an ordinary binary representation. The exact count-and-cost compiler retains all required graph data; the missing output-height theorem remains open.
