# All-length ternary tower-direction obstruction for every block of order <=5

Littlewood chronological pass 119, index 5268, Kind-Pasteur 2026-11-09 S18. Read [original session proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/PROOF.md) and [audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s18_ternary_chains_digraph_weights_20261109/audit/AUDIT.md). Audit M2 correctly limited the old tower-direction check to products of length <=4, and disallowed claiming a universal obstruction. Later historical Session236 already proved all-word rigidity for the 57 order-four matrices: [THM-5080](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5080-port-orbit-polyhedral-cones-sharp-growth-and-all-word-tower-ray-rigidity.md). That order-four conclusion is credited, not reclaimed. This extension proves the all-length result for the *larger* full 271-matrix order-five bank by a universal invariant cone and a finite one-step inverse certificate. It does not rule out every possible digit system or prove a coverage failure.

State x=(h,E,O) is the port-chain odd-cycle packing transfer at base b (use b=3 below). A block (B,w,u') joins with the sole backward arc w->old port and marks u'. Its nonnegative matrix N has h-row (eta,b q_o,b q_e), with the definitions in the source. Let
    T=[[1,3,0],[0,0,1],[1,1,0]], v=(3,1,2)^T; T v=2v.

## Lemma (universal cone, every block size)
For any positive integral base b and every nonempty block B, each entry of the h-row of N is at most b times the corresponding entry of the sum of its E and O rows. In particular every nonnegative input with h>0 maps into
    C_b={h>0,E>=0,O>=0,h<=b(E+O)}.
No finite block-size assumption is needed.

Proof, via the source's colored packings and path cases. For the first column, every colored odd-cycle packing of B either omits the marked u' (associate the singleton u' path with the unchanged rest packing), or has exactly one cycle through u' (start the cycle there and omit its closing arc, retaining its b-color). The latter path has odd length, and there are at most b original packings per resulting rooted path plus residual packing. Thus eta<=b O_B(u')<=b(E_B+O_B). These E_B,O_B are exactly the h-column contributions to the other output rows in source Lemma C, cases (i),(ii).

For the second and third columns it suffices to inject each Q ending at w of the relevant parity, with an arbitrary colored packing of B-V(Q), into an actual contribution to the sum of those rows. If u' lies on Q, split Q at u': suffix Q1 from u' to w and prefix Q2 (possibly empty), preserving the residual packing. This is precisely case (iii), regardless of the combined path parity, since both output rows are summed. If u' does not lie on Q and is uncovered by its residual packing, choose P'=(u') and the distinguished color for the new crossing cycle in case (i). If u' lies in an odd packed cycle, choose P' to be its rooted path after deleting the closing arc, and use that cycle's color as the color of the crossing cycle in case (i); Q is still available in the remaining block. Remove the selected cycle from the residual packing. These maps are injective, because Q1/Q2 distinguish the first case and the chosen P' determines the omitted root-cycle (or isolated vertex). Parity of Q is retained in r_o or r_e. Hence E-row plus O-row in the appropriate column is >=q_o or q_e respectively. Multiplying by b yields the claim. The first output coordinate stays positive because eta>=1.

## All-length theorem for base3 and blocks of order <=5
Every word of any positive length in the 271 distinct physical block matrices of size <=5 which sends v to a positive scalar multiple of itself has operator exactly T^n, where n is the sum of the tower exponents of the factors. In fact *each factor* must be one of T,T²,...,T⁵. The same conclusion holds for the order<=4 subbank.

Proof: v lies in C_3. Every prefix image belongs to C_3 by the lemma. To find predecessors of the ray under N, impose two rational linear equations
    A x=(row_h-3 row_E)x=0,
    B x=(row_O-2 row_E)x=0.
Regenerate the complete 271-matrix bank by the source's exact block enumeration. If A,B independent, the common kernel is the line with vector A cross B. If dependent, test whether one row has all nonnegative entries and strictly positive h entry (or all nonpositive and strictly negative h entry). Such a row cannot vanish on x>=0 with h>0.

The complete certificate is:
| case | count |
|---|---:|
| mixed signs on kernel line: no nonnegative solution |231|
| nonnegative kernel line has h=0 |6|
| dependent rows, strict h-sign separator |27|
| single nonnegative kernel ray (45,1,5) outside C_3 |2|
| kernel ray v, matrix exactly T^j,j=1..5 |5|
Total 271. The two outsider matrices are [[7,18,12],[2,6,7],[5,7,6]] and [[13,36,33],[5,7,6],[9,24,19]], whose only nonnegative preimage ray has h/(E+O)=7.5>3. Among the 57 size<=4 matrices only the first outsider occurs. All columns were additionally checked for the cone inequality, including degenerate matrices.

If a word returns v to its ray, its last factor has a predecessor in C_3 and is therefore a tower power whose predecessor was on the same ray. Peel that factor and induct, starting with v. This proves all lengths, not a finite product-depth extrapolation. It excludes exactly the tower-ray-preserving affine construction using this fixed physical block bank; other invariant directions, block sizes, branch-dependent states, and nonlinear digit systems remain possible.

## Reproduction and controls
Independently regenerated the 57 and 271 distinct matrices by labeled tournaments through orders four and five, reversing one port arc and computing colored path/packing statistics with literal subset/path enumeration (at k<=5 there is no pair of disjoint odd cycles). All 271 one-step equations and column bounds checked. The verifier below can be run using the independently audited source generator to duplicate the finite certificate:
```python
# Generate with archived chain_blocks.py: python3 chain_blocks.py 3 5 m3k5.txt
from collections import Counter
def mul(A,B):return [[sum(A[i][k]*B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
T=[[1,3,0],[0,0,1],[1,1,0]]
P=[[1,0,0],[0,1,0],[0,0,1]]; towers=[]
for _ in range(5):P=mul(T,P);towers.append(P)
counts=Counter()
for line in open("m3k5.txt"):
 a=list(map(int,line.split()));N=[a[:3],a[3:6],a[6:]]
 assert all(N[0][i]<=3*(N[1][i]+N[2][i]) for i in range(3))
 A=[N[0][i]-3*N[1][i] for i in range(3)]
 B=[N[2][i]-2*N[1][i] for i in range(3)]
 z=cross(A,B)
 if not any(z):
  assert any(r[0]>0 and min(r)>=0 or r[0]<0 and max(r)<=0 for r in (A,B))
  counts["dependent"]+=1
 elif min(z)<0<max(z):counts["mixed"]+=1
 elif z[0]==0:counts["zero_h"]+=1
 else:
  h,e,o=map(abs,z)
  if h>3*(e+o):counts["outside"]+=1
  else:
   assert [h,2*e,o]==[3*e,2*e,2*e] and N in towers
   counts["tower"]+=1
assert counts==Counter(mixed=231,zero_h=6,dependent=27,outside=2,tower=5)
```

## Archive and peer dictionary
S225's one-return Perron boundary used positivity to bar powers of two for an OJ chamber; here the base-three tower *does* have eigenvalue2, and positivity instead excludes all nontower predecessor rays. S226's exact graph inverse versus numerical inverse requires keeping the nonnegative cone, so a rational ray outside C_3 is not a legal predecessor. S228's physical membership bounds and unsaturated sidecar banks exemplify the recursive operation freedom this obstruction does not cover. The Parmenides cut Gram local lattice and Hardy S293 ideal tariff distinguish finite necessary information from full physical construction; likewise the present finite gate gives an all-word obstruction only after a universal cone proof. Next: enumerate order 6 for new cone-compatible return candidates or exploit the universal colored injection to construct additional supporting inequalities.

No unrestricted ternary or binary Chan–Pak proof, no general finite-state impossibility, no claim about other bases.
