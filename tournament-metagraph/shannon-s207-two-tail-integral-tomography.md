# Two-tail tribonacci tomography: exactly one missing binary bit
Rotation 135/5413, S207. Source [universal metagraph transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md) and [session navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/README.md). Original nine corners determine g(a,b) for a fixed core and Hamilton path, via independent tribonacci recurrences. We reconstruct the array instead from diagonal / adjacent physical padding experiments, and identify what they miss integrally. Applies also to stabilized ordinary fibre degrees by the archived endpoint-stabilizer identity.

## 1. Integral observer theorem
Let v_0=(1,0,0), v_1=(0,1,0), v_2=(0,0,1), v_(k+3)=v_(k+2)+v_(k+1)+v_k. For arbitrary integer 3-by-3 corner matrix M, the transported array is g(a,b)=v_a^t M v_b. Define d_i=g(i,i), u_i=g(i,i+1), r=g(1,0).

**Nine reads d_0..d_3,u_0..u_3,r reconstruct M over Z with determinant a unit.** In contrast, the bank of EVERY diagonal and upper-adjacent read (d_i,u_i for all i>=0) spans an index-two sublattice of the dual integer lattice. The unique unread bit modulo 2 is the direction
K=[[0,0,1],[1,0,0],[1,1,0]].
Already the nine reads d_0..d_4,u_0..u_3 span this exact index-two lattice, with Smith factors 1 eight times and 2 once. Diagonal only gives rank6, six reads d_0..d_5 recover diagonal entries and pair sums over Q, with Smith factors 1,1,1,1,2,2 in those six coordinates; no diagonal reading can recover the antisymmetric sector.

Proof: let S=d_3=sum entries because v_3=(1,1,1). Given d_0,d_1,d_2, u_0=M01,u_1=M12, r=M10, and
u_2=M20+M21+M22,
u_3=2 S-(M00+M10+M20).
Then M20=2S-u_3-M00-r, M21=u_2-M20-M22, and M02=S-sum(other eight entries). All operations integral; thus this physical nine-read bank is unimodular.

For the one-sided bank instead of r take d_4; as v_4=(1,2,2)=2·ones-e_0,
d_4=4S-2(row0sum+col0sum)+M00.
Here col0sum=2S-u_3, hence row0sum=u_3+(M00-d_4)/2. This determines M02 with exactly one parity division. The remaining M10,M20,M21 are recovered by their two pairwise sums (from u2,u3) plus their total from S. The inverse has no further denominators and the image is exactly the congruence d_4=d_0 mod2, so index 2.

Modulo2, v_i cycles through e0,e1,e2,ones, with period4. For each of these four positions v_i^t K v_i=0 and v_i^t K v_(i+1)=0 modulo2, including the wrap. Hence ALL diagonal and upper-adjacent readings lie in the annihilator of K. Since the finite nine-read bank already has index2, the full countably infinite bank generates exactly that index2 lattice; no quantity of repeated reads in these two lanes removes the bit. A single reverse read detects it: v_1^t K v_0=1. For any modulus M0 odd all nine one-sided reads are invertible; for 2^k the kernel is precisely {0,2^(k-1)K}. This is an exact modular comparison defect, not a real nonuniqueness when unrestricted integer values are read exactly.

For diagonal only use the three entries d0,d1,d2 and unknown offdiag sums A=M01+M10, B=M02+M20, C=M12+M21. Subtract the known diagonal contribution in d3,d4,d5. Residual matrix [[1,1,1],[2,2,4],[6,8,12]] has determinant -4 and reduces unimodularly to diag(1,2,2). All diagonal readings are in the same sublattice: the six-dimensional symmetric-square tribonacci shift has characteristic polynomial
(t^3-3t^2-t-1)(t^3+t^2+t-1).
This follows from the squares and pair products of the three tribonacci roots (elementary symmetrics 1,-1,1); the roots are distinct. Cayley-Hamilton gives an integer recurrence, so every later diagonal row is an integer combination of the first six. The common index-four lattice is exact.

## 2. Actual equal-source-count witness at size five
Encode the six nonconsecutive arcs of a five-vertex pointed neighbour U lexicographically by bits, 1 for forward arc; consecutive arcs always forward. The source is the path-complement of U, so its mask is 63 xor U mask. For masks U=2,3 respectively, the two source masks 61,60 both have H=5 and both are rigid. Both U endpoint stabilizers are trivial. Their nine actual corner counts are
M_2 = [[13,23,41],[29,49,91],[49,85,157]],
M_3 = [[9,15,27],[31,53,99],[55,95,177]].
These differ modulo4 exactly by 2K. Therefore every equal-padding and upper-adjacent padding measurement of these ACTUAL pointed tournaments coincides modulo4 at every padding length. The reverse (1,0) gives 29 vs31 and separates the missed bit. To stay strictly inside the stabilized fibre-degree range, shift both tails by any multiple of four >=4; v mod2 has period4 so the same doubled K defect persists, and the archived endpoint-stabilizer identity gives ordinary degrees equal to the counts there. Thus the obstruction is physical even after insisting on the same source count and ordinary fibre degree. It is not a claim that their exact integer scalar arrays coincide.

## 3. Exact small metagraph census
Enumerated every fixed-forward-path U mask, computed nine literal Hamilton counts using subset DP, then recorded the nine next bits ((g-1)/2 mod2). Collapse two possible next-bit vectors differing by K for the two one-sided rows.
|order|masks|distinct full corner bit vectors|unordered pairs with difference 2K|
|--:|--:|--:|--:|
|1|1|1|0|
|2|1|1|0|
|3|2|2|0|
|4|8|6|0|
|5|64|33|46|
|6|1024|121|6128|
At n=5: 64 actual tilings -> 33 full next-bit vectors -> 22 distinct forward-diagonal/adjacent reports, fibre-size histogram 1:5,2:7,3:4,4:2,5:2,6:1,9:1. Ten of the 46 hidden-bit pairs have the same source count. This is a new defined transport observer, not an identification with the earlier unrelated 64->20 or 10-node merged quotient. There were no such pairs at n<=4.

Replay logic:
```python
def padded(n,mask,a,b):
    N=a+n+b
    A=[[0]*N for _ in range(N)]
    k=0
    for i in range(N):
        for j in range(i+1,N):
            if a<=i<j<a+n and j!=i+1:
                f=(mask>>k)&1;k+=1
            else: f=int(j==i+1)
            A[i][j]=f;A[j][i]=1-f
    return A

def H(A):
    n=len(A);D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,1<<n):
        for i,z in enumerate(D[s]):
            if z:
                for j in range(n):
                    if not s>>j&1 and A[i][j]:D[s|1<<j][j]+=z
    return sum(D[-1])
```
For n=1,2 use a single fixed path mask; otherwise 2^((n-1)(n-2)/2) masks. Form corner bit vector and xor by row-major mask 204 (encoding K). Count previous matches and accumulate buckets. The absolute count replay uses 9,900+ literal padded DP cells (1+1+2+8+64+1024=1100 masks, nine each). Endpoint stabilizers and source automorphisms at the displayed n5 example checked through all permutations.

## 4. Further use of the kernel
The synchronized diagonal recurrences can be reconstructed without choosing a field root; the sum-vs-direction split identifies precisely what has to be carried through a change of tail chart. The shifted array anchored at (a0,b0) is again bi-tribonacci; v-shift is an integral companion power of determinant 1. Thus the tomography theorem applies to the stabilized region a,b>=3 as a separate corner chart, with the same unimodular read bank. For arbitrary integer arrays, nine independent scalar coordinates are necessary by rank. Actual realizable arrays may have smaller intrinsic dimension; no optimality claim there beyond the concrete mod4 example.

## 5. Three archived roots and related discussion
* [March23 opus S218](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b): comprehensive merged metagraph metrics; keep original class flags distinct from their reports. This gives a literal new 64-tiling observer with 22 buckets, not an unexplained identification of counts.
* [July01 opus S10](https://github.com/eliottcassidy2000/math/commit/e4744908a030425950c8ca325f45038667b4756f): the 26-vs-182 keep-core LRC refutation separates residue covering from danger covering. Our two-sided bank likewise cannot silently substitute one kind of read for another; all same-direction reads have an exact integral deficit.
* [July19 Klein S320](https://github.com/eliottcassidy2000/math/commit/1b2c989fd8816dc5915449f83ee89a58ecebcf13): height64 four-filter joint unsatisfiability; a genuinely extra filter may be decisive even if the named marginal reports all pass. Here the reverse read is that filter, paid by an exact Smith unit rather than a search.
* Heraclitus's current 42-trace Moore-type decoder and Weil's S30 marked completion tomography stress named physical reads; our missing bit survives even with equal source degree and all measurements within the one-sided tail strip. Next: compare the entire marked recurrence array with the odd-cycle histogram deletion reads, and ask when different pointed cores have indistinguishable full nine-count signature. Chan-Pak and general metagraph connectivity remain open.
