# Three block sizes give full primitive receiver modulo every odd integer (S233)

Source [THM-5002](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5002-three-state-transfer-for-bridge-linked-transitive-blocks.md). Its exact physical three-state transfer for bridge-linked transitive blocks gives H as the first coordinate, starting (1,0,0). The family omits 11 globally. New result: even just block sizes 2,3,4 fill EVERY primitive three-vector modulo every odd q, hence every scalar residue (infinitely many strong witnesses of unbounded order). No scalar completeness claim; this is a strong exact example of congruence completeness without integer coverage.

## Unimodular rotations

In coordinates (A,t,d)=(A,B+C,B-C), an invertible change mod odd q, block m>=2 has matrix
M(a,b)=[[1,a,0],[a,b,1],[0,-1,0]], a=2^(m-1), b=2*3^(m-2).
Its determinant is 1. Let M2=M(2,2), M3=M(4,6), M4=M(8,18), all actual block transfers. In the group they generate, U=M3 M2^-1 and V=M4 M2^-1 are
U=[[1,0,-2],[2,1,0],[0,0,1]],
V=[[1,0,-6],[6,1,-4],[0,0,1]].
Then V U^-3=I+8 E23. Also M2^-1 E23 M2=-E32. Since 8 is a unit modulo odd q, powers give all transvections I+sE23 and I+sE32. These generate SL2(R) acting on (t,d), fixing A, where R=Z/qZ: locally Gaussian elimination over each prime power, and elementary parameters may be chosen by CRT independently in each factor. Explicitly one can add a multiple of d to t to make t a unit at every prime, then eliminate d, and diagonal units are products of elementary matrices. Thus this subgroup acts transitively on primitive lower pairs.

## Orbit proof

A primitive vector means gcd(A,t,d,q)=1. All matrices preserve primitivity. Starting (1,0,0), apply U to get (1,2,0), with primitive lower pair. Suppose a desired target has primitive lower pair with first coordinate A*. While first coordinate is 1, use the lower SL2 to choose d=(1-A*)/2 and t such that both pairs (t,d) and (t+2,d) are primitive. At each prime dividing q with d=0 mod p, avoid t=0,-2 mod p; because p odd there is at least one choice. At other primes no restriction. CRT supplies t. Now U sends (1,t,d) to (A*,t+2,d). Use lower SL2 to obtain the desired lower pair. This reaches every primitive vector with primitive lower pair.

For a general primitive desired vector, choose s mod q such that U^s makes its lower pair primitive. At each prime where lower pair vanishes, A is a unit; choose s=1 mod p, so t becomes 2A mod p. Else choose s=0 mod p. The exact power U^s has A'=A-2sd, t'=t+2sA-2s(s-1)d; hence the primewise claim holds. Use CRT to choose s, reach U^s target as above, then invert U^s. QED.

Every group word modulo q can be replaced by a POSITIVE block word because each generator has finite order in the finite group. Appending arbitrary repetitions of a positive order word preserves the final state. All sufficiently long compositions are multiblock and strong by THM-5002; this certifies actual tournaments, not formal matrix states. The entire receiver has cardinality q³ product_{p|q}(1-p^-3), and contains (A,1,0) for every A mod q. The parity issue is separate; we have not proved the full 2-power receiver.

Exact BFS in the transformed coordinates with M2,M3,M4 only for q=3,5,7,9,11,13,15,17,19,21,25,27,35,45,49,63: all 549,906 reached states, exactly primitive counts. Examples q9:702, q45:87048, q63:240084. All inverse and central-transvection identities exact integer arithmetic. The source's globally absent 11 in this very family shows why a CRT gate, even at full receiver level, does not price absolute height.

Historical roots: S233 three-state parity packing, S226 integral graft inverse, S228 alpha receiver. Cauchy's all-odd-prime affine receiver and Hadamard's mixed-modulus programming are complementary constructions; here the proof realizes a full odd-modulus orbit using exactly three physical block sizes, rather than a large dynamic bank. No external novelty claim.
