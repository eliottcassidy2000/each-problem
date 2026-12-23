# Uniform contexts and the first failed insertion state

**Source:** [Math session S176](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S176.md). **Status:** scoped proved identities and explicit witnesses; prime and sevenfold construction remain open.

The complete ordered path-cover profile is a congruence under uniform substitutions, and the source shows it characterizes uniform one-hole responses. The scalar Hamilton count does not: two modules with 15 paths give 123 and 135 after the same wrapping. Even every one-insertion response is not generally a continuation state for nonuniform insertion: a common two-attachment continuation gives 13 versus 11.

**Transfer test.** Treat continuation states as rooted equivalence classes: equal states must agree on every allowed next transition, not just the final number. Retain successor labels and directed endpoint usage (including orphan paths) in the comparison. If an alleged state passes the first response but separates after a second, promote that two-step witness to a regression test rather than increasing the numerical resolution of the original response.

The deduplicated strong-core version of the S175 counting barrier removes the factor d. For a library of K cores of order at most d that covers a fixed positive share of the primes up to X, the same comparison gives log K + d log log X ≥ log X − log log X + O(1). This counts actual prime values, not address or signed-path multiplicities. Keep the [abstract interface](https://github.com/eliottcassidy2000/abstract-structures) and the [translation](https://github.com/eliottcassidy2000/translations) separate from the count target.
