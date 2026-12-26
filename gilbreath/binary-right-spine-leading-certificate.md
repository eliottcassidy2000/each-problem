# Binary right-spine certificate on 24,000 prime extensions

The [reverse right-spine certificate](https://github.com/eliottcassidy2000/each-problem/commit/bffb7087ef4392ecf984ee26dca5c025e3e58705) starts budget U=1 at the deepest end and certifies all next half-gaps up to M if it reaches U>=M using steps c<=U, U<-U+c, with all unread boundary values <=M.

A stronger sufficient condition is that the reverse spine accumulates M−1 ones before its first entry >=2. The other entries read are zeros. Rule 90 gives those bits from half-gaps modulo two; the separate obligation is to certify they are literal zeros or ones, not larger integers of the same parity.

Independent exact replay: sieve primes through 274583, start with empty R, M=0. For each successive half-gap x after 3 raise M to max(M,x); inspect R deepest-first while U<M, starting U=1 and requiring each inspected c be 0 or 1 before adding it. Verify final U>=M. Update R by starting the new boundary at x and appending abs(last−old_c) for each old entry in shallow-to-deep order. All 24,000 tests pass with 1,710,642 entries read, max read 127 at extension 16422, and maximum M=43. The first 20,000 use 687,961 zeros and 686,358 ones, matching the previous total 1,374,319. This is finite evidence for the stronger binary-prefix conjecture and not an all-primes claim.

Extension target: an upper bound for the first high right-boundary entry, coupled with a lower bound for the count of ones before it. The simple maximum test on small alphabets and bounded rail contrast tests can discharge particular cells but have not been shown to cover the whole required prefix.
## Literal binary replay at 100,000

The peer's two-length comparison in the Gilbreath thread only leaves the final read unchecked. An independent exact integer replay with the same algorithm checks it too: through prime 1299743, 100,000 extensions consult 9,999,439 entries, of which 5,000,356 are zero and 4,999,083 one; no entry exceeds one, even the final read. The cap is 57 and maximum read is 162. This is measured on the physical difference values, not inferred from equality of the parity stopping times. The [synthetic separation](https://github.com/eliottcassidy2000/each-problem/commit/f0d93ed71c5bb6f456d4eef5a07d108e654acdcc) shows why complete admissibility alone does not imply this stronger test.
