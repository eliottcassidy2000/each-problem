# Chordal Ray support as an exact monotone counter compiler

Personal section 22 source reading: [Consistency tests on a single active edge](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/chordal.tex) and [complete chordal.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/chordal.rs). The source's `tie` preserves the marked designated pair even beyond its storage threshold, and `packet` uses distinct columns for participation, wants, twice and each allowed query. The following establishes a scheduling result for its fixed-dictionary arc-consistency subsystem, not an independent SAT replay or a new geometric implication.

## Actual support variables

For fixed Stage, Ray indices, Links, Ports, Voice tables and marked goals, place a Boolean variable on every allowed Link-row occurrence (layer,column,x) and every initially allowed Stage comparison H(x,y,k). For each fixed layer/column/warrant (x,y,k) with nonzero coded gap and affirmative queries, make one witness occurrence with three premises: the two row occurrence bits and the comparison bit. If x=y the row occurrence premise need only be listed once, while the warrant itself is still distinct; the source allows different angles of one Ray.

Each row occurrence has a finite list of mandatory witness groups:
* For each of the other eleven gap buckets, all witnesses starting at x and landing at the required bucket with the source's end/EQ guard. Bucket 12 gives no credit.
* For each required mark, all witnesses whose partner hits it. Omit a group's obligation only when the source's own mark hit and non-doubled condition permits it, or the mark is not required. Goals shared by several marks use the actual want/twice union.
For each nonzero-gap comparison bit, one additional mandatory group per layer consists of its supporting column occurrences. Its reverse comparison is a single-premise obligation implementing meet. Zero-gap self comparisons are outside the warrant list and must not be pruned by an invented warrant requirement. Any fixed mask necessary in the source is incorporated before making the witnesses.

The rule is: keep each initially available bit only if every mandatory group has at least one witness whose premises all survive. This is an AND of ORs of conjunctions. It is monotone under deletion. It does not ask the witnesses for different goals to coexist as one simultaneous physical selection. Hence the greatest fixed point is the repeated local test closure, NOT the set of globally realizable geometry.

## Theorem (order-independent maximal surviving kernel)

For any such finite system, repeatedly delete any currently present bit with some empty live witness group. Every exhaustive order yields the same greatest fixed point below the initial bank.

Proof: any feasible subbank S cannot lose a member at any deletion because S itself provides a surviving witness to each of its members' mandatory groups. The current bank contains every feasible subbank by induction. Termination is finite, and when no deletion remains the resulting bank is itself feasible. Thus it is greatest and unique. This also explains why one pass's votes taken before row deletion can be stale but repeated exhaustive closure on a fixed dictionary cannot be changed by their ordering. Source tidy/press, new joins, reindexing and other geometric constraints are separate.

## Queue implementation and sharp propagation depth

Precompute, for each witness, its premise incidences and each mandatory group to which it contributes. Give every group a count of initially live witnesses and queue its owner when the count is zero. Delete a queued live owner, invalidate each of its still-live incident witnesses once, decrement their group's counters, and queue owners at new zeros. Initialize only witnesses whose premises are in the initial bank. Each bit is removed at most once and each witness invalidated at most once, so time and storage are linear in the explicit premise and witness-group incidence data plus the variables and groups. This does not assert the explicit incidence list is smaller than the source's bit matrix or that this implementation is faster in real wall time; the source's transposed bitsets may be advantageous.

The synchronous iteration count can be linear in the number of bits even when each has only one other-bit obligation: take bits x_1,...,x_m, with x_i requiring x_(i+1) for i<m, and x_m having an empty group. Successive rounds delete exactly one bit, and all m are deleted; the queue visits the chain once. This is an abstract allowed dependency-system example, not a claim that this chain occurs in a physical Choir with every source-specific guard.

Independent exact check: 5,000 deterministic seeded finite dependency banks of 1..18 bits, 0..3 mandatory groups per bit, 0..4 witnesses per group, 1..3 distinct premises per witness, arbitrary initially absent bits. Compare simultaneous rounds, arbitrary single-bit removal, and the counter queue. All final banks coincide (15,168 synchronous rounds including final checks, 26,819 queue deletions, 142,595 reverse-premise visits). The proof does not depend on sampling.

## Scope
This is a finite, named deletion-kernel principle. It separates necessary local witnesses, the stable closure of the tests, and global simultaneous realization. It is compatible with the source's use of mark-specific existential witnesses; it neither adds new geometric axioms nor certifies that a surviving table entry can occur. No full solver run claimed.
