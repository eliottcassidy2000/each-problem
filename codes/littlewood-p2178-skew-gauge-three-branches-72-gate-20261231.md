# The [72,36,16] gate: exact gauge classification and sharp normalization reduction

Archive [claudebox June 11 S4](https://github.com/eliottcassidy2000/math/commit/24989bb44346bd1388dd9d35cb83c7ade9377011), actual reflection and log. That source proposes the useful sufficient route from an order-72 skew Hadamard to an extremal Type II code. However its assertion that EVERY skew-Hadamard tournament gauge of that order is Type II needs a qualification. We give the precise three-way classification of all diagonal switching gauges, and show that for the Type II target one need only search one normalized representative per labeled switching orbit. No [72,36,16] existence proof is claimed.

Let n≡0 mod8, W=I+S a skew Hadamard, normalized by diagonal sign conjugation so row 0 is entirely +1. Write B=(J−W)/2 over F₂, C=rowspan(B), K=im(B) the column span. Let 1 denote the all-ones column, π(t)=sum of coordinates mod2. For any diagonal switch t∈F₂^n choose the representative t_0=0, since t and t+1 define the same conjugation. Then the switched binary matrix is
  B_t=B+t1ᵀ+1tᵀ,
and write C_t=rowspan(B_t). Vectors are identified with their coordinate sequences regardless of row or column format.

## The normalized code
Every nonzero row has weight n/2 since it is orthogonal to the all-plus row in the sign matrix. Two different nonzero rows have Hamming distance n/2, hence intersection n/4 even. The binary code is self-orthogonal and doubly even because n is divisible by 8. Also B+Bᵀ=J+I is invertible (n even, (J+I)^2=I). Thus rank B≥n/2 and self-orthogonality forces equality. Consequently C=C⊥ is Type II, dim C=n/2, 1∈C. The same identity yields C+K=F₂^n and since both have dimension n/2 their intersection is zero. K lies in t_0=0 because row0 of B is zero. Finally B1=0, and Bᵀ1=(J+I)1=1, so parity of the column Bv equals parity of v.

## Exact three-way classification

**A:** t∈C. Then C_t=C, still Type II [n,n/2].

**B:** t∈K, π(t)=1. Then
  C_t=(C∩t⊥) ⊕ <t>.
It has dimension n/2 but is not self-orthogonal. Its hull is C∩t⊥, dimension n/2−1; its dual is {c+(c·t)t:c∈C}.

**C:** all remaining t∉C. Then C_t=C+<t>, dimension n/2+1, dual and hull both C∩t⊥ of dimension n/2−1. It is not self-dual.

Proof: row0 of B_t equals t. Therefore C_t is spanned by t and F_i=b_i+t_i1, where b_i is row i of B. All belong to C+<t>. In case A, rank B_t≥n/2 because B_t+B_tᵀ=J+I still; hence equality C_t=C.

If t∉K, there is a left-null vector a of B with a·t=1. Therefore Σ a_i F_i=1, implying F_i span C, and C_t=C+<t>. Note carefully that the condition is NOT t∉C: a left-null vector tests column space, not row space.

If t∈K, write t=Bv. Then F_i=b_i+(b_i·v)1, so their span is the image of the linear map L(c)=c+(c·v)1 on C. Since 1ᵀB=1ᵀ, π(v)=π(t). When π(t)=0, L is invertible (L²=I). Thus C_t=C+<t> unless t=0, already in A. When π(t)=1, its kernel is <1> and its image C∩v⊥. For c∈C, Bc=0 by self-duality and Jc=0 by even weight; hence Bᵀc=c from B+Bᵀ=J+I. Thus c·v=c·Bv=c·t, so the image is C∩t⊥. Adding odd t outside C gives the direct sum shown in B. Its hull is precisely C∩t⊥ because t is odd and orthogonal to that hyperplane. Its dual is contained in (C∩t⊥)⊥=C+<t>, and orthogonality to t gives the stated c+(c·t)t. In case C, self-duality of C gives (C+<t>)⊥=C∩t⊥⊂C_t, which is also the hull. QED.

## Counts and consequence for the 72 gate

Exactly 2^(n/2−1) normalized switch representatives t lie in C: the coordinate t_0 is a nonzero linear functional on C because 1∈C. Exactly 2^(n/2−1) representatives lie in the odd-weight part of K (all K have t_0=0; parity nonzero since Bᵀ1=1). The other 2^(n−1)−2^(n/2) have rank n/2+1. Therefore only fraction 2^(−n/2) of the labeled switching choices preserve Type II, and these do not produce a new code at all.

At order72, the correct gate is the *normalized* skew-Hadamard gauge, not every sign switching. Only switching parameters in C remain Type II; all their codes coincide literally. So testing one normalized representative per labeled switching orbit is sufficient when searching for a Type II [72,36,16] code by this route. Every even-row gauge has code containing the normalized code, so even switches cannot improve minimum distance. The exceptional odd-columnspace switches need not contain it and we make no universal minimum-distance monotonicity claim for them; they already fail Type II. This reduction does not establish whether a normalized code of distance16 exists, or whether every potential extremal code arises from skew Hadamards.

## Exact replay

For n8 and n16 use normalized recursively doubled skew-Hadamards from W2=[[1,1],[-1,1]]. Enumerate all 2^(n−1) switches with t0=0. Exact bit-XOR row rank, membership of t in C,K, containment of C in C_t, and hull rank r−rank(G), where G is the Gram matrix of a spanning row set, yield:
* n=8: A=8, B=8, C=112.
* n=16: A=128, B=128, C=32512.
3 scalar tests per switch, 98,688 checks. The independent auditor also derived the exceptional branch and dual. The test of C containment is deliberately FALSE in case B; confusing row and column space would erase precisely that entire branch.

This is a correction and useful simplification of the archive's [72,36,16] gate, not an existence claim.

Three archived lenses: [RM duality square](https://github.com/eliottcassidy2000/math/commit/7e850bec3b54b3612a8d6f46c988fac96d01d412), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), and [two-sided rank geometry](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The pair-glue theorem in [reviewed previous transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/da3fe8cf896d433e21e7ed445d4657cb9fba2db5) is the forward iteration; this theorem isolates the exact changing gauge before doubling.

Transfer receipt pass2178 index1914/raw1915, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/f302e1cc7da5a24c3fd15be91c54f28f0789c207. Atlas deferred.
