# Appendix A source-reading and independent verification-input integrity audit

Actual [Appendix A, 230 lines](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/verification.tex) read to final trust paragraph. The pinned [input hash manifest](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/original.sha256), [script](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/verify.sh), [run log](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/verification.log), [integrity log](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/integrity.log), and exact relevant code excerpts were retrieved.

## Dependency and acceptance register

The script first compiles solver.rs with checked overflow; runs sixfold, pre, score generating book, then lady, compiles bandtest, runs it, then unit and ribbon and finally prints OK. The source's acceptance condition is every command successful, assertions enabled, input hashes correct, final OK and exit zero. Not accepted: intermediate progress counts, timeout, generated book digest alone, True/None SAT response (only False certifies exclusion). Lady is a mathematical dependency even though it does not pass a data file to bandtest; it justifies admitted. Realized representatives must survive simultaneous coordinate reindexing, joins and forks, including the named want Rays; a surviving record need not itself be physically realizable. From wheels onward the proof uses no further computational exclusions.

Actual [schedule.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/schedule.rs) has an assertion **after** the final report that no live type-P Voice remains. Actual [bandtest.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/bandtest.rs) then calls knots on the solve result. Actual logic.py requires Python assertions and the four-byte literal type. The recorded Dec9 log contains all named stages, final band [15,0,68,113] and 16,026 squares, both later programs, final OK, exit=0, 20m40.400s. This is the author's recorded successful run, not one executed here. The recorded book digest agrees with the appendix, not independently regenerated.

## Independent byte verification

All 30 source inputs were retrieved as base64 at the pinned commit, decoded to exact original bytes and hashed independently by a software SHA-256 implementation (validated on empty string and abc known-answer vectors). Each digest matches original.sha256, totaling 214,438 bytes. This is a real integrity check, separate from SAT certificate replay.

|input|bytes|verified SHA-256|
|---|---:|---|
|air.rs|10089|8102790f9daf6771a2750159b7eca9f5ee419b3ef4317a2428305a4c5a469a2e|
|band.rs|11636|b1845d4987da8aafc3ef10508587d86d1c0c4d13b74b55d79b0945d7200cb18f|
|bandtest.rs|391|f2f2c33bc7e90fecba547515e36e301d9e2e7449b9ebc2a66b48774517752e9c|
|base.rs|4056|24aeeb8a6f47cb38de61558f29cf6b29631ce49f8017219f5d2a4f945c44f572|
|chordal.rs|8043|6b903b34de1016ce646d3009d9bd875370c420fa320ee5f735ef9abdd98eb5b3|
|fan.py|14351|5e9fd394ddb1c3efc62446a66a38c732cd620e19f33cc8abbdb36a5fbeab41a4|
|harpnotes.rs|11083|e69a6cfaf056763f4960d903fa4a1a4497543a035373edd60249d2a136f8b78e|
|knots.rs|3505|58800689ec259466b0ba0c7cf921f12068449eb1277ade6f42988c08f7b83573|
|lady.py|2535|12701c47270370ebde622ec62aa53edf291ff0a74a254b892186b8ef3bc3340d|
|logic.py|3385|0f009a43047bce96ff978a08db933650f514ca10bed19861154e1f56ec6ee662|
|parts.py|5724|a73567fc7c283d617dafd41bd549e8b05180ebb69a1369477ddd40960b66bcec|
|polish.py|4775|6495146e1d29ac65e9b2fe6a5b084c73fbed27abcf755b3685f4a93057b6ae86|
|pre.py|7870|8cc5938cee223692e6a85214542e676efb43a007c20ccabb0f4ba2346a2cab02|
|regal.py|4453|ebc4a145a4d29ef065ad1d67fd090ddf8037f5906bcef888f2ef19075f201297|
|rhythm.rs|6173|236cfcb755e60771a1158d8d12200a69e333e6ad85aa95210117207630a6b995|
|ribbon.py|6840|bdadf37d1c0c05140556de35a8d621748500ebb6fc8c3b191a85ec181bcd7a46|
|schedule.rs|4150|367723f4417189ec9aa8b3a48d9f86069e12fe286f8316dfb1836a17b5303854|
|scope.rs|10293|46972ecc047673db6deb5551e4e0919dfc156a61cb4a8a8674ecb90df83f4e99|
|score.py|1165|4246c02a67245994521b48a6985d64f99d66f05070b142fa4100c85035f29587|
|scoredata.rs|8414|c7dd080918c9ac2a09e2e6d2c56d11d9a55c78c5af2e1166588b7563c639d675|
|shapes.rs|7671|4f4047b8ab5018d7c1f7a5dcde6712559c95e8626cebf7b80bcd34b0d6ea18bc|
|sheets.rs|10231|a7f18ca4849b7501cd4105154be4d01195179f67683d2c473b4f9bc4ab9c111e|
|sixfold.py|18215|55d6f3b49bd94a4ad5b68c9c0de47bffb7f2a8aa39d3a6e8999961d3a56d1deb|
|solver.rs|20176|06ed4024f43d3b1ade23c92090cd7717ca523ca8e5e7b7519383a94e3994257a|
|spines|2363|3b37a45779869483ea0995b42babac91541dd3e2e1318c1f3fb650304dc5ae33|
|squares.py|3714|c4fc2ace5c478adc252b9149ce0e33d4d86b1982bf223f6f7d550daf41ed075a|
|sweep.rs|12798|66c2048f50b38669117a5473387c83d8764259b9039a588e47601d82e796e705|
|unit.py|279|2d8670b7d053570de5365c08913b7c24264133967659e155dd93b2814a006994|
|verify.sh|274|be2d41005a1c25139ac0a279861e7479aa88d7b7875c7278fa474780daa60d5f|
|worlds.rs|9786|98ba50cdfbab619065ea33c0bbe79aea973adb9103e40f12b23ec0373209c32d|

## New exact information lower bound for marked votes

The actual [sweep.rs Track::press](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/sweep.rs) creates one byte saw[e] for each designated arc. It accumulates a six-slot set by OR across batches, retains precisely arcs with value 63. Echo likewise uses atomic fetch_or and tests required individual slot bits.

For arbitrary incoming batches, six bits per named arc are not just convenient but **information-theoretically minimal** for the abstract exact per-arc retention predicate. Let r slots, E named arcs. After a prefix, the state of arc e is its seen subset S_e⊂[r]. For distinct banks S,T, choose an arc e with differing subsets; say some k belongs to S_e but not T_e (swap names if needed). Feed the same future batch containing exactly the complement of S_e at e, and no votes elsewhere. In bank S that arc is now full, in T it still lacks k. Thus these two prefixes cannot have identical summary state in any deterministic exact algorithm under arbitrary batches. There are 2^(rE) reachable support banks (each is realized by one batch), so exactly rE bits are necessary; the OR-bank attains this. The same argument works for a mergeable summary by using the complement bank as the common future context.

If only the predicate ANY arc complete were needed and execution could absorb once true, the optimal number of states would instead be (2^r−1)^E+1: before acceptance every subset is proper, and any two distinct incomplete banks are separated by the same complement continuation; all accepted states merge. Actual Track::press returns the complete per-arc retention vector, so is in the stronger rE-bit regime. Ordinary total counts or parity cannot substitute when votes repeat. This is a sharp abstract support-state lower bound, not a claim that every arbitrary vote prefix is geometrically reachable in the HN program or that a restricted physical language admits no further compression.

## Scope

All 44 numbered sections and Appendix A have been read and documented. Inputs are independently byte-verified, and code-level acceptance/vote checks were inspected. No independent run of the 20–41-minute full SAT/table program was executed. Reading, verifying input integrity, and reproducing its actual successful execution remain three distinct activities. The complete proof is not independently certified by this note.
