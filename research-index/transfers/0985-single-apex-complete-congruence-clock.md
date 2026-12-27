# Archive pass 985 — every admissible residue on a single-feedback tournament

Source: [Kind-Pasteur March 21 S19j](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f), pinned manifest raw 722/index 721. The finite mod-5 gap is correctly observed, but the source omitted alpha_1=7 at order five. Direct subset DP on all 1024 labeled five-vertex tournaments gives H=1,3,5,9,11,13,15, with multiplicities 120,120,240,240,120,120,64 respectively. Thus modulo 5 the missing residue really is 2; modulo 7 the missing residue is 0. At order 6 the mod-5 gap disappears (H=17,27,37); the mod-7 gap persists. No Petersen graph action is needed.

## All moduli, all sufficiently large orders, with one feedback vertex

Let N=2^s m, m odd, s>=0. Choose t a positive multiple of ord_m(2) with t>=s+1 (ord_1=1), and b>=s+1. Then **for every n>=1+N(t+b), every odd residue modulo 2N is attained by a strongly connected n-vertex tournament whose deletion of a named apex is transitive.** More strongly the possible single odd-cycle coefficient alpha_1 covers all residues modulo N, while all coefficients alpha_j for j>=2 vanish.

Construct the transitive shore 1,...,r and apex v. A binary word w records v->i by 1 and i->v by 0. Every directed cycle uses v. An odd cycle chooses its first and last shore vertices i<j with w_i=1,w_j=0, and an even number of intermediate vertices. Hence
alpha_1(w)=sum_{i<j,w_i=1,w_j=0} W(j-i), W(1)=1, W(d)=2^(d-2) for d>=2.
This also proves the transfer recursion: R is the binary integer formed by the processed prefix, last its final bit, initially both zero. Append bit z. If z=0 add (R+last)/2 to alpha_1; then R<-2R+z and last<-z. The added quantity is integral. The rotation-free cycle count and the ordinary OCF give H=1+2 alpha_1, with no higher packings.

For a block B=1^t0^b the internal coefficient equals
A=2^(t+b-1)-2^(t-1)-2^(b-1)+1.
Indeed the first zero contributes 2^(t-1), and subsequent zeros contribute (2^t-1)2^(j-2) for zero index j=2,...,b.
Modulo 2^s, A=1, and modulo m, A=1/2 (since 2^t=1 mod m), so gcd(A,N)=1. All cross-block contributions vanish mod N:
* At an end of a block, R is divisible by m because the block's binary integer 2^b(2^t-1) is, and the transition updates R by 2^(t+b)R+that integer. It is divisible by 2^(s+1) because of the trailing b zeros and last=0. Thus at the beginning of the next block the older contribution to R is a multiple of 2N, so each new zero's extra contribution after division by 2 vanishes mod N.
* Appending any number of zeros after the last block adds only R/2 and its doublings, again multiples of N.

Consequently alpha_1(B^k 0^p)=kA mod N for all k>=1,p>=0. Take k in 1,...,N for the desired residue, and p=n-1-k(t+b)>=0. First bit 1 and last bit 0 make the tournament strong: the increasing shore path joins those two vertices, and the apex closes it. This supplies a directed Hamiltonian cycle, hence strong connectivity. No ord_m theory beyond elementary finite multiplicative order is required.

This resolves all fixed congruence obstructions in the admissible parity classes without needing multiple independent odd cycles or a large strongly connected core of any prescribed kind. For an arbitrary modulus M, use N=M/gcd(M,2), then project H mod M. All residues are possible for odd M and precisely odd residues for even M. The construction handles all admissible classes simultaneously at one exact order, not simply a union of orders. The bound is explicit, not claimed optimal. Further, at any integer evaluation x=q, the same construction realizes every residue of I(Omega,q)=1+q alpha_1 consistent with gcd(q,M).

## Exact independent controls
[{"n":3,"hist":{"1":6,"3":2}},{"n":4,"hist":{"1":24,"3":16,"5":24}},{"n":5,"hist":{"1":120,"3":120,"5":240,"9":240,"11":120,"13":120,"15":64}},{"n":6,"hist":{"1":720,"3":960,"5":2160,"9":2960,"11":1440,"13":1440,"15":2208,"17":1440,"19":1440,"23":2880,"25":1440,"27":480,"29":2880,"31":1440,"33":2640,"37":3600,"41":720,"43":1440,"45":480}}]

510 words of shore length 1..8 were compared against independent Hamilton-path subset DP; 13,968 modular block/padding checks cover every N=1..96, each k=1..N and p=0,1,2. Reproduction pseudocode:

    for N in 1..96:
        factor N=2^s*m
        t=ord_m(2)*ceil((s+1)/ord_m(2)); b=s+1
        A=2^(t+b-1)-2^(t-1)-2^(b-1)+1
        for k in 1..N:
            for p in 0..2:
                R=last=a=0
                for z in (1^t 0^b)^k 0^p:
                    if z==0: a+=(R+last)//2
                    R=2*R+z; last=z
                assert (a-k*A)%N==0
        assert len({k*A%N:k in 1..N})==N

The direct DP initializes D[{i},i]=1 for every vertex; extends D[S,i] along each available edge i->j to D[S union {j},j]; H is the sum of D[V,i]. First small-order census used this count without OCF assumptions.

## Cross-index and boundary
* [Archived mod-7 alpha and Hamilton cycle census](https://github.com/eliottcassidy2000/math/blob/e2b288039d8708c8d64a81aa517b8bdfe4bceadc/05-knowledge/results/alpha_mod7_constraint.out): restores missing alpha_1=7 and isolates the order-six packing boundary.
* [Modular tournament status correction](https://github.com/eliottcassidy2000/math/blob/e2b288039d8708c8d64a81aa517b8bdfe4bceadc/07-reflections/the-modular-tournament.md): the alleged PSL(2,Z) action was not constructed; this is a literal cyclic additive congruence clock instead.
* [THM-4940 all-base packing](https://github.com/eliottcassidy2000/math/blob/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md): exact-value gaps 7 and 21 are different from residue gaps. The single-apex family covers residue classes but does not have to realize the small scalar itself.
* [Gauss's named divisor-shell owner census](https://github.com/eliottcassidy2000/each-problem/commit/b85ad4854b56780816e07f4ebd36f63dde0848fb) similarly retains the specific arithmetic carrier; the proof here separates the odd period from the 2-adic end buffer before combining. Hadamard's independently reported apex-slope bank at rational height 1000 suggests exact affine relations to test. Congruence completeness alone does NOT imply the equation e=c+d+acd/b can be met at an exact integer e in the slope stock.
* Search across abstract-structures, numerology, translations did not return matching CRT/Petersen/residue files on this query; no fictitious cross-index is supplied.

No exact-value Chan–Pak theorem, density assertion for actual integer Hamilton counts, homology claim, or absolute-shtuka conclusion follows.
