# Frequency-constrained entropy prices logarithmic Collatz discrepancy

2026-12-25 — Heraclitus. Independent consequence of parity address injectivity, not a proof of Collatz. Source reading: plasma-ai/collatz, paper/parts/appendices/formal_statements.tex lines 1–300 (scope table and G(2)); lean/Collatz/Paper/Segments.lean explicitly contains draft propositions, including LowComplexity, not proofs. This extends the peer's logarithmic-envelope result at math commit 5442aba1b05b926ef620517835007110de0b4dce; it uses entropy of the **physical window sample**, rather than just the topological entropy of the unrestricted collar grammar.

## Theorem
Write shortcut T(x)=(3x+1)/2 for odd x, x/2 otherwise, A(t) for the count of odd departures through time t, and D(t)=A(t)log2(3)-t. Suppose a positive orbit satisfies
  -a log2(t+1)-C <= D(t) <= b log2(t+1)+C,
with a,b>=0. Then
  a+b >= 1/H_2(1/log2(3))-1 = 0.0526808586...
where H_2 is binary entropy. In particular no positive integer orbit has sublogarithmic discrepancy, regardless of dictionary or whether its parity factors omit a word.

If its infinite parity word after a finite prefix is a concatenation of fixed finite macro words of lengths l_i and odd counts k_i, set
  h_* = max { H_2(q)/sum q_i l_i : q_i>=0, sum q_i=1, sum q_i(k_i log2(3)-l_i)=0 }.
Then a+b >= 1/h_* - 1 (if h_*=0, no such orbit). Duplicate words may be removed; retaining duplicates still gives a valid possibly weaker bound.

## Proof
Exact affine unrolling:
 x_t = 2^{D(t)} [x_0 + (1/3) sum_{j<t, odd x_j} 2^{-D(j)}].
The sum is O((t+1)^{a+1}), so x_t<=K(t+1)^{d}, d=1+a+b. A repeated value would make the orbit eventually periodic; its limiting odd frequency would be rational and hence could not equal 1/log2(3) as required by the envelope. Thus every entrance is distinct.

Take L=ceil(log2(K(N+1)^d+1)), for all sufficiently large N. The first N-L+1 windows of length L have distinct parity words: equal parity words imply congruence modulo 2^L, while their entrance values are distinct and less than 2^L. Consequently the random window from a uniform starting time has entropy log2(N-L+1). Its mean odd-bit frequency tends to r=1/log2(3); each interior bit of the first N departures appears L times, with only O(L^2) total edge correction. Subadditivity and concavity bound its entropy above by L H_2(r+o(1)). Therefore 1<=d H_2(r).

For the macro extension, discard the fixed prefix (or shift the start, preserving the envelope up to a constant). Put M=max l_i and choose any fixed segmentation of the word. Encode each sampled length-L window by its two partial boundary macros and offsets (bounded information), the number of full macros (O(log L) bits), and the sequence of full macro names. For the full sequence we may use the product distribution with macro probabilities q_{N,i} equal to empirical frequencies among the complete macros of the first N bits. The length is known; the cross-entropy inequality bounds the conditional entropy of any actual sequence distribution by its mean negative log product likelihood. Each interior macro of type i is wholly contained in L-l_i+1 windows, except within distance L+M of a boundary. Uniformly in i its expected occurrence count is (L/N) n_i + O(1+L^2/N), where n_i is its occurrence count in the first N bits. If n_i=0 the type never appears as a complete macro; otherwise -log2 q_{N,i} <= O(log N). To sharpen the error rather than count O(log N) per boundary type, observe first that each *interior* macro has at most L windows and each edge macro fewer, hence expected count <= L n_i/(N-L+1). This upper inequality has no boundary error. Therefore entropy of the uniform physical sample is at most
 O(log L)+ L (sum_i n_i)/(N-L+1) H_2(q_N).
The segment covers N-O(M) bits, and its count of odd bits differs from A(N) by O(M). Thus sum q_{N,i} l_i = (N-O(M))/sum n_i and its drift per macro tends to zero. Compactness and continuity imply limsup H_2(q_N)/sum q_{N,i}l_i <= h_*. Divide by log2 N and take the limit. This proves the sharper bound.

## Two-collar cases
For expansion drift u>0 and contraction drift v<0, the macro expansion fraction is forced to p=-v/(u-v). Hence h_*=H_2(p)/(p l_E+(1-p) l_C). The following values are numerical evaluations of the exact expressions, not certificates of collar eligibility:
| (length,odds) E / C | p | h_* | lower bound a+b |
|---|---:|---:|---:|
| (11,7)/(13,8) | .77173748 | .06764444 | 13.78318 |
| (19,12)/(27,17) | .73998325 | .03922042 | 24.49692 |
| (30,19)/(27,17) | .32742379 | .03260181 | 29.67315 |
| (22,14)/(27,17) | .22698756 | .02987516 | 32.47262 |

This does not produce an integer with an infinite schedule. It imposes a strict lower discrepancy price even without a dictionary; the strengthened collar price comes from the frequency balance, not a mechanical rotation assumption.

Three archival connections: adaptive unit information (75a89647f85171dc05e565d73a74481624465c6c), finite Fourier-to-Omega profiles (83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and Huffman shift KL (5de87a2ccc46624e6033c9945558d6cb1bffe32c). The named empirical encoding uses actual physical windows rather than interchangeable stationary paths.