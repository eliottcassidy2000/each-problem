# Universal skew-doubling binary-code register for arbitrary tournaments

Source: [claudebox S2 duality-square session](https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412), followed by [THM-482 d-plus persistence](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-482-dplus-persistence.md). The restricted even-row skew-Hadamard theorem is correct. This extension classifies both parity branches on EVERY skew sign matrix, and corrects its negative-control assertion about automatic self-orthogonality in arbitrary tournament gauge.

Let S be any n×n tournament skew sign matrix, H=I+S, and b_i the binary indicators of negative entries in row i of H. Let D(S)=[[S,S+I],[S−I,−S]] and H'=I+D(S). Binarize its rows with +1→0, −1→1. The exact code in the ORIGINAL two-half coordinates is one of two universal codes:

- If all b_i have even weight, C(H')=W_n={ (x,x+parity(x)·1) : x∈F₂^n }, dimension n.
- Otherwise C(H')=V_n={ (x,x+c·1): x∈F₂^n, c∈F₂ }, dimension n+1.

In particular weight enumerators, rank, and dual are determined by a single score-parity flag, independently of H, even if H is not Hadamard.

## Proof

At the sign level H'=[[H,H],[H−2I,2I−H]]. Its top binary row i is (b_i,b_i); its bottom row i is (b_i+e_i,b_i+e_i+1). Their sum is (e_i,e_i+1). These n vectors are linearly independent and span W_n, since combining them adds the same all-one vector to the second half iff the first-half indicator x is odd. A top row lies in W_n exactly when b_i is even. If any top row is odd then adding its W_n representative produces (0,1), so the enlarged span is precisely V_n. There can be no further dimension because every generator belongs to V_n.

The binary parity flag is simply n−1−outdeg(i) mod2 for each i. The two weight enumerators are therefore
W_n(X,Y)=1/2[(X²+Y²)^n+(X²−Y²)^n]+2^(n−1)(XY)^n,
V_n(X,Y)=(X²+Y²)^n+2^n(XY)^n.
The even-weight x branch in W gives paired repeated bits, and the odd-weight x branch has exactly n ones. In V either pair-constant or pair-complementary word is allowed.

The dual W_n^⊥ is its half-swapped image: the orthogonality equation for (u,v) is u=v+parity(v)·1. Consequently W_n is self-dual iff n is even, and is Type II (doubly even self-dual) iff 4|n. For odd n the intersection W_n∩W_n^⊥ has dimension n−1, the duplicated even subcode. V_n^⊥ is always exactly that duplicated even subcode, dimension n−1, and V_n is never self-dual.

## All inputs forget after at most three doublings

At any output, all top row weights are twice the input row weights, while all bottom row weights are exactly n. If n is even, the next input has all-even rows, so the eventual W-code is attained after at MOST TWO doublings. If n is odd, one input step leaves odd bottom rows, the second step has all-even rows, and the third yields W. By then the input half-length is divisible by four, so the resulting code is Type II. This proves the code-level forgetting property for all tournament inputs, not just the Hadamard tower.

## Correction to the negative-control statement

The archive asserts in THM-482's verification paragraph that dropping the even-row hypothesis cannot occur for a skew-Hadamard code, because 8|2n would imply automatic self-orthogonality. It can occur in the tournament gauge: one-vertex diagonal switching flips the parity of every row when n is even. For example take the order-four skew-Hadamard founder with upper signs (1,1,1,−1,1,−1), and switch vertex 0. Negative row weights become (3,1,1,1), all odd. Its doubled skew-Hadamard of order eight has binary rows (bit integers, low bit = first column)
238,68,136,34,15,150,60,90,
whose rank is 5, not 4 (basis 238,68,34,17,15). It is exactly V_4, not self-orthogonal. This does not contradict THM-482's actual conditional statement (all rows even); it corrects the asserted impossibility of the complementary gauge.

The reason: Hadamard orthogonality fixes pairwise Hamming distances, but binary self-orthogonality also depends on row-weight residues modulo four. A row/column normalization can change the binary row code of an unnormalized sign matrix.

Archive lenses: [THM-482 restricted forgetting](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-482-dplus-persistence.md), [actual duality-square checkpoint](https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412), [marked Pfaffian score-parity lift](https://github.com/eliottcassidy2000/each-problem/commit/f32472204ccda06f916c5a314bc7a0f3faa96c38). This is a binary-code classification, not a statement that the sign matrices themselves forget their inputs.
