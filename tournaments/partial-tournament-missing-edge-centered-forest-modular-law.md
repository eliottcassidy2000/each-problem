# Partial tournaments: marked missing-edge forest reciprocity

Source [S37](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-083-from-kind-pasteur-2026-03-07-kind-pasteur-s37-thm-086-univ.md), whose induction gap was later resolved by THM-4756 for complete tournaments. The ordinary path-block expansion already gives (x-1)^(n-2) divisibility modulo 3 for every digraph, hence the archived almost-tournament lower bound val(n)-1. The new marked missing-edge refinement is below.

For a partial tournament D (at most one directed arc per unordered pair), set F_D(x,y)=sum_permutations x^f y^m, with f forward oriented consecutive edges and m consecutive unordered missing pairs. Reversing a permutation proves F_D(x,y)=x^(n-1) F_D(1/x,y/x). The midpoint choice y=(x+1)/2 produces an ordinary reciprocal polynomial: it is exactly the expected ascent polynomial of independently and fairly oriented missing edges, because no unordered edge appears twice along a permutation.

Put A=(x+1)/2, B=(x-1)/2, C=y-A. For each consecutive oriented pair its weight is A±B, with sign depending on direction; for each missing pair it is A+C. Expand selected positions into signed path forests with b signed B-edges and c unsigned C-edges, j=n-b-c path blocks, singleton blocks allowed. Let N_(b,c) be their signed sum, with ordered vertices in every path and unordered blocks. Then
```
F_D(x,y)=sum_{b,c>=0,b+c<=n-1} j! N_(b,c) A^(j-1) B^b C^c.
```
The proof is the j! block-permutation bijection. Reverse every block: c unchanged, sign multiplied by (-1)^b. Therefore all odd-b terms vanish. For any odd p^a, retain just j with v_p(j!)<a and reduce N_(b,c) modulo p^(a-v_p(j!)). The new c dimension is a named missing-edge register, not an unmarked alteration of the complete-tournament coefficient theorem.

For a single missing edge c<=1. At odd n>=3, modulo 3, only (j,b,c)=(1,n-1,0),(2,n-3,1) survive. Thus
 F_D(x,y) = N_(n-1,0) B^(n-1)+2 N_(n-3,1) A B^(n-3) C mod3.
At even n>=4 only (1,n-2,1),(2,n-2,0) survive, i.e.
 F_D(x,y) = N_(n-2,1) B^(n-2) C+2 N_(n-2,0) A B^(n-2) mod3.
For the usual digraph deletion evaluation y=1, C=-B, both expressions have (x-1)^(n-2) as factor. At odd n the possible first missing-edge defect is exactly the marked two-block term N_(n-3,1) mod3; it vanishes at the midpoint y=A and need not vanish at y=1. At even n no lower order than n-2 occurs. The midpoint recovers precisely the complete-tournament parity restriction without assuming the contraction remains a tournament.

The mechanism matches [signed root-forest expansion](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/signed-rail-paley-forest-weil-square-cylinders.md) in its cancellation of unmarked signs, but here reversal removes odd signed path counts rather than a finite-field character sum. A missing adjacency is a distinct unsigned coordinate, not simply a zero in the signed count.
