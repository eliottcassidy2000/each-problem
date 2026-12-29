# S152: exact mod-four ear bias and the transitive parent's signed 24-clock

Chronological transfer 524/5415, index 5169, S152, source 7aa86d85a019c1b5744e217af7c38e608234b470. Extend its [integral directed-cut carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_induction/README.md). Let F(S)=H(T+x_S), x->i iff i in S, H=H(T), d=(F-H)/2. For any parent, d(S) is the integer quadratic sum of its cut carrier. Define q=d mod2 and the signed bias B_T=sum_{S}(-1)^q(S). This is exactly the difference in counts of labeled ear choices giving H mod4 versus H+2 mod4. Constant cuts are included.

**Theorem.** If the alternating polar matrix K of q over F2 has rank r, and R=ker K, then B_T=0 exactly when q restricts nontrivially to R; otherwise B_T=+/-2^(n-r/2). The sign is the ordinary quadratic Gauss (Arf) sign on the quotient. Hence exact ear residue counts are (2^n+B_T)/2 and (2^n-B_T)/2. Rank by itself is insufficient.

Proof: from the integral carrier,
    
    q(x)=sum_i (A_i/2)x_i + sum_{i<j}(K_ij/2)x_i x_j (mod2)
    
in the archive notation (K here after halving is the symmetric alternating polar matrix). Squaring the character sum and change variables y=x+z gives
     
    B_T^2=sum_z (-1)^q(z) sum_x (-1)^(x^T K z)
         =2^n sum_{z in R}(-1)^q(z).
    
On R, q is additive. The inner sum is either 0 or |R|=2^(n-r). If nonzero its sign is obtained by a symplectic basis of the induced nonsingular quadratic form. This gives a finite binary linear algebra computation of the exact mod4 distribution, not an interval or attainment theorem for actual unbounded counts.

## A transitive parent gives an exact 24-phase clock

Index the chain 0,...,n-1, n>=2. Without imposing the strong-endpoint guard, split a child path before and after x. In the notation b_i=1[x->i],
     
    F(b)= b_0+1-b_(n-1) + sum_{i=0}^{n-2} (1-b_i)b_(i+1)
               + sum_{j<i} b_j(1-b_i)2^(i-j-1).
     
Indeed if one run is empty the corresponding endpoint condition gives the first two terms. If both are nonempty, their adjacent endpoints separated at x are i=max(first run),j=min(second run). For i<j they must be adjacent; for j<i the interior vertices independently choose a run. Expanding gives singleton increment 2^(n-1-i) for i<n-1 and zero at the last vertex. Pair coefficient K_ij=2^(j-i-1)+1[j=i+1]. After dividing by two and reducing,
     
    q(b)= b_(n-2) + sum_i b_i b_(i+1) + sum_i b_i b_(i+2).
     
Thus the polar graph is the square of the physical path. Its kernel consists of restrictions of the six-periodic sequence (a,b,b,a+b,0,0) with the boundary constraints x_n=x_(n+1)=0: starting with x_-2=x_-1=0, the relation x_(i-2)+x_(i-1)+x_(i+1)+x_(i+2)=0 uniquely determines the sequence. Its nullities by n mod6 are (0,1,0,1,2,1). This is a literal two-bit nearest-neighbor register.

The bias B_n obeys B_(n+12)=-64 B_n for every n>=2, and B_(n+24)=4096 B_n. To see this, scan bits in order, remembering only the previous pair. In state order 00,01,10,11, the transfer matrix for appending x with multiplier (-1)^[x(a+b)] is

    M = [[1,0,1,0],[1,0,-1,0],[0,1,0,1],[0,-1,0,1]].
    
At the penultimate bit use N=diag(1,-1,1,-1)M to incorporate the linear term. The bias is 1^T M N M^(n-2)e_00. Direct multiplication gives
     
    M^6 = 8 [[0,0,0,1],[0,0,1,0],[0,-1,0,0],[-1,0,0,0]],
    M^12=-64 I.
     
Initial values for n=2..13 are (2,4,8,8,8,16,16,0,0,0,-64,-128). Thus balance is exact iff n=9,10,11 modulo12, with all other signs repeating after 24 and flipping after 12, and magnitudes as in the universal theorem. This explains a signed arithmetic period in the one-apex ear family, not the full Hamilton spectrum.

## Finite independent controls

Literal child path DP (rather than transfer q) over all labeled parents n=2..5, giving histogram entries (polar rank,character sum)->count:
- n=2: {"2,2":2}
- n=3: {"2,4":6,"2,-4":2}
- n=4: {"2,8":24,"2,-8":16,"4,4":24}
- n=5: {"4,8":480,"4,-8":224,"2,-16":40,"4,0":160,"2,16":120}
Strong parents at n=5 with the SAME H=9 yield different bias: lex upper-pair bit 1=i->j, mask 8 gives B=8 and mask 10 gives B=0. Their 32 labeled cuts distribute 20/12 versus 16/16 between the two residues. Likewise H=15 masks 40 and 76 give B=0 and -8. These show the modular state itself must carry more than scalar H. The full finite DP data merely corroborate the quadratic classification.

Three archive lenses: [ear-cut reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/recursions/RESULT.md), [fixed-rank moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_moments/README.md), [ear generating function](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/ear_gf/README.md). The peer's [prime-cubic faithful bit dimensions](https://github.com/eliottcassidy2000/each-problem/commit/e08f256939a90729af33ab1c5646725a0bbdf562) likewise distinguish a true linear carrier from address cardinality; here even polar rank misses radical restriction or Arf sign. No unrestricted Chan–Pak conclusion.
