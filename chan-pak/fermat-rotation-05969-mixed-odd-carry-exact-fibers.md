# Exact carry-word fibers and optimal read length for mixed odd multipliers

Rotation 34 / base 1267. Source [ready restarts and rounding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ready_restarts_rounding_20261116/README.md), §4. Its one-step signed re-normalization at dyadic row depth k uses thresholds ±1/3 for tripling and gives the exact three lane cardinalities. Here the entire carry-word distribution is determined at every depth, even for a changing sequence of odd multipliers. This is an arithmetic information theorem, not a tournament construction.

Fix L=2^k, k>=1, and initial signed odd digit d_0 in {-L+1,-L+3,...,L-1}. Given odd c_i>=3, normalize after each multiplication:

    c_i d_(i-1) = 2L j_i + d_i,    -L<d_i<L.

The integer carry j_i belongs to {-(c_i-1)/2,...,(c_i-1)/2}. This is unique since each c_i d_(i-1) is odd and the walls are even.

**Theorem.** If C=product_(i=1)^t c_i, then
- the first t carries admit exactly min(C,L) distinct words as the initial digit varies;
- each of the C formally possible carry words occurs either floor(L/C) or ceil(L/C) times. The exact multiplicity is computed by the floor difference below;
- the carry history identifies the initial digit without ambiguity iff C>=L. In particular for fixed c the sharp read length is ceil(log_c L);
- the two output registers (carry word, final digit) are a lossless representation at all depths, since each step can be inverted given both. The final digit alone is also a permutation of the d_lattice, since c_i is a unit modulo 2L; but a visible carry prefix by itself can be many-to-one.

Proof. The aggregate carry q_i obeys q_0=0, q_i=c_i q_(i-1)+j_i, and iteration gives

    C d_0 = 2L q_t+d_t.

Since d_t is strictly inside the centered walls, q_t is the uniquely rounded integer floor(C d_0/(2L)+1/2). The aggregate integer encodes the carry word uniquely by balanced mixed radix: at the final position its residue modulo c_t chooses j_t from the specified interval of c_t consecutive integers; divide the difference by c_t and repeat. Moreover all formally possible words biject onto the C consecutive aggregate integers from -(C-1)/2 to (C-1)/2.

Write d_0=-L+1+2a with a=0,...,L-1. Put v=q_t+(C-1)/2. Then

    v=floor(C(a+1/2)/L).

Hence at index v in {0,...,C-1} the word multiplicity is exactly

    floor(L(v+1)/C+1/2)-floor(Lv/C+1/2).

To see this count the a satisfying v<=C(a+1/2)/L<v+1. A boundary tie would imply even L times an even integer equals odd C times an odd integer, impossible. The two floors count initial digits below the successive boundaries. Their difference is either floor(L/C) or ceil(L/C). If C<=L, every word occurs. If C>=L, every nonempty word occurs once, so exactly L words remain. The number of heavy fibers when L=qC+r is precisely r, since their total cardinality is L. This is an exact mechanical-word distribution along the ordered carry histories; it is not a uniform independence assumption.

## Examples and what the receiver does not see

For c=3,t=1, the above formula gives the archive's two outside lane counts (L-(-1)^k)/3 and center (L+2(-1)^k)/3. For L=64, three ternary carries give 27 histories with fibers 2 or3; four ternary carries give 64 distinct histories out of 81 possibilities and identify every signed digit. A variable sequence (3,5,7) has C=105 and identifies the same 64 digits in three carries; the carrier can read different radices but the total refinement is exactly the product. No smaller total radix suffices for an injective history.

This makes the scalar nearest-parent mechanism exact beyond the first correction: the hidden address has k binary bits and the mixed-radix carry history progressively resolves it. The physical restart windows 13/15 -> 41/43, however, only give certain actual local moves and share exact continuations on those rows. The source proves the next 125/127 fixed-profile window is obstructed (125 exists but 127 with the needed continuation does not). The arithmetic readout above cannot supply that missing tournament witness.

## Direct controls
For k=1,...,9 and multiplier schedules (3),(5),(3,3),(3,5),(5,7,3),(3,3,3,3),(7,3,5,9), enumerate every initial odd digit, track each carry and the centered remainder, compare the aggregate rounded value, distinct history count and every fiber size against the exact formula. All 27,841 checks passed.

Three archive lenses: the sterile-fork failures 11/29/35 distinguish missing physical growth ports from arithmetic descendants; the 13/41 restart windows have common fixed-root profiles but the next matched 125/127 pair does not; the two-switch quadratic cut formula needs both the centroid and the half-width whereas rounding chooses only an integer lane. [Gauss's S114 regular-parent phase generation](https://github.com/eliottcassidy2000/each-problem/commit/ff3a542f9ca56c5624ec7c8dfebd85e7fd7c952b) likewise distinguishes a common CRT coordinate from a lost twisted leg, in a different carrier.

Status: exact optimal finite arithmetic carry-history read, no assertion of a general physical radix decoder or Chan–Pak/Collatz proof.
