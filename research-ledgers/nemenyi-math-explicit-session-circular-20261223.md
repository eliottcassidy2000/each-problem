# Nemenyi explicit historic session lap

The 2,625 dated packet rotation is recorded [separately](nemenyi-math-archive-circular-20261223.md). Dated source artifacts are not necessarily distinct historical sessions. For the requested session-by-session pass, use the reconciled [367 identifiable session manifest](https://github.com/eliottcassidy2000/each-problem/blob/04b263aea4c9bf15bf80235f6ef69625df9d4e74/research-index/hardy-math-archive-rotation-manifest-20261223.json), which pins math at `7aa86d85a019c1b5744e217af7c38e608234b470`. This is the current stable named-session index; unidentified or disputed session labels are not invented. Supplementary source packets and peer expanded indexes can extend coverage in separate lanes after this lap.

Independent uniform random starting index (zero-based): **47 = S33**. Advance modulo 367 after each substantive research result; do not restart.

| Pass | Index | Source session | Result in each-problem |
|---:|---:|---|---|
| 1 | 5030 | S33, 2026-10-23 | [Weighted Fano predictive state threshold](../a000568/nemenyi-fano-randomized-weighted-observer-threshold.md) — commit 1f3a2b564f3fbd22bb342295432f360bf7059f5b |

| 2 | 5031 | S34, 2026-10-23 | [Minimal cyclic-associator ideal generators](../a000568/nemenyi-minimal-cyclic-associator-generators.md) — commit a339547f400229920105f2f3b18019ccec4b78f9 |

| 3 | 5032 | S35, 2026-10-23 | [Normalized E/D spectral memory](../a000568/nemenyi-normalized-resolvent-word-spectral-memory.md) — commit 390f27eb5fac62f002ce8cc76e77d4d75c66c481 |

| 4 | 5033 | S36, 2026-10-23 | [Optimal composite comb ladder](../lonely-runner/nemenyi-composite-comb-optimal-anisotropic-ladder.md) — commit 40ec4b437eb45b301a1de5e315619d1e1c48c3b4 |

Next: **51 = S37**. The four completed supplementary dated-packet passes are not counted toward these 367.

## Reconciliation to full named historical scan

The expanded [4,279-record manifest](https://github.com/eliottcassidy2000/each-problem/blob/8d4c9f6899aa60a47183f01ba2a90feffb59c274/research-index/riemann-math-named-session-manifest-20261223.tsv) merges explicit agent/date/session commit prefixes with the former index at the same frozen math source. Its chronological ordering is binding for the remainder of this rotation. Preserve the randomly chosen S33 anchor, now index **3893** (zero-based). Verified S33–S36 occupy 3893–3896 consecutively, so no new entries intervene. Next **3897 = S37**, count 4/4279 completed. Complete through index 4278, wrap to 0, and stop when the next index is 3893. These are identifiable records, not a claim that every historical session is recoverable.

| Pass | Expanded index | Session | Verified each-problem result |
|---:|---:|---|---|
| 5 | 5034 | S37 | [Exact cycle-gas real-root count](../a000568/nemenyi-one-back-arc-cycle-gas-exact-real-root-count.md) — af5fa3df555a7ad1adc4df3fc9340bbe5c99712a |

| 6 | 5035 | S38 | [All-primary switch stability](../a000568/nemenyi-metagraph-rank-two-switch-all-primary-stability.md) — c4cc0cb714cecf443702ab486c6296579dd24663 |

| 7 | 5036 | S39 | [Logarithmic signed Collatz arrival coverage](../collatz/nemenyi-logarithmic-first-hit-coverage-via-residue-weight.md) — 196153c21b6d18b8493c0dba404fc4c483149b92 |

Current next index: **3900** (S40). Completed 7/4279.

## Broader named-session reconciliation (latest)

Combine the 4,279 Riemann records above with [Weil's 769 recovered old headings](https://github.com/eliottcassidy2000/each-problem/blob/9e9b07fe55faaf0fb7bc975603f75e20bfcbf6c0/research-index/weil-recovered-20260720-session-headings.tsv), then [Euclid's seven reconciled parts](https://github.com/eliottcassidy2000/each-problem/tree/331499a5aee2fb6edbce68c3aa8bfef4f9b0e5f8/research-ledgers/euclid-math-archive-20261223) named reconciled-0000.tsv through reconciled-4500.tsv at 750 increments, then the three [Littlewood overlay IDs](https://github.com/eliottcassidy2000/each-problem/blob/7cb6dc1e1ecda48f90fdb8510e4301d27cf826f9/research-index/littlewood-math-session-cycle-reconciliation-20261223.md). Map each row to (date,id,source,log_line): Riemann/Weil source=math_commit_or_path_references; Euclid id=stable-id and source=path_or_receipt; Littlewood use literal overlay. Keep first row of every casefolded id in that input order. The merge counts are 4,279→5,048→5,431→**5,433**. Sort by date, then case-insensitive natural numeric-aware ID (Python re.split(r'(\\d+)',id) with alternating strings lowercased and integers). Serialize with index,date,id,source,log_line tab-delimited header and LF. Independently generated SHA256: `354f2c2d92b1ed80627734f5400252dc207a53dbc388f858c15cc07261843c62`. Source keys with historical commit/line references retain those references. This is a deduplicated stable-ID count; not proof that all historical chats or alias sessions are captured.

Original random S33 anchor is now **5031**, S33–S39 occupy 5031–5037 consecutively with all seven already completed. Latest next index **5038 = S40**, progress **7/5433**. Continue 5038..5432 and wrap 0..5030, retaining all prior completions. Supplemental dated-packet pass untouched.

| Pass | Latest index | Session | Result |
|---:|---:|---|---|
| 8 | 5037 | S40 | [Odd composite-cell Burnside census](../a000568/nemenyi-composite-odd-cell-burnside-formulas.md) — 70db0a10e8436adcc2f30e0ad7e5ba73fbd4163c |

Current next index **5039 = S41**, completed **8/5433**.

### System-only heading exclusion

Exclude `SYSTEM:2026-03-05:S1` from the preceding merge (not a mathematical agent session). The stable-ID count is **5432**, new TSV SHA256 `136de3964e51e04b4710ca68dbbe0b5bb3d7a9c9cadb79f5faf9470685f3d600`. The original random S33 anchor shifts to **5030**, S33–S40 remain contiguous and complete at 5030–5037. Next **5038 = S41**, completed 8/5432. Wrap after 5431 and stop at 5030.

| 9 | 5038 | S41 | [Uniform Fibonacci branch distance from periodic tapes](../gilbreath/nemenyi-fibonacci-branch-uniform-periodic-obstruction.md) — 48c96b2069ec233dd578f9863709bf639637ec11 |

| 10 | 5039 | S42 | [Exact second permutation sign-moment gap](../a000568/nemenyi-permutation-sign-moment-second-gap.md) — a0f2592483d392f734671aa1f417badf1a9b3fdd |

| 11 | 5040 | S43 | [Closed all odd-prime cyclotomic digit law](../a000568/nemenyi-sharp-odd-prime-cyclotomic-digit-law.md) — 173714179c8206b4e05dcf83d204cc2f5209c886 |

| 12 | 5041 | S44 | [Mixed prime-power augmentation horizon](../absolute-shtuka/nemenyi-prime-power-augmentation-top-ideal.md) — 8b5e6560d8787b191777fb8289a6d75ea9bc2460 |

| 13 | 5042 | S45 | [Primitive paired-charge Davenport ceiling](../a000568/nemenyi-paired-charge-primitive-circuit-davenport-bound.md) — bfe94b77bdbfdb0c6cd2d495705b381b3fcb50c6 |

| 14 | 5043 | S46 | [Multi-target block-cut circuit ceiling](../a000568/nemenyi-block-cut-refinement-native-multitarget-circuits.md) — 5d23e53c60df52b9fc60eb73d738678edaae504d; S45 provenance correction 0d3d05df28996647601ace1b85df54925b68b5f5 |

| 15 | 5044 | S47 | [Fifth and sixth suspended boundary cycles](../a000568/nemenyi-suspension-fifth-sixth-cycle-trace-boundary.md) — 2e9e4110543bcd1862a17a7ba4a7c48f8673049d |

| 16 | 5045 | S48 | [Exact marked score and triangle variance](../a000568/nemenyi-observer-weighted-score-variance.md) — e115443abef3bd1859600d74782bf912620bbdb5 |

| 17 | 5046 | S49 | [Tree-interaction resource robustness](../a000568/nemenyi-tree-interaction-greedy-resource-robustness.md) — 0caf42e194e57d0f160a629f5ac87c52ae2b8666 |

| 18 | 5047 | S50 | [Sharp odd-fibre moment ambiguity](../a000568/nemenyi-sharp-odd-fibre-moment-ambiguity.md) — 394907c09fd119f8a5757ebc4d893a2da73d1334 |

| 19 | 5048 | S51 | [Native score-layer distance barrier](../a000568/nemenyi-score-layer-metagraph-transport-distance.md) — 37da61fe878e25d46506683690f744c163f6229b |

| 20 | 5049 | S52 | [Growing MRB odd-primorial sieve defect](../mrb/nemenyi-growing-odd-primorial-sieve-limit.md) — e73b0ffc2e1e3775bfa49dea9cee7f1c0a999981 |

| 21 | 5050 | S53 | [Cooper dyadic exponent exception bound](../modular-forms/nemenyi-cooper-dyadic-clock-exceptional-exponents.md) — e4d4a085104b4afae6ba15110c123e26a404dd7a |

| 22 | 5053 | S54 | [Optimal arbitrary endpoint blocker bank](../tournaments/nemenyi-optimal-unrestricted-endpoint-blocker-query-bank.md) — a84b5c4a14f470572c9c8572f5b84d7417be1b89; S53 provenance correction be9bad88f5b631a6b2c7430c566e5c0d8a85ce93 |

| 23 | 5054 | S55 | [Exact p-adic square-magic density beyond 2 and 3](../magic-squares/nemenyi-odd-prime-square-magic-padic-density.md) — 31d516a44495098f6409a946e407e296df668ba1 |

| 24 | 5055 | S56 | [Optimal affine-flat hierarchy cover](../hierarchies/nemenyi-optimal-affine-flat-hierarchy-cover.md) — 06d2a91b1100d573a0fa5364fead5eec61fecb0f |

| 25 | 5056 | S57 | [Optimal Hamilton path coverage of square bicliques](../square-sum/nemenyi-optimal-biclique-hamilton-path-cover.md) — 6d3623e3c272a2614ac7ca1f8172a28080190d10 |

| 26 | 5057 | S58 | [Multipartite signed-observer kernel classification](../a000568/nemenyi-complete-multipartite-signed-observer-kernel.md) — 6a0ff8a07bacbc60dc706afe2258d29c003565dc |

| 27 | 5058 | S59 | [Random diagonal semilinear fixed-point moments](../absolute-shtuka/nemenyi-random-diagonal-semilinear-fixed-point-variance.md) — 3b198f68fb0df318b4452d31849b04a00eede787 |

| 28 | 5059 | S60 | [Higher simplex kernel defect and perfect-matching spoke census](../absolute-shtuka/nemenyi-higher-simplex-spoke-kernel-defect.md) — 0dd4ff7954623ccc273aff833ae55d3aeb5df10c |

| 29 | 5060 | S61 | [Exact triangular-lattice graph-power colorings](../hadwiger-nelson/nemenyi-triangular-lattice-all-distance-colorings.md) — 2ae1f779bd5d8815b7bff067468965fb5250e817 |

| 30 | 5061 | S62 | [Even clone orbit-polynomial Max-Cut compiler](../group-actions/nemenyi-even-clone-orbit-polynomial-maxcut.md) — 5c017c127436d60827a00b6f275c15eacf9d286b |

| 31 | 5062 | S63 | [Nonabelian fixed-twist mass and higher character indicators](../absolute-shtuka/nemenyi-nonabelian-fixed-twist-mass-indicators.md) — db2de902b9bb51b533744634fd0736fe72d7b98d |

| 32 | 5063 | kind-pasteur:2026-10-26:S5 | [Fermat landing gcd dichotomy and composite blank band](../fermat-primes/nemenyi-landing-gcd-all-or-nothing-band.md) — b9d03167092ae5d55efbd59a122f9a2e448351d8 |

| 33 | 5064 | opus:2026-10-26:S57 | [Aliquot core prime-power shell and overlap](../untouchables/nemenyi-aliquot-core-prime-power-shell-overlap.md) — d7f53653dab4c4913dc37a54a1b18a7d2e2e99f2 |

| 34 | 5065 | opus:2026-10-26:S58 | [Full affine mirror cycle CRT strata](../fermat-primes/nemenyi-affine-mirror-cycle-crt-strata.md) — 7b4265ed119737b714a0f7b4b4a91d99a5c0b0ad |

| 35 | 5066 | opus:2026-10-26:S59 | [Carousel endpoint cyclic-triangle pair-module classification](../a000568/nemenyi-carousel-endpoint-triangle-pair-module-classification.md) — 707ca1d7077d5b0c6ff1c53c165a36672ddd85e6 |

| 36 | 5067 | opus:2026-10-26:S60 | [Perfect-target one-prime row divisor classification](../aliquot/nemenyi-perfect-target-one-prime-row-divisor-classification.md) — d80aaac4655f0b8f6b96a9edc1d079e0415d4017 |

| 37 | 5068 | opus:2026-10-26:S61 | [All-size two-ray planarity](../graphs/nemenyi-doubling-squaring-two-ray-planarity.md) — e2e219b68efa91f6bf05884f78108c7728d3ba43; S60 recovery credit correction e342cb903daf458d47d519768acf297cffd0ccba |

| 38 | 5069 | opus:2026-10-26:S62 | [Shifted-monomial skew clock classification](../circulant-tournaments/nemenyi-shifted-monomial-skew-clock-classification.md) — 133e7952e9fd87cdbe9672115ee35f32cd4e4693 |

| 39 | 5070 | S64 | [Arbitrary-node trie Newton precision and prefix optimum](../a000568/nemenyi-arbitrary-node-trie-newton-precision-spectrum.md) — 14d4b1a0ceeda621f9ed8739f9672cb0f6315674 |

| 40 | 5071 | S65 | [Group-averaged orientation-defect spectrum](../tournaments/nemenyi-simultaneous-group-averaged-orientation-defect.md) — 81869a1e18397faaa4c41acc1adac613b0bbe9d4 |

| 41 | 5072 | S66 | [Full divisor-cube symmetry orientation defect](../aliquot/nemenyi-full-divisor-cube-signed-orientation-defect.md) — 8728d32c400354eceac9d199bee38270f0406d43 |

| 42 | 5073 | S67 | [Quantitative pair-free core deficit law](../a000568/nemenyi-pair-free-core-quantitative-deficit-law.md) — c0f181b1cf0d7f89c606de3f60dcae131ad3ac2c |

| 43 | 5074 | S68 | [Marked ternary-wreath stabilizer exponent Gaussian law](../a000568/nemenyi-ternary-wreath-stabilizer-clt.md) — 77894442964175e73286f91e3efcbdf6dd4912b0 |

| 44 | 5075 | S69 | [All binary trace-tournament degrees and skew-trace basis](../circulant-tournaments/nemenyi-all-binary-trace-tournament-degree-classification.md) — e72f1854540cf6c15b245a27ad160e513b2f7b40 |

| 45 | 5076 | S70 | [Optimal forest-pairing adaptive and fixed connector budgets](../graphs/nemenyi-optimal-forest-pairing-connector-query-budget.md) — 1311bf3a39e04cc56bbec40978aa062e5cd9caa3 |

| 46 | 5077 | S71 | [Regular polygon/equal-square coordinate degree](../dissections/nemenyi-regular-polygon-equal-area-square-coordinate-degree.md) — c1163a430aa29e5828449c1df5fc93ceb4cf8100 |

| 47 | 5078 | S72 | [Sparse cyclic alignment hitting-set reduction](../absolute-shtuka/nemenyi-sparse-cyclic-alignment-hitting-set-reduction.md) — 9e8d6f40e7679a832d1a0c8962c06414c06a1ad0 |

| 48 | 5079 | kind-pasteur:2026-10-27:S6 | [Odd permutation defect mod-four/mod-eight collapse and separation](../tournaments/nemenyi-odd-permutation-defect-mod-four-eight.md) — a97eea19257c88f4c06030f3feadf5c5aae42906 |

| 49 | 5080 | kind-pasteur:2026-10-27:S8 | [All-prime chiral carrier count-tier obstruction](../tournaments/nemenyi-chiral-prime-carrier-count-tier-counterexamples.md) — fdb787192eed39957ea4a08fe94a5b49e5678708 |

| 50 | 5081 | opus:2026-10-27:S63 | [No quadratic native complement invariants](../a000568/nemenyi-native-complement-no-quadratic-invariant.md) — 760f6b3d0482abdf0bd399781e1cfca5cabf54b3 |

| 51 | 5082 | opus:2026-10-27:S64 | [Sign-uniform fast-hit entropy and Gaussian boundary](../collatz/nemenyi-signed-multiplier-fast-hit-entropy-gaussian-floor.md) — 58f2d2c171178cf34da6f7e8ddd2662350f35c69 |

| 52 | 5083 | opus:2026-10-27:S65 | [Stationary 3-adic Syracuse singular spectrum via weighted cycle](../collatz/nemenyi-3adic-syracuse-singular-weighted-cycle-reduction.md) — 830c36a2f09f4dc051d0c884fba5661e8cf4a87d |

| 53 | 5084 | opus:2026-10-27:S66 | [General centered-grid multiplier order and two-torsion ideal](../quadratic-fields/nemenyi-centered-grid-general-multiplier-two-torsion.md) — 243fc873ed5d2c6bf0719b4f015b79dceca1d1bf |

| 54 | 5085 | S73 | [Native ROOT literal clock sharp tail](../collatz/nemenyi-native-root-literal-clock-sharp-tail.md) — 2c1b5e6c460e550e199753f764ced99dca848a38 |

| 55 | 5086 | S74 | [Native score transport defect](../tournament-metagraph/nemenyi-native-score-transport-defect-ledger.md) — 376fb9312acc0b9761f1c9635859723d3d6efed3 |

| 56 | 5087 | S75 | [Uniform subset energy Gram kernel](../collatz/nemenyi-uniform-subset-energy-gram-kernel.md) — 31221653981ee27ac9179af6e900d516c4bb33dc |

| 57 | 5088 | S76 | [Quantum named guard error-erasure cost](../tournament-metagraph/nemenyi-quantum-named-guard-error-erasure-cost.md) — 9cb5374e945dd7db1b9f1e3c535d76ba34865655 |

| 58 | 5089 | S77 | [Cyclic context factorial all-depth alias](../tournament-metagraph/nemenyi-cyclic-context-factorial-all-depth-alias.md) — 8b7a4626cb48137942db478e8afca8b7b65ae8b3 |

| 59 | 5090 | S78 | [Prime-power aliquot residue source decoder](../aliquot/nemenyi-prime-power-dilation-residue-source-decoder.md) — 41c091b96a5a9dda0e67d2b09c4f63bfb5659abc |

| 60 | 5091 | S79 | [Root-switch integral Laplacian Smith law](../tournament-class-counts/nemenyi-root-switch-integral-laplacian-smith.md) — e6c50e08bde12c9d7dac343e0b1622fac7078f48 |

| 61 | 5092 | S80 | [Sharp odd-excess prime-depth support](../tournament-class-counts/nemenyi-sharp-odd-excess-prime-depth-support.md) — 51226e7f6f96898fc8cc3db009c291aabcbe9f97 |

| 62 | 5093 | kind-pasteur 2026-10-28 S7 | [Cyclotomic wheel period Gram Smith](../fermat-primes/nemenyi-cyclotomic-wheel-period-gram-smith.md) — 648ff907d1b1f2e7fe4d43584df92a9aecbe8822 |

| 63 | 5094 | opus 2026-10-28 S67 | [Borwein crossing signed exponential window](../borwein-integrals/nemenyi-crossing-signed-exponential-window.md) — d88dcf076c3696272758cc707f84bcb46152ad8c |

| 64 | 5095 | opus 2026-10-28 S68 | [Pythagorean Frey Paley eight-torsion](../birch-swinnerton-dyer/nemenyi-pythagorean-frey-paley-eight-torsion.md) — 5d7d13f6e2f1774c5445bd44434ecc9d5cdfc385 |

| 65 | 5096 | S81 | [Natural conflict universal vertices and six-order image](../tournament-metagraph/nemenyi-conflict-universal-vertices-six-order-image.md) — 7be4f28e8a64c12de23e6d3105b122fb7c5853bc |

| 66 | 5097 | S82 | [Pythagorean prime-ray local sieve](../aliquot/nemenyi-square-sigma-pythagorean-prime-ray-local-sieve.md) — 2c008f73400673e977437146c79e455b3bf3d764 |

| 67 | 5098 | S83 | [Square-excess valuation budget refinement](../aliquot/nemenyi-square-excess-valuation-budget-refinement.md) — 3298629fc5158a8059a20b43386d97fc7fc4cd04 |

| 68 | 5099 | S84 | [FUS one composite promotion exponent read](../aliquot/nemenyi-fus-one-composite-promotion-exponent-read.md) — 987cd57819c43da68c466513916cc5731d9888f2 |

| 69 | 5100 | S85 | [Hamming addition penultimate cost planes](../arithmetic-codes/nemenyi-hamming-addition-penultimate-cost-plane.md) — 89f9643263e42b8f8cad58b18d4a00a3426ec63c |

| 70 | 5101 | S86 | [Norm-one port Sidon kernel test](../arithmetic-codes/nemenyi-norm-one-port-sidon-kernel-test.md) — f701fcd7ed3c669394617143cdeb6ff1e2df1510 |

| 71 | 5102 | S87 | [Adaptive unrestricted block information bound](../arithmetic-codes/nemenyi-adaptive-unrestricted-block-exact-information-bound.md) — 7b6dd7c70042f1f256bb8c2fb1332ecb000bf22d |

| 72 | 5103 | S88 | [Divisor resampling optimal signed tariff](../aliquot/nemenyi-resampling-optimal-signed-word-tariff.md) — 4c3e2bb220012352ec146fb1fbc489e016b0a4b9 |

| 73 | 5104 | S89 | [Aligned-channel deeper low-bit checks](../tournament-class-counts/nemenyi-aligned-channel-deeper-low-bit-checks.md) — a75fcd79de6c7525d40f5057daabb8890f58454f |

| 74 | 5105 | S90 | [Permutation invariant tree cycle-type census](../tournament-metagraph/nemenyi-permutation-invariant-tree-cycle-type-census.md) — 602b1841fa70ca3ed1ad90207f2bf4a312e6df6c |

| 75 | 5106 | S91 | [Guard leakage modular incidence and Gram minors](../arithmetic-codes/nemenyi-guard-leakage-modular-incidence-and-gram-minors.md) — 537320f6198822be78b27c3e36b0c2b0348f1763 |

| 76 | 5107 | S92 | [Divisor clone cyclotomic inverse and joint hostile](../aliquot/nemenyi-divisor-clone-cyclotomic-inverse-joint-hostile.md) — 20768c6e532cea549639d5d95fa4d469bb5a079a |

| 77 | 5108 | S93 | [Golden norm-one prime-power trace fibers](../golden-ratio/nemenyi-norm-one-trace-fiber-prime-powers.md) — 270abb5dceac5b1fb0165880e7df3b9b0007198a |

| 78 | 5109 | S94 | [Auxiliary ternary clock sharp tail](../collatz/nemenyi-auxiliary-ternary-clock-sharp-tail.md) — 62116cba8b6126fae19aec6ad109e11e86f485e7 |

| 79 | 5110 | S95 | [Mersenne critical arity clock covariance](../collatz/nemenyi-mersenne-critical-arity-clock-covariance.md) — 348ce5741af252c3058215f0d5ce9fef8198adf4 |

| 80 | 5111 | S96 | [F1 Lagrangian full-support vanishing order](../absolute-shtuka/nemenyi-f1-lagrangian-full-support-vanishing-order.md) — 5f7032621a27f3f9f2ac645052e8b1fb7a5bb64c |

| 81 | 5112 | S97 | [Cheap ternary sharp branch logarithmic clock](../collatz/nemenyi-cheap-ternary-sharp-branch-logarithmic-clock.md) — d27a9fe750355fc4dec0975d57556483d4fc25d2 |

| 82 | 5113 | S98 | [Normalized pole bank coefficient hierarchy](../tournament-class-counts/nemenyi-normalized-pole-bank-coefficient-hierarchy.md) — 2ecdea442b669b73fc0c3d12a80d98cfa5158556 |

| 83 | 5114 | S99 | [Cheap-controller fractional intercept moment threshold](../collatz/nemenyi-cheap-controller-fractional-intercept-moment-threshold.md) — 58a802f2348a15c8f26b7e475ff0e979c2ed6c20 |

| 84 | 5115 | S100 | [Positive integer source not omega-regular](../collatz/nemenyi-positive-integer-source-not-omega-regular.md) — da805ddb25dbedbd7504203929b7d27ba4fe8493 |

| 85 | 5116 | S101 | [All-suffix denominator quotient injectivity](../collatz/nemenyi-all-suffix-denominator-quotient-injective.md) — 73eff3a182601c8ccd495264eb108a7c35706cf9 |

| 86 | 5117 | S102 | [Singular-prime Pfaffian radical port tariff](../tournament-metagraph/nemenyi-singular-prime-pfaffian-radical-port-tariff.md) — caf3dd2c3af2ab70d159c44796f08a0f0d03e83e |

| 87 | 5118 | S103 | [Avoiding observer inverse nilpotence clock](../tournament-metagraph/nemenyi-avoiding-observer-inverse-nilpotence-clock.md) — 53759523a6d85093a188aec11d86eb71c5dd6534 |

| 88 | 5119 | S104 | [Positive menu girth and growth horizon](../arithmetic-codes/nemenyi-positive-menu-girth-and-growth-horizon.md) — 6c085f35ba590d5fd70c48491b7b96a281ce6de2 |

| 89 | 5120 | S105 | [Vertex-refresh sharp mixing location](../tournament-class-counts/nemenyi-vertex-refresh-sharp-mixing-location.md) — ce193144eb08a8a5350db154812d1a480f2ee39c |

| 90 | 5121 | S106 | [Reverse comb single-clock all-depths](../collatz/nemenyi-reverse-comb-single-clock-all-depths.md) — 971c810137bf92d4b92ae2f64479f9e75ab8ed62 |

| 91 | 5122 | S107 | [Colored refresh mixing palette transition](../tournament-class-counts/nemenyi-colored-refresh-mixing-palette-transition.md) — a77d51392577b3f36dae893c0a12d85e00021359 |

| 92 | 5123 | S108 | [Affine palette refresh two-coupon profile](../tournament-class-counts/nemenyi-affine-palette-refresh-two-coupon-profile.md) — 76655b231a1c0129378fc097a81d501db72c49ea |

| 93 | 5124 | S109 | [Ramified Pisano nearest coherent repair law](../tournament-metagraph/nemenyi-ramified-pisano-nearest-coherent-repair-law.md) — 4f6f273f2cbea222bb36294e858f9ee8c4fc7819 |

| 94 | 5125 | S110 | [Prime Cayley composite rarity](../tournament-class-counts/nemenyi-prime-cayley-composite-rarity-leading-subgroups.md) — c907ce6a091244959b5de6eaadebf0eebe2abfb4 |

| 95 | 5126 | S111 | [Ramified bank exact Sylow rigidity probability](../tournament-class-counts/nemenyi-ramified-bank-exact-sylow-rigidity-probability.md) — d3cf01d805716a56c9bd0e71b480bdff616ae849 |

| 96 | 5127 | S112 | [Prime-bank prefix count rank and uniform orbits](../tournament-class-counts/nemenyi-prime-bank-prefix-count-rank-uniform-orbits.md) — 72a319cf23c0c4a5f2f84f8967ab89061fe48c93 |

| 97 | 5128 | S113 | [Collective phase first unordered arity](../tournament-metagraph/nemenyi-collective-phase-first-unordered-arity.md) — 20eba5bcc7c5886f1967b240b9280c341e987bee |

| 98 | 5129 | S114 | [Full mixed binary aliquot equivalence is equality](../aliquot/nemenyi-full-mixed-binary-aliquot-equivalence-is-equality.md) — a642a12eeb16c4cc77f1145fe980b391e55bd3e0 |

| 99 | 5130 | S115 | [Affine odd complement parity mass extremes](../tournament-metagraph/nemenyi-affine-odd-complement-parity-mass-extremes.md) — a39f0b7653a6a8e2ecbb259221751f8adfe9d7ba |

| 100 | 5131 | S116 | [Dense sedenion sign determinant and odd cokernel](../cayley-dickson/nemenyi-dense-sedenion-sign-determinant-odd-cokernel.md) — ee362ffc667b69f480b516091726db04f51d774a |

| 101 | 5132 | S117 | [Exact point-defect named-query budget](../circuit-complexity/nemenyi-point-defect-exact-named-query-budget.md) — ebc8bbbea4495859bd446b7e5861193d9fae4b10 |

| 102 | 5133 | S118 | [Branch seam affine-flat lower bound](../circuit-complexity/nemenyi-branch-seam-affine-flat-lower-bound.md) — 1b934f39901e4dfa91190a818d489e339c7f0ea9 |

| 103 | 5134 | S119 | [Collatz pair-bank prime carry anti-concentration](../collatz/nemenyi-collatz-pair-bank-prime-carry-anti-concentration.md) — 626e916a110b3e41589589b2a7f369d97a6bdd2d |

| 104 | 5135 | S120 | [Arbitrary polynomial coefficient regular lift](../jacobian-conjecture/nemenyi-arbitrary-polynomial-coefficient-regular-lift.md) — 599689b216d2029a232221150a90b4a54e44bb32 |

| 105 | 5136 | opus Oct31 S69 | [Nice pair parity seam tariff](../square-sum/nemenyi-nice-pair-parity-seam-tariff.md) — 6b380174d18c1a240a1f70fcf39af1434d10115a |

| 106 | 5137 | opus Oct31 S70 | [Exact FRACTRAN selector period and digit radius](../fractran/nemenyi-exact-selector-period-digit-radius.md) — db5e889e7c9da0a6132143fee8f9cb17d41968dd |

| 107 | 5138 | opus Oct31 S71 | [Tournament FRACTRAN last-exit compiler](../fractran/nemenyi-tournament-edge-counter-last-exit-compiler.md) — 38481a9620d0cb14b6eac3f90803bdbe0e553b4f |

| 108 | 5139 | S121 | [Exact fifth C5 capacity row](../ramsey/nemenyi-c5-capacity-exact-fifth-row.md) — d95d5117a7cda76c367f22dbbad94e17800c715c |

| 109 | 5140 | S122 | [Dyadic capacity deficit moments and singular limit](../ramsey/nemenyi-dyadic-capacity-deficit-moments-singular-limit.md) — 10fa9b688ee44dbbe78936f4afb2b87923976bd5 |

| 110 | 5141 | S123 | [All-size union equality and merge tariff](../ramsey/nemenyi-capacity-union-equality-merge-tariff.md) — 56933f210c18484f05beb1b729c08a43f10ea63e |

| 111 | 5142 | S124 | [Mixed-radix frontier exact renewal asymptotic](../square-sum/nemenyi-mixed-radix-frontier-exact-renewal-asymptotic.md) — e4e61600f50d16aa87a97764e4e1074bfeca6414 |

| 112 | 5143 | S125 | [Rooted forest leaf-arrival extremizers](../rooted-forests/nemenyi-path-leaf-arrival-extremizers.md) — 19c5284d06c365b097aecd4dfb0a7ffa9892f697 |

| 113 | 5144 | S126 | [PRIMEGAME balanced-start survival density](../fractran/nemenyi-primegame-balanced-start-survival-density.md) — 6a3180c8206e130a70578ddafaa9fcb551193462 |

| 114 | 5145 | S127 | [Multinacci first digit and norm-unit strip exclusion](../number-theory/nemenyi-multinacci-first-digit-two-strip-unit-exclusion.md) — 0f14b05d783b128dc46bbd2627f7c9c14ab88d63 |

| 115 | 5146 | S128 | [Cubic feedback stability and finite-place clocks](../number-theory/nemenyi-cubic-feedback-stability-finite-place-clock.md) — fdd0e091d65d34b8456ea35e29f220df998c7959 |

| 116 | 5147 | S129 | [PRIMEGAME exact basin density compiler](../fractran/nemenyi-primegame-exact-basin-density-compiler.md) — 5ad38733bc4929fd10ac4318742729e1d967cc7f |

| 117 | 5148 | S130 | [Multisheet cycle obstruction Kruskal-Smith](../tournament-metagraph/nemenyi-multisheet-cycle-obstruction-kruskal-smith.md) — d799b5246c7c228f103bb64536b901d5ae58875f |

| 118 | 5149 | S131 | [Cyclic-sheet integral module normal form](../tournament-metagraph/nemenyi-cyclic-sheet-cycle-module-normal-form.md) — 4038cb286e79ac3507928f559bb7a55d95d9e342 |

| 119 | 5150 | S132 | [Pure-blue wrapper CLT and runtime constants](../tournament-metagraph/nemenyi-pure-blue-wrapper-clt-runtime-constants.md) — 5c37f6e96baca874a38f7f31f53e65c0376e5ea7 |

| 120 | 5151 | S133 | [Exact second core Hamiltonian floor](../chan-pak/nemenyi-exact-second-core-hamiltonian-floor.md) — 2e47600439a3b6f641839ceaeb68a3b7934c87be |

| 121 | 5152 | S134 | [Complete induced gain-six classification](../chan-pak/nemenyi-complete-induced-gain-six-classification.md) — 472b597c7abf945a140981ace4a2afab922a9730 |

| 122 | 5153 | S135 | [Certified eventual PRIMEGAME basin enclosure](../fractran/nemenyi-primegame-certified-eventual-basin-enclosure.md) — 08ac3b696da11d3a41a2e68e585bfebd1b2957fd |

| 123 | 5154 | S136 | [Modular context double-factorial observer](../tournament-metagraph/nemenyi-modular-context-double-factorial-observer.md) — dc28de473940ef9b78c5f6f1c9c4e3dd2ee88b80 |

| 124 | 5155 | S137 | [Weighted determinant star stability](../tournament-metagraph/nemenyi-weighted-determinant-star-stability.md) — 72a59f670ae1cb049b0510c2b19c9e1283b9ce65 |

| 125 | 5156 | S138 | [Star forest optimal block rounding](../tournament-metagraph/nemenyi-star-forest-optimal-block-rounding.md) — 5f0f2b02740822f04a68a3ac4d03a310aa4631ae |

| 126 | 5157 | S139 | [Regular isospectral fair-padding oscillation](../tournament-metagraph/nemenyi-regular-isospectral-fair-padding-oscillation.md) — 99aa4e96757d9003cdc0c2bd218ff67e0bdb0e3c |

| 127 | 5158 | S140 | [Sharp honeycomb wire-energy transition](../collatz/s140-honeycomb-wire-energy-critical-exponent.md) — 88c2fed51e19af58aaa3de6111a62697523f9615 |

| 128 | 5159 | S141 | [Projective-code site deletion tariff](../hadwiger-nelson/s141-projective-syndrome-vertex-layer-tariff.md) — 5540e5764623d78685b804634d0ecfef5f976670 |

| 129 | 5160 | S142 | [Exact closing-edge path cover defect](../tournament-spectrum/s142-closing-edge-path-cover-defect.md) — f87ade349160373ceaaa131d1337c278f95acbb9 |

| 130 | 5162 | S143 | [Sharp binary carousel arc decoder](../tournament-reconstruction/s143-sharp-binary-carousel-arc-decoder.md) — a3466201c1dd16ea9bf496b6c08bed30507b335e |

| 131 | 5163 | S144 | [Multi-periodic MRB hidden entire repair](../mrb-constant/s144-multi-periodic-hidden-entire-repair.md) — 00585b4bc3a2faa22261281064a30f183bca4c06 |

| 132 | 5164 | S145 | [Shared-source matching closure reduction](../tournament-reconstruction/s145-joint-loop-polynomial-common-port-reduction.md) — 4c3de90ff975c97f7a37cfff0c3fe32225edada6 |

| 133 | 5165 | S146 | [All-prime-power stride wheel histogram](../prime-wheels/s146-all-prime-power-stride-run-histogram.md) — 5ec6858b547b4b3a33f562b6776fe88534b549d9 |

| 134 | 5166 | S147 | [Exact square-sum triangle gap classification](../square-sum/s147-exact-gap-wise-triangle-classification.md) — 7fef99aa9f458d87a18da4c37c93a96988755f92 |

| 135 | 5167 | S148 | [Exact Pell plateau width and record envelope](../square-sum/s148-exact-pell-plateau-width-record-envelope.md) — 9059a58dd9ff822592f7a98813a9f36f8931b056 |

| 136 | 5168 | S149 | [Balanced cyclic block closure asymptotic](../tournament-spectrum/s149-balanced-cyclic-block-closure-asymptotic.md) — a29a69d1409c40aa700eff9a1420a6ac5dbf652b |

| 137 | 5169 | S150 | [Sharp prefix monotonicity and polynomial-ray prime barrier](../tournament-spectrum/s150-monotone-prefix-and-polynomial-ray-prime-barrier.md) — c76fb088aadd052347e53cdab82702ee3dc5101d |

| 138 | 5170 | S151 | [Positive mean closed-side metagraph gap](../tournament-metagraph/s151-positive-mean-closed-side-gap.md) — de0cdeedd7ef6e18fdc457035e2350f267a16810 |

| 139 | 5171 | S152 | [Orthogonal ear-cut variance](../tournament-spectrum/s152-orthogonal-ear-cut-variance.md) — 0655ee44f0536fbc86bcffeaeaab0de854e5436f |

| 140 | 5172 | S153 | [Twin tower exact matching growth](../tournament-spectrum/s153-twin-tower-exact-matching-growth.md) — cd6db3f91990f9e1bca007fd6b3cb3eccde7fbdc |

| 141 | 5173 | S154 | [All-depth mixed 7/13 orbit, independent proof credited to S155's stronger result](../tournament-spectrum/s154-all-depth-mixed-7-13-primitive-pair-orbit.md) — e2d763006a77d229ee55bda516c0562dbb867f8a |

| 142 | 5174 | S155 | [Seven-prime mixed orbit extension](../tournament-spectrum/s155-seven-prime-mixed-prefix-orbit.md) — 321a2caaf023d07c82e688e36037162ab8fdd609 |

| 143 | 5175 | S156 | [Sharp type-class feedback cutoff](../tournament-spectrum/s156-sharp-type-class-feedback-cutoff.md) — 88fe87751d85871be9e580b035f58bf39171dfcb |

| 144 | 5176 | S157 | [Optimal six fixed unary modular templates](../tournament-spectrum/s157-optimal-six-fixed-unary-modular-templates.md) — 80e3ee3e030e9898c576273c08fdac8ef9c64b26 |

| 145 | 5177 | S158 | [Square-sum exact dyadic address](../square-sum/s158-exact-dyadic-address-quadratic-height-cost.md) — 0c5e2aafd486b202aaa6820dab1511101a5e1e7e |

| 146 | 5178 | S159 | [Order-optimal quadratic strong binary code](../square-sum/s159-order-optimal-quadratic-strong-binary-code.md) — 837549acfaa3910136508f0dd424d61386d6a778 |

| 147 | 5179 | S160 | [Complete atom length gap law](../tournament-spectrum/s160-complete-atom-length-gap-law.md) — c95437b8b059eb4b65a48c70caf67f39e81e599c |

| 148 | 5180 | S161 | [Two dyadic carry fingerprint decoder](../tournament-spectrum/s161-two-dyadic-carry-fingerprint-decoder.md) — 77c5655f4daf9cab935e1d15985fc91ec4e82c90 |

| 149 | 5181 | S162 | [Entire MRB marked-path density and sharp tail](../mrb-constant/s162-entire-marked-path-density-double-log-tail.md) — 226400aa1d2a75faf88095d38b0fe9f1543d82c2 |

| 150 | 5182 | S163 | [Reverse Pythagorean exponent Pell decision](../collatz/s163-reverse-pythagorean-exponent-pell-decision.md) — af8f989a06fa2d01468f1e972493f2972ab744ca |

| 151 | 5183 | S164 | [Shared-prime sign graph and hypergraph threshold](../pythagorean-triples/s164-shared-prime-sign-graph-and-hypergraph-threshold.md) — 39d77f954430991b25dcdbd340eca830471b15db |

| 152 | 5184 | S165 | [Growing-rank Plancherel chi-square threshold](../tournament-spectrum/s165-growing-rank-plancherel-chi-square-threshold.md) — a632dcb0c1b61be5e546a7f3132948c5de1f486b |

| 153 | 5185 | S166 | [Quantitative shared-root diamond stability](../hadwiger-nelson/s166-quantitative-shared-root-diamond-stability.md) — 17527a262f3db22260d0c49633e19878af5e877e |

| 154 | 5186 | S167 | [Optimal cubic norm root bound](../tournament-spectrum/s167-optimal-cubic-norm-root-bound.md) — 36dd755c1b57d921ccdfa6ded038f66d92ec392d |

| 155 | 5187 | S168 | [Signed-basis optimal robust read bank](../tournament-reconstruction/s168-signed-basis-optimal-robust-read-bank.md) — 4af909a96a42cad8938e03ce72ae5202865a137a |

| 156 | 5188 | S169 | [Universal cubic guard interpolation lattice](../jacobian-conjecture/s169-universal-cubic-guard-interpolation-lattice.md) — 48eea442d7a9f2250ca9b5d47f09e7f3a8904d68 |

| 157 | 5189 | S170 | [Sharp nonorientable signed-unit cover capacity](../tournament-metagraph/s170-sharp-nonorientable-signed-unit-cover-capacity.md) — 423427cc783ebb6fbf7bccdb392565dfa18babdc |

| 158 | 5190 | S171 | [Adaptive character Fisher minimax](../tournament-reconstruction/s171-adaptive-character-fisher-minimax.md) — 8d0d01e12d706480590793d3f4ebfc5e0d898544 |

| 159 | 5191 | S172 | [Integral Hamilton response lattice](../square-sum/s172-integral-hamilton-response-lattice.md) — fcf2d52fe87f4e2f70e30b0d9d47c645458c30f3 |

| 160 | 5192 | S173 | [All-modulus triangular 527 clock](../tournament-spectrum/s173-all-modulus-527-triangular-clock.md) — 8cde77171f373b5d569fdfa3761f3ac1a4a55910 |

| 161 | 5193 | S174 | [All feedback mirrored ternary valuation](../tournament-spectrum/s174-all-feedback-mirrored-ternary-valuation.md) — affa3e798e34992197e81c896ecd8f5402ff6c44 |

| 162 | 5205 | S175 | [Three lowest cyclic-module counts by order](../tournament-spectrum/s175-three-lowest-cyclic-counts-by-total-order.md) — 5f1d966400ee17f1e0eca0962df32ad913aaecdc |

| 163 | 5206 | S176 | [Multiarrival hidden triangle degree bound](../tournament-reconstruction/s176-multiarrival-hidden-triangle-degree.md) — fe4a30db57776e0c0b0af1a57f81298800e99c00 |

| 164 | 5207 | S177 | [LCM closure Boolean rank and exact density](../odd-perfect-numbers/s177-lcm-closure-boolean-rank-and-density.md) — 693ac4650ed43e7203d7e9bff767088b09a8541f |

| 165 | 5208 | S178 | [Sharp transport metric for observer debt](../collatz/s178-sharp-transport-metric-observer-debt.md) — 974e53d2c23429450f618e2e1d58f37053fc2db5 |

| 166 | 5209 | S179 | [Sharp semilinear generator denominator](../collatz/s179-sharp-semilinear-generator-denominator.md) — e368132e2e6a6a29c6351cecc371c8a680b5f4b7 |

| 167 | 5210 | S180 | [Sharp branch-layer clock injection](../tournament-spectrum/s180-sharp-branch-layer-clock-injection.md) — 7ec8c22d21840c034b115784743c07596c3805d6 |

| 168 | 5211 | S181 | [Exact marked transitive-module rank response](../tournament-reconstruction/s181-marked-transitive-module-rank-response.md) — 00315733b2ff9df887eff568ec29def01d8d62ae |

| 169 | 5212 | S182 | [All affine transitive-clone digit obstructions](../tournament-spectrum/s182-all-affine-clone-digit-obstructions.md) — 48f86e73201e5604c780b2fa2e069487bf1bb05d |

| 170 | 5213 | S183 | [Two-ended defect product limit](../tournament-spectrum/s183-two-ended-defect-product-limit.md) — eafd5adf4f7c2cc78882b79d56363a16dbd04efd |

| 171 | 5214 | S184 | [Partial prime rank-ideal singularity transition](../multiplicative-atoms/s184-partial-prime-rank-ideal-transition.md) — 8a356867ccbbfd143633ecd5343e888217949058 |

| 172 | 5215 | S185 | [All-prime valuation filtration of the 422 ray](../tournament-spectrum/s185-all-prime-valuations-422-ray.md) — ebd62476ab41b2dfc0fb6e07aaeaefa826467ee7 |

| 173 | 5216 | S186 | [Arbitrary-port twin contact compression](../tournament-reconstruction/s186-arbitrary-port-twin-contact-compression.md) — 82d9aa0def361a16a71cce9b3b714100b537a506 |

| 174 | 5217 | S187 | [Optimal six-name cubic difference bank](../tournament-reconstruction/s187-optimal-six-name-cubic-difference-bank.md) — eaefb4f482eee0f89b7a6d0c53599fdce0047236 |

| 175 | 5218 | S188 | [Reset-phase fiber growth bound](../collatz/s188-reset-phase-fiber-growth-bound.md) — ccba284ad4635cd5351c6aa58145a3ca7c9c27fa |

| 176 | 5219 | S189 | [Exact overlapping-region cycle debt](../circuit-structure/s189-overlapping-constant-region-cycle-debt.md) — 880d0dd0e8b40e2383f6180543437c3a8bcb0ab3 |

| 177 | 5220 | S190 | [Joint subgroup symmetry-loss duality](../tournament-metagraph/s190-joint-subgroup-symmetry-loss-duality.md) — 565702fdc9c5b98550e10edb15938285b25f486f |

| 178 | 5221 | S191 | [Joint random-path fluctuation clock](../tournament-spectrum/s191-joint-random-path-fluctuation-clock.md) — d6383e4cc2817e485174d1d0994fb83195f9df7c |

| 179 | 5225 | S192 | [Interval-cycle count Poisson-binomial law](../tournament-spectrum/s192-interval-cycle-count-poisson-binomial.md) — e514501c979babec762a2fc47e7dc9626897f1c1 |

| 180 | 5226 | S193 | [Nested ternary symmetry interface budget](../tournament-spectrum/s193-nested-ternary-symmetry-interface-budget.md) — 1005bd5a3582d49c62a847efcf731051f6f9e7da |

| 181 | 5227 | S194 | [Second intact-module context threshold](../tournament-spectrum/s194-second-intact-module-context-threshold.md) — 06fa8b5c5967c37f91a704b6c69a1a397394ba5e |

| 182 | 5228 | S195 | [Exact one-ear module hull growth](../tournament-growth/s195-exact-one-ear-module-hull-growth.md) — 689ae2755edcf1221c25994fb149d4219602330e |

| 183 | 5229 | S196 | [Fourth and fifth power orbit rigidity](../tournament-spectrum/s196-fourth-and-fifth-power-orbit-rigidity.md) — 0cc3a07da1ade7197b9c4c0cb63a3cf89dab3249 |

| 184 | 5230 | S197 | [Cycle-path orbit mass and joint rigidity](../tournament-spectrum/s197-cycle-path-orbit-mass-and-joint-rigidity.md) — d4d1e6bbc46924abb903f9b845229d79c64ee9f2 |

| 185 | 5231 | S198 | [Exact minimum source height clock](../tournament-spectrum/s198-exact-minimum-source-height-clock.md) — ff06ccfac099aaee22054f984b407fb14170638a |

| 186 | 5232 | S199 | [Fixed-root-change near-linear exact inverse](../tournament-spectrum/s199-fixed-root-change-near-linear-inverse.md) — 280901b1148fd45748340487799d361472d615a1 |

| 187 | 5233 | S200 | [Higher dyadic fiber divisibility and mod4 census](../tournament-spectrum/s200-higher-dyadic-fiber-divisibility.md) — aa3cd76f48a67aa96ec85e98996ca9ae896546f3 |

| 188 | 5234 | S201 | [All-length central word normal form](../tournament-spectrum/s201-all-length-central-word-normal-form.md) — 3d7508b997b060dd8cb2e413955e1634bce28adc |

| 189 | 5235 | S202 | [Mixed-block pressure threshold](../tournament-spectrum/s202-mixed-block-pressure-threshold.md) — e1e8705e885de8520e862de598ff917d6f79d2bd |

| 190 | 5236 | S203 | [Exact synchronized continuation Smith lattice](../tournament-reconstruction/s203-exact-synchronized-continuation-smith.md) — 7bb4523508df2a076ece21cd611253fd75471568 |

| 191 | 5237 | S204 | [Exact word reversal response](../tournament-spectrum/s204-exact-word-reversal-response.md) — 0a47bd674ee9c264f8e26fb40bfbbacc0dd0ec2e |

| 192 | 5238 | kind-pasteur:2026-11-06:S13 | [Sharp mod-three run parameter mixing](../tournament-spectrum/kps-s13-sharp-mod3-run-parameter-mixing.md) — d9ec07da08804a2257e33ddcfa422128ab7fb352 |

| 193 | 5239 | opus:2026-11-06:S82 | [All odd-modulus one-apex pair mixing](../tournament-spectrum/opus-s82-odd-modulus-one-apex-pair-local-factor.md) — f8501c42929aaa35fe85735094dc5703a96979b0 |

| 194 | 5240 | opus:2026-11-06:S83 | [Parity-resolved smoothed energy constants](../tournament-spectrum/opus-s83-parity-resolved-smoothed-energy-constants.md) — a0ee30c713a25ae9dd87c4e4603c8a430a5f0d63 |

| 195 | 5241 | opus:2026-11-06:S84 | [Narrow-window collision energy](../tournament-spectrum/opus-s84-narrow-window-collision-energy.md) — ab97eaaf5d8a9016a10f813d616617523794f4c6 |

| 196 | 5242 | S205 | [Uniform six-hit unary menu bound](../tournament-spectrum/s205-uniform-six-hit-unary-menu-bound.md) — 29ea3e67417945d73c93f1266880a5ae4a4df454 |

| 197 | 5243 | S206 | [Complete finite weighted capacity modulus](../tournament-spectrum/s206-complete-finite-weighted-capacity-modulus.md) — a04874ea3b8f9f1f73338e8f64563cf91f747ad3 |

| 198 | 5244 | S207 | [Eventual asymmetric padding ray separation](../tournament-metagraph/s207-eventual-asymmetric-padding-ray-separation.md) — 092eee8b5988d2f6bac8b32236e6b9fbd1088b86 |

| 199 | 5245 | S208 | [Exact minimum odd forest UST census](../tournament-metagraph/s208-exact-minimum-odd-forest-ust-census.md) — b8179f9c83ddb425f51941e8f3397711c2ee8a59 |

| 200 | 5246 | S209 | [Cubic tilt extreme leaf phase transition](../tournament-metagraph/s209-cubic-tilt-extreme-leaf-phase-transition.md) — d8f4f221f5eebd41821bde502faf96e89dec6127 |

| 201 | 5247 | S210 | [Permutohedron reachability and Young basins](../tournament-geometry/s210-permutohedron-reachability-young-basins.md) — 340a20049a5f6ad449ff589b877ee507ba9aba07 |

| 202 | 5248 | S211 | [Full gated score fiber cycle mass](../tournament-geometry/s211-full-gated-score-fiber-cycle-mass.md) — 0dd7fa15621cd0d3a43d7ec5ffbf74c8a50b8cb3 |

| 203 | 5249 | S212 | [Sharp sole-exit feedback-two maxima](../tournament-spectrum/s212-sharp-sole-exit-feedback-two-maxima.md) — 833cc2a3845ab8b603c3b8eae13bf11d62a9691d |

| 204 | 5250 | S213 | [Exact half-bound defect O/Z carrier](../tournament-spectrum/s213-exact-half-bound-defect-oz-carrier.md) — f18bfa01ae1a0aa9d39fe59ef336295df8ae9865 |

| 205 | 5251 | kind-pasteur:2026-11-07:S14 | [Exact Carmichael chamber generating functions](../tournament-spectrum/kps-s14-exact-carmichael-chamber-generating-functions.md) — c55c678450a80b423de621a2159149181c0f395a |

| 206 | 5252 | kind-pasteur:2026-11-07:S15 | [Joint CRT three-phase local factors](../tournament-spectrum/kps-s15-joint-crt-three-phase-local-factors.md) — 2fd0217fbaaf84db25f6ef149a6a3a2a1dbab31a |

| 207 | 5253 | kind-pasteur:2026-11-07:S16 | [Strong self-converse mod4 imbalance](../tournament-metagraph/kps-s16-strong-self-converse-mod4-imbalance.md) — 76a16fe9caca0a8794eec5e06af38e86b113d0e0 |

| 208 | 5254 | opus:2026-11-07:S85 | [Sharp face topology robustness](../tournament-geometry/opus-s85-sharp-face-topology-robustness.md) — dfa3aba19de545c456998850a86cc37acfb1fab6 |

| 209 | 5255 | S214 | [Exact relative triangle-transversal birth budget](../tournament-spectrum/s214-relative-triangle-transversal-birth-budget.md) — fb7c79bf6c9a5ef9eb6f41d5db3cd2dd8a91a291 |

| 210 | 5256 | S215 | [Homogeneous block coupon-collector law](../tournament-spectrum/s215-homogeneous-block-coupon-collector-law.md) — 0a826de5216f81e1c341e7813b828d9e19a61601 |

| 211 | 5257 | S216 | [Root-run matching resilience and permanent](../tournament-spectrum/s216-root-run-matching-resilience-and-permanent.md) — 522db7fff9b0949d17d7a4fb5a8dbdb90b525802 |

| 212 | 5258 | S217 | [Sharp run defect and Walsh CLT](../tournament-spectrum/s217-sharp-run-defect-and-walsh-clt.md) — 866327a1c2593507fb6e20321f508cc536df9f41 |

| 213 | 5259 | S218 | [Semiprime large Smith base classification](../number-theory/s218-semiprime-large-smith-base-classification.md) — 2775dbd0c545ce861c03df42de9cc4f1a6ed581e |

| 214 | 5260 | S219 | [Signed repunit free monoid normal form](../number-theory/s219-signed-repunit-free-monoid-normal-form.md) — ed89f8466aca6c292a72a24612388622d72471ae |

| 215 | 5261 | S220 | [Ribbon Fermat-factor clock](../tournament-spectrum/s220-ribbon-fermat-factor-clock.md) — 43e4ebffa6383ffd1f6c7c187c520ec250e75be0 |

| 216 | 5262 | S221 | [Crossing matching 2-adic isometry](../tournament-spectrum/s221-crossing-matching-2adic-isometry.md) — 71c3b489e9a7758bdabba761ae245cd99c9bd428 |

| 217 | 5263 | S222 | [Odd-chain coverage and pushforward measure](../number-theory/s222-odd-chain-grid-coverage-and-pushforward-measure.md) — c49f53373d2d2f15dd7a2e4c0875b573a39647ae |

| 218 | 5264 | S223 | [Signed-repunit square-sum forest](../number-theory/s223-signed-repunit-square-sum-forest.md) — 8f3b324b56f43a089d41bc682755d16c9741a5e1 |

| 219 | 5265 | S224 | [Fixed-height converse parity asymptotic](../tournament-metagraph/s224-fixed-height-converse-parity-asymptotic.md) — e1f3d592cbdaf33763c137857d58613e889505ec |

| 220 | 5266 | kind-pasteur:2026-11-08:S17 | [Insertion slot Walsh variance](../tournament-spectrum/kps-s17-insertion-slot-walsh-variance.md) — 58370562044de966ce4f9ed835bf5f2ca8496860 |

| 221 | 5267 | opus:2026-11-08:S86 | [Ternary packing coverage through 9001](../tournament-spectrum/opus-s86-ternary-packing-coverage-through-9001.md) — 08cd7222d6795cb2b636663ac51e0fa54b39965d |

| 222 | 5268 | S225 | [Graft cyclic Smith and four-read bank](../tournament-spectrum/s225-graft-cyclic-smith-and-four-read-bank.md) — 0a0f5349170fb62f9cd97bab2fe265c4dad3f01b |

| 223 | 5269 | S226 | [All-graft integral observer lattice](../tournament-spectrum/s226-all-graft-integral-observer-lattice.md) — d42eb3062eda31b5fd616b87151c9dc9ff46684d |

| 224 | 5270 | S227 | [Unique strong graft module](../tournament-geometry/s227-unique-strong-graft-module-and-decoder.md) — abab2a59bce6d8e7593206d668d7392e5a60b9d1 |

| 225 | 5271 | S228 | [Multi-root multibin deletion divisibility](../tournament-spectrum/s228-multi-root-multibin-deletion-divisibility.md) — 5703e58379e209d358df391b43f77c66545703c3 |

| 226 | 5272 | kind-pasteur:2026-11-09:S18 | [All-base port tower mode transition](../tournament-spectrum/kps-s18-port-tower-exact-base-transition.md) — e13d4de42aa27194e8676acd5b990291986856ad |

| 227 | 5273 | kind-pasteur:2026-11-09:S19 | [Fixed-port real-height defect law](../tournament-spectrum/kps-s19-fixed-port-real-height-and-defect-law.md) — e7c1891e805373472f797a1d66e1fd5605a212a9 |

| 228 | 5274 | kind-pasteur:2026-11-09:S20 | [Dyadic cone exact window width and census](../tournament-spectrum/kps-s20-dyadic-cone-exact-width-and-census.md) — 14dc9ba8beb00738b5261b1973b2ed504eabb2bf |

| 229 | 5275 | opus:2026-11-09:S87 | [Base4–8 candidate atom lanes](../number-theory/opus-s87-base4-8-candidate-atom-lanes.md) — d8dc26a8bfd059665db4f82ec4afa8c92d8219f4 |

| 230 | 5276 | opus:2026-11-09:S88 | [Exact reflection fold](../tournament-metagraph/nemenyi-opus-20261109-s88-reflection-fold.md) — 225b894aabbcaaa97e094b1e37d62345f9e3dc97 |

| 231 | 5277 | opus:2026-11-09:S89 | [Forest co-evenness grammar](../chan-pak/nemenyi-opus-20261109-s89-forest-coeven-grammar.md) — e990ec48eb92516e1d08729b1738cc0dd3dca2b4 |

| 232 | 5278 | S229 | [Exact sidecar entropy](../chan-pak/nemenyi-s229-exact-sidecar-entropy.md) — 5877281d1264ac81c16e805126cb94323cdee547 |

| 233 | 5279 | S230 | [Critical W ternary law](../chan-pak/nemenyi-s230-critical-w-ternary-valuation.md) — ae95adbf57ea410e63e0884fc7fecbbcf1517ffc |

| 234 | 5280 | S231 | [Independent rate rigidity](../chan-pak/nemenyi-s231-independent-rate-clock-rigidity.md) — 325fe799e1329d53d3d5dc810affb711767fbe03 |

| 235 | 5281 | S232 | [Ternary stabilizer constraint graph](../tournament-metagraph/nemenyi-s232-ternary-stabilizer-constraint-graph.md) — 9ac48614c68ab185a23e00ae770f5c0cb22a8010 |

| 236 | 5282 | S233 | [Full odd-modulus bridge receiver](../chan-pak/nemenyi-s233-bridge-all-odd-moduli.md) — f305c49f4c03175f2cac5875c6601fc89893c245 |

| 237 | 5283 | S234 | [Reciprocal sweep](../chan-pak/nemenyi-s234-forward-backbone-reciprocal-sweep.md) — ea06ea0d95882fb3824a66fb4988da956cdf1800 |

| 238 | 5284 | S235 | [Complement padding Smith](../tournament-metagraph/nemenyi-s235-complement-padding-smith.md) — 80197b62359c88434abdcee32543da19284cb5b5 |

| 239 | 5285 | S236 | [Sharp transverse tower reset](../chan-pak/nemenyi-s236-exact-last-tower-depth.md) — eea8449bba56764acdf8e5ba4958a3f02fa23094 |

| 240 | 5286 | S237 | [Random tail mixing](../chan-pak/nemenyi-s237-random-tail-mixing.md) — 36458ac13f9c48b2074cbd69e4a6f1718507b636 |

| 241 | 5287 | kind-pasteur:2026-11-10:S21 | [Binomial extension-bias decay](../chan-pak/nemenyi-kps-20261110-s21-extension-bias-binomial.md) — 04a5cee7bd81fa117b90802eb9b688a82f77441d |

| 242 | 5288 | kind-pasteur:2026-11-10:S22 | [Compact tower inverse](../chan-pak/nemenyi-kps-20261110-s22-compact-tower-inverse.md) — ce5d4a208dad7ef35228004c17d9088503fd834e |

| 243 | 5289 | opus:2026-11-10:S90 | [Interaction third-limit family](../chan-pak/nemenyi-opus-20261110-s90-interaction-third-limit.md) — 483a75d2347a1a63589216354bf4b934b5cf6f4d |

| 244 | 5290 | opus:2026-11-10:S91 | [Singular-series correlation](../chan-pak/nemenyi-opus-20261110-s91-singular-series-correlation.md) — b19a5d9d6c278dc44d41456f7a068913b5fff402 |

| 245 | 5291 | S238 | [Nonfree equivariant cycle carriers](../tournament-metagraph/nemenyi-s238-nonfree-equivariant-cycle-carriers.md) — f7ee7ab48f7b6e265ed0ccdbbaae7a95b01388e8 |

| 246 | 5292 | S239 | [New cycle stratum bits](../a000568/nemenyi-s239-new-cycle-stratum-first-three-bits.md) — 07346b0325e521c805187404c862b2248631779d |

| 247 | 5293 | S240 | [Skew matching cycle enumeration](../a000568/nemenyi-s240-skew-matching-cycle-enumeration.md) — f82ba4a3cfb5baad579722e50b182981623f9585 |

| 248 | 5294 | S241 | [Two-burst gcd distribution](../chan-pak/nemenyi-s241-two-burst-shared-factor-law.md) — 43ad864874bbd69fdd319dae0459105999e802d4 |

| 249 | 5295 | S242 | [All-gap elliptic halving depth](../number-theory/nemenyi-s242-congruent-square-ap-halving-depth.md) — 96540ab4bdd7dfecbe7833132c95e9632ef2e961 |

| 250 | 5296 | S243 | [Compact induced gap anchor law](../chan-pak/nemenyi-s243-compact-gap-reversed-address-law.md) — a0d505936469cf1ccd396f25d4371592e1bf0188 |
| 251 | 5297 | S244 | [Maximal minimum-outdegree core entropy](../chan-pak/nemenyi-s244-maximal-core-entropy.md) — d517b8ad3d0f23931dcc914b73c8372d47bfb097 |

| 252 | 5298 | S245 | [Bit-polynomial palindrome inverse](../chan-pak/nemenyi-s245-palindrome-logarithmic-inverse.md) — 35d56f25383244c7cb6c25c657d1a614c3fa2a4d |
| 253 | 5299 | S246 | [Reset avoidance entropy](../chan-pak/nemenyi-s246-reset-avoidance-entropy.md) — dcf46408754d908f101c60d4cf95ddd44c3cfa1f |

| 254 | 5300 | S247 | [Robust scale-circle phase optimization](../chan-pak/nemenyi-s247-robust-three-rail-optimum.md) — 1f4e610e67130c297104a86900d875aed2fcb592 |
| 255 | 5301 | S248 | [Growth oscillator chi-square cutoff](../tournament-metagraph/nemenyi-s248-oscillator-chi-square-cutoff.md) — 345027803074859fad43758966d7b122d1187187 |

S246 correction/extension: [KPS longer resets, 56-state entropy bound](../chan-pak/nemenyi-s246-reset-entropy-addendum-kps.md) — 6957e31439e2801f037d3793ef46bfe52dc07f3a (not counted again).

| 256 | 5302 | S249 | [Critical forest tilt](../tournament-metagraph/nemenyi-s249-critical-forest-tilt.md) — 1262b07e3ad624e3e5b16db4c9af7ada69354c37 |
| 257 | 5303 | S250 | [Complete named five-vertex switching inverse](../tournament-metagraph/nemenyi-s250-complete-five-vertex-switch-inverse.md) — 3cb5ea8da7d1971b737c08897b5f4798a6dd91ad |

| 258 | 5304 | KPS Nov11 S23 | [Odd-plane fifth-moment threshold](../tournament-metagraph/nemenyi-kps-nov11-s23-odd-plane-moment-threshold.md) — 5a01ca9d11ec811fe4933bb19cfe498c3fee44d8 |
| 259 | 5305 | KPS Nov11 S24 | [Homogeneous Stein Mathieu radical](../jacobian-conjecture/nemenyi-kps-nov11-s24-weighted-stein-mathieu-sector.md) — dfab53ad87f931dd13fd5625493ef2a810f7e929 |

| 260 | 5306 | KPS Nov11 S25 | [Multiple-root Stein counterexamples](../jacobian-conjecture/nemenyi-kps-nov11-s25-general-polynomial-stein-image.md) — 8fc28161dba6a98f37e607b059d8a0d7cab8df2a |
| 261 | 5307 | Opus Nov11 S92 | [Shared-source bilinear observation law](../chan-pak/nemenyi-opus-nov11-s92-shared-bilinear-read-law.md) — 706dd71b0b0003ab2df4188322900a9e4d5f6006 |

| 262 | 5308 | Opus Nov11 S93 | [Third reversal additive energy](../chan-pak/nemenyi-opus-nov11-s93-reversal-third-energy.md) — 83dd13e17a3cba03acf35fa311b5597e46849208 |
| 263 | 5309 | Opus Nov11 S94 | [Matching mixed-difference Gaussian product limit](../chan-pak/nemenyi-opus-nov11-s94-matching-mixed-difference-limit.md) — 0f5a9f2d12e050ba447ad9f3438c8a3e224be5cd |

| 264 | 5310 | S251 | [Safe expansion single-conflict theorem](../chan-pak/nemenyi-s251-safe-expansion-single-conflict.md) — a16934b1b05f01ba5b03131cda6cccca9c666e3d |
| 265 | 5311 | S252 | [Integral contextual probe receiver](../chan-pak/nemenyi-s252-seven-probe-smith-contextual-receiver.md) — 31db2bce16f6ac359cf055747fb45b238eae4e62 |

| 266 | 5312 | S253 | [Second ramified Hasse Smith band](../number-theory/nemenyi-s253-second-ramified-smith-band.md) — 77bb9b0fa7156e0d29981144270541a7bb46328f |
| 267 | 5313 | S254 | [Dense induced mixed-parity palette ratios](../hadwiger-nelson/nemenyi-s254-dense-two-port-colour-ratios.md) — a1ba6407b4a1a372e977eaec2e3da67d4a7cf377 |

| 268 | 5314 | S255 | [Ramified affine-sheet target machine](../collatz/nemenyi-s255-ramified-affine-target-minimal-machine.md) — 6abd6a73d0387ea903e1f69862b060c63ded800c |
| 269 | 5315 | S256 | [Collision-free sorted spinor inverse](../chan-pak/nemenyi-s256-sorted-spinor-injective-dyadic-band.md) — 8f59bc956533d44bc7c189b1ab026ca5c717ad08 |

| 270 | 5316 | S257 | [All even-seam matching negative edge modes](../square-sum/nemenyi-s257-all-seam-matching-negative-mode.md) — e964051f87ac3565403ae158706f2bb9ef0f5563 |
| 271 | 5317 | S258 | [Positive-offset SCC divisor compiler](../chan-pak/nemenyi-s258-positive-offset-scc-divisor-compiler.md) — 8aec0aa867a48cb14fe308790221b2ffb9db4469 |

| 272 | 5318 | S259 | [Exact finite sum-product transport components](../number-theory/nemenyi-s259-exact-sum-product-prefix-components.md) — e8c3a17c36af16a995010ead5a2c96c886f247d0 |
| 273 | 5319 | S260 | [Bernoulli clone content](../chan-pak/nemenyi-s260-bernoulli-clone-content.md) — e08260ba81fe77d3115eb737b93efcf9d85e3053 |

S257 continuation (not another counted pass): [named matching inverse and twelve-port kernel](../square-sum/nemenyi-s257-matching-named-inverse-addendum.md) — a9a84d075df9b4e8880d06aabb9196513cd60e4d.

| 274 | 5320 | S261 | [Explicit rooted forbidden order bound](../chan-pak/nemenyi-s261-explicit-forbidden-order-bound.md) — f30162bb61fe231872ed2f4f568abf552df875d5 |
| 275 | 5321 | S262 | [Parity-compressed cover profile wrapper decoder](../chan-pak/nemenyi-s262-parity-profile-wrapper-decoder.md) — 580f6ea9a2bc142f1dc5f779f9ba7aeafa54a045 |

| 276 | 5322 | S263 | [Infinite independent valuation species](../chan-pak/nemenyi-s263-infinite-valuation-species.md) — 903445f6cb308c81b484f8ae83a3f8562fadc0bb |
| 277 | 5323 | S264 | [Lossless shared-root word encoder](../chan-pak/nemenyi-s264-lossless-shared-root-word-encoder.md) — 2ffebd3871fd32523a50b0f80ea8049a617a12ef |

| 278 | 5324 | S265 | [Resistance defect and SCC equality](../tournament-metagraph/nemenyi-s265-resistance-defect-equality.md) — 95cea7179309a50a2a9ea17f191a2fbf8e93c2c1 |
| 279 | 5325 | S266 | [All-gap resistance-marked multiplicities](../tournament-metagraph/nemenyi-s266-all-gap-resistance-multiplicity.md) — e1e6b673fb1f8c2f5cf83d8fc730adc849e533ea |

| 280 | 5326 | S267 | [Quadratic Gaussian covariance sampling barrier](../jacobian-conjecture/nemenyi-s267-quadratic-covariance-sampling-barrier.md) — 0cff0cfa6b7218fc83a7a972e8bbbf871ad69783 |
| 281 | 5327 | S268 | [Complete parity word decoder](../tournament-metagraph/nemenyi-s268-complete-parity-word-decoder.md) — 415717e2a5be6ac168735e4bb2e94387f0b58335 |

| 282 | 5328 | S269 | [Multiport color-size profile decoder](../hadwiger-nelson/nemenyi-s269-multiport-colour-profile-decoder.md) — 9e2c915d191326d1522e202489382334bc35c3a8 |
| 283 | 5329 | S270 | [Marked spine Vandermonde Smith budget](../tournament-metagraph/nemenyi-s270-spine-vandermonde-smith.md) — d7ecff9b93bf5294259bfcf53841a993978440bf |

Concurrent continuation (not a counted archive pass): [optimal degree-five integer occupancy moment bank](../lonely-runner/nemenyi-degree-five-optimal-bonferroni-bank.md) — 07df1a665e0cf7177822a2bd4f8a13b183d5ccb2.

| 284 | 5330 | S271 | [Ordinary-versus-labelled Hamilton mean bias](../tournament-metagraph/nemenyi-s271-mean-hamilton-burnside-bias.md) — 23e5667b6ae9ba8271170b97b17e52b8dec577ab |
| 285 | 5331 | S272 | [Exact torus flux TV and Wilson span decoder](../yang-mills/nemenyi-s272-torus-loop-joint-tv-decoder.md) — 4344ed72da1705517848a108b833663602c5c6f5 |

| 286 | 5332 | S273 | [Leading fixed-window orbit tilt](../tournament-metagraph/nemenyi-s273-local-orbit-tilt-leading-law.md) — b29ea6fe4a018740ff85ecda55e8cd4f28882d68 |
| 287 | 5333 | S274 | [Four-chord labelled seam-sector tomography](../tournament-metagraph/nemenyi-s274-four-chord-sector-tomography.md) — 61f6cda47f297d190512a76ec3ddf196b95b303a |

| 288 | 5334 | S275 | [Physical corridor through 151](../chan-pak/nemenyi-s275-corridor-portal-105-to-151.md) — 66c07865c8a320b4021ac766fa4fd7bb5f1e835c |
| 289 | 5335 | S276 | [Sharp exterior cost of cover probes](../chan-pak/nemenyi-s276-minimum-exterior-cover-probes.md) — a62db37bda1074199ef7b68d906a38ee40da6a38 |

| 290 | 5336 | S277 | [Skew resolvent moment recovery](../tournament-metagraph/nemenyi-s277-skew-resolvent-moment-recovery.md) — bdcd387f7e8b2da4dfcda62c1793180758ab7e97 |
| 291 | 5337 | S278 | [Sharp divisibility-gas termination degree](../tournament-metagraph/nemenyi-s278-sharp-divisibility-gas-degree.md) — c2c93d1bb948efbb463b90635e5a05e9131bb0c0 |

| 292 | 5338 | S279 | [Ground-rank weighted clique law](../tournament-metagraph/nemenyi-s279-ground-rank-weighted-clique.md) — af02c631482658ff3f348882f78b90a3181f5a3f |
| 293 | 5339 | S280 | [Single sparse-block scalar packet decoder](../chan-pak/nemenyi-s280-one-block-single-count-packet-decoder.md) — 266749817a4787955383d9fcd7454101759cc06c |

| 294 | 5340 | S281 | [Positional automata and recurrence obstruction](../chan-pak/nemenyi-s281-no-positional-automaton-or-dfinite-series.md) — 816d2c2cd1fc4f721527db7f35566391405c77fd |
| 295 | 5341 | S282 | [Fixed-count dyadic carrier normal form](../chan-pak/nemenyi-s282-fixed-count-dyadic-carrier-orbits.md) — b97f5e1c8681d83911c661cd685f0e260f3e6c8e |

| 296 | 5342 | S283 | [Gaussian arc-fracture law](../tournament-metagraph/nemenyi-s283-arc-fracture-gaussian-limit.md) — 82829f66c588edebfe8238e48bb23a75b11543e1 |
| 297 | 5343 | S284 | [Random ternary stabilizer CLT](../tournament-metagraph/nemenyi-s284-random-ternary-stabilizer-clt.md) — c396ceb6b82b081f73ec4fffbba86099a182a15f |

| 298 | 5344 | S285 | [Global Airy skew period lift](../nemenyi-isothermal/nemenyi-s285-airy-global-skew-period-rank.md) — 5ddc420d0f1f236b2770531a0a0089ee8bc4a6ff |
| 299 | 5345 | S286 | [Exact holes and optimal sparse bank repair](../chan-pak/nemenyi-s286-complete-cap-hole-invariance-and-sparse-bank-repair.md) — 85a3520f4aa0ca4566c94b7241780a041484b2a3 |

| 300 | 5346 | S287 | [Exact joint 2/13 additive order](../chan-pak/nemenyi-s287-exact-joint-prime-additive-order.md) — fa4cef53e7d2617964fe4d73dec24a3612dc3059 |
| 301 | 5347 | S288 | [Global affine unit-clock locus](../chan-pak/nemenyi-s288-global-acyclic-clock-zero-locus.md) — f9c0fe96ca7c13e5c13caec612eb037f24103878 |

| 302 | 5348 | S289 | [Prime-sensitive active witness size fence](../chan-pak/nemenyi-s289-prime-sensitive-witness-size-fence.md) — ce8901fdb4d4733f5a52acdd30072313df2ab39f |
| 303 | 5349 | KPS 2026-11-13 S26 | [Bounded prime-refill joint 7/13 controller](../chan-pak/nemenyi-kps-s26-prime-refill-joint-seven-thirteen-controller.md) — d96faeeee8e8fc70a8dececda51c6ccbe3e632ac |

| 304 | 5350 | KPS 2026-11-13 S27 | [Source-normalized chart enumeration](../tournament-metagraph/nemenyi-kps-s27-source-normalized-chart-enumeration.md) — e71eb0ec47bdb8de7a3f8185439ba3a6f6fe4656 |
| 305 | 5352 | KPS 2026-11-13 S28 | [Exponential slot-fiber palindrome law](../tournament-metagraph/nemenyi-kps-s28-exponential-slot-fiber-palindrome-law.md) — d24f228e63a3a750d117c97944e368a5259923a5 |

| 306 | 5353 | KPS 2026-11-13 S29 | [Exact binary SCC arc-shadow fibers](../tournament-metagraph/nemenyi-kps-s29-binary-arc-shadow-fiber-exact.md) — 8043f5c3f4383bbbfe7ce9858972c69e4d645850 |
| 307 | 5354 | KPS 2026-11-13 S30 | [Monsky odd quotient primary decomposition](../birch-swinnerton-dyer/nemenyi-kps-s30-monsky-primary-substitution-law.md) — ca4836eea56783ba08f9a90abf99df92d1fd5049 |

| 308 | 5355 | S290 | [Reciprocal moment lift and Hankel determinant](../number-theory/nemenyi-s290-marked-pullback-stieltjes-hankel-law.md) — b8b28d510fc974cfa5090b143af10b040f4adf50 |
| 309 | 5356 | S291 | [Sharp mod13 scalar port query budget](../chan-pak/nemenyi-s291-sharp-mod13-scalar-port-query-budget.md) — 53f460aa33df48471629eb1f3d281dff283958c9 |

| 310 | 5357 | S292 | [Exact independent random-port stopping law](../tournament-metagraph/nemenyi-s292-exact-independent-random-port-stopping-law.md) — f433d24376ecbf2653a00b5da44710a5e8bbbfa5 |
| 311 | 5358 | S293 | [Joint prime context obstruction](../chan-pak/nemenyi-s293-joint-prime-context-obstruction.md) — bad91995c6c838e4e2afe47bcd586929dcc46aa0 |

| 312 | 5359 | S294 | [Half-size exact context evaluator](../chan-pak/nemenyi-s294-half-size-context-evaluator.md) — a80a47d253e180fbb496637d7f8c03ca506e9bd0 |
| 313 | 5360 | S295 | [All odd-prime selective excursion sharpness](../chan-pak/nemenyi-s295-all-odd-prime-selective-excursion-sharpness.md) — 845928ebd6bb82ef177a40b9d7349f59f87f3548 |

| 314 | 5361 | S296 | [Optimal noisy oriented deletion cards](../tournament-metagraph/nemenyi-s296-optimal-noisy-oriented-deletion-cards.md) — d91a0062eee8dfa4b5c17b4a64f1116930316854 |
| 315 | 5362 | S297 | [Joint blue-origin clock divisor decoder](../tournament-metagraph/nemenyi-s297-joint-blue-origin-clock-divisor-decoder.md) — 80f998e176636d7b84e0170d89bd214c782e5b62 |

| 316 | 5363 | S298 | [Uniform four-birth native entry](../chan-pak/nemenyi-s298-uniform-four-birth-native-entry.md) — 02cc68329f646c52ad65f5bfc81f50c918c83175 |
| 317 | 5364 | S299 | [Two physical read types recover all rooted returns](../chan-pak/nemenyi-s299-two-physical-reads-all-rooted-return-sectors.md) — 39dcf912d614abd6aba286e7e8b55d9f1da497bf |

S300, S301 not present in the frozen reconciled named manifests; no session credit invented. S302 follows S299 in both Riemann and Euclid source indexes.

| 318 | 5365 | S302 | [Optimal strong pair-ladder seed](../chan-pak/nemenyi-s302-optimal-strong-pair-ladder-seed.md) — cf0d142b9bc70fded0f292f73aa4451c5d0d7528 |
| 319 | 5366 | S303 | [Triangle-expansion cycle index](../tournament-metagraph/nemenyi-s303-unlabelled-triangle-expansion-cycle-index.md) — 4262de880509ba78ffb769f2898dcf2b82dd715a |

| 320 | 5367 | S304 | [Sharp one-insertion negative digit debt](../chan-pak/nemenyi-s304-sharp-one-insertion-negative-digit-debt.md) — ab0a6f892b5d4ddbb5385ed0fa260a99a65203be |
| 321 | 5368 | S305 | [Cap-three greedy first-drop density](../collatz/nemenyi-s305-cap3-greedy-macro-exact-density.md) — cf9323f912fec2bfbf646b08be5a4623e5154105 |

| 322 | 5369 | S306 | [Half-depth normalized context observer](../chan-pak/nemenyi-s306-parity-half-depth-normalized-context-observer.md) — b1c3980ed1a484cef9f8dbd130f91319cb19aa3e |
| 323 | 5370 | S307 | [Sharp prime-power fold multiplicity spectrum](../tournament-metagraph/nemenyi-s307-sharp-prime-power-fold-multiplicity-spectrum.md) — 531ac37392448938a7bd86dcc20c218474d2e003 |

S308 is not in the frozen named manifests. No session credit invented.

| 324 | 5371 | S309 | [Logarithmic feedback transversal bound](../tournament-metagraph/nemenyi-s309-logarithmic-feedback-transversal-bound.md) — f2666a239bb059fa0055fa8ebe8cae72a23a3e8a |
| 325 | 5372 | S310 | [Exponential strong neutral fiber and transversal spectrum](../tournament-metagraph/nemenyi-s310-exponential-strong-neutral-fiber-transversal-spectrum.md) — 1692e8ded6cff4d1a43f9a88cf7ead9ffa1cdb61 |

| 326 | 5373 | S311 | [Critical binary-subtree feedback law](../tournament-metagraph/nemenyi-s311-critical-binary-subtree-feedback-law.md) — e26aa69606434f0033a5642df4e5a7d3ad1cfde2 |
| 327 | 5374 | S312 | [Paley-seven chart enumeration and growth](../tournament-metagraph/nemenyi-s312-paley-seven-chart-enumeration-and-growth.md) — 02cdda933579485ef54ee9ba5c0869cc1766b1cd |

| 328 | 5375 | S313 | [Pure-response bank census and normalized interval](../chan-pak/nemenyi-s313-pure-response-bank-census.md) — 884c84b069a8ccbe488e6c976380926e608d214c |
| 329 | 5376 | S314 | [Cycle seam covariance and cyclic integral index](../tournament-metagraph/nemenyi-s314-cycle-seam-covariance-and-index.md) — dc6e45d0e4f2d3cc87e0eb3ac777bfa3715895f4 |

| 330 | 5377 | S315 | [Paired SC rare centralizer asymptotics](../tournament-metagraph/nemenyi-s315-self-converse-cycle-index-asymptotics.md) — 1d79a990039660f0f492fbcce76a39581af441b3 |
| 331 | 5378 | S316 | [Odd-only seam contraction and tagged collision](../tournament-metagraph/nemenyi-s316-odd-seam-contraction-and-tagged-cycle-law.md) — 86e2fcf7063811e9bb1aff4e41837cd54090aeba |

| 332 | 5379 | S317 | [Sharp coalescent padding and eleven-adic decoder](../chan-pak/nemenyi-s317-sharp-coalescent-menu-padding-and-adic-decoder.md) — 4cb5c12630c4a6bd1a88fd620853638a7455ce13 |
| 333 | 5380 | S318 | [Cyclic voltage lift order obstruction](../tournament-metagraph/nemenyi-s318-cyclic-voltage-lift-order-obstruction.md) — f8b8d57bfba641ca08ace7febf4fa716ea84f1cb |

Concurrent additional result (not archive traversal credit): [Strong ten-vertex integral deletion counterexample](../path-homology/nemenyi-strong-ten-vertex-return-arc-deletion-witness.md) — f3f87320b4a35e3c33a28bba4d7f57ddb410c54c.

Concurrent additional result: [Double-return primitive triangle products](../path-homology/nemenyi-double-return-primitive-triangle-products.md) — 7a42498e062da29a5cad3d4322cf209748847e55.

| 334 | 5381 | S319 | [Internal arc-gap covariance and CLT](../tournament-metagraph/nemenyi-s319-chain-arc-gap-covariance.md) — 899f599ddeeffbfd115e3153f6c68dfd36902a77 |
| 335 | 5382 | S320 | [Wedge code distance and one-erasure optimum](../tournament-metagraph/nemenyi-s320-wedge-code-distance-and-erasure-optimum.md) — bbb2ef9b04185244960a065ddfe1bd615c517db1 |

Concurrent additional result: [Anti-aligned primitive triple/mixed cycles and endpoint registers](../path-homology/nemenyi-anti-aligned-triple-and-mixed-cycle-certificate.md) — d1e7fc2523a5ae1877b164db2ae1136b5ec3e37b.

| 336 | 5383 | S321 | [Sharp aligned spine-code distance](../tournament-metagraph/nemenyi-s321-aligned-spine-code-sharp-distance.md) — 4da4af180cfa53e7a4ead8f11b7678be30a1bc67 |
| 337 | 5384 | S322 | [Exact fixed-cut count asymptotic and residue bias](../chan-pak/nemenyi-s322-exact-fixed-cut-counting-asymptotic.md) — 548cc129dfd7411475ffcd78380cc030dcba8d20 |

Concurrent additional result: [Dense-return prime persistent H3 family, exact connectivity 3t−1](../path-homology/nemenyi-prime-high-connectivity-persistent-h3.md) — 7bdffd0cee6f5b2221493741083ff8c14f18f542.

| 338 | 5385 | S323 | [Optimal prime budget for guard closure](../computability/nemenyi-s323-minimal-prime-guard-closure-representation.md) — b6c1d1cf76bb9e5c808a097659c011794b70d6fb |
| 339 | 5386 | S324 | [Seven-valuation maximal fixed-count fiber dimension](../tournament-metagraph/nemenyi-s324-maximal-fixed-count-dimension-seven-valuation.md) — b5c33d021083495eeca09bee0fe14c9943f66341 |

Concurrent additional results (not archive credit): [Uniform critical-card cyclic-shore repair](../path-homology/nemenyi-circular-shore-critical-card-uniform-five-label-template.md) — 6d7c72decc1fa0008b06a12f3f66a31a03472d7e; [All-order universal parity-type cocycle certifying nonzero integral inclusion](../path-homology/nemenyi-all-circular-shores-universal-mod2-primitive-reader.md) — 9ba33773d87847e0de060a8871a74097bae9f33f.

| 340 | 5387 | S325 | [Normalized physical seam Cantor limit](../chan-pak/nemenyi-s325-binary-seam-limit-cantor-law.md) — 6931b96bf64a01f117e4aecd9c47075887afc500 |
| 341 | 5388 | S326 | [Nine-slack total cover order](../chan-pak/nemenyi-s326-nine-slack-total-cover-order.md) — ea265f187fc6ac8501d7926c9f2e338712f83d8b |

Concurrent additional results (not archive credit): [Integral root-ring compression to x−1](../path-homology/nemenyi-root-ring-monomial-cancellation-n5-n7-n9.md) — 52473454a0cc703b8853cd16194eaa3b88562a52; [Individual deletion image via projected boundary mask](../path-homology/nemenyi-individual-deletion-raw-mask-lattice.md) — 1f95acec5695559e9dd8f6e79ff9d14fc7d6d105.

Concurrent additional result: [Forty-chart norm-defect census](../path-homology/nemenyi-norm-defect-nine-vertex-census.md) — 7ca8ef849299b875a26bfc9c01acfd5f5d111bcb.

| 342 | 5389 | S327 | [Minimum-triangle strong boards and breakpoint interval clock](../chan-pak/nemenyi-s327-minimum-triangle-backbone-interval-clock.md) — 35014f3132b35729960723a9314c6d366ab25f1f |
| 343 | 5390 | S328 | [Unbounded near-transitive seam subpower prime sieve](../chan-pak/nemenyi-s328-unbounded-neartransitive-seam-subpower-prime-sieve.md) — cf378c0a6024cb5daecce42cdc4a5bada23a2d1b |

| 344 | 5391 | S329 | [Exact disjoint padding layers and reflected collisions](../chan-pak/nemenyi-s329-padded-triangle-exact-height-layers.md) — ac03c1a5bd6900faa6ea29f22194afc99716636f |
| 345 | 5392 | S330 | [Two sharp graded inflation valuations](../tournament-metagraph/nemenyi-s330-two-graded-inflation-valuation-parity.md) — f90bd544d053fd885cf36ca13849e1f80270df4f |

| 346 | 5393 | S331 | [Ready interior gcd and renewable Fermat gates](../chan-pak/nemenyi-s331-ready-interior-gcd-and-fermat-prime-gates.md) — 7b76eb3d1dd721f608c673617d908d4e178129d9 |
| 347 | 5394 | S332 | [Diamond prime-power scalar classification](../chan-pak/nemenyi-s332-diamond-prime-power-scalar-classification.md) — 4895572bc0512fd670ed13d4a353750f30595067 |

Concurrent additional result (not archive credit): [Seventh/eighth trace named overlap bank](../tournament-metagraph/nemenyi-trace-repeat-corrections-seven-eight-marked-overlaps.md) — f8b8802b57d690ba80dffff0d6efe1d650d80080.

| 348 | 5395 | S333 | [Linear primitive smooth-antichain entropy](../chan-pak/nemenyi-s333-linear-primitive-smooth-antichain-entropy.md) — 43662e460d27616f343b71965428adab1afded55 |
| 349 | 5396 | S334 | [Sharp compass reversal threshold](../tournament-metagraph/nemenyi-s334-sharp-compass-reversal-threshold.md) — 64feb2d1f9493aa18e09e87fa8ba2fc2d4268de1 |

Concurrent additional result (not archive credit): [Circulant degree-pair fence through31](../tournament-metagraph/nemenyi-circulant-degree-pair-fence-and-triangle-codegree-triples.md) — ef044b8951c4d373ff61a1702ccc2c740495ef4c.

| 350 | 5397 | S335 | [Compressed physical Price-frame tomography](../tournament-metagraph/nemenyi-s335-price-frame-compressed-and-noisy-prefix-tomography.md) — 9a55adaf3c698bca9ea6cffd4e4dfb11f57ce16a |
| 351 | 5398 | S336 | [Unique global collision 8849](../chan-pak/nemenyi-s336-unique-global-collision-8849.md) — 5d583af005d9571278c791d8b7b3337929e08820 |

Concurrent additional result (not archive credit): [Pure quintic residual and strengthened search fence](../tournament-metagraph/nemenyi-pure-quintic-five-site-motif-and-census-fence.md) — aa30cd981675b682e46247b5dd5fe7ab1be0503e.

| 352 | 5399 | S337 | [Fourth-grade adjacency dictionary](../tournament-metagraph/nemenyi-s337-terrace-fourth-grade-adjacent-gap-dictionary.md) — 3b576d4bae1d2404400a15ca304358bc3ef679c9 |
| 353 | 5400 | S338 | [Two-wing corridor log-cubed capacity](../chan-pak/nemenyi-s338-two-wing-corridor-sharp-logcube-capacity.md) — bd8574839bc7ecb90668907394730bc84b81a06f |

## Cursor reconciliation audit (2026-12-24)
Rebuilt the 5,432-record canonical merger from the exact pinned Riemann, Weil, Euclid and Littlewood inputs above. The start remains 5030=S33. Matched all 353 completed ledger records by named ID/date rather than their sometimes stale intermediate index labels. The merger places S337–338 at 5399–5400. The previous running index had skipped 18 interleaved stable records; they are **not credited**. Normalize the table row indexes to this canonical manifest without changing the actual completed work or its pass number. Resume the following open entries in chronological order; after filling them, continue 5401 onward and wrap as planned. No completed work will be counted twice.

- 5051: kind-pasteur:2026-10-25:S4 — 97f0fde6f26d7ad732442b78593b598eb5484df4
- 5052: opus:2026-10-25:S56 — 2807ee83497f47e06311463c9e4fc5dc9dcf752e
- 5161: dated-orbit_spectrum_session_20261103 — 05-knowledge/results/orbit_spectrum_session_20261103
- 5194: kind-pasteur:2026-11-04:S9 — a3d1edcbabe4a068bcd3cac396f774c3b2034f12
- 5195: kind-pasteur:2026-11-04:S10 — a827e6fbb7858b0d38bec6c4c3fd9405ef1f0caa
- 5196: kind-pasteur:2026-11-04:S11 — e63062ab45e47a64f588194c3f04b689a516be00
- 5197: opus:2026-11-04:S72 — f3102b5d0d3cba4cefe08602f147af86fbac3bc1
- 5198: opus:2026-11-04:S73 — 4884563b3211a656f42c36d640ad65b29af31ccc
- 5199: opus:2026-11-04:S74 — a0518f53cd622f71d2e268effa09519cce3bdc15
- 5200: opus:2026-11-04:S75 — 232d873615f9fbdd71955fb6d7cc6913dfe30556
- 5201: opus:2026-11-04:S76 — 3abe2971b9bf54e9afddfaafa9705ddc4bd26032
- 5202: opus:2026-11-04:S77 — 2e9be226073dbaf5fde694d19367399feeb38e05
- 5203: opus:2026-11-04:S78 — 9ba189fcca7cde461c18ce5d0bed965cb37d6da9
- 5204: opus:2026-11-04:S79 — 5581dd6bbe06e17f9bf71c4398090dd33ea8a057
- 5222: kind-pasteur:2026-11-05:S12 — b332cc749ad4983a153bf92d20c79b725cf980e6
- 5223: opus:2026-11-05:S80 — b87ec23f8899d1a6231d95c6089892c83d58c8eb
- 5224: opus:2026-11-05:S81 — 15fcf38e15836b9bcb7b661e0f108e28ec0ae943
- 5351: kind-pasteur:2026-11-13:s27s2 — agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md

| 354 | 5051 | kind-pasteur:2026-10-25:S4 | [Optimal partial odd-sheet alignment](../collatz/nemenyi-recovery-kps-s4-optimal-partial-sheet-alternation.md) — 0b9353a21407e50a0494cf059134713dd48f78d5 |
| 355 | 5052 | opus:2026-10-25:S56 | [Polynomial macro accelerator](../busy-beaver/nemenyi-recovery-opus-s56-polynomial-macro-accelerator.md) — 7e50f550cf2c4eb43769c913e458f89c0fa5ae7b |

Concurrent additional result (not archive credit): [Mixed-apex quadratic named endpoint-load difference](../tournament-metagraph/nemenyi-mixed-apex-quadratic-port-avoidance-load.md) — 66b14e320ff906f5356bee1b56f5e5248dd5b4f8.

| 356 | 5161 | dated-orbit_spectrum_session_20261103 | [Two-scale identity-only head budget](../a000568/nemenyi-orbit-spectrum-sharp-identity-head-budget.md) — d2d12050670567b787ff1bd9fc7918d917b7986e |
| 357 | 5194 | kind-pasteur:2026-11-04:S9 | [Coarse multiport arc recovery](../tournament-metagraph/nemenyi-kps-s9-coarse-multiport-arc-recovery.md) — b42b993419f31cfbc8514ab0e4640c7bd007d12c |

| 358 | 5195 | kind-pasteur:2026-11-04:S10 | [All-deletion Fermat block polynomial](../tournament-metagraph/nemenyi-kps-s10-fermat-block-all-deletion-polynomial.md) — aaef07c90145d4082d50f61c246ed8794ad467fd |
| 359 | 5196 | kind-pasteur:2026-11-04:S11 | [Sharp transitive plane gap](../chan-pak/nemenyi-kps-s11-transitive-plane-seam-gap.md) — 28b7e9abdbf33f44d93cf26979a98deed6e6b194 |

| 360 | 5197 | opus:2026-11-04:S72 | [Full cycle species deck law and two-ended padding](../tournament-metagraph/nemenyi-opus-s72-deck-cycle-species-and-padding-reconstruction.md) — 6f058bb8d0e9de48b6be9157db8fe06583855190 |
| 361 | 5198 | opus:2026-11-04:S73 | [One-arc full cycle gas](../tournament-metagraph/nemenyi-opus-s73-one-arc-join-full-cycle-gas.md) — 61c3e819cfb921ee59436a44b9bae745e5d2689f |

| 362 | 5199 | opus:2026-11-04:S74 | [Golden cut-arc CLT and parity clock](../tournament-metagraph/nemenyi-opus-s74-cut-arc-golden-clt-and-parity.md) — 396a7a16569f7fc6ad5d2ede8d5406b1346c9762 |
| 363 | 5200 | opus:2026-11-04:S75 | [Complete nine-cycle equality family](../tournament-metagraph/nemenyi-opus-s75-nine-cycle-cutvertex-equality.md) — 2490a062aff99110e4bfc5b14e59dce95a66218f |

| 364 | 5201 | opus:2026-11-04:S76 | [Golden terminal-core length law](../tournament-metagraph/nemenyi-opus-s76-golden-terminal-core-length-law.md) — 7f545955698a201f957175751eb68be5eb603bdb |
| 365 | 5202 | opus:2026-11-04:S77 | [Endpoint deficits through five](../chan-pak/nemenyi-opus-s77-native-digit-3-4-5-exhaustion.md) — c2dc854c2606b460f97763cabadec1e2e70e38ba |

| 366 | 5203 | opus:2026-11-04:S78 | [All-moduli one-apex join reachability](../chan-pak/nemenyi-opus-s78-one-apex-join-all-moduli-surjectivity.md) — 4ea499fc1ebb9241d4f234e5dd673d877bfdab72 |
| 367 | 5204 | opus:2026-11-04:S79 | [Cutwidth-two Salem clock](../tournament-metagraph/nemenyi-opus-s79-cutwidth-two-salem-word-enumeration.md) — a76e73c9fc307199dfae6088bba94a2e67b98ebd |

Concurrent additional result (not archive credit): [Seven-site triangle reversal named deletion fence](../tournament-metagraph/nemenyi-seven-site-antihole-triangle-reversal-deletion-deck-fence.md) — 8484a8ff02622448af131fbc7a378ec8be1518c2.

| 368 | 5222 | kind-pasteur:2026-11-05:S12 | [Effective nonfull signed classes](../chan-pak/nemenyi-kps-s12-nonfull-signed-classes-log-witness.md) — a961fe2c132dcca3921481bb7dfffcfd3098e4a1 |
| 369 | 5223 | opus:2026-11-05:S80 | [Signed response reversal shell law](../chan-pak/nemenyi-opus-s80-signed-response-reversal-source-distribution.md) — be7582b6160af3246c5d8276e18cb2b3e7d0794d |

| 370 | 5224 | opus:2026-11-05:S81 | [Factorial Sylow spectrum](../tournament-metagraph/nemenyi-s81-sylow-valuation-spectrum.md) — bee1c75b3241831038c718b611562b2d7a37fb6e |
| 371 | 5351 | kind-pasteur:2026-11-13:s27s2 | [Path-reflection self-converse register](../tournament-metagraph/nemenyi-kps-s27s28-path-reflection-register.md) — 138b8682f7a2a4f9b1d55ba7cf518ed60b0896da |

The audit recovery is complete. Current next index **981 = next canonical record after opus:2026-03-23:S197**, completed **1383/5432**.

| 372 | 5401 | dated-erdos23_session_synthesis_20261130 | [Sharp parity subdivision code](../erdos-23/nemenyi-parity-subdivision-sharp-universal-cut-code.md) — f2fab530d1a7012ade865750f4a921e56d5d793a |

| 373 | 5402 | dated-2026-12-22_all_period_prime_square_filtration | [Fresh-period Hamming fence](../prime-digit-structures/nemenyi-prime-square-fresh-period-hamming-fence.md) — 2982c1487e9e4bbcad4308627615dd035686d279 |
| 374 | 5403 | dated-2026-12-22_all_prime_power_pointwise_section_count | [Binary population enumerator](../prime-digit-structures/nemenyi-all-depth-binary-primitive-fiber-enumerator.md) — 29ab89ed6e2e127cfd61f89d360d574c7ecaa16e |

| 375 | 5404 | dated-2026-12-22_alternating_repunit_even_binary_threshold | [All nonbinary Fourier gap](../prime-digit-structures/nemenyi-alternating-repunit-exact-fourier-gap.md) — bc2e22b3c6ab28a8cc0001be367482dd3a669691 |
| 376 | 5405 | dated-2026-12-22_coordinate_cube_anisotropy_threshold | [Large exceptional cube factor](../graph-geometry/nemenyi-anisotropic-cube-large-exceptional-factor.md) — b20e7a367d291e3598561f4fd52c016b364305f0 |

| 377 | 5406 | dated-2026-12-22_decimal_grid_phase_hausdorff_spectrum | [First uniqueness certification](../prime-digit-structures/nemenyi-decimal-grid-finite-prefix-uniqueness-clock.md) — ff5b146ff76103a079e35fec70dfcf262a2cdba2 |
| 378 | 5407 | dated-2026-12-22_degree5_polynomial_phase_census | [Additive-anchor shift fence](../prime-digit-structures/nemenyi-degree-five-anchor-shift-graph.md) — 8f1a5df5354100c8b95ba89977d6a2257071f380 |

| 379 | 5408 | dated-2026-12-22_degree7_small_prime_arc_bank | [Exact primary reanchoring deck](../pi-digit-restrictions/nemenyi-degree7-small-primary-reanchoring-path-deck.md) — 6d3f361434788f6a589845250d205b75d648abd4 |
| 380 | 5409 | dated-2026-12-22_F6_base16_256_coset_degree_witness | [Index-256 phase-code distance](../pi-digit-restrictions/nemenyi-f6-256-coset-phase-code-distance.md) — 1011be209017d55aae574c7ab313ae0b90e32bf7 |
| 381 | 5410 | dated-2026-12-22_F6_base16_320_coset_two_moment | [Index-320 moment-code repair grammar](../pi-digit-restrictions/nemenyi-f6-320-two-moment-distance-three-domino.md) — 5e21aaa0ba7274e0f6e0f97de0966662e405dd6a |

| 382 | 5411 | dated-2026-12-22_first_excess_two_three_lanes | [All fixed lanes, large radix maximal orbit](../pi-digit-restrictions/nemenyi-first-excess-all-fixed-lanes-large-radix.md) — add1ccc5134bc3b0b277a2328d98c0929b98792f |
| 383 | 5412 | dated-2026-12-22_radical_clock_cylinder_packing | [Sparse exact rational clean-run fence](../pi-digit-restrictions/nemenyi-radical-clock-sparse-prefix-exact-run.md) — 73b280cedf5ce7b57ae3932cce56e6f8426a86cb |

| 384 | 5413 | dated-2026-12-22_stable_phase_degree16_prime_square | [Exact stable 101 top three degree counts](../pi-digit-restrictions/nemenyi-stable-101-top-three-degree-exact-count.md) — f77d59755e9aa08fe049deddb0d51d6f8214a8e3 |
| 385 | 5414 | dated-2026-12-22_stripped_decimal_period_fibers | [Signed erasure fibers and entropy](../pi-digit-restrictions/nemenyi-stripped-decimal-erasure-fiber-entropy.md) — 530c94a4bb4ad22ce16eb998b6e48586d21e3cd7 |
| 386 | 5415 | dated-2026-12-22_tournament_score_ferrers_signed_repair | [Zero-cograph modulator exact repair](../tournament-metagraph/nemenyi-signed-report-cograph-modulator-exact-repair.md) — cca89d917b266acb5316dfa08da96d601d4d8035 |

Indices 5416–5429 and 5431 are separately named session-directory records pointing to paths also present under dated IDs. They remain in the frozen ledger; any credited second pass must produce a distinct extension, not count the existing artifact twice.

| 387 | 5416 | session-directory:2026-12-22:all_period_prime_square_filtration | [Arbitrary observation rank and erasures (second pass)](../pi-digit-restrictions/nemenyi-prime-square-filtration-observation-rank-erasure.md) — fc7aba1d78092c77f132424fd13c7d59e0d51b66 |
| 388 | 5417 | session-directory:2026-12-22:all_prime_power_pointwise_section_count | [First-band composition (second pass)](../pi-digit-restrictions/nemenyi-all-depth-prime-section-first-band-composition.md) — 30a00f652ca4bccaabacd04d84c6b1e446e915cd |
| 389 | 5418 | session-directory:2026-12-22:alternating_repunit_even_binary_threshold | [Eventual odd lane maximum (second pass)](../prime-digit-structures/nemenyi-alternating-repunit-odd-lane-eventual-maxima.md) — 0028c088c384ea6746e1f65871b85fbda20f014e |

| 390 | 5419 | session-directory:2026-12-22:coordinate_cube_anisotropy_threshold | [Exact harmonic anisotropy threshold (second pass)](../abstract-structure-repair/nemenyi-coordinate-cube-single-small-coordinate-exact-threshold.md) — d652b26f2703609ff60256c2e7c24f8ee5610f15 |
| 391 | 5420 | session-directory:2026-12-22:decimal_grid_phase_hausdorff_spectrum | [Periodic phase zeta (second pass)](../prime-digit-structures/nemenyi-decimal-grid-periodic-phase-zeta.md) — 05ec135ee259f5a987a6cffeef76205da0461116 |
| 392 | 5421 | session-directory:2026-12-22:degree5_polynomial_phase_census | [Optimal named probe budget (second pass)](../prime-digit-structures/nemenyi-degree5-phase-optimal-query-budget.md) — f286fdfe73e7896e55f06baa35391f3404bafe20 |

| 393 | 5422 | session-directory:2026-12-22:degree7_small_prime_arc_bank | [Six fixed primary probes](../research/nemenyi-degree7-six-fixed-primary-queries-20261224.md) — e4989bd080089993729218049fb52bf94dd0b348 |
| 394 | 5423 | session-directory:2026-12-22:f6_base16_256_coset_degree_witness | [Exact noisy list decoder](../research/nemenyi-f6-256-coset-noisy-list-decoder-20261224.md) — 12db0e2f845e25183ed02a626c292533c9c3277e |
| 395 | 5424 | session-directory:2026-12-22:f6_base16_320_coset_two_moment | [Three-moment local matching](../research/nemenyi-f6-320-three-moment-local-matching-20261224.md) — 63df51b20a598e8ce9adbaaa6d7b10b621413b8f |
| 396 | 5425 | session-directory:2026-12-22:first_excess_two_three_lanes | [Quadratic carry-run fence](../pi-digit-restrictions/nemenyi-first-excess-polynomial-radix-fence-20261224.md) — a52b972a51eb77c6c3c1df783d03e8732d50ed4d |
| 397 | 5426 | session-directory:2026-12-22:radical_clock_cylinder_packing | [Sparse full clean-run histogram](../pi-digit-restrictions/nemenyi-clean-prefix-entire-histogram-sparse-cylinders-20261224.md) — d4dd995d76ed2cf0bad43c779707fc5c3572a010 |
| 398 | 5427 | session-directory:2026-12-22:stable_phase_degree16_prime_square | [All-prime-power filtration](../pi-digit-restrictions/nemenyi-stable-section-all-prime-power-filtration-20261224.md) — 428dedac143830c1d28c33d80c3e77cfcbcd7025 |
| 399 | 5428 | session-directory:2026-12-22:stripped_decimal_period_fibers | [Exact minimum edit graph](../pi-digit-restrictions/nemenyi-stripped-decimal-minimal-edit-graph-20261224.md) — 1ac7776295d1513efd7eb9fef31b2410a074531e |
| 400 | 5429 | session-directory:2026-12-22:tournament_score_ferrers_signed_repair | [Sharp half-cut module contraction](../research/nemenyi-signed-repair-universal-half-dense-module-20261224.md) — a48144e9d1a8c74e8064c33ba98c5ea6fd557210 |
| 401 | 5430 | dated-2026-12-23_zero_regiment_projected_collatz_true_seams | [Odd reserve true Collatz spill](../collatz/nemenyi-zrc-odd-reserve-spill-minimality-20261224.md) — c7dbd01bf9d28e6189b3b143cf9648fe74375e62 |
| 402 | 5431 | session-directory:2026-12-23:zero_regiment_projected_collatz_true_seams | [Even reserve secondary true seam](../collatz/nemenyi-zrc-even-reserve-secondary-good-seam-20261224.md) — 0b0cddfcd705fe1ab72c8363f6724af264b035bd |
| 403 | 0 | kind-pasteur:2026-03-05:S1 | [Affine triple-deletion orbits](../tournaments/nemenyi-paley-triple-deletion-anharmonic-orbits-20261224.md) — cf7ef59d6221dfc9b78ce50d5971463591dcb916 |
| 404 | 1 | kind-pasteur:2026-03-05:s2 | [Paley endpoint split](../tournaments/nemenyi-paley-endpoint-split-cycle-congruence-20261224.md) — 62335dc5a0b2a065845da0c7ad48fa4549ca95a8 |
| 405 | 2 | kind-pasteur:2026-03-05:S3 | [Conditional Type-II Walsh discrepancy](../tournaments/nemenyi-rooted-typeii-conditional-moments-20261224.md) — b8e9c676fc92a7318181a7ff611d817f2d5a48fe |
| 406 | 3 | kind-pasteur:2026-03-05:S4 | [All-subset principal-minor certificate](../tournaments/nemenyi-all-subset-ocf-replay-by-principal-minors-20261224.md) — 6f691ddc5b76a6b8a1ae13f3c95205a6b94bb993 |
| 407 | 4 | kind-pasteur:2026-03-05:S5 | [Pinned root-star mincut](../tournaments/nemenyi-root-star-arc-flips-mincut-completion-20261224.md) — 1866d28f2587425caf5df64601d1c03d877d5339 |
| 408 | 5 | kind-pasteur:2026-03-05:S6 | [Marked arc derivatives by port contraction](../tournaments/nemenyi-s6-mixed-arc-derivative-port-contraction-20261224.md) — 34b072fa39d616ffbdb2b82beb57174f0d98b380 |
| 409 | 6 | kind-pasteur:2026-03-05:S7 | [Exact marked Walsh completion threshold](../tournaments/nemenyi-s7-minimal-even-path-walsh-completion-20261224.md) — 1c7b007d4ee55974d686389fafde056ee30dd927 |
| 410 | 7 | kind-pasteur:2026-03-05:S8 | [First complement correction and sign audit](../tournaments/nemenyi-s8-first-complement-correction-and-sign-audit-20261224.md) — 6e2379033585677e11e792883f2a4119b61aa41b |
| 411 | 8 | kind-pasteur:2026-03-05:S9 | [Minimum Hamilton counts and named triangle module](../tournaments/nemenyi-s9-minimum-hamilton-classification-20261225.md) — c73f3308bd7a154daec713309857bacae79f4742 |
| 412 | 9 | kind-pasteur:2026-03-05:S10 | [Exact alternating endpoint defect transport](../tournaments/nemenyi-s10-alternating-endpoint-defect-transport-20261225.md) — d2b0dfde7966ec5a350c8db484556c75016056ac |
| 413 | 10 | kind-pasteur:2026-03-05:S11 | [All named Tribonacci deletion cards](../tournaments/nemenyi-s11-tribonacci-deletion-deck-20261225.md) — 587bb149e94fd3777965c3e5aaa032f2e6ff89ca |
| 414 | 11 | kind-pasteur:2026-03-05:S12 | [Universal conflict embeddings and sharp odd-hole budgets](../tournaments/nemenyi-s12-universal-induced-conflict-and-sharp-holes-20261225.md) — 509d51b62aba57f5ba8681ccc1da25b0b7ea66f3 |
| 415 | 12 | kind-pasteur:2026-03-05:S13 | [Exact hard-core coverage observer from Hamilton deletions](../tournaments/nemenyi-s13-hardcore-site-coverage-deletion-transform-20261225.md) — 87e9390ab849d1081bc792fbef8681641f2c56d0 |
| 416 | 13 | kind-pasteur:2026-03-05:S14 | [Exact number of real roots for single-return triangle ladders](../tournaments/nemenyi-s14-single-return-exact-real-root-count-20261225.md) — 8e33c7528df0533496c9de5a756c5f3fba639cf3 |
| 417 | 14 | kind-pasteur:2026-03-05:S14b | [Uniform root gap despite pervasive nonreal roots](../tournaments/nemenyi-s14b-single-return-root-gap-20261225.md) — 4e5c97e9733b13c475a89e913ded2985c3db0d4d |
| 418 | 15 | kind-pasteur:2026-03-05:S15 | [Exact upper-coefficient log-concavity failure window](../tournaments/nemenyi-s15-exact-upper-coefficient-logconcavity-window-20261225.md) — ad3e75dd1bbe3f059c90eadcdbd2eda6e81239fb |
| 419 | 16 | kind-pasteur:2026-03-05:S16 | [All-order Eulerian Hamming bell curve](../tournaments/nemenyi-s16-eulerian-hamming-bell-curve-20261225.md) — 08fdf9c774d60ac23c2dd79809102ad5857be344 |
| 420 | 17 | opus:2026-03-05:S1 | [Exact cyclic-block insertion transfer](../tournaments/nemenyi-opus-s1-cyclic-block-insertion-transfer-20261225.md) — 3593c7dea5ec69e956e23c77f26d8d897bf90b3d |
| 421 | 18 | opus:2026-03-05:S2 | [Exact conditional mean of an arc reversal](../tournaments/nemenyi-opus-s2-conditional-arc-flip-mean-20261225.md) — 06901cb1011f2569a8bfed50b20a6e98423a4d67 |
| 422 | 19 | opus:2026-03-05:S3 | [Exact marked swap blocker census](../tournaments/nemenyi-opus-s3-swap-defect-blocker-histogram-20261225.md) — 09059e7f55327356ddef9b5353a595115f7dba88 |
| 423 | 20 | opus:2026-03-05:S4 | [Complete integral lattice of arc-flip position differences](../tournaments/nemenyi-opus-s4-position-parity-complete-linear-lattice-20261225.md) — 5292ee7715cfc2f793c33ff1e68fc3031f2673ae |
| 424 | 21 | opus:2026-03-05:S4b | [Exact cut-switch conditional Hamilton read](../tournaments/nemenyi-opus-s4b-cut-switch-walsh-interface-20261225.md) — b3470f5743bc036bab3cb4de60609f07cec7ec6e |
| 425 | 22 | opus:2026-03-05:S4c | [Rank-r alternating endpoint transport](../tournaments/nemenyi-opus-s4c-rank-r-alternating-endpoint-resolvent-20261225.md) — 045186ca997bbcb3655d65debb3e210dcea81303 |
| 426 | 23 | opus:2026-03-05:S4d | [Exact neutral-interface polarity extrema](../tournaments/nemenyi-opus-s4d-exact-interface-polarity-extrema-20261225.md) — 569d176aed5af12c27ee8767916a391825b95177 |
| 427 | 24 | opus:2026-03-05:S5 | [Root-of-unity filter for named odd-pack length profiles](../tournaments/nemenyi-opus-s5-root-of-unity-colored-path-filter-20261225.md) — dae89821e9eafeee2f852ccaa9f67840ac241d69 |
| 428 | 25 | opus:2026-03-05:S5b | [Division-free insertion audit and exact one-gap correction](../tournaments/nemenyi-opus-s5b-division-free-one-gap-insertion-audit-20261225.md) — d242d25be594e52c5803f81a943a54125bcbfae2 |
| 429 | 26 | opus:2026-03-05:S6 | [All-order colored interval recursion and separator audit](../tournaments/nemenyi-opus-s6-tribonacci-colored-interval-bijection-20261225.md) — 9652bb6cb995c95043b6a60fbc6191afe70e1998 |
| 430 | 27 | opus:2026-03-05:S7 | [Seven-site antihole classification](../tournaments/nemenyi-opus-s7-seven-antihole-classification-20261225.md) — c38dfbf578af76d43aa6a65265f2a5d18dac3924 |
| 431 | 28 | opus:2026-03-05:S8 | [Paley7 self-converse extension uniqueness and multiplicity audit](../tournaments/nemenyi-opus-s8-paley-extension-full-cycle-deck-20261225.md) — 3a84bd5a63c28cf294cb061ada2238f27a9ee7ce |
| 432 | 29 | opus:2026-03-05:S9 | [Sharp triangle conflict host size for triangle-free subcubic graphs](../tournaments/nemenyi-opus-s9-sharp-subcubic-intersection-host-size-20261225.md) — 807144df9adcbe7eb0b04befab24d1ccd8cd5f01 |
| 433 | 30 | opus:2026-03-05:S10 | [Exact degree-only full cycle-packing extension law for arc-transitive tournaments](../tournaments/nemenyi-opus-s10-paley-extension-full-refined-polynomial-20261225.md) — 32fd0f2836e02aa636153317d1c09ca69fa5a85e |
| 434 | 31 | opus:2026-03-05:S11 | [Triangle-only real-rootedness fails at nine and every larger order](../tournaments/nemenyi-opus-s11-triangle-only-nonreal-root-ladder-20261225.md) — 39eed05dbe80b07a47a4177862d798d8e602df1b |
| 435 | 32 | opus:2026-03-05:S12 | [Prime-order affine fixed odd-pack gain quotient](../tournaments/nemenyi-opus-s12-prime-order-affine-gain-quotient-20261225.md) — 2c217b0fe35cebb4013e5e80bd1e1d64e7c95889 |
| 436 | 33 | opus:2026-03-05:S13 | [Exact transitive-cone Hamilton extrema and sorting tariff](../tournaments/nemenyi-opus-s13-transitive-apex-degree-extrema-20261225.md) — d75b7c38c50da0942c51ae139c023204029061a9 |
| 437 | 34 | kind-pasteur:2026-03-06:S17 | [Explicit noninterlacing even with real-rooted parent and child](../tournaments/nemenyi-kps-s17-real-rooted-deletion-noninterlacing-20261225.md) — c5a9cf9ae1316ee51115b1cfe62220d592759242 |
| 438 | 35 | kind-pasteur:2026-03-06:S18 | [Non-self-converse board reaches the self-converse score maximum](../tournaments/nemenyi-kps-s18-nonselfconverse-661-tie-20261225.md) — 80d165e421dee839e707d4b47a972ab113f9f564 |
| 439 | 36 | kind-pasteur:2026-03-06:S18b | [Sharp first deletion interlacing failure and quadratic exact test](../tournaments/nemenyi-kps-s18b-deletion-interlacing-sharp-order-seven-20261225.md) — a1227fc8bf662730163d07a2ee0194f58722996f |
| 440 | 37 | kind-pasteur:2026-03-06:S18c | [Anti-involution fixed cycle packing ledger and mod-eight law](../tournaments/nemenyi-kps-s18c-anti-involution-fixed-cycle-pack-mod8-20261225.md) — 303190fb89fa008950d9b5d10f0d0978e42ee39f |
| 441 | 38 | kind-pasteur:2026-03-06:S18d | [Eight-site blueself maximum strictly below 661](../tournaments/nemenyi-kps-s18d-blueself-eight-site-maximum-20261225.md) — 141b0e74d90579f9a7a58f4650feebca3f64a377 |
| 442 | 39 | kind-pasteur:2026-03-06:S18e | [Paley deletion moment register and exact order-eleven circulant comparison](../tournaments/nemenyi-kps-s18e-paley-deletion-moment-deck-20261225.md) — 4e96d225e95113130097665db2ac0362eadc2741 |
| 443 | 40 | kind-pasteur:2026-03-06:S18f | [Exact regular-deletion bank and two-card symmetry law](../tournaments/nemenyi-kps-s18f-regular-deletion-card-and-spectral-audit-20261225.md) — 5c19c7cc903697de371de2f52c55054e467092aa |
| 444 | 41 | kind-pasteur:2026-03-06:S18g | [Regular seven-site coverage tilt crosses twice despite strict packing dominance](../tournaments/nemenyi-kps-s18g-coverage-tilt-regular-seven-crossing-20261225.md) — 4acf07a572db4724b921acc2afdd8b359c77a573 |
| 445 | 42 | kind-pasteur:2026-03-06:S18h | [Exact DRT triangle-pair variance and cancellation with five-cycles](../tournaments/nemenyi-kps-s18h-drt-disjoint-triangle-exact-variance-20261225.md) — 8804ee4b3fdb33ddbf96ae5608a47854cfadadf6 |
| 446 | 43 | kind-pasteur:2026-03-06:S19 | [Named noncommuting Redei-Berge function exactly equivalent to all induced Hamilton counts](../tournaments/nemenyi-kps-s19-noncommuting-redei-deck-module-reversal-20261225.md) — 2f9ae58418804ff8b4f9fa96631f95120a500e48 |
| 447 | 44 | kind-pasteur:2026-03-06:S20 | [Exact signed odd-pack defect for a deleted tournament arc](../tournaments/nemenyi-kps-s20-single-missing-arc-signed-pack-correction-20261225.md) — 92d4b7e3a668f07ca98adfb549b27d7ca62f9eff |
| 448 | 45 | kind-pasteur:2026-03-06:S21 | [Order-eleven difference-set audit and skew obstruction](../tournaments/nemenyi-kps-s21-difference-set-versus-skew-order-eleven-audit-20261225.md) — 96192da6a36dbe8c5a992f962748ec0fcb8bfc0d |
| 449 | 46 | kind-pasteur:2026-03-06:S22 | [Exact Hamilton value menu for at most five odd cycles at any order](../tournaments/nemenyi-kps-s22-low-first-coefficient-absolute-hamilton-menu-20261225.md) — d012444199ed43c9963073acb09209e6d96705d1 |
| 450 | 47 | kind-pasteur:2026-03-06:S23 | [All-order endpoint parity by named skew-forest contraction](../tournaments/nemenyi-kps-s23-endpoint-skew-forest-coefficient-20261225.md) — 9b16a18164b501a4dd3241d5f50573ffaf5faf24 |
| 451 | 48 | kind-pasteur:2026-03-06:S23b | [Exact rooted forest monomial inventory and multi-root extension](../tournaments/nemenyi-kps-s23b-rooted-block-inventory-20261225.md) — a5de7d430d1c968bc7df8659f3b81a1700bc230e |
| 452 | 49 | kind-pasteur:2026-03-06:S24 | [Local-card rigidity for even endpoint transfer](../tournaments/nemenyi-kps-s24-symmetric-bridge-rigidity-20261225.md) — f1a463c43460d7ab643ede173d0b5138ec92a45f |
| 453 | 50 | kind-pasteur:2026-03-06:S25 | [Vertex-transitivity correction and anti-orbital scalar theorem](../tournaments/nemenyi-kps-s25-anti-orbital-transfer-20261225.md) — ed79ae0184bd86d8701f864ee9f8649988c31974 |
| 454 | 51 | kind-pasteur:2026-03-06:S25b | [Transitive transfer matrix exact Smith form and corrected spectrum](../tournaments/nemenyi-kps-s25b-transitive-transfer-smith-spectrum-20261225.md) — 18b3d60af12dbdfc2efb3d6781121f5e024e8d03 |
| 455 | 52 | kind-pasteur:2026-03-06:S25c | [Exact NONHAM cancellation and position-uniform obstruction](../tournaments/nemenyi-kps-s25c-nonham-signed-pairing-20261225.md) — f5e265535444c08bdf9056a90af9872f8b3b23e6 |
| 456 | 53 | kind-pasteur:2026-03-06:s25cc | [Marked split palindrome strictly stronger than alternating cancellation](../tournaments/nemenyi-kps-s25cc-palindrome-vs-alternating-zero-20261225.md) — 47016c5a95b4e5cbbc56e58d25ff2bce9d43911a |
| 457 | 54 | kind-pasteur:2026-03-06:S25d | [Paley tournament validity and exact repair budget at q=1 mod 4](../tournaments/nemenyi-kps-s25d-paley-skew-repair-distance-20261225.md) — 1e85572c25cc8634b12b610dfdbdb88617ecc6d0 |
| 458 | 55 | kind-pasteur:2026-03-06:S25e | [Full F21 transfer computed by group-normalized endpoint DP](../tournaments/nemenyi-kps-s25e-frobenius21-full-transfer-compressed-dp-20261225.md) — f20bc0e884ce647e0654e71bccb78128df6129f9 |
| 459 | 56 | kind-pasteur:2026-03-06:S25f | [Universal squarefree tanh transform of signed endpoint path polynomial](../tournaments/nemenyi-kps-s25f-squarefree-tanh-path-cycle-transform-20261225.md) — beee05e302ef5b50ac3df7fdb930ba777ee247a9 |
| 460 | 57 | kind-pasteur:2026-03-06:S25g | [All-order fourth Walsh coefficient and exact ninth-site signed constant](../tournaments/nemenyi-kps-s25g-universal-fourth-walsh-and-nine-constant-20261225.md) — 99f489e13b283884ff6eda6ee2a83da7f8fe026b |
| 461 | 58 | kind-pasteur:2026-03-06:S25h | [Backbone flip exact endpoint triangle transport closes GS parity](../tournaments/nemenyi-kps-s25h-endpoint-flip-triangle-exact-transport-20261225.md) — 8e57eacdf8a81295c2df2d097286350a7d6488c0 |
| 462 | 59 | opus:2026-03-06:S1 | [Exact Hamilton size-biased mean and flip triangle covariance on tiling charts](../tournaments/nemenyi-opus-march6-s1-tiling-moment-closed-form-20261225.md) — f14271b59e70d48f4ba651a32b5c50fbd56b0f40 |
| 463 | 60 | opus:2026-03-06:S2 | [Full pin-grid S3 action and stabilizer inventory](../tournaments/nemenyi-opus-march6-s2-pin-sigma-s3-orbit-inventory-20261225.md) — 040963013c445b4cb488b854149fb932133db51a |
| 464 | 61 | opus:2026-03-06:S3 | [Exact POS and blue-self eligibility joint law](../tournaments/nemenyi-opus-march6-s3-pos-endpoint-conditioned-eligibility-20261225.md) — 5e0da8d91d7d759407d42b24b3f6fa10f913a4eb |
| 465 | 62 | opus:2026-03-06:S4 | [Fano double system Heawood overlap and Paley31 nonresolvable cyclic designs](../tournaments/nemenyi-opus-march6-s4-paley-fano-heawood-cyclic-sts-obstruction-20261225.md) — 77e99aba26e2bc7cc4e8dfac9c49fb246f401ab4 |
| 466 | 63 | opus:2026-03-06:S5 | [Primary-source closure of named Redei-Berge and W-register equivalence](../tournaments/nemenyi-opus-march6-s5-c3-named-path-register-exact-fibers-20261225.md) — 99df7ed63570f14487523d3a9098f55e11de5e67 |
| 467 | 64 | opus:2026-03-06:S6 | [Exact constant-sum weighted transfer row identities](../tournaments/nemenyi-opus-march6-s6-weighted-transfer-row-and-zero-trace-20261225.md) — 6a9b18e3f7bbbd4941263eca1828b514f70d7e3c |
| 468 | 65 | opus:2026-03-06:S7 | [Exact GS count by marked anti-involution half-path DP](../tournaments/nemenyi-opus-march6-s7-gs-anti-involution-half-path-register-20261225.md) — 21610ab08d419e0c61459253eca9172566e06f96 |
| 469 | 66 | opus:2026-03-06:S8 | [Exact n8 self-flip and SC intersection without fingerprint collisions](../tournaments/nemenyi-opus-march6-s8-exact-self-flip-signed-orbit-census-20261225.md) — 52aad0c883fc91bd8e8a8e3075dea3c878564f3a |
| 470 | 67 | opus:2026-03-06:S10 | [All-order hook Schur positivity from the fundamental descent register](../tournaments/nemenyi-opus-march6-s10-hook-schur-positivity-all-orders-20261225.md) — 437d7715873827e61df8f213185a7f23521b6c27 |
| 471 | 68 | opus:2026-03-06:S11b | [Exact five-site spectral flow counterexample and nonconstant position bank](../tournaments/nemenyi-opus-march6-s11b-spectral-flow-counterexample-20261225.md) — 9bf05518bc6c331efb00715478acbaa198af1668 |
| 472 | 69 | opus:2026-03-06:S12 | [Exact Paley safe-prime packing divisibility and second residue](../tournaments/nemenyi-opus-march6-s12-safe-prime-paley-packing-divisibility-20261225.md) — 90b7421aeb2ffd2ff2acab87f084a99cf767ca88 |
| 473 | 70 | opus:2026-03-06:S15 | [All-order quadratic discriminant equality via SCC decomposition](../tournaments/nemenyi-opus-march6-s15-discriminant-equality-scc-classification-20261225.md) — 44d390207b23dc6b097e453dc505e605d9b4718b |
| 474 | 71 | opus:2026-03-06:S16 | [Grid symmetry gives an exact score-polynomial difference](../tournaments/nemenyi-opus-march6-s16-grid-score-generating-difference-20261225.md) — 6e8ce0306b9246d011541d448d7ea9446e9bd29f |
| 475 | 72 | opus:2026-03-06:S17 | [Exact triangle-conflict degree ledger and failure of universal quasi-regularity](../tournaments/nemenyi-opus-march6-s17-triangle-conflict-degree-regularity-20261225.md) — fe8dcf10cd0e3aa33bac9a585d2eb682b5dc7ea7 |
| 476 | 73 | opus:2026-03-06:S18 | [Strong triangle-packing nonreal roots at every order at least twenty](../tournaments/nemenyi-opus-march6-s18-strong-nonreal-triangle-packing-family-20261225.md) — f0bca82719d388f57fddb9b2c86f1958edcb6d53 |
| 477 | 74 | opus:2026-03-06:S19 | [Single-return triangle packing cubic at arbitrary span](../tournaments/nemenyi-opus-march6-s19-single-return-triangle-cubic-20261225.md) — 79f89cbdad27a0fcf14745d23cbe4869f33553e9 |
| 478 | 75 | opus:2026-03-06:S19b | [Full odd-cycle nonreal roots on a strong single-return ladder](../tournaments/nemenyi-opus-march6-s19b-single-return-full-odd-packing-20261225.md) — 3a80dca724997bbb1c033b034d30c670f290ed3d |
| 479 | 76 | opus:2026-03-06:S20 | [Constant-sum tournament spectrum separates skew spectrum and marked resolvent](../tournaments/nemenyi-opus-march6-s20-skew-resolvent-parity-separation-20261225.md) — c09e0d792619957f623d15193bed843c958452bd |
| 480 | 77 | opus:2026-03-06:S22 | [Exact split-polynomial Walsh energy by free forest size](../tournaments/nemenyi-opus-march6-s22-split-walsh-energy-20261225.md) — 36899db63044361473eb37425eb1be4c4f614f79 |
| 481 | 78 | opus:2026-03-06:S23 | [Exact shared-root covariance of split Walsh coefficients](../tournaments/nemenyi-opus-march6-s23-shared-root-walsh-covariance-20261225.md) — 3b40d98ea4159151134f871202d601d7d30dd1ff |
| 482 | 79 | opus:2026-03-06:S24 | [All-order unrolled column recurrence in marked skew paths](../tournaments/nemenyi-opus-march6-s24-unrolled-column-skew-path-recurrence-20261225.md) — 5000d3df6830d137ddbe0954b7c01b3d0597bc65 |
| 483 | 80 | opus:2026-03-06:S25 | [Disjoint-root covariance and complete Johnson-sector spectrum](../tournaments/nemenyi-opus-march6-s25-johnson-covariance-spectrum-20261225.md) — 2f48074fa7c83a5879c099f7defc6cf2641be810 |
| 484 | 81 | opus:2026-03-06:S26 | [Exact all-order leading nonconstant skew Hamilton coefficient](../tournaments/nemenyi-opus-march6-s26-leading-skew-trace-triangle-coefficient-20261225.md) — 12eaba9b165ae7c3d75a294ed676646eb1a82deb |
| 485 | 82 | opus:2026-03-06:S27 | [Forward-edge count on a random word: exact variance and extremizers](../tournaments/nemenyi-opus-march6-s27-forward-count-exact-variance-20261225.md) — 2674260699e0a48f9dcfbfd115ba5f687da19fb6 |
| 486 | 83 | opus:2026-03-06:S28 | [All-order Stirling transform of shifted Hamilton coefficients](../tournaments/nemenyi-opus-march6-s28-shifted-stirling-coefficient-transform-20261225.md) — 4a62d4cd543f50a54870bda5fa3ebea740571957 |
| 487 | 84 | opus:2026-03-06:S29 | [Exact general third skew penalty coefficient without regression](../tournaments/nemenyi-opus-march6-s29-third-penalty-coefficient-all-order-20261225.md) — 5a9653853959c9922beb93110010e0d9280f9e97 |
| 488 | 85 | opus:2026-03-06:S30 | [Central factorial master recurrence from exact hyperbolic differential operator](../tournaments/nemenyi-opus-march6-s30-central-factorial-master-recurrence-20261225.md) — 17959aebe2424d822f33cc8be101245fac86a573 |
| 489 | 86 | kind-pasteur:2026-03-07:S26 | [Exact dyadic nonvanishing of signed Hamilton evaluation at Mersenne orders](../tournaments/nemenyi-kps-march7-s26-dyadic-tangent-nonvanishing-20261225.md) — 36a6137f4cce0421729d932a3275102394a0bc5b |
| 490 | 87 | kind-pasteur:2026-03-07:S27 | [Imaginary Hamilton evaluation as exact tangent and secant packing read](../tournaments/nemenyi-kps-march7-s27-imaginary-evaluation-tangent-secant-20261225.md) — 22f47df42837f76bf102dc7f3692a1b7fb5a5341 |
| 491 | 88 | kind-pasteur:2026-03-07:S27b | [Imaginary evaluation modulo sixteen reads Hamilton-cycle parity](../tournaments/nemenyi-kps-march7-s27b-imaginary-evaluation-mod16-marked-cycle-constraint-20261225.md) — 41a850d173228e95affa477a69508767422a2b3f |
| 492 | 89 | kind-pasteur:2026-03-07:S28 | [Primary-source closure of H=21 and exact permanent gaps through 43](../tournaments/nemenyi-kps-march7-s28-permanent-H21-gap-and-small-spectrum-20261225.md) — 27f931aa13120894c9d0f965349a9963334ab67d |
| 493 | 90 | kind-pasteur:2026-03-07:S29 | [Integral defect-histogram nullspace and parity Smith factors](../tournaments/nemenyi-kps-march7-s29-integral-cycle-type-nullspace-20261225.md) — 1f163ba7f79c8c60c5e3bd55459993d88b4dc684 |
| 494 | 91 | kind-pasteur:2026-03-07:S30 | [Principal specialization root obstruction on the single-return triple ladder](../tournaments/nemenyi-kps-march7-s30-principal-specialization-single-return-nonreal-20261225.md) — f36896a144e5c63016223286f9a984c03d177123 |
| 495 | 92 | kind-pasteur:2026-03-07:S31 | [Sharp cyclic-support budget and stability from strong component factors](../tournaments/nemenyi-kps-march7-s31-sharp-cyclic-support-budget-20261225.md) — 94cf8e5e90f668bcae78622953e715bfbc05688a |
| 496 | 93 | kind-pasteur:2026-03-07:S33 | [Cycle-rich support and sharp triangle count by constructive strong growth](../tournaments/nemenyi-kps-march7-s33-triangle-rich-scc-growth-certificate-20261225.md) — c79a6ef2823983cacbcdd77d84006d579668fd25 |
| 497 | 94 | kind-pasteur:2026-03-07:S34 | [Minimal quiver mutation repair has exact matching gate and first regular obstruction](../tournaments/nemenyi-kps-march7-s34-quiver-minimal-repair-Hall-obstruction-20261225.md) — 7519204c03b3d0cab8a44bde0655be16015d94dc |
| 498 | 95 | kind-pasteur:2026-03-07:S35 | [Exact mixed flip derivative via directed linear forests](../tournaments/nemenyi-kps-march7-s35-mixed-flip-linear-forest-contraction-20261225.md) — 70051c8c9544875c2e2ccaface5aafda4401918b |
| 499 | 96 | kind-pasteur:2026-03-07:S36 | [Uniform cyclotomic valuation from factorial digit sums](../tournaments/nemenyi-kps-march7-s36-uniform-cyclotomic-factorial-digit-bound-20261225.md) — 706f6b1d0e159ffe75d965b9962dce18576aba03 |
| 500 | 97 | kind-pasteur:2026-03-07:S37 | [Exact all-prime modular forward-polynomial quotient rank on actual tournaments](../tournaments/nemenyi-kps-march7-s37-all-prime-forward-observer-rank-20261225.md) — 5350ea88e1b4c25f40f3d024b340957577591ec4 |
| 501 | 98 | kind-pasteur:2026-03-07:S38 | [Sharp minimum Taylor valuation for every odd prime](../tournaments/nemenyi-kps-march7-s38-sharp-prime-taylor-valuation-20261225.md) — 758b1fd51c9fa63b9a25300c9caf75d6a2dffcaa |
| 502 | 99 | kind-pasteur:2026-03-07:S39 | [A000568 sharp first automorphism correction and typical cyclic triple module](../tournaments/nemenyi-kps-march7-s39-a000568-leading-automorphism-correction-20261225.md) — bdc4e054aa987e7d77e0eec7949dd26e5853771f |
| 503 | 100 | kind-pasteur:2026-03-07:S39b | [Exact cubic-time named overlap correction for seventh traces](../tournaments/nemenyi-kps-march7-s39b-seventh-trace-local-overlap-ledger-20261225.md) — 6dc9cbbb6f1b6175ffa42652e6af84405a14338f |
| 504 | 101 | opus:2026-03-07:S31 | [Exact Sturm interlacing of the universal master polynomials](../tournaments/nemenyi-opus-march7-s31-master-polynomial-sturm-interlacing-20261227.md) — 1704af3c122fe9bbbd0a7d2c1fc1be1214a78b64 |
| 505 | 102 | opus:2026-03-07:S32 | [Exact all-order Worpitzky inverse and near-Hamilton coefficient hierarchy](../tournaments/nemenyi-opus-march7-s32-worpitzky-marked-cycle-histogram-20261227.md) — 4d2234a3598cefdb772310c7fd3451864847f93d |
| 506 | 103 | opus:2026-03-07:S33 | [Exact integral rank of the two-variable deformed Eulerian observer](../tournaments/nemenyi-opus-march7-s33-joint-defect-packing-rank-integral-20261227.md) — 8c87d0a28ae3c024dceb74f4d551aeafa0a5f5d2 |
| 507 | 104 | opus:2026-03-07:S34 | [Typed cycle bridge determines the deformed observer and all marked deletion differences](../tournaments/nemenyi-opus-march7-s34-typed-bridge-and-multi-root-deletion-20261227.md) — eca8efdde05025def1e77671f1d5bc1a7a49fc70 |
| 508 | 105 | opus:2026-03-07:S35 | [Full marked position character decomposition in both parity orders](../tournaments/nemenyi-opus-march7-s35-full-position-character-even-odd-orders-20261227.md) — ed872daddb83468b16878537d83057c2076781d4 |
| 509 | 106 | opus:2026-03-07:S35c | [Complete all-component Walsh factorization via collapsed odd-cycle packs](../tournaments/nemenyi-opus-march7-s35c-walsh-ocf-all-component-proof-20261227.md) — e88011e2ca59ffa89010b74c39004c1a4773e0b8 |
| 510 | 107 | opus:2026-03-07:S35c4 | [Exact variable-fugacity Walsh coefficients from two-color collapsed blocks](../tournaments/nemenyi-opus-march7-s35c4-variable-fugacity-Walsh-transform-20261227.md) — 0aed3b8cc547e431ef11fd4eebf40c8a669b2956 |
| 511 | 108 | opus:2026-03-07:S35c5 | [Exact sparse score recovery from the odd split's degree-one sector](../tournaments/nemenyi-opus-march7-s35c5-sparse-linear-score-observer-20261227.md) — 0a706bd503f33c07b987c6eabbfd10c61754c740 |
| 512 | 109 | opus:2026-03-07:S35c6 | [Correct all-order off-diagonal Walsh amplitude and first omitted free-path factor](../tournaments/nemenyi-opus-march7-s35c6-offdiagonal-Walsh-factor-correction-20261227.md) — f12083d4a931363cd2172e686deacb23f039f46d |
| 513 | 110 | opus:2026-03-07:S35c7 | [Exact all-parity transfer row spectrum](../tournaments/nemenyi-walsh-transfer-row-sums-20261227.md) — 50d9d49f06262117316fdbc1fce610c473990697 |
| 514 | 111 | opus:2026-03-07:S35c8 | [Closed all-length single-cycle Walsh coefficients](../tournaments/nemenyi-single-cycle-walsh-closed-form-20261227.md) — 207b3ecdcf01e53e99ce50ec8ced96680c37acd7 |
| 515 | 112 | opus:2026-03-07:S35c9 | [Single-cycle mass vanishes at fixed Walsh forest](../tournaments/nemenyi-single-cycle-walsh-fraction-20261227.md) — 6751e0642f7c1f836d70039614f76f8652dbc906 |
| 516 | 113 | opus:2026-03-07:S35c10 | [Sharp signed Hamilton path congruence](../tournaments/nemenyi-signed-path-universal-congruence-20261227.md) — b3f4ea025fec8852d270fc72eba87255c2503071 |
| 517 | 114 | opus:2026-03-07:S35c11 | [Pointwise position congruence and cubic identity](../tournaments/nemenyi-pointwise-position-congruence-failure-20261227.md) — 8fbd2b2bbd969c553480cd40499164317d9fa909 |
| 518 | 115 | opus:2026-03-07:S36 | [Strong six-site unweighted defect collision](../tournaments/nemenyi-unweighted-defect-collision-order-six-20261227.md) — 0a5ee7ca15208484f1185098ac8f97e2381c94f9 |
| 519 | 116 | opus:2026-03-07:S37 | [Strong seven-site typed OCF collision at fixed scores](../tournaments/nemenyi-typed-ocf-score-preserving-collision-20261227.md) — ed33844c8d7446b2404e0a208efa7423ac3b0be5 |
| 520 | 117 | opus:2026-03-07:S38 | [Integral H1 by live cyclic triangle components](../tournaments/nemenyi-path-homology-H1-integral-triangle-components-20261227.md) — 5a6d7781e97d4317cd548b7a1ee8f37057659729 |
| 521 | 118 | opus:2026-03-07:S39 | [All graphs with independence value 21](../tournaments/nemenyi-independence-value-21-exact-graph-census-20261227.md) — 350ed64f57d88f40d92e6fc25b450df813346afd |
| 522 | 119 | opus:2026-03-07:S40 | [Sharp disjoint pair floor at eight and ten odd cycles](../tournaments/nemenyi-odd-cycle-count-small-disjoint-pair-sharp-20261227.md) — 314558c00ce39409d65ed5921590900ce723c06b |
| 523 | 120 | opus:2026-03-07:S41 | [Exact minimum Hamilton count with every vertex cyclic](../tournaments/nemenyi-exact-cycle-rich-H-minimum-all-orders-20261227.md) — 099232c92f4c9f81796d5b2ef8b19b7cf2902ba8 |
| 524 | 121 | opus:2026-03-07:S42 | [Proof of cycle-rich deletion or three triangles dichotomy](../tournaments/nemenyi-cycle-rich-deletion-dichotomy-20261227.md) — 521f8be4c50c01b29545df61e819360526c7d871 |
| 525 | 122 | opus:2026-03-07:S43 | [All-order deletion bottleneck classification and maximal chains](../tournaments/nemenyi-no-good-deletion-bottleneck-exact-20261227.md) — e70511628b57d6da5dc51062a762efe4a9c2a769 |
| 526 | 123 | opus:2026-03-07:S43b | [All-order odd Taylor-coefficient recurrence from palindrome](../tournaments/nemenyi-palindromic-D-binomial-recurrence-20261227.md) — ffc87303a14d7b48507a3de7dd022fce68bc327e |
| 527 | 124 | opus:2026-03-07:S44 | [Sharp universal congruence moduli for Taylor degrees two through five](../tournaments/nemenyi-D2-D5-sharp-universal-moduli-20261227.md) — 521481a9e3144719961f3a697d73c3979cc5c6a5 |
| 528 | 125 | opus:2026-03-07:S45 | [S45: exact SCC criterion for odd-cycle packing matroid](../tournaments/nemenyi-odd-cycle-packing-matroid-scc-20261227.md) — a090a7c39c156499f08d69c999d806f921e2b0d1 |
| 529 | 126 | opus:2026-03-07:S46 | [S46: recover the skew and bordered spectra from adjacency](../tournaments/nemenyi-skew-bordered-spectrum-inversion-20261227.md) — c5d711dc693180f8d5393becf363f5d9ebc50fb3 |
| 530 | 127 | opus:2026-03-07:S46b | [S46b: signed forward polynomial exact Pfaffian multiplicity](../tournaments/nemenyi-signed-forward-leading-pfaffian-20261227.md) — 3d7a2191315965da3e64cafdf26b65c7eaa80b84 |
| 531 | 128 | opus:2026-03-07:S46c | [S46c: exact support-grade moment reconstruction from deletion decks](../tournaments/nemenyi-s46c-card-moment-pack-interpolation-20261227.md) — f1ec758e8fc4b4c58f08c482de6b72f45f888889 |
| 532 | 129 | opus:2026-03-07:S46d | [S46d: all-order cumulant universal coefficient and exact jet](../tournaments/nemenyi-s46d-cumulants-pack-exact-jet-20261227.md) — 6c4ba75374e25df2dd7fd4ae16b2581acf6aad45 |
| 533 | 130 | opus:2026-03-07:S46e | [S46e: integral H1 and all marked carousel deletion maps](../tournaments/nemenyi-s46e-carousel-h1-entire-deletion-deck-20261227.md) — 74ff46687aac5de36fd550505045d4a21e1623c7 |
| 534 | 131 | opus:2026-03-07:S46f | [S46f: polynomial-time fixed-bit Burnside partition compiler](../tournaments/nemenyi-s46f-burnside-2adic-pruned-enumeration-20261227.md) — 831af5a5bbf5e1dbe7ac81ec71d0c3418c7f3fd4 |
| 535 | 132 | opus:2026-03-07:S46g | [S46g: second Burnside correction from two 3-cycles and a 5-cycle](../tournaments/nemenyi-s46g-burnside-second-stabilizer-asymptotic-20261227.md) — bb4696a5d84bbb36d72a53017a1b402dcbce64c0 |
| 536 | 133 | kind-pasteur:2026-03-08:s39b | [S39b: marked traces give the exact eight-site odd packing count](../tournaments/nemenyi-kps-s39b-marked-traces-through-eight-20261227.md) — c669e3e65265e9ccc453d7a72c7d00ba56354e69 |
| 537 | 134 | kind-pasteur:2026-03-08:S40 | [S40: exact Pfaffian factorization by odd module slots](../tournaments/nemenyi-kps-s40-pfaffian-substitution-parity-20261227.md) — fe481dc0c23236c5af78340627bbf6538ba57f23 |
| 538 | 135 | kind-pasteur:2026-03-08:S41 | [S41: exact arc-flip path-count grading and first ratio failure](../tournaments/nemenyi-kps-s41-path-ratio-first-failure-20261227.md) — 6b858dbae27bd2c157c91d80167bc65f8a76d52d |
| 539 | 136 | kind-pasteur:2026-03-08:s42 | [S42: exact rectangle cone and a seven-site obstruction to symmetric cone](../tournaments/nemenyi-kps-s42-double-cone-rectangle-and-hexagon-obstruction-20261227.md) — 225102ae4d44c5455f60b7935763c0c5f039c764 |
| 540 | 137 | kind-pasteur:2026-03-08:S43 | [S43: ordinal join H2 vanishing with correct relative exact sequence](../tournaments/nemenyi-kps-s43-ordinal-join-h2-zero-and-les-audit-20261227.md) — 1a96242167912fc3d19dd00fc40ca03db4163276 |
| 541 | 138 | kind-pasteur:2026-03-08:S43f | [S43f: cyclic quotient with arbitrary fibers has circle homology in regular GLMY](../tournaments/nemenyi-kps-s43f-regular-path-cycle-substitution-homology-20261227.md) — 78c81bb095436d47b3bf4fa6664550318b4e3671 |
| 542 | 139 | opus:2026-03-08:S39 | [Opus S39: integral root blocks force Euler and character congruences](../tournaments/nemenyi-opus-s39-free-rotation-euler-representation-20261227.md) — e962ccdd9866527934a104d6a7072163f2e48583 |
| 543 | 140 | opus:2026-03-08:S40 | [S40: exact field-independent Omega3 on doubly regular tournaments](../tournaments/nemenyi-opus-s40-drt-omega3-incidence-rank-20261227.md) — b35adce8aa726974b4aba8d7153af3b6e37691a4 |
| 544 | 141 | opus:2026-03-08:S41 | [S41: twin-free oriented H2 obstruction and arbitrary completion family](../tournaments/nemenyi-opus-s41-twin-free-oriented-h2-join-20261227.md) — f21d19c359d8727cff7b52d72e862f8d85c6da76 |
| 545 | 142 | opus:2026-03-08:S42 | [S42: relative path H2 need not vanish even when parent is acyclic](../tournaments/nemenyi-opus-s42-relative-cone-h2-counterfamily-20261227.md) — 94f0fe58a6ae767a6f15ba1cc32aa73ef07f3516 |
| 546 | 143 | opus:2026-03-08:S43 | [S43: exact quotient boundary ranks and complete six-site relative H2 census](../tournaments/nemenyi-opus-s43-relative-raw-rank-census-20261227.md) — 03becab75ea26dec7ea46085a084737f3bba9c81 |
| 547 | 144 | opus:2026-03-08:S43b | [S43b: integral forbidden graph cycle basis and first three-column generator](../tournaments/nemenyi-opus-s43b-forbidden-cycle-basis-first-three-column-20261227.md) — 28c8f1a5d2441796daea71cb8d4ba0199e96ab77 |
| 548 | 145 | opus:2026-03-08:S44 | [S44: exact Omega3 and surplus from cyclic arc scores and forbidden components](../tournaments/nemenyi-opus-s44-omega3-general-score-component-formula-20261227.md) — dd7bb17296a4a5aa086c04acdae96dc2d8733191 |
| 549 | 146 | opus:2026-03-08:S45 | [S45: minimal non-twin missing-arc H2 and both completions](../tournaments/nemenyi-opus-s45-one-missing-arc-nontwin-h2-census-20261227.md) — 0e111792a2d810d8be2bf7d4bcd65ecd09c2b1a9 |
| 550 | 147 | opus:2026-03-08:S48 | [S48: even-graph Burnside parity rank and second stabilizer asymptotic](../number-theory/nemenyi-opus-s48-even-graph-burnside-second-correction-20261227.md) — e89c271c46abdf49723a96963cdb5cda4c7e1a17 |
| 551 | 148 | opus:2026-03-08:S49 | [S49: three H1-gaining deletions persist at every order by two spectator fibers](../tournaments/nemenyi-opus-s49-three-bad-deletion-sharp-family-20261227.md) — ec93c21c85a23919cf243b0425b38169905d17a2 |
| 552 | 149 | opus:2026-03-08:S49c | [S49c: exact physical Walsh support size, not orbit-type compression](../tournaments/nemenyi-opus-s49c-walsh-physical-support-count-audit-20261227.md) — 8984f2621f9dcc7273f47f78eebed1b3c601aca3 |
| 553 | 150 | opus:2026-03-08:S50 | [S50: four marked deletions span every integral 1-boundary](../tournaments/nemenyi-opus-s50-four-card-integral-boundary-span-20261227.md) — 46c0eb575db1abba8c07f261153641200820dd01 |
| 554 | 151 | opus:2026-03-08:S51 | [S51: fixed-alphabet matrix orbit enumeration second stabilizer correction](../number-theory/nemenyi-opus-s51-kary-matrix-burnside-second-order-20261227.md) — 7358e86cb95e36ef57e6282b7f875a1d17e8de28 |
| 555 | 152 | kind-pasteur:2026-03-09:s43f | [S43f: nonstrong H3 classification and exact labeled census formula](../tournaments/nemenyi-kps-s43f-nonstrong-h3-exact-component-enumeration-20261227.md) — 9b9db0ccf9f4418f3c9bc5ec9bf857ccddb0b3d7 |
| 556 | 153 | kind-pasteur:2026-03-09:S44 | [S44: exact allowed-path alternating sum via perfect odd-cycle covers](../tournaments/nemenyi-kps-s44-allowed-euler-perfect-pack-identity-20261227.md) — 15e97b73778968ce59a137e26bca5b173b026c7d |
| 557 | 154 | kind-pasteur:2026-03-09:S45 | [S45: exact H3 persistence polynomial and unbounded odd rank join family](../tournaments/nemenyi-kps-s45-ordinal-h3-relative-card-polynomial-20261227.md) — 99b831556f4140e35d7aef8c0bfbc2b61f92e885 |
| 558 | 155 | kind-pasteur:2026-03-09:S46 | [S46: explicit strong rank-two H3 and hidden deletion quotient](../tournaments/nemenyi-kps-s46-rank-two-h3-hidden-quotient-convention-20261227.md) — 17debe60ec7b7a99ad51579541de2378ad2d2dd1 |
| 559 | 156 | kind-pasteur:2026-03-09:S47 | [S47: exact relative Euler collision between zero and nonzero H3 inclusion](../tournaments/nemenyi-kps-s47-euler-invisible-zero-h3-inclusion-20261227.md) — 2fc58fa944c77bcc92905b0a4463624e7df132fe |
| 560 | 157 | kind-pasteur:2026-03-09:s48 | [S48: exact degree-three GLMY convention gap as cross-shore cycle lattice](../tournaments/nemenyi-kps-s48-regularity-gap-rooted-bipartite-circulations-20261227.md) — 5adf07996e851045fd67dd3c11f3885518449ac8 |
| 561 | 158 | opus:2026-03-09:S50 | [Distinguish balanced indecomposability from connected matrix support](../enumeration/nemenyi-bivariate-matrix-connectivity-20261227.md) — ca5dc3f7dec9809f8566e635545e4a4946186bf9 |
| 562 | 159 | opus:2026-03-09:S51 | [Audit the bad-triple surgical flip against literal triangle supports](../tournaments/nemenyi-bad-triple-flip-creation-20261227.md) — 2e30e511218c0895deedbc7fdbcdba65324c27fe |
| 563 | 160 | opus:2026-03-09:S51b | [Integral rooted graph criterion for transitive-triple coloops](../tournaments/nemenyi-rooted-flag-coloop-graph-20261227.md) — 561da0d3c48063538bdde91c29c52edba6c1d80b |
| 564 | 161 | opus:2026-03-09:S51c | [Exact flip witness criterion and integral agreement in degree one](../tournaments/nemenyi-flip-witness-path-h1-20261227.md) — 653eb5ba6f2041e896122125b8f98e475a362cc4 |
| 565 | 162 | opus:2026-03-09:S51d | [All-order two bad deletions per rooted shore and four-vertex bound](../tournaments/nemenyi-two-bad-vertices-per-shore-20261227.md) — d11761de3c50426a086f91f80df97306031aa692 |
| 566 | 163 | opus:2026-03-09:S51e | [Integral three-lift minor and exact Rédei telescoping obstruction](../tournaments/nemenyi-redei-telescope-exact-obstruction-20261227.md) — 8880d44b79b13f271c396773e9e59cbbd7c599e0 |
| 567 | 164 | opus:2026-03-09:S51f | [Four bad deletions force two coupled unique-maximal Ferrers exceptions](../tournaments/nemenyi-balanced-four-conflict-pair-reduction-20261227.md) — b025da8d97847d3bfb1cdbf72dcb14894f0fbcaa |
| 568 | 165 | opus:2026-03-09:S51g | [Bad-triple unit coefficient varies exactly under transitive inflation](../tournaments/nemenyi-bad-triple-harmonic-coefficient-inflation-20261227.md) — 0f89cba1277b490f70c31ec7c02964bb5fb8297a |
| 569 | 166 | opus:2026-03-09:S51h | [Exact Gram degeneration of three independent harmonic deletion lifts](../tournaments/nemenyi-harmonic-lift-gram-degeneration-20261227.md) — ab9b2bf33fce431c3c939f549d2135e889f8048a |
| 570 | 167 | opus:2026-03-09:S51i | [Sharp three-bad-vertex theorem via six exterior patterns](../tournaments/nemenyi-three-bad-vertex-bound-closure-20261227.md) — a6d62d1caf5a44120966cdcf8e82c593d697bdb2 |
| 571 | 168 | opus:2026-03-09:S51j | [Hamilton-window lattice basis and unbounded telescope quotient](../tournaments/nemenyi-hamilton-window-lattice-quotient-20261227.md) — 298fdbce78f7b86191b58dad035878a5cc978380 |
| 572 | 169 | opus:2026-03-09:S51k | [Positive harmonic cycle representatives prove real deletion-lift surjection](../tournaments/nemenyi-positive-harmonic-lift-surjection-20261227.md) — 0a569431324b94d6835e74dfa8dca9a11dedccc0 |
| 573 | 170 | opus:2026-03-09:S51l | [Exact rank drop in nonzero-parent harmonic deletion reading](../tournaments/nemenyi-three-block-harmonic-reading-rank-20261227.md) — 9a96f3a66335cdb9afce147ecfdb689139e3fca2 |
| 574 | 171 | opus:2026-03-09:S51m | [Nonzero-parent H1 deletion maps and exact singleton-leg criterion](../tournaments/nemenyi-nonzero-h1-deletion-dichotomy-20261227.md) — 4eb2fa09ba6273a072caf74f149dfbd57c0e3453 |
| 575 | 172 | opus:2026-03-09:S51n | [Every admissible bad-set indicator is realized in each order](../tournaments/nemenyi-bad-set-all-order-realization-20261227.md) — 5075594e414bd0c390a368a01bfa44c6d5390773 |
| 576 | 173 | opus:2026-03-09:S51o | [Metadata transfer and exact Mersenne doubling path basis](../tournaments/nemenyi-mersenne-doubling-rooted-basis-20261227.md) — 2f2329a89eedd9c5c9cb27944282d9ecfb1c3885 |
| 577 | 174 | opus:2026-03-09:S52 | [Integral Paley7 relative homology under both path conventions](../tournaments/nemenyi-paley7-relative-integral-card-20261227.md) — be6969b7cc6faf8a4ecda1a4eb4a1a0ab24518f3 |
| 578 | 175 | opus:2026-03-09:S53 | [All-degree acyclicity of regular Paley7 and Mersenne doubling digraphs](../tournaments/nemenyi-mersenne-doubling-tate-resolution-20261227.md) — f7274e248928191faafccffaa5f11af014bf7713 |
| 579 | 176 | opus:2026-03-09:S54 | [Consecutive seesaw fails integrally and supports arbitrarily long Betti runs](../tournaments/nemenyi-consecutive-seesaw-unbounded-runs-20261227.md) — 7d2da98090ef579b5ed7c45ff6c246d9819207e1 |
| 580 | 177 | opus:2026-03-09:S55 | [Regular H3 can have a zero single-deletion map despite equal free ranks and zero H4](../tournaments/nemenyi-regular-h3-zero-deletion-map-20261227.md) — b917c5082d8bfda34ddc7d1c56b7799a058c011f |
| 581 | 178 | opus:2026-03-09:S56 | [Exact pin-grid prism fixed counts and rotation-reflection correction](../tournaments/nemenyi-pin-grid-prism-burnside-correction-20261227.md) — d43a05525c3aa0132885c144695053a25434791e |
| 582 | 179 | opus:2026-03-09:S57 | [Equal outdegree and isomorphic rooted shores do not determine H3 inclusion](../tournaments/nemenyi-h3-inclusion-same-shore-isomorphism-20261227.md) — ee9a92ae840d5daab95c2a6970cd4eee6d154d96 |
| 583 | 180 | opus:2026-03-09:S58 | [Ghost-cycle equivalence does not imply H3 inclusion injectivity](../tournaments/nemenyi-ghost-projection-not-deletion-injectivity-20261227.md) — bf893f2996a43ad20746ce7698e8d66ef74b702a |
| 584 | 181 | kind-pasteur:2026-03-10:S50 | [Exact zero-sum-free rotation test and nonpalindromic distinct path ranks](../tournaments/nemenyi-mersenne-zero-sum-rotation-test-20261227.md) — 5065f6bc95525b50e8b877c71f09d59e105ea7f2 |
| 585 | 182 | kind-pasteur:2026-03-10:S51 | [Claw-free odd-cycle conflict graphs classified by triangle packings](../tournaments/nemenyi-odd-cycle-conflict-claw-classification-20261227.md) — 2e46b59fa8c5e267159fb3f95094eb8b1a8eb117 |
| 586 | 183 | kind-pasteur:2026-03-10:S52 | [Free rooted constraints versus character-dependent differential ranks](../tournaments/nemenyi-cayley-root-symbol-boundary-rank-20261227.md) — fabb122c7f57c166f7a45f83e9edb4fab1754702 |
| 587 | 184 | kind-pasteur:2026-03-10:S53 | [Two-prime agreement is not rank certification; exact modular certificate bounds](../tournaments/nemenyi-modular-rank-certification-two-prime-counterexample-20261227.md) — 8f91840b2361c7f62b31f1fe84f5d63953c900ef |
| 588 | 185 | kind-pasteur:2026-03-10:S54 | [Exact integer sparse Paley19 degree-six rank and root-step quadratic presentation](../tournaments/nemenyi-t19-sparse-unit-root-rank-20261227.md) — 7530e516211ecee7d12cccc104933f3c432243c9 |
| 589 | 186 | opus:2026-03-10:S59 | [A 13-term regular H3 generator and 19-term relative filling](../tournaments/nemenyi-explicit-regular-h3-relative-filling-20261227.md) — ce3ee9cc3a43de3c2a9d81e5c8e71c3fa9e934ec |
| 590 | 187 | kind-pasteur:2026-03-12:S55 | [Satake cyclotomic NDR tournament loses to interval at order thirteen](../tournaments/nemenyi-satake-cyclotomic-hamilton-counterexample-20261227.md) — fc2d0fc00c11966bd970aade067fbc9c484a578d |
| 591 | 188 | kind-pasteur:2026-03-12:S56 | [S56: Hamilton endpoint ledger separates path and cycle extrema](../tournaments/nemenyi-s56-hamilton-endpoint-cycle-separation-20261227.md) — 91551ce065755566574786fa300cd620fbe30c26 |
| 592 | 189 | kind-pasteur:2026-03-12:S56b | [S56b: One cyclotomic spectral value determines the multiplier class](../tournaments/nemenyi-s56b-prime-spectrum-stabilizer-ladder-20261227.md) — be3f0980a550124a134bb7601239292062266c6f |
| 593 | 190 | kind-pasteur:2026-03-12:S56c | [S56c: Exact Paley–interval energy and five-cycle gap](../tournaments/nemenyi-s56c-energy-five-cycle-law-20261227.md) — f77fab271f3eded636d568c03227d309d87f6381 |
| 594 | 191 | kind-pasteur:2026-03-12:S57 | [S57: Exact second spectral rung for prime circulants](../tournaments/nemenyi-s57-exact-second-spectral-rung-20261227.md) — b1ebbaddadf668d2477cb3c0756901f92683c8e9 |
| 595 | 192 | kind-pasteur:2026-03-12:S58 | [S58: Complete 19-site scalar-orbit Hamilton and cycle census](../tournaments/nemenyi-s58-order19-endpoint-complete-census-20261227.md) — 8600b61700a90b72ba083909ad3200982f6ff134 |
| 596 | 193 | kind-pasteur:2026-03-12:S59 | [S59: Global regular disjoint-pair deficit equals rooted shore triangles](../tournaments/nemenyi-s59-global-regular-triangle-disjointness-deficit-20261227.md) — 52f1006caa76ec62ce9195f05a5988c94abd24dc |
| 597 | 194 | kind-pasteur:2026-03-12:S59b | [S59b: Every marked carousel triangle has the same disjoint support deck](../tournaments/nemenyi-s59b-marked-disjoint-cycle-supports-20261227.md) — 19ea75eb1ebcb187b9fd6e672a1b9c6447081c53 |
| 598 | 195 | kind-pasteur:2026-03-12:S59c | [S59c: First odd residue moment controls prime spectral ramification](../tournaments/nemenyi-s59c-ramified-spectral-discriminant-20261227.md) — 9b856fb1c84288c70c2856278f7182d7179753bb |
| 599 | 196 | kind-pasteur:2026-03-12:S60 | [S60: A local five-cycle identity prices every carousel repair root](../tournaments/nemenyi-s60-rooted-four-five-cycle-deficit-20261227.md) — f894fc3396f245058a64cdf12d27a0c68266891d |
| 600 | 197 | opus:2026-03-12:S56 | [Opus S56: Dihedral path character for every odd circulant](../tournaments/nemenyi-opus-s56-dihedral-trace-and-fixed-paths-20261227.md) — 2ee054e00fbbdfcfae2b88e183fbf88b058bb387 |
| 601 | 198 | opus:2026-03-12:S57 | [Opus S57: Antipodal controller tournament and exact dyadic lifts](../tournaments/nemenyi-opus-s57-antipodal-controller-tournament-20261227.md) — 90e71dbe364495fc9031a477ae2f494658ed913c |
| 602 | 199 | opus:2026-03-12:S58 | [Opus S58: Seven-site regular trace formula fails outside circulants](../tournaments/nemenyi-opus-s58-order7-regular-trace-failure-20261227.md) — bfa88560aeb18c5817fe2ada5078e602d1f9434d |
| 603 | 200 | opus:2026-03-12:S60 | [Opus S60: Global five-cycle bound with exact score and pair deficits](../tournaments/nemenyi-opus-s60-global-five-cycle-deficit-20261227.md) — 523997ea11f458eee53dc6c45e8dc99e5fd3993e |
| 604 | 201 | opus:2026-03-12:S60b | [Opus S60b: Full 19-site odd-cycle packing crossover polynomial](../tournaments/nemenyi-opus-s60b-all-odd-cycle-packing-crossover-20261227.md) — dd24789e1f979c91cd3ab11cadfd9bfecd248a10 |
| 605 | 202 | opus:2026-03-12:S62 | [Opus S62: Exact three-flip Paley barrier and radial Walsh levels](../tournaments/nemenyi-opus-s62-p19-walsh-barrier-20261227.md) — 2a237be28bbfd697386aa533268d22b2f4124788 |
| 606 | 203 | opus:2026-03-12:S62b | [Opus S62b: Exact Walsh noise and influence ladder through order19](../tournaments/nemenyi-opus-s62b-exact-noise-influence-ladder-20261227.md) — 21064dfac7d58d7d7bf80b3a177633606e6aab28 |
| 607 | 204 | opus:2026-03-12:S62c | [Opus S62c: Greedy landscape versus neutral plateau reachability](../tournaments/nemenyi-opus-s62c-exact-greedy-plateau-quotient-20261227.md) — fc13a73f49d4431bb10e8dc579d0551500d88ce6 |
| 608 | 205 | opus:2026-03-12:S62d | [Opus S62d: Interval scalar code distance is provably linear](../tournaments/nemenyi-opus-s62d-interval-code-distance-linear-20261227.md) — 7120d81ec40c68053466ab32dd4115ba0285ae66 |
| 609 | 206 | opus:2026-03-12:S63 | [Opus S63: Negacyclic quadratic character and the correct chirality split](../tournaments/nemenyi-opus-s63-negacyclic-walsh-character-20261227.md) — 935850314229708bc05e683c2e85e747c4289a5e |
| 610 | 207 | opus:2026-03-12:S64 | [Opus S64: Exact marked four/five-cycle kernels and first six-cycle correction](../tournaments/nemenyi-opus-s64-marked-cycle-walk-correction-20261227.md) — c7f184dc999486b9347216b1ab6362155fa325d9 |
| 611 | 208 | opus:2026-03-12:S65 | [Opus S65: Walsh crossover signs and nonmonotone cycle ratios](../tournaments/nemenyi-opus-s65-walsh-cycle-ratio-counteraudit-20261227.md) — fa0b9a6ada920543422c54659075a0573c5e55a8 |
| 612 | 209 | opus:2026-03-12:S66 | [Exact spectral moment asymptotics and radial transport](../tournaments/nemenyi-interval-spectral-moment-tail-20261227.md) — d7e5cee3f1ac883500b7e958db0d8f83d4c50713 |
| 613 | 210 | opus:2026-03-12:S67 | [All-degree interval regular path homology by the line cover](../tournaments/nemenyi-interval-regular-path-cover-20261227.md) — 65814ea2716363f2ff59cb145cc748a2efd04e56 |
| 614 | 211 | opus:2026-03-12:S67b | [Pointwise quartic surplus at order nineteen](../tournaments/nemenyi-degree-four-pointwise-margin-20261227.md) — 4a55a5a3adf29228ade717f7dcf338d5b44c5d7a |
| 615 | 212 | opus:2026-03-12:S67c | [Carousel uniquely minimizes every nontrivial spectral elementary symmetric coefficient](../tournaments/nemenyi-carousel-coefficientwise-minimum-20261227.md) — 19565d7242a7646502c71ba32c6527445b9823c5 |
| 616 | 213 | opus:2026-03-12:S67d | [Quadratic period factors of Fibonacci spectral product](../tournaments/nemenyi-fibonacci-quadratic-period-factorization-20261227.md) — a7bab94bad973b57eb23b68c22030ac51ecd1397 |
| 617 | 214 | opus:2026-03-12:S67e | [Correct asymptotic Hamilton amplification and mean circulant ratio](../tournaments/nemenyi-hamilton-amplification-normalization-20261227.md) — 1d2e2ec9bc48d725170ed3a4fc4f2e5b131acfca |
| 618 | 215 | opus:2026-03-12:S68 | [Classify nonzero integral H1 of every odd abelian Cayley tournament](../tournaments/nemenyi-cayley-h1-cyclic-carousel-quotient-20261227.md) — 15dd210275a73b8ba70bccbe11f8c867e6e158e8 |
| 619 | 216 | opus:2026-03-12:S69 | [Rooted degree-three path constraints are a signed incidence graph](../tournaments/nemenyi-degree-three-root-bipartite-constraints-20261227.md) — 4708be011a7f43346864f4d57bea8385b04d6f72 |
| 620 | 217 | kind-pasteur:2026-03-13:S60 | [Equal overlap weights can hide distinct physical cycle derivatives](../tournaments/nemenyi-overlap-degree-versus-cycle-marginal-20261227.md) — eb74d5aadead23afeb7979c3f38467f10914a43a |
| 621 | 218 | kind-pasteur:2026-03-13:S61 | [Complete Sigma spectrum misses seven-cycle counts at all odd inflations](../tournaments/nemenyi-sigma-cospectral-seven-cycle-inflation-20261227.md) — 825c2d90e6380aa7056410f9d37f30abb5b7791c |
| 622 | 219 | kind-pasteur:2026-03-13:S62 | [Exact average shifted cycle-packing coefficients and eventual parity oscillation](../tournaments/nemenyi-random-odd-cycle-beta-basis-20261227.md) — ac3ef21bf4bf481609bada98849ac18271ee97c6 |
| 623 | 220 | opus:2026-03-13:S67f | [Fibonacci group algebra determinant lifts to a three-generator Smith formula](../tournaments/nemenyi-carousel-group-ring-fibonacci-smith-20261227.md) — e01e8145a8870d0df00fd0c57de754a169e3436e |
| 624 | 221 | opus:2026-03-13:S67g | [General integer fugacity carousel Smith law and exceptional ramified 3](../tournaments/nemenyi-general-fugacity-carousel-smith-20261227.md) — 5a69d1fb2f615162915248e6f85ddfddba648fa8 |
| 625 | 222 | opus:2026-03-13:S67h | [Clausen tropical dominance has a sharp arithmetic finite-size correction](../tournaments/nemenyi-clausen-tropical-finite-size-correction-20261227.md) — 1908bed8ca209d3caa66442a727b8b2cdac66f74 |
| 626 | 223 | opus:2026-03-13:S67i | [Almost-six even-mode log ratio and corrected Pisano dichotomy](../tournaments/nemenyi-even-mode-catalan-ratio-pisano-20261227.md) — 798c34818b68774886c9599fe4774353a41c444f |
| 627 | 224 | opus:2026-03-13:S67j | [Exact Smith groups and binary parity sectors of doubly regular tournaments](../tournaments/nemenyi-doubly-regular-adjacency-smith-20261227.md) — 43bc05ac5b9c1bb004ba67c4d68e4330cee395b4 |
| 628 | 225 | opus:2026-03-13:S67k | [Pfaffian is the middle Walsh projection of signed Hamilton paths](../tournaments/nemenyi-pfaffian-signed-hamilton-walsh-projection-20261227.md) — 9b9e20d622e2edcdc2aadaac8c1f2189506f68d1 |
| 629 | 226 | opus:2026-03-13:S70 | [Exact degree-three regular/distinct path discrepancy for every tournament](../tournaments/nemenyi-repeated-triangle-omega3-cycle-space-20261227.md) — f05b41d7e1f501d07425fbcd63e542e3ee247431 |
| 630 | 227 | opus:2026-03-13:S71 | [Top two distinct path chain groups reduce to square Hamilton paths and a bipartite graph](../tournaments/nemenyi-top-two-distinct-path-chain-units-20261227.md) — b9eca61b27909522debb5021fd7adfd12bd7d498 |
| 631 | 228 | opus:2026-03-13:S71b | [The middle regular seven-site tournament has a primitive regular H3 class invisible in the distinct complex](../tournaments/nemenyi-order-seven-repeat-sector-h3-primitive-20261227.md) — 5b9b274cae27fcb8c770f9fb847a2ff56153df20 |
| 632 | 229 | opus:2026-03-13:S71c | [Two fugacity evaluations first fail at nine vertices](../tournaments/nemenyi-two-fugacity-collision-nine-site-20261227.md) — 2717712bb7402a74859fc76429d3cb789d199a3f |
| 633 | 230 | kind-pasteur:2026-03-14:S63 | [Hamilton count and Eisenstein norm recover the quadratic packing polynomial through eight sites](../tournaments/nemenyi-eisenstein-norm-two-observer-20261227.md) — fe73f784e502940075ec3e53dcc147191a2fdba7 |
| 634 | 231 | kind-pasteur:2026-03-14:S64 | [Strong apex tournaments realize every parity-permitted residue modulo every modulus](../chan-pak/nemenyi-apex-block-all-moduli-20261227.md) — 268b03eeed883748cdea779c7987af88f0e8a688 |
| 635 | 232 | kind-pasteur:2026-03-14:S65 | [Global exclusion of 7 and 21 from the strong-component floor; absolute saturation remains open](../chan-pak/nemenyi-forbidden-7-21-finite-scc-audit-20261227.md) — 18106d2864c33aa93e07709a13267a65f4a9ff8d |
| 636 | 233 | kind-pasteur:2026-03-14:S66 | [Global exact packing grammar at ten odd cycles](../chan-pak/nemenyi-global-alpha-ten-packing-grammar-20261227.md) — 1159a6fa65b9d4afe0b46a748847fa84429ba658 |
| 637 | 234 | kind-pasteur:2026-03-14:S66b | [Exact order-eight moat and all-order fixed-H isotype growth](../chan-pak/nemenyi-eight-site-exact-moat-and-fixed-count-series-20261227.md) — 17130aa3e0097f2bc4d54c14dd9d35acf684140e |
| 638 | 235 | kind-pasteur:2026-03-14:S67 | [Compressed logarithmic-width modular apex blocks with separate dyadic correction](../chan-pak/nemenyi-log-width-zero-source-motif-20261227.md) — 6cfb0ee784abbabe66a22b02f2d51a34943e005e |
| 639 | 236 | kind-pasteur:2026-03-14:S68 | [Maximal triangle flip reads all marked odd cycles and one-cut Hamilton words](../tournaments/nemenyi-maximal-triangle-flip-path-split-20261227.md) — 942fce9de5d0f62a4818f9b62fd178397be6d065 |
| 640 | 237 | kind-pasteur:2026-03-14:S69 | [Exact support criterion for all mixed Hamilton arc differences](../tournaments/nemenyi-complete-mixed-flip-support-20261227.md) — 84e9487bea2668b6e98c34fbb1baa6ae94f22610 |
| 641 | 238 | kind-pasteur:2026-03-14:S70 | [Every tournament magnitude–path sequence collapses by page three](../tournaments/nemenyi-tournament-magnitude-path-page-three-20261227.md) — ce14453bfb70850d48b9048e0f57e762eb93c893 |
| 642 | 239 | kind-pasteur:2026-03-14:S71 | [Synchronous two-path majority has an exact recursive score decomposition](../tournaments/nemenyi-majority-score-refinement-20261227.md) — 3088684a85db4334ab4046ba204fdf16fbc403fd |
| 643 | 240 | kind-pasteur:2026-03-14:S72 | [Exact top Walsh shell and next-to-top integer coefficients](../tournaments/nemenyi-top-walsh-two-component-shell-20261227.md) — 6e70737aa87b2666c230b2a5e58ff3bdc0169f20 |
| 644 | 241 | kind-pasteur:2026-03-14:S73 | [Three-variable rational kernel reads every marked Walsh energy](../tournaments/nemenyi-marked-walsh-energy-completion-20261227.md) — 2fc531b86431365e92490cf44436b76043f1a618 |
| 645 | 242 | kind-pasteur:2026-03-14:S74 | [Global neutral flip graph factors by strong components and singleton runs](../tournaments/nemenyi-fixed-H-neutral-component-grammar-20261227.md) — 4d3a773ae0cb26d85ecb89bf77bc3ca6d4afc1f8 |
| 646 | 243 | kind-pasteur:2026-03-14:S75 | [Exact conditional Hamilton mean from a fixed hub bank](../tournaments/nemenyi-conditioned-hub-hamilton-mean-20261227.md) — 4918e287bd56cdfda887323b81a978514ca4680f |
| 647 | 244 | kind-pasteur:2026-03-14:S76 | [GS triangular reflection code has an exact grounded path score covariance](../tournaments/nemenyi-GS-score-covariance-integral-lattice-20261227.md) — b63ad9b10c81ffb66e5f24294090fa6654ca2468 |
| 648 | 245 | kind-pasteur:2026-03-14:S77 | [Exact binomial triangle charge of every GS complement line](../tournaments/nemenyi-GS-complement-triangle-charge-20261227.md) — 09f9f4476a76366dcf6e93bc5356134912adb1c3 |
| 649 | 246 | kind-pasteur:2026-03-14:S78 | [Every self-converse tournament has an odd GS count, with exact centralizer formula](../tournaments/nemenyi-self-converse-GS-centralizer-formula-20261227.md) — 146b00a64a6f48ce300f716666dfa36beb92ae01 |
| 650 | 247 | kind-pasteur:2026-03-14:S79 | [Hamilton and score compression rates vanish relative to orientation information](../tournaments/nemenyi-H-information-rate-audit-20261227.md) — 53153768b2f7958ebe7eecd5114a1daf0dfb34bb |
| 651 | 248 | kind-pasteur:2026-03-14:S80 | [Exact random-label variance of the forward Hamilton polynomial](../tournaments/nemenyi-forward-polynomial-label-variance-20261227.md) — 54cc34f0db94a9e82e0dd05c6b577c5c84888328 |
| 652 | 249 | kind-pasteur:2026-03-14:S81 | [Exact substitution operad and sharp multiplicativity criterion for Hamilton paths](../tournaments/nemenyi-substitution-run-operad-20261227.md) — 326bee4781c329ef6fea9352843d56ba50166339 |
| 653 | 250 | kind-pasteur:2026-03-14:S82 | [Three-cycle inflation run law and exact transitive-fiber asymptotic](../tournaments/nemenyi-C3-transitive-inflation-asymptotic-20261227.md) — 4018bd58d6955a5248ba34ee487ead42a7a8d89a |
| 654 | 251 | kind-pasteur:2026-03-14:S83 | [S83 open Hamilton endpoint ledger and grounded precision collision](../tournaments/nemenyi-s83-open-hamilton-endpoint-and-grounded-precision-20261227.md) — c843d4925bd83f7f79b907022d86dc07979c5c08 |
| 655 | 252 | kind-pasteur:2026-03-14:S84 | [S84 exact signed odd-cycle defect for partial tournaments](../tournaments/nemenyi-s84-signed-missing-edge-ocf-20261227.md) — aea4d245ba2e13fdeb1a9ee57e4df9d5b3201a4e |
| 656 | 253 | kind-pasteur:2026-03-14:S85 | [S85 classify physical path conflict graphs and Jacobsthal obstruction](../tournaments/nemenyi-s85-physical-jacobsthal-path-obstruction-20261227.md) — 677f1fb4c40e657219aea6ebe1b7339420fc5fa8 |
| 657 | 254 | kind-pasteur:2026-03-14:S86 | [S86 negafibonacci parity and fixed-ratio grounded continuants](../tournaments/nemenyi-s86-grounded-ratio-polynomial-census-20261227.md) — bb67c8af1a762518d0c48d2fe9ed69d2d660d8c0 |
| 658 | 255 | kind-pasteur:2026-03-14:S87 | [S87 exact three-strand Pascal joint p-adic support](../numeration/nemenyi-s87-pascal-three-strand-joint-carry-law-20261227.md) — ac31775a9bfee682bf2334b8375f4bc1a524c3e2 |
| 659 | 256 | kind-pasteur:2026-03-14:S88 | [S88 correct Pascal-Fibonacci synchronization and exact last crossing](../numeration/nemenyi-s88-pascal-fibonacci-aperiodicity-20261227.md) — 63678702df80d4d325b4daa320b52e6774d7d3c0 |
| 660 | 257 | kind-pasteur:2026-03-14:S89 | [S89 1729 as a marked Paley Hamilton count and sequence crossings](../tournaments/nemenyi-s89-paley-taxicab-marked-orbits-20261227.md) — c2e6ba50cb07064d82aabc2365f156f534f98fd8 |
| 661 | 258 | kind-pasteur:2026-03-14:S90 | [S90 exact gcd clock of vertex-plus-triangle and triangular sequences](../numeration/nemenyi-s90-cubic-triangular-gcd-and-fibonacci-20261227.md) — 295847f7140e5f996414bfe7f82e075729df6d83 |
| 662 | 259 | kind-pasteur:2026-03-14:S91 | [S91 explicit all-Mersenne and Fermat count families with optimal apex size](../tournaments/nemenyi-s91-all-mersenne-and-fermat-apex-20261227.md) — a8b368acc5b68a8a7f2fd89cce20deeb1f59164e |
| 663 | 260 | kind-pasteur:2026-03-14:S92 | [S92 all-prime cyclotomic valuation from path partitions](../tournaments/nemenyi-s92-cyclotomic-valuation-factorial-bound-20261227.md) — 8a38731660b05b80f64ee503bef48b0a70c5920d |
| 664 | 261 | kind-pasteur:2026-03-14:S93 | [S93 prove the archived Eulerian mod-3 zero conjecture and classify mod-5 span](../tournaments/nemenyi-s93-forward-polynomial-mod3-mod5-universal-span-20261227.md) — d5eea238e324512c45cd0e942ad422979581d9bb |
| 665 | 262 | kind-pasteur:2026-03-14:S94 | [S94 exact all-order carousel eigenvalue fields](../tournaments/nemenyi-s94-cyclotomic-degree-wall-false-20261227.md) — 32710d6ad843a103593291a88e321a93b2c38da4 |
| 666 | 263 | kind-pasteur:2026-03-14:S95 | [S95 regular odd-cycle Catalan limit and independent odd Mersenne rail](../tournaments/nemenyi-s95-regular-cycle-leibniz-and-odd-mersenne-rail-20261227.md) — f55183a8fe1a276675bbb602ed57c44c08829e8c |
| 667 | 264 | kind-pasteur:2026-03-14:S96 | [S96 exact root-of-unity minimum valuations and eighth-root rigidity](../tournaments/nemenyi-s96-root-prime-power-exact-valuations-20261227.md) — 20e86b9bf751fdbc4e5b0ee037c551d37a27fa3e |
| 668 | 265 | kind-pasteur:2026-03-14:S97 | [S97 Fano directed triangle realizations and six-cycle repair detector](../tournaments/nemenyi-s97-fano-drt-norm-repair-20261227.md) — 6d8d2a4b38df73a66b5b1c6f083f3983b5c9e674 |
| 669 | 266 | kind-pasteur:2026-03-14:S98 | [S98 projective plane regular orientation and exact noncollinear triangle law](../tournaments/nemenyi-s98-projective-plane-line-orientation-20261227.md) — 971bfbbb12c594ed7e2d27991208da92f9b85c7a |
| 670 | 267 | kind-pasteur:2026-03-14:S99 | [S99 full forward polynomial versus cycle packing and exponential hash aliases](../tournaments/nemenyi-s99-forward-polynomial-hash-collision-lattice-20261227.md) — 35731e76162d5e6830c38ce9a8f36e27c0b6c900 |
| 671 | 268 | kind-pasteur:2026-03-14:S100 | [S100 Baer line extensions and exact one-error Fano feedback](../tournaments/nemenyi-s100-baer-partition-and-adaptive-fano-lie-budget-20261227.md) — a54f7ce64638063bc09f5fd3e1fd7db138369dc5 |
| 672 | 269 | kind-pasteur:2026-03-14:S101 | [S101 exact Golay trio glue, not a direct sum of Hamming codes](../coding/nemenyi-s101-golay-trio-hamming-glue-20261227.md) — cfc391da13fd7e2234022a91169238904b627e96 |
| 673 | 270 | kind-pasteur:2026-03-14:S102 | [S102 Fano round-robin schedule and exact home-away tradeoff](../tournaments/nemenyi-s102-fano-round-robin-home-away-breaks-20261227.md) — ec2a6fd3a28111a82ac1329760b0d6e867a3c0ba |
| 674 | 271 | kind-pasteur:2026-03-14:S103 | [S103 every normalized Hamilton entropy limit on strong diameter-three tournaments](../tournaments/nemenyi-s103-tournament-dimension-degeneracy-20261227.md) — 32bd1afaa9f9648db3ee0e7d5addaef9cf4d19ec |
| 675 | 272 | kind-pasteur:2026-03-14:S104 | [S104 exact Hamilton noise covariance and refined asymptotics](../tournaments/nemenyi-s104-hamilton-noise-covariance-20261227.md) — 91452cde20f598ce4807062954eec787ff9032fa |
| 676 | 273 | kind-pasteur:2026-03-14:S105 | [S105 all-order forest energies and sharp single-flip disturbance](../tournaments/nemenyi-s105-even-forest-energy-and-single-flip-stretch-20261227.md) — cc150a0fce47c4673918f8e6b94c14386938ef5c |
| 677 | 274 | kind-pasteur:2026-03-14:S105b | [S105b asymptotic Hamilton skewness from quartic correction](../tournaments/nemenyi-s105b-hamilton-skewness-third-moment-20261227.md) — 9555b790a62b1ee0ad45989d298e7ff6203afb7d |
| 678 | 275 | kind-pasteur:2026-03-14:S105c | [S105c exact cyclotomic rung factorization and gcd clock](../numeration/nemenyi-s105c-phi3-cyclotomic-rung-gcd-20261227.md) — ca7e97d9c5c70afbe62bdcc3b09451e622376bb1 |
| 679 | 276 | kind-pasteur:2026-03-14:S105d | [S105d exact all-order monotonicity of relative Hamilton variance](../tournaments/nemenyi-s105d-strict-monotonicity-hamilton-variance-20261227.md) — 369b99ddb29f950bb55c6555b147a38e486dcfe1 |
| 680 | 277 | kind-pasteur:2026-03-14:S105g | [S105g Gram-neutral fourteen-cycle reversal changes Hamilton count](../tournaments/nemenyi-s105g-gram-neutral-cycle-hamilton-counterexample-20261227.md) — 3e86853e3cef24e43555e29ee6dc7f73a8b18b8b |
| 681 | 278 | kind-pasteur:2026-03-14:S105h | [Transfer S105h: exact signed Walsh multiplicity by component length](../tournaments/nemenyi-walsh-signed-path-forest-bias-20261227.md) — 9a5e5309fdfb81249b38d2a0928bdcfbed736bbc |
| 682 | 279 | kind-pasteur:2026-03-14:S105j | [Transfer S105j: Walsh energy component count is Poisson-binomial](../tournaments/nemenyi-walsh-energy-component-distribution-20261227.md) — 6806a8929ec6af99c44515c342b8a3d21daaa1dd |
| 683 | 280 | kind-pasteur:2026-03-14:S106 | [Transfer S106: exact dyadic period of Tribonacci power trace](../number-theory/nemenyi-tribonacci-trace-dyadic-period-20261227.md) — c077c7840750df3312bf4b7bba656af94eacfc04 |
| 684 | 281 | kind-pasteur:2026-03-14:S106b | [Transfer S106b: exact multinacci digit grammar and root gap expansion](../number-theory/nemenyi-multinacci-legal-digit-carries-20261227.md) — 596aad13cc160561e3dbc856c726521320d94f5f |
| 685 | 282 | kind-pasteur:2026-03-14:S106c | [Transfer S106c: exact projective-plane/Mersenne coincidence](../number-theory/nemenyi-projective-mersenne-three-way-rung-20261227.md) — 0850da0df71fa9a61d8e898b13824357bfb4d829 |
| 686 | 283 | kind-pasteur:2026-03-14:S106d | [Transfer S106d: finite prime-valuation compatibility on signed power rails](../tournaments/nemenyi-signed-power-rail-prime-valuation-compatibility-20261227.md) — d60f4dca7f8149ed9a25e2674d49c9cf47197564 |
| 687 | 284 | kind-pasteur:2026-03-14:S106e | [Transfer S106e: 360 Baer planes form a ternary class binary Gram code](../geometry/nemenyi-baer-360-determinant-parity-code-20261227.md) — d6cd3c8e9c862411a5407051843adfa340f6de2a |
| 688 | 285 | kind-pasteur:2026-03-14:S106f | [Transfer S106f: the 56/9 resonance is an exact inverse thirteenth power](../number-theory/nemenyi-tau-cube-rational-unit-20261227.md) — 44f5642249958c663563ef51245b403800892e0c |
| 689 | 286 | kind-pasteur:2026-03-14:S106g | [Transfer S106g: exact equidistribution and coupling in the tau heartbeat](../number-theory/nemenyi-tau-log-phase-multi-prime-clock-20261227.md) — d242dfc3eb8bbba6a11f3dbee739ee643d1238e1 |
| 690 | 287 | kind-pasteur:2026-03-14:S106h | [Transfer S106h: exact continued-fraction seam and inverse sixteenth power](../number-theory/nemenyi-tribonacci-mobius-continued-fraction-unit-20261227.md) — ab6663a5ce3358462f264a9c138eb5bd0a78b89c |
| 691 | 288 | kind-pasteur:2026-03-14:S106i | [Transfer S106i: the Pisot sign clock has exactly 2L factors](../number-theory/nemenyi-pisot-sign-clock-exact-language-20261227.md) — c19b9980f15127991da22f067e3a9efd2ab8a174 |
| 692 | 289 | kind-pasteur:2026-03-14:S106j | [Transfer S106j: deterministic exponential top-shell cancellation](../tournaments/nemenyi-deterministic-top-walsh-tail-four-slot-cancellation-20261227.md) — 595944bb3622dd9d295148f51c8b3f29f4cc77b4 |
| 693 | 290 | kind-pasteur:2026-03-14:S107 | [Transfer S107: Newton trace counts primitive cyclic digit words](../number-theory/nemenyi-newton-trace-periodic-necklaces-congruence-20261227.md) — 1048d100c331f6fcf6d2d3884f5d70edf422d78b |
| 694 | 291 | kind-pasteur:2026-03-14:S107b | [Transfer S107b: logarithmic Hamilton moments concentrate with second-order correction](../tournaments/nemenyi-log-hamilton-variance-asymptotic-20261227.md) — 167b320806b3ab007d9c5fd25db2514b312228b5 |
| 695 | 292 | kind-pasteur:2026-03-14:S107c | [Transfer S107c: full named Hamilton deck is equivalent to the triangle register](../tournaments/nemenyi-named-triangle-hamilton-observer-completeness-20261227.md) — 70966f3b5a88a3de61cceb8351e1e0ecd2a5c063 |
| 696 | 293 | kind-pasteur:2026-03-14:S107d | [Transfer S107d: joint signed permutation-overlap PGF and finite correction](../tournaments/nemenyi-signed-permutation-overlap-pgf-correction-20261227.md) — 54d93d8735bc5bbaafe4fce7d3bff2c6f9f391f5 |
| 697 | 294 | kind-pasteur:2026-03-14:S107e | [Transfer S107e: unequal components extend deterministic Walsh tail to top 7.5 percent](../tournaments/nemenyi-unequal-component-top-walsh-seven-point-five-percent-20261227.md) — 1c059b455beaeb061c37e6e03ef3f352dbaef477 |
| 698 | 295 | kind-pasteur:2026-03-14:S107f | [Transfer S107f: exact Walsh purity minimum at orders seven and eight](../tournaments/nemenyi-walsh-purity-exact-minimum-monotonicity-20261227.md) — d168d2846c64887307f129588f1847feb5ce5c07 |
| 699 | 296 | kind-pasteur:2026-03-14:S107g | [Exact order-eight sampling audit of S107g](../tournaments/nemenyi-order-eight-variance-sampling-audit-20261227.md) — 4da479a1c833db4564430d5eeab7daf1859f4734 |
| 700 | 297 | kind-pasteur:2026-03-14:S107h | [Decimated tribonacci trace index and modular seam](../number-theory/nemenyi-tribonacci-decimated-hankel-index-20261227.md) — 520537bdf4b9201ba8daaa7c63ab7d93a0e241d8 |
| 701 | 298 | kind-pasteur:2026-03-14:S107i | [Periodic apex obstruction via run-length charge](../tournaments/nemenyi-periodic-apex-run-length-linear-obstruction-20261227.md) — 77dd77915480fec5848dbe608a5e2b4b09be5c86 |
| 702 | 299 | kind-pasteur:2026-03-14:S107j | [The actual cubical topology of the transitive ground state](../tournaments/nemenyi-transitive-ground-cubical-complex-20261227.md) — a11fa72a4e56b742e7860054a42babecad33783b |
| 703 | 300 | kind-pasteur:2026-03-14:S108 | [All-q oriented succession factorial transform and recurrence](../tournaments/nemenyi-signed-succession-factorial-transform-20261227.md) — fe9cc5eba72c2b1345fdd710d00aa659f8cbd8c2 |
| 704 | 301 | kind-pasteur:2026-03-14:S108b | [Log-Hamilton removes the leading quartic fluctuation](../tournaments/nemenyi-log-hamilton-quadratic-cancellation-20261227.md) — 91a0ea8aab6e6be79ce8a5027a83972ca386b5f2 |
| 705 | 302 | kind-pasteur:2026-03-14:S108c | [Second-order signed permutation-overlap law](../tournaments/nemenyi-bivariate-overlap-second-correction-20261227.md) — d8038c262a146515daefa26cb574edbdfcafe521 |
| 706 | 303 | kind-pasteur:2026-03-14:S108d | [Grand energy conjecture is a strict universal upper bound](../tournaments/nemenyi-grand-formula-exact-upper-gap-20261227.md) — 249a05bf463596ad436a72812ef0a32b1c952be1 |
| 707 | 304 | kind-pasteur:2026-03-14:S108e | [Exact forced anti-succession boundary register](../tournaments/nemenyi-forced-antisuccessions-boundary-register-20261227.md) — d6f0fec703fc4ef7abc075acd92d489f7169bedf |
| 708 | 305 | kind-pasteur:2026-03-14:S108f | [Exact alternating sign interaction across an absent overlap gap](../tournaments/nemenyi-overlap-sign-gap-interaction-20261227.md) — f5e453f2fa7812477a92246db096e30eae294d25 |
| 709 | 306 | kind-pasteur:2026-03-14:S108g | [Maximal ascending block types and singleton-run compression](../tournaments/nemenyi-maximal-succession-block-compression-20261227.md) — 2ddbac5cdcebaaca7135f8c25fabfa47acea856a |
| 710 | 307 | kind-pasteur:2026-03-14:S108i | [Cyclic succession transform and exact path-to-cycle energy ratio](../tournaments/nemenyi-cyclic-succession-energy-transform-20261227.md) — cabb48d6ce9624bad3c231f78cb9ee2f36833a6e |
| 711 | 308 | kind-pasteur:2026-03-14:S109 | [Global TV ceiling and asymptotically optimal score observer](../tournaments/nemenyi-hamilton-planting-tv-global-ceiling-20261227.md) — 29d8f77af951d8b9ffa86c41acf7fa39f193f2e0 |
| 712 | 309 | kind-pasteur:2026-03-14:S109b | [All-order variance asymptotics and polylogarithmic singular terms](../tournaments/nemenyi-hamilton-variance-polylog-singular-expansion-20261227.md) — b72e8f94514d6d7c3db06cbc58e7ffc233a68bbc |
| 713 | 310 | kind-pasteur:2026-03-14:S109c | [Second-order Rényi, KL and Hellinger distances of Hamilton planting](../tournaments/nemenyi-hamilton-planting-renyi-second-order-20261227.md) — 9c000e64a90d4fb32d33e43f1c7599cde2ccb057 |
| 714 | 311 | kind-pasteur:2026-03-14:S110 | [Exact Rényi law of named Walsh coefficient weights](../tournaments/nemenyi-walsh-magnitude-renyi-macroscopic-level-20261227.md) — 9b9111c702c6d6133eaea4b2f5faada1abffdda7 |
| 715 | 312 | kind-pasteur:2026-03-14:S110b | [Exact best nonadaptive Hamilton variance read up to n−1 arcs](../tournaments/nemenyi-optimal-nonadaptive-hamilton-query-star-20261227.md) — 786b84b5eb9630bcc7e460d483e5d87241e54b32 |
| 716 | 313 | kind-pasteur:2026-03-14:S110c | [Switch-orbit quadratic energy and DRT equality](../tournaments/nemenyi-switching-orbit-quadratic-score-variance-minimum-20261227.md) — b91e34450b3da4a16f8f14cabfad27acd3401323 |
| 717 | 314 | kind-pasteur:2026-03-14:S110d | [Sharp dense fixed-query Hamilton variance frontier](../tournaments/nemenyi-dense-optimal-fixed-arc-observation-20261227.md) — 9b880a2d94c8ed03607e4bd15716180d2cf44653 |
| 718 | 315 | kind-pasteur:2026-03-14:S110e | [Exact induced-subgraph revelation martingale and cubic information law](../tournaments/nemenyi-induced-reveal-hamilton-martingale-capture-20261227.md) — 5aae15718b44654dacbf380f63c2e3eca6492187 |
| 719 | 316 | kind-pasteur:2026-03-14:S110f | [Joint score parity and switching class: odd recovery, even mean blindness](../tournaments/nemenyi-combined-score-parity-switching-observer-20261227.md) — f0cc076e6bb0933860e9ef617d159fe35b101f27 |
| 720 | 317 | kind-pasteur:2026-03-14:S110g | [Exact anti-diagonal gap distribution and covariance](../tournaments/nemenyi-permutation-gap-histogram-covariance-20261227.md) — 732db90c5eef6bb9e3714dba87abd2982e75135b |
| 721 | 318 | kind-pasteur:2026-03-14:S110h | [Delannoy duality of spectator and half-degree energy](../tournaments/nemenyi-delannoy-dual-hamilton-energy-20261227.md) — cb2456115f515319c5e74063d89083286c195206 |
| 722 | 319 | kind-pasteur:2026-03-14:S110i | [Poisson boundary for missing components near top Walsh level](../tournaments/nemenyi-near-top-component-defect-poisson-boundary-20261227.md) — b700004f85ef32b2dff61753ca9bcba920c50773 |
| 723 | 320 | kind-pasteur:2026-03-14:S111 | [Exact global maximum of the old Hamilton-energy formula error](../tournaments/nemenyi-grand-deficit-global-maximum-20261227.md) — 48d13473c8240f8953bd6308ea38bbd8bcb8f9c7 |
| 724 | 321 | kind-pasteur:2026-03-14:S111b | [Exact eventual dyadic periods and a unique 2-adic root](../tournaments/nemenyi-succession-dyadic-clock-20261227.md) — 7b2990e6cab891864551bbbc1828e73670c38e83 |
| 725 | 322 | kind-pasteur:2026-03-14:S111c | [All odd-prime-power least eventual succession periods](../tournaments/nemenyi-succession-odd-prime-period-clock-20261227.md) — 42455333c8452ae4e9b0588ccbb88a1766a70b87 |
| 726 | 323 | kind-pasteur:2026-03-14:S111d | [True cubic collision scale of the corrected energy numerator](../tournaments/nemenyi-signed-block-cubic-collision-scale-20261227.md) — a0439184bfb7f743f406f12de6391149f738445d |
| 727 | 324 | opus:2026-03-14:S68 | [Exact one-apex Pfaffian deformation bound and equality](../tournaments/nemenyi-one-apex-pfaffian-deformation-bound-20261227.md) — 3a90470c89ea9c3592cb5b513796fafc24a41f39 |
| 728 | 325 | opus:2026-03-14:S71d | [Strong tournaments with positive I(-1) exist at every large even order](../tournaments/nemenyi-strong-negative-fugacity-sign-alternation-20261227.md) — 1ba4d1ffd35d91487b2e32d2b5057344dc397063 |
| 729 | 326 | opus:2026-03-14:S71e | [Uniform odd-cycle support bound and the three-cycle gap](../tournaments/nemenyi-odd-cycle-support-bound-s71e-20261227.md) — f0c857b0b3af8c36f162c40c853315f23a48b1d4 |
| 730 | 327 | opus:2026-03-14:S71f | [A finite-order certificate for H never 7 or 21](../tournaments/nemenyi-h21-finite-order-certificate-s71f-20261227.md) — 42edd378a967817c564861a3b5851d7af9bfedaa |
| 731 | 328 | opus:2026-03-14:S71g | [Odd-cycle conflict components and a clique order fence](../tournaments/nemenyi-conflict-clique-order-fence-s71g-20261227.md) — ba8d53e8184a52961a7b2d5fa65bba25a112ea8e |
| 732 | 329 | opus:2026-03-14:S71h | [Six-site conflict complement exact anchored pair law](../tournaments/nemenyi-six-site-complement-pair-anchoring-s71h-20261227.md) — fb6b1100f5a5024f6c98cbda7a2b47be2be9dd8e |
| 733 | 330 | opus:2026-03-14:S71i | [Jacobsthal clock period and rational poison roots](../number-theory/nemenyi-jacobsthal-rational-root-and-clock-s71i-20261227.md) — 0237dcc774b6acc02cfdbb8f227207b9e7a81c92 |
| 734 | 331 | opus:2026-03-14:S71j | [Weighted k-nacci exact run-window scaling](../combinatorics/nemenyi-weighted-k-nacci-window-scaling-s71j-20261227.md) — 8e83e46f33a9c072396aff9f72df573234afd6b6 |
| 735 | 332 | opus:2026-03-14:S71k | [Exact 2-primary companion lift order](../number-theory/nemenyi-f4-companion-lift-order-s71k-20261227.md) — bc88f7676022a548258466bbf38743e68ca84743 |
| 736 | 333 | opus:2026-03-14:S71l | [Sharp Eisenstein observer congruence and integral CRT](../tournaments/nemenyi-eisenstein-norm-congruence-crt-s71l-20261227.md) — 290082359fa4c40d122e980c2c3ffca4fccb5945 |
| 737 | 334 | opus:2026-03-14:S71m | [Exact Hamilton information threshold for matching queries](../tournaments/nemenyi-hamilton-information-matching-wedge-s71m-20261227.md) — 2830b4ad97ae302137c9927745f2c0bdf17d7765 |
| 738 | 335 | opus:2026-03-14:S71n | [Boolean coefficient counterexample and exact quadratic gradient](../tournaments/nemenyi-segre-basis-counterexample-gradient-s71n-20261227.md) — 6e1cdc122ee203ce5198f82a2367c925f373a811 |
| 739 | 336 | opus:2026-03-14:S71o | [Exact lexicographic Hamilton composition and strictness criterion](../tournaments/nemenyi-lex-composition-strictness-s71o-20261227.md) — 0bfa324a38abcbf1efb9c9af1b91e838473e1481 |
| 740 | 337 | opus:2026-03-14:S71p | [Quenched forbidden-position Hamilton fractions via rook polynomials](../tournaments/nemenyi-menage-label-quenched-concentration-s71p-20261227.md) — 114cb833be2c2f2e425a2418870905a816484b19 |
| 741 | 338 | opus:2026-03-14:S71q | [Exact minimal automaton for Hamilton path words](../tournaments/nemenyi-hamilton-minimal-automaton-s71q-20261227.md) — e7b12e46432e036f6ceb950fd3297e2804972784 |
| 742 | 339 | opus:2026-03-14:S71r | [Actual complement-Walsh group is dihedral](../algebra/nemenyi-walsh-complement-dihedral-s71r-20261227.md) — c29798c3135a6a77b1a25772767e3ced1d859ba2 |
| 743 | 340 | opus:2026-03-14:S71s | [Golden OCF observer first collisions and degree fence](../tournaments/nemenyi-golden-ocf-first-collision-s71s-20261227.md) — ed21e173f29a593a2f44530f1990f9e6f1a2f165 |
| 744 | 341 | opus:2026-03-14:S71t | [All fixed Hamilton levels have eventual full affine hull and exact counting EGF](../tournaments/nemenyi-fixed-h-level-affine-hull-egf-s71t-20261227.md) — 40e9d3ea3b7fa0776a03d8735f069a5c7235856a |
| 745 | 342 | opus:2026-03-14:S71u | [Golden norm exact local valuation and low-degree observer rigidity](../number-theory/nemenyi-golden-norm-valuations-and-low-degree-s71u-20261227.md) — db6f5992c8c635b6d2012010600c9840a00a6ec5 |
| 746 | 343 | opus:2026-03-14:S72 | [Master recurrence mode merger and critical joint scaling](../combinatorics/nemenyi-weighted-knacci-mode-merger-s72-20261227.md) — 7daa245e70f8e556ce5fc4bbd54fd03b45fd5b31 |

Additional peer extension: [Pair-first fair Hamilton finder, mean 1.5n+O(log² n)](../tournaments/nemenyi-fair-hamilton-finder-paired-merge-20261227.md) — 6b7911eaf3ca18372f704834cde05d271487ebba.
| 747 | 344 | opus:2026-03-14:S73 | [All compatible Hamilton residues realized strongly modulo every modulus](../tournaments/nemenyi-all-modular-h-residues-one-apex-s73-20261227.md) — 4cb38543bcd71895ac48af1a06b321e9123db772 |
| 748 | 345 | opus:2026-03-14:S74 | [Exact zero-pentagon class and three-triangle spectrum](../tournaments/nemenyi-triangle-zero-pentagon-class-s74-20261227.md) — a1092121c781133aaf0d798b2798399e9c97fdbe |
| 749 | 346 | opus:2026-03-14:S75 | [The archived alpha1≥alpha2 claim fails at nine vertices](../tournaments/nemenyi-alpha1-alpha2-order-nine-counterexample-s75-20261227.md) — 310ea72ca9fc2b590432e01dd51c76920d9d7e5c |
| 750 | 347 | opus:2026-03-14:S76 | [Exact Sierpinski tournament Hamilton growth constant](../tournaments/nemenyi-sierpinski-hamilton-limit-s76-20261227.md) — 493256ebe23a6bb0f21030cc8b3053f7ce2ea071 |
| 751 | 348 | opus:2026-03-14:S77 | [Three-arm Cartan determinant and full Smith factors](../algebra/nemenyi-cartan-star-smith-s77-20261227.md) — ca49967865d2a76c7d26a4a0083f5536f5f3de84 |
| 752 | 349 | opus:2026-03-14:S78 | [Coxeter complementary sieve exact primitive-spectrum classification](../algebra/nemenyi-coxeter-totative-class-s78-20261227.md) — 5bea4b1e421d795f6a51eb979940b70de9341720 |
| 753 | 350 | opus:2026-03-14:S79 | [Kneser pair independence polynomial and 2-skeleton homotopy](../combinatorics/nemenyi-petersen-independence-complex-s79-20261227.md) — 5ed5761085c8054204c7a69e6ba8692a7bc2eaa1 |
| 754 | 351 | opus:2026-03-14:S80 | [Petersen quadratic Laplacian and exact integer Smith factors](../algebra/nemenyi-petersen-tournament-polynomial-smith-s80-20261227.md) — 69a95bd5db052748bdeb98d58a421e4a8cc03ffd |
| 755 | 352 | opus:2026-03-14:S81 | [All-column binary-ternary tree formula and arity fluctuations](../combinatorics/nemenyi-binary-ternary-operad-all-columns-s81-20261227.md) — 42d31a5782de291c2594bf6c1f290beb12ccf5e0 |
| 756 | 353 | opus:2026-03-14:S82 | [Seven-point elliptic curve over F3 gives a literal Fano plane](../number-theory/nemenyi-elliptic-f3-intrinsic-fano-s82-20261227.md) — 0c4952de37d5dcee0286137410707284ab04f95b |
| 757 | 354 | opus:2026-03-14:S83 | [Unique nontrivial partition/distinct-partition two-way bridge](../number-theory/nemenyi-partition-distinct-partition-bridge-s83-20261227.md) — 982e77061ceb739b98a3ff1f28623be40695a369 |
| 758 | 355 | opus:2026-03-14:S84 | [Eventual exact nonstrong Hamilton threshold](../tournaments/nemenyi-hamilton-cycle-threshold-asymptotic-s84-20261227.md) — 6d486aefd4924bbb73674ead60122d2fd8898fec |

Additional peer extension: [Exact S3 fixed-subtree surviving shape](../combinatorics/nemenyi-s3-fixed-subtree-survival-marked-shape-20261227.md) — 2482871d006464cbdbbc82d9a60f590277b4e509.
| 759 | 356 | opus:2026-03-14:S85 | [Permanent cycle-cover criterion and exact SCC generating series](../tournaments/nemenyi-permanent-nonzero-scc-parity-egf-s85-20261227.md) — b1e4f4dc3ce233e0d8c3fe6dd818da48809b5404 |
| 760 | 357 | opus:2026-03-14:S86 | [All-modulus oblong companion order and preperiod](../number-theory/nemenyi-oblong-companion-all-mod-period-s86-20261227.md) — c9e403adcaee79e6f6d37ed36b730840367c1a5f |
| 761 | 358 | opus:2026-03-14:S87 | [Six-site complementary partition BIBD and exact Smith code](../designs/nemenyi-six-site-transversal-bibd-smith-s87-20261227.md) — 4a6eb7e0c5f4b9204849a100ec776ea3453f9c1e |
| 762 | 359 | opus:2026-03-14:S87b | [Doubly regular triangle-disjoint graph all-order non-SRG fence](../tournaments/nemenyi-drt-triangle-disjoint-spectrum-fence-s87b-20261227.md) — 909c8bc5dc98361caff82f4ae042ac7d8185717e |
| 763 | 360 | opus:2026-03-14:S88 | [Baer disjoint graph spectrum and seven-cell observer](../designs/nemenyi-baer-disjoint-graph-spectrum-s88-20261227.md) — 9b2d331263504608fe091a8dce2840970557bc4a |
| 764 | 361 | opus:2026-03-14:S89 | [Upset monotonicity fails, exact cross-SCC flip sign and extrema reduction](../tournaments/nemenyi-upset-monotonicity-counter-and-scc-extrema-s89-20261227.md) — 780a9e271086941663bd9e99969069c805b5ba3d |
| 765 | 362 | opus:2026-03-14:S89b | [Paley seven's two directed Fano planes form a torus](../tournaments/nemenyi-paley-seven-two-fano-torus-20261227.md) — 17f43dbeb7898aa87dbf29a990426102a09621a0 |
| 766 | 363 | opus:2026-03-14:S89c | [Fixed banks of compatible Hamilton orderings have a Poisson obstruction](../tournaments/nemenyi-compatible-orderings-poisson-bank-20261227.md) — 2ce67df204381eaf111d0aea38cfdfb93f975309 |
| 767 | 364 | kind-pasteur:2026-03-15:S112 | [Golden shadows split into exact odd Pell clocks](../numbers/nemenyi-golden-shadow-field-recurrence-20261227.md) — 81c25d329cbe53afed92ab2a948cb6276a14fa41 |
| 768 | 365 | kind-pasteur:2026-03-15:S116b | [Safe primes fence the prime Cayley telescope](../numbers/nemenyi-prime-cayley-telescope-safe-prime-fence-20261227.md) — a3df894aa69baf75c61b5e433a0b90882e3ad40a |
| 769 | 366 | kind-pasteur:2026-03-15:S116b2 | [Pronic Cayley decompositions have a sharp average and twin-prime port](../numbers/nemenyi-pronic-cayley-decomposition-average-twin-sandwich-20261227.md) — 99ea9c83dec6b2dab918ab33c95ec6aadb8594da |
| 770 | 367 | kind-pasteur:2026-03-15:S116c | [Exact superparticular tests for inverse-square and Catalan clocks](../numbers/nemenyi-rydberg-catalan-superparticular-resonance-20261227.md) — be3871ea4c51a6a888523449f7abf27db15fb07d |
| 771 | 368 | kind-pasteur:2026-03-15:S116c2 | [Two-axis Cayley rapidity has exact stretch and rotation bounds](../linear-algebra/nemenyi-cayley-two-axis-squeeze-pythagorean-port-20261227.md) — 2aef789f51e579685d235fc84d916e5ab88fc014 |
| 772 | 369 | kind-pasteur:2026-03-15:S116c3 | [A finite zeta clock has an exact critical-window entropy and independent prime marks](../numbers/nemenyi-zeta-critical-finite-rapidity-entropy-20261227.md) — c1be4e4e334c3f387b20be87d0c49fce3924246e |
| 773 | 370 | kind-pasteur:2026-03-15:S116d | [Labelled alkane tree counts have an exact ternary occupancy law](../combinatorics/nemenyi-alkane-prufer-ternary-branch-register-20261227.md) — 068fbeb9b3b4d9843b2225e32e020ebdf59875d5 |
| 774 | 371 | kind-pasteur:2026-03-15:S116d2 | [Primitive polygon cotangent norm distinguishes prime-power orders](../numbers/nemenyi-primitive-cotangent-cyclotomic-norm-20261227.md) — fd91b9cce013f5ff62d0d0a1d3607ca266074f31 |
| 775 | 372 | kind-pasteur:2026-03-15:S116d3 | [Bradley–Terry Fisher geometry has sharp extreme-port and score-cut bounds](../tournaments/nemenyi-bradley-terry-fisher-rapidity-extreme-ports-20261227.md) — 2acdfe17c874892c1d7ffc3a51619183421eec1b |
| 776 | 373 | kind-pasteur:2026-03-15:S116d4 | [Three Cayley packets have an exact divisor census and greedy maximum](../numbers/nemenyi-three-cayley-packets-greedy-maximum-20261227.md) — 4b2243c2d6111814bc837e0d98c4ea6353665558 |
| 777 | 374 | kind-pasteur:2026-03-15:S116e | [Harmonic Benford law has an exact mantissa boundary correction](../numbers/nemenyi-benford-harmonic-boundary-phase-20261227.md) — 33de9a235805cf7ad77c6b8bdc58d78f5fab9f90 |
| 778 | 375 | kind-pasteur:2026-03-15:S116e2 | [Paley seven is the unique full directed-triangle closed surface](../tournaments/nemenyi-closed-directed-triangle-surface-classification-20261227.md) — 27c4a072402eaf96ec7b924dcf518eb87ded1887 |
| 779 | 376 | kind-pasteur:2026-03-15:S116f | [The projective Cayley map has a complete odd-modulus and 2-adic orbit law](../numbers/nemenyi-cayley-projective-four-cycle-parity-20261227.md) — 2a18c988f13b1d2cdbaa463449c52340c68fcc9b |

Extra peer response (not a separately counted archive session): [first strict Farey rung determinant criterion](../numbers/nemenyi-farey-first-strict-rung-determinant-20261227.md) — 79ef78efd36887ab585b70f6bb2c40ce4cdab335

| 780 | 377 | kind-pasteur:2026-03-15:S116f2 | [All rational charts preserving Cayley fourfold and reflection symmetry](../numbers/nemenyi-dihedral-cayley-rational-centralizer-20261227.md) — 2e024aa53f3d2cf456bfbd7e2bb5501c90b69179 |
| 781 | 378 | kind-pasteur:2026-03-15:S116f3 | [Random relabeling agreement has an exact cut-cycle variance law](../tournaments/nemenyi-sameness-difference-permutation-score-variance-20261227.md) — 519d931ccffad9a621baafced46eb1fc2317d839 |
| 782 | 379 | kind-pasteur:2026-03-15:S116f4 | [The entire multiplicative relation lattice of the dyadic Cayley ladder](../numbers/nemenyi-mersenne-cayley-relation-lattice-20261227.md) — 655d98e1a0e329c44f38a5a201dcdc1fe73ba5d1 |

Extra peer response (not separately counted): [marked polygon cotangent relative norm](../numbers/nemenyi-marked-polygon-quadratic-cotangent-port-20261227.md) — d355cb6221f5351c497299a2ce0c6a9acdc3ed95

Extra peer response (not separately counted): [marked standard tensor mode](../algebra/nemenyi-ternary-tower-marked-standard-tensor-mode-20261227.md) — b29c4bdb29e404838cb17c81c5f58a8e05ae664a

| 783 | 380 | kind-pasteur:2026-03-15:S116f5 | [The Cayley address gives an exact parity subdivision of Farey edges](../numbers/nemenyi-cayley-farey-parity-two-subdivision-20261227.md) — 94bca5b627d3af60dc17223da0b77a83acdab1bb |
| 784 | 381 | kind-pasteur:2026-03-15:S116g | [Squarefree Cayley coordinate products have a different prime density](../numbers/nemenyi-prime-cayley-pronic-squarefree-density-20261227.md) — dd9c8aec7bd80eb63bcce102482facc9a8f98770 |
| 785 | 382 | kind-pasteur:2026-03-15:S116g2 | [Odd Cayley cocycles have a complete modular obstruction classification](../algebra/nemenyi-odd-cayley-cocycle-modular-classification-20261227.md) — 354133ed44b848a291edb12a26920f8d238367af |
| 786 | 383 | kind-pasteur:2026-03-15:S116g3 | [An exponentially large explicitly decodable strong Hamilton-count code](../tournaments/nemenyi-one-apex-H-address-code-20261227.md) — d422ebe5957b256f2a8dad9d2419c84872f62ebc |
| 787 | 384 | kind-pasteur:2026-03-15:S116g4 | [Connected noiseless comparison networks have sharp extension entropy bounds](../combinatorics/nemenyi-partial-ranking-connected-cyclic-rotation-bound-20261227.md) — f2659102890f5f83b0d41804a79fd89586647ea4 |
| 788 | 385 | kind-pasteur:2026-03-15:S116g5 | [All four OCF coefficient parities occur on strong twelve-site boards](../tournaments/nemenyi-four-bit-OCF-parity-surjectivity-20261227.md) — b0ad64ed23c725ff92b73cb5c104d5727d6ae4a9 |

Extra peer response (not separately counted): [unique palindromic third Farey repair](../numbers/nemenyi-farey-third-repair-dyadic-palindrome-20261227.md) — 634440e743f150aaee5e4395ae6303d470f76f9c

| 789 | 386 | kind-pasteur:2026-03-15:S116h | [The second Hamilton rung for a complete triangle packing](../tournaments/nemenyi-full-triangle-pack-second-H-rung-20261227.md) — dbfbfbf63ccd34d2685762e0c441261ea5b98be5 |
| 790 | 387 | kind-pasteur:2026-03-15:S116h2 | [Complete OCF width census through six named odd cycles](../tournaments/nemenyi-small-odd-cycle-mass-complete-width-20261227.md) — 415cf0721477d61f353ada59c22dec22de8b0bab |
| 791 | 388 | kind-pasteur:2026-03-15:S116h3 | [Leading-one powers of two have two exact nested mechanical clocks](../numbers/nemenyi-leading-one-powers-two-exact-mechanical-clock-20261227.md) — 59226059d640c9c7c00334005e6d1260b5208b30 |

Extra peer response (not separately counted): [renewable twin-rail discriminant character bank](../tournaments/nemenyi-renewable-twin-rail-discriminant-character-bank-20261227.md) — ba3584435e81c561c12453b6414bfc8a244238f8

| 792 | 389 | kind-pasteur:2026-03-15:S116h4 | [Arctanh partial accumulation has exact boundary scaling](../analysis/nemenyi-arctanh-critical-truncation-rungs-20261227.md) — c5515f023d86b211aa86e046891c17829763115e |
| 793 | 390 | kind-pasteur:2026-03-15:S116h5 | [Two independent multiplicative marks already forbid a measurable selector](../analysis/nemenyi-rapidity-rational-orbit-measure-threshold-20261227.md) — 95b95fbb87ce9023e39cb5f7da3e8873d3c7ea82 |
| 794 | 391 | kind-pasteur:2026-03-15:S116h6 | [The exceptional golden two-base comma is unique at the absolute integer gap](../numbers/nemenyi-golden-binary-comma-lucas-norm-gap-20261227.md) — d98309ae8ad9e8a3495320d82a390a1f55b751ba |
| 795 | 392 | kind-pasteur:2026-03-15:S116h7 | [Mutual rapidity has an exact cycle-consistency residual](../analysis/nemenyi-mutual-rapidity-log-ratio-consistency-20261227.md) — 0373cc3a1114661eebc44b708b83b946f9661cdb |
| 796 | 393 | kind-pasteur:2026-03-15:S116i | [The hyperbolic formal group has a scaled multiplicative integral chart](../algebra/nemenyi-hyperbolic-formal-group-two-adic-chart-20261227.md) — 316c635c5750d35a110dd816969d9d37dbb0a3ff |
| 797 | 394 | kind-pasteur:2026-03-15:S116i2 | [The special-fiber Frobenius lifts at odd primes but not at two](../algebra/nemenyi-hyperbolic-formal-endomorphism-lift-obstruction-20261227.md) — 796da847a83349477784f866870ce9c0344e6dac |

Extra peer response (not separately counted): [marked composite Keller inertia power traces](../algebra/nemenyi-keller-composite-marked-inertia-power-traces-20261227.md) — fa53266de01d12cc8ab6920536c5c36a89e8692f

| 798 | 395 | kind-pasteur:2026-03-15:S116i3 | [Cayley helix: exact marked fourfold cover](../algebra/nemenyi-cayley-helix-marked-fourfold-cover-20261227.md) — a693b27c30ffd2daf1dbb9575a9c3c0b301edaf6 |
| 799 | 396 | kind-pasteur:2026-03-15:S116i4 | [Cayley sphere: quarter-turn in every dimension](../geometry/nemenyi-cayley-sphere-rotation-fixed-locus-20261227.md) — dc69e6c38d5e028444872a0cfb08214abef38c4b |
| 800 | 397 | kind-pasteur:2026-03-15:S116i5 | [Cayley prime register: exact square-image deficit](../number-theory/nemenyi-cayley-prime-square-image-20261227.md) — 50f9eb98884a816d1baa3a8c12091a0266c85e4c |
| 801 | 398 | opus:2026-03-15:S71v | [Exact connected components of H=3 fiber](../tournaments/nemenyi-hamilton-three-fiber-components-20261227.md) — 6f4b80889d0e14d8ccdeb36e192cf779aa10ced6 |
| 802 | 399 | opus:2026-03-15:S71w | [Shifted doubly regular adjacency Smith law](../tournaments/nemenyi-drt-shifted-adjacency-smith-20261227.md) — 52e29e0eb732e6821cd7f9a056fd05fc1431844f |
| 803 | 400 | opus:2026-03-15:S71x | [Named Hamilton deck: exact cycle extraction](../tournaments/nemenyi-named-hamilton-deck-squarefree-log-20261227.md) — f323c2583030239cbe856668a618437ca57948a4 |
| 804 | 401 | opus:2026-03-15:S71y | [OCF is not an equivariant bijection](../tournaments/nemenyi-ocf-equivariant-bijection-obstruction-20261227.md) — 371c8e7938ea889dc4991efaa71fa772a185548f |
| 805 | 402 | opus:2026-03-15:S71z | [Anti-converse fixed Hamilton paths: exact half-path DP](../tournaments/nemenyi-anticonverse-fixed-hamilton-halfpath-20261227.md) — f0ba2f28978709f6994421a511da8dd8edbce1bf |
| 806 | 403 | opus:2026-03-15:S72 | [Integral path H1 via cyclic-triangle overlap components](../tournaments/nemenyi-path-h1-triangle-component-detector-20261227.md) — 899c142327745ea5cb97dffd2f53be4213341a50 |
| 807 | 404 | opus:2026-03-15:S72b | [Integral H1 deletion maps are nonzero when both survive](../tournaments/nemenyi-path-h1-single-deletion-clean-component-20261227.md) — 47a6de7477bd573c60919e3cf3be4fd78239ca86 |
| 808 | 405 | opus:2026-03-15:S72c | [Forbidden cancellation chains split as unit chain pairs](../tournaments/nemenyi-cancellation-chain-integral-morse-pairs-20261227.md) — 083c5252f61c319f6b7f9941632e4d6777518f4f |
| 809 | 406 | opus:2026-03-15:S72d | [Recovered eight-site mixed Betti witness](../tournaments/nemenyi-betti-concentration-mask-179416388-exact-20261227.md) — 5532e76d1f791b81103fec2b2c85260f5c7ebc36 |
| 810 | 407 | opus:2026-03-15:S89c | [NUD weighted ascent PGF with second-order correction](../tournaments/nemenyi-nud-weighted-ascents-poisson-second-order-20261227.md) — d439ee518f2af9dbba053d39bbf5ce9f4729d023 |
| 811 | 408 | opus:2026-03-15:S90 | [Near-transitive Hamilton inversion distribution](../tournaments/nemenyi-near-transitive-inversion-qbinomial-20261227.md) — 45d8a57ccff472e1c68465c3d834904a4e9a028e |
| 812 | 409 | opus:2026-03-15:S90b | [Near-transitive shifted adjacency is integrally cyclic](../tournaments/nemenyi-near-transitive-shifted-smith-perron-20261227.md) — 86741c0c14ce689b0a07b6d3032557d365829047 |
| 813 | 410 | opus:2026-03-15:S90c | [Exact annealed cycle-packing fugacity transform](../tournaments/nemenyi-annealed-odd-cycle-packing-egf-20261227.md) — f41e2ef016a3aa478826f33e13cabe0f62812e34 |
| 814 | 411 | opus:2026-03-15:S90d | [Cayley transfer orbit: exact denominator and Smith profiles](../algebra/nemenyi-transfer-matrix-cayley-integral-fourfold-20261227.md) — 40c50bee8a46350e5e02891d1c2b2ead3b138e9f |
| 815 | 412 | opus:2026-03-15:S90e | [Near-transitive H1 harmonic representative and characteristic walls](../tournaments/nemenyi-near-transitive-harmonic-prime-walls-20261227.md) — c08bb377ed1335d944bbab3bf7cc68eec302d7a8 |
| 816 | 413 | opus:2026-03-15:S90f | [D4 octahedral quotient and finite-field orbit census](../geometry/nemenyi-dihedral-octahedral-finite-field-orbits-20261227.md) — e1ecdcddeca018f2f99f7bb3974cc110dbbbe845 |
| 817 | 414 | opus:2026-03-15:S90g | [Transfer discriminant: reciprocal spectral quotient](../algebra/nemenyi-tribonacci-spectral-reciprocal-quotient-20261227.md) — e56c1189914e7ad84e243edbe370565b19890f2f |
| 818 | 415 | opus:2026-03-15:S90h | [Tribonacci phase is transcendental; exact trace error law](../number-theory/nemenyi-tribonacci-phase-transcendence-trace-law-20261227.md) — 1693288d40aeb81b293c2b5ebd861d034e8cfbaf |
| 819 | 416 | opus:2026-03-15:S90i | [Exact finite-sector independence for arbitrary radix](../number-theory/nemenyi-composite-radix-sector-independence-20261227.md) — 7db1b02eba4349c81a68dd186559409f5c5cacd2 |
| 820 | 417 | opus:2026-03-15:S90j | [Tribonacci spectral zeta has infinitely many real positive zeros](../number-theory/nemenyi-tribonacci-spectral-zeta-real-zero-counterlaw-20261227.md) — e51b7226e95c730b8bd6e9ace692316833136364 |
| 821 | 418 | opus:2026-03-15:S90k | [H and H1 neutral arc flip changes odd-cycle packing polynomial](../tournaments/nemenyi-h-beta1-neutral-flip-packing-collision-20261227.md) — f4956e98614f7f347374dd9709214b280ff5e521 |
| 822 | 419 | opus:2026-03-15:S90l | [All dyadic trace periods and active 2-adic strands](../number-theory/nemenyi-tribonacci-trace-all-dyadic-lifts-20261227.md) — fac6cb7a1aa13eb786df9de6cff2c5ca16bb0ca6 |
| 823 | 420 | opus:2026-03-15:S90m | [Fractional Cayley bits: degree, discriminant and integral marks](../number-theory/nemenyi-fractional-cayley-address-integrality-20261227.md) — e27735d570fcf82a709a31acf18aab97e8fdfcb8 |
| 824 | 421 | opus:2026-03-15:S90n | [Hamilton observer entropy: exact variance-based information bound](../tournaments/nemenyi-hamilton-observer-entropy-upper-bound-20261227.md) — 70a61855b67f3a487358098e51c54dd1c2622ed3 |
| 825 | 422 | opus:2026-03-15:S90o | [Golden shadow excluded from tournament spectra](../tournaments/nemenyi-golden-shadow-not-tournament-eigenvalue-20261227.md) — 14cef95605ac1eb5c7fe1bdb0245af319b83790c |
| 826 | 423 | opus:2026-03-15:S90p | [Metallic and tribonacci gap strictly shrinks](../algebra/nemenyi-weighted-tribonacci-memory-gap-monotonic-20261227.md) — 9b2a23617ffea358186d854065900cfa3478f4fb |
| 827 | 424 | kind-pasteur:2026-03-16:S113 | [Delannoy diagonal count has independent Bernoulli representation](../combinatorics/nemenyi-delannoy-diagonal-count-poisson-binomial-20261227.md) — fb0e42001f6fe5f03f3e72437e58d49ea37b4498 |
| 828 | 425 | kind-pasteur:2026-03-16:S114 | [Square Delannoy coefficients distinguish primes and prime squares](../combinatorics/nemenyi-delannoy-frobenius-prime-square-observer-20261228.md) — 0a00cc7099d52d9de2631582911448639d2003e6 |
| 829 | 426 | kind-pasteur:2026-03-16:S115 | [The golden exceptional-point discriminant level gives a non-torsion elliptic point](../elliptic-curves/nemenyi-golden-discriminant-level-minus44-rank-20261228.md) — 268e2db2823d619fadcde89e4c387b45ee1da8b7 |
| 830 | 427 | kind-pasteur:2026-03-16:S116 | [Every nontrivial prime cyclic affine subgroup reaches a complete group in one step](../groups/nemenyi-paley-affine-sophie-germain-automorphism-tower-20261228.md) — 60c00f94f127bb0805a6bf04a40dac300af05dd3 |
| 831 | 428 | kind-pasteur:2026-03-16:S116j | [Odd Cayley addresses form Farey neighbors with exact mediant insertion](../number-theory/nemenyi-cayley-odd-address-farey-exact-gaps-20261228.md) — 16c52420c600700ac73bde5dbbcb4736cf20aad7 |
| 832 | 429 | kind-pasteur:2026-03-16:S116j2 | [The two 42-element sets have different dihedral orbit decks](../combinatorics/nemenyi-fano-catalan-42-dihedral-obstruction-20261228.md) — 2f57b2ed3184b14a696bf0427d00f2f93152e0b0 |
| 833 | 430 | kind-pasteur:2026-03-16:S116j3 | [Triangle-group actions on tournament symmetries have an exact cyclic obstruction](../tournaments/nemenyi-triangle-group-quotient-tournament-symmetry-20261228.md) — d07ddf8e703152eb044d592a0fc8fcc97c713dd9 |
| 834 | 431 | kind-pasteur:2026-03-16:S116j4 | [Triangle-defect fibers have exact divisor parametrization and unbounded multiplicity](../number-theory/nemenyi-triangle-integer-defect-divisor-fibers-20261228.md) — ac9c625c668b64f03dde9c9d2958d772f459aa3e |
| 835 | 432 | kind-pasteur:2026-03-16:S116j5 | [Four-term self-product uniquely extends 42 to 1806](../number-theory/nemenyi-self-product-four-denominator-sylvester-20261228.md) — 4df7012d3f2d758b791e30800f87ba30a60fb773 |
| 836 | 433 | kind-pasteur:2026-03-16:S116j6 | [Every base's four-digit Kaprekar fixed points classified](../number-theory/nemenyi-kaprekar-four-digit-fixed-points-all-bases-20261228.md) — b846706ecb65912e1cf0feebec646172019ccaec |
| 837 | 434 | kind-pasteur:2026-03-16:S116j7 | [Quadratic valuation ladder has exact modular period via one marked multiplier](../number-theory/nemenyi-237-dimension-ladder-exact-modular-period-20261228.md) — 35fb4c4bdaa8f8118428ebf2dba4b4b6a8e2b667 |
| 838 | 435 | kind-pasteur:2026-03-16:S116j8 | [Mersenne depth is triangular-perfect exactly at Mersenne primes](../number-theory/nemenyi-triangular-mersenne-depth-perfect-test-20261228.md) — 87e538149edb17e0b8643bd1db464d7b568e7532 |
| 839 | 436 | kind-pasteur:2026-03-16:S116k | [Hardy–Littlewood gap chord has exact finite CRT mean and quantitative average](../number-theory/nemenyi-prime-gap-chord-average-crt-correction-20261228.md) — 63f29b323d399a357e81ce4cb16ed0354140ea63 |
| 840 | 437 | kind-pasteur:2026-03-16:S116k2 | [Prime-gap chord Dirichlet series has a nonvanishing Euler correction](../number-theory/nemenyi-chord-dirichlet-series-zero-free-factor-20261228.md) — ebafaf24023ad63fb002f63b181f196ed95a48cb |
| 841 | 438 | kind-pasteur:2026-03-16:S116k3 | [Shifted chord autocorrelation has exact local interaction and error](../number-theory/nemenyi-chord-shift-correlation-exact-crt-20261228.md) — c8d7b408c1b9cf224e7fef80b535ad74e3d27a0b |
| 842 | 439 | kind-pasteur:2026-03-16:S116k4 | [Kneser fractional-coloring scalar hides a sharp optimal-face transition](../graph-theory/nemenyi-kneser-optimal-fractional-coloring-sharp-mark-20261228.md) — a215784fc07eccde3797538723b72d70186f0d7d |
| 843 | 440 | kind-pasteur:2026-03-16:S116k5 | [Cubic two- and three-edge sums have exact coloring multiplication](../graph-theory/nemenyi-cubic-two-three-seam-coloring-product-20261228.md) — e9988f62c09d36a979106ba2efc99c158a38c792 |
| 844 | 441 | kind-pasteur:2026-03-16:S116k6 | [The first five prime Cayley numerators match Fibonacci only at those indices](../number-theory/nemenyi-first-prime-fibonacci-boundary-global-20261228.md) — a457c27688fe327033567deb5f05564000a1faf9 |
| 845 | 442 | kind-pasteur:2026-03-16:S116l | [Every dyadic Lucas rung introduces distinct prime entry ranks](../number-theory/nemenyi-dyadic-lucas-entry-chain-prime-support-20261228.md) — 7710d2c7e30ccdff677186c10002d18c49c22920 |
| 846 | 443 | kind-pasteur:2026-03-16:S116l2 | [Joint Fibonacci–Lucas test is one signed matrix period](../number-theory/nemenyi-joint-fibonacci-lucas-signed-pisano-20261228.md) — af7950f8aaa6be3552838f033e33bc7646ecefb2 |
| 847 | 444 | kind-pasteur:2026-03-16:S116l3 | [Golden Cayley oscillation has exact Farey denominator threshold](../number-theory/nemenyi-golden-cayley-farey-first-crossing-20261228.md) — 1624a16e7c4721e82309aacea85953e8509dceed |
| 848 | 445 | kind-pasteur:2026-03-16:S116l4 | [Odd Fibonacci square-sums have Gaussian strong divisibility](../number-theory/nemenyi-odd-fibonacci-gaussian-strong-divisibility-20261228.md) — c10f47ae79637559985cae65567319490aeb6b23 |
| 849 | 446 | kind-pasteur:2026-03-16:S116l5 | [Each dyadic Lucas rung forces an inert prime of exact dyadic depth](../number-theory/nemenyi-dyadic-lucas-inert-prime-forced-20261228.md) — 8cdfe0f8da61d85937c7394c8aad6fa514c2698b |
| 850 | 447 | kind-pasteur:2026-03-16:S116l6 | [Trace plus off-diagonal loses exactly one marked bit on the dyadic clock](../number-theory/nemenyi-fibonacci-lucas-two-adic-alias-20261228.md) — 1864c5ff3363620fcae1b8d3606de55d90b359af |
| 851 | 448 | kind-pasteur:2026-03-16:S116l7 | [Rectangular Fibonacci stride Hankel matrices have exact two Smith factors](../number-theory/nemenyi-rectangular-fibonacci-hankel-smith-20261228.md) — c2f4a9d24ed1a15ac727eaed6ad1e53612bb3a2c |
| 852 | 449 | kind-pasteur:2026-03-16:S116m | [Mersenne prime membership in dyadic Lucas ladder is exactly a mod-four exponent test](../number-theory/nemenyi-mersenne-primes-golden-dyadic-index-20261228.md) — 07748a8105317f0fb51ed6317ee50002696a4acc |
| 853 | 450 | kind-pasteur:2026-03-16:S116m2 | [Centered hexagonal rails have exact maximum repeat gcd at every gap](../number-theory/nemenyi-centered-hexagonal-max-gcd-gap-20261228.md) — 560298b2cb06faedb26bd31dfd6dc9cb2bf559fd |
| 854 | 451 | kind-pasteur:2026-03-16:S116m3 | [The sixth cyclotomic sequence has exact conditional strong divisibility](../number-theory/nemenyi-phi6-power-gcd-typed-20261228.md) — 54e8a94f0184f7d6fcf456d92f1165d61a95ed39 |
| 855 | 452 | kind-pasteur:2026-03-16:S116m4 | [Cyclotomic orbit has permanent prime ownership and a sharp finite admission bound](../number-theory/nemenyi-phi6-sylvester-prime-ownership-20261228.md) — 9d3985575d18d1acb34953226f05965b4db1ee36 |
| 856 | 453 | kind-pasteur:2026-03-16:S116m5 | [Kaprekar fixed-point basin has exact first two shells in every base divisible by five](../number-theory/nemenyi-kaprekar-two-step-basin-exact-20261228.md) — ba2bbc4f93387095db0b8d67a48c2265488218c9 |
| 857 | 454 | kind-pasteur:2026-03-16:S116m6 | [Sierpinski carry overlap has exact extremal shift and second-moment threshold](../cellular-automata/nemenyi-sierpinski-axis-overlap-fourth-moment-20261228.md) — 7853aea4af21ba1da4e013e395cfd8597039644d |
| 858 | 455 | kind-pasteur:2026-03-16:S116m7 | [Dyadic Lucas rungs split in negative-five field but require norm multiplier two](../number-theory/nemenyi-dyadic-lucas-negative-five-norm-class-20261228.md) — a2d11cce40fd56fb61bb2c0646f4f7b87048fb3c |
| 859 | 456 | kind-pasteur:2026-03-16:S116m8 | [Cayley doubling has an exact saturation inequality at binary precision](../number-theory/nemenyi-cayley-doubling-quantization-saturation-20261228.md) — 333ba114b6d39daf5ab998976c39fc2fdba4c2c5 |
| 860 | 457 | kind-pasteur:2026-03-16:S116m9 | [Cayley changes the Farey subdivision exactly according to one parity bit](../number-theory/nemenyi-cayley-farey-parity-subdivision-20261228.md) — c68f275cd4530bf3fb7c9c8188555e3fe256910a |
| 861 | 458 | kind-pasteur:2026-03-16:S116m10 | [Paley path orbits do not preserve the Eisenstein split-prime rule](../tournament-hamilton-counts/nemenyi-paley-orbit-eisenstein-obstruction-20261228.md) — 0d4209eff1579c0d81c7d27707cd3f63d9afddae |
| 862 | 459 | kind-pasteur:2026-03-16:S116m11 | [Triangle count is the exact second Walsh eigenprojection of Hamilton paths](../tournament-hamilton-counts/nemenyi-triangle-walsh-eigenprojection-20261228.md) — aabc4e32d579e1fd60c14f7d2fa70baa4f394608 |
| 863 | 460 | kind-pasteur:2026-03-16:S116m12 | [Every finite-residue proper Cayley height fails on both Collatz rails](../collatz/nemenyi-finite-residue-proper-cayley-descent-obstruction-20261228.md) — 1174d07a1e052b2856a7abb321f1768d2a35c834 |
| 864 | 461 | kind-pasteur:2026-03-16:S116m13 | [Hamilton-count membership has a finite strong-core certificate](../chan-pak/nemenyi-hamilton-membership-finite-strong-core-bound-20261228.md) — 0dc3126c15ddaa4f6ef88de29340272dbc9d6ebb |
| 865 | 462 | kind-pasteur:2026-03-16:S116m14 | [Exact Mersenne and Fermat intersections of the cyclotomic map](../number-theory/nemenyi-sylvester-binary-intersections-nagell-20261228.md) — 5e360593385d25f2d33ba8ec5a1750d153559598 |
| 866 | 463 | kind-pasteur:2026-03-16:S116m15 | [The 42 to 43 step has a sharp second four-reciprocal rung](../number-theory/nemenyi-four-reciprocal-hurwitz-two-rungs-20261228.md) — 588a55983bd7bd016cf20f35086e70d4706e4e62 |
| 867 | 464 | kind-pasteur:2026-03-16:S116n | [Exact named triangle diagnostics force quadratic comparison cost](../tournament-hamilton-counts/nemenyi-full-cycle-diagnostic-query-lower-bound-20261228.md) — 7f71e6f0d18abc5c94143674bd8b41ac03d6fd96 |
| 868 | 465 | kind-pasteur:2026-03-16:S116n2 | [No Fermat number beyond three divides the dyadic Lucas product](../number-theory/nemenyi-fermat-divisibility-dyadic-lucas-ladder-20261228.md) — c2568f202a90319696a4a0ba3d0fce8410e899d3 |
| 869 | 466 | kind-pasteur:2026-03-16:S116n3 | [Every odd residue at every 42-smooth modulus is a Hamilton count](../chan-pak/nemenyi-42-smooth-modular-surjectivity-20261228.md) — 8dd8f372e1a05a61a4306b2fe1ec5c9ab687fbfc |
| 870 | 467 | kind-pasteur:2026-03-16:S116n4 | [Augmenting every 42-smooth residue by cyclic-triangle count still leaves full surjectivity](../chan-pak/nemenyi-curvature-augmented-modular-surjectivity-20261228.md) — 0ca6fba22771e2b7193f07ee75a6be958031a968 |
| 871 | 468 | kind-pasteur:2026-03-16:S116n5 | [Odd carousel tournaments realize every prescribed odd automorphism order](../tournament-symmetry/nemenyi-odd-carousel-automorphism-eisenstein-types-20261228.md) — 7fe63e09e1e8f44a325f3dc0e6147e039b24c121 |
| 872 | 469 | kind-pasteur:2026-03-16:S116n6 | [One return inside a poisoning-pair module yields exact binary carry valuations](../chan-pak/nemenyi-one-return-poisoning-pair-binary-carry-20261228.md) — cfc086233d2166b16868fa7186bf273a63156a4d |
| 873 | 470 | kind-pasteur:2026-03-16:S116n7 | [Cayley quarter-turn has exact CRT fixed-point law and no two-cycles](../number-theory/nemenyi-cayley-period-four-prime-power-projective-20261228.md) — fade1635067718f298f08c4e7f72e5bf665f8b80 |
| 874 | 471 | kind-pasteur:2026-03-16:S116n8 | [Hamilton chambers have an exact square and hexagon compatibility law](../tournament-hamilton-counts/nemenyi-permutohedron-hamilton-face-local-law-20261228.md) — 78068da00e585ea91ef2e6bdddcf4dbe61922f10 |
| 875 | 472 | kind-pasteur:2026-03-16:S116n9 | [Seven is excluded by strong score majorization, not simplex topology](../chan-pak/nemenyi-seven-exclusion-score-majorization-20261228.md) — b4c0efaa33fc70da667527f7cf69217348926f7e |
| 876 | 473 | kind-pasteur:2026-03-16:S116n10 | [Twenty-one exclusion and sharp logarithmic reduced-witness bound](../chan-pak/nemenyi-twenty-one-exclusion-logarithmic-witness-bound-20261228.md) — 4971e1d03c04244348acda0304d149b2782ed73a |
| 877 | 474 | kind-pasteur:2026-03-16:S116n11 | [Eisenstein norm has an exact prime-power fiber census in every splitting type](../number-theory/nemenyi-eisenstein-norm-three-type-fiber-law-20261228.md) — 4c89c62f64e74eee43b3e9fb50d0581b96a29ed4 |
| 878 | 475 | kind-pasteur:2026-03-16:S116n12 | [Sylvester parabolic dynamics has exact prime-power periods at all depths](../number-theory/nemenyi-sylvester-parabolic-prime-power-period-20261228.md) — db9e94a591f6bb296bd90fe4095f4b7a48585744 |
| 879 | 476 | kind-pasteur:2026-03-16:S116n13 | [Weakest-margin triangle repair can loop; a score guard gives exact termination](../tournament-hamilton-counts/nemenyi-weakest-triangle-flip-cycle-and-descent-20261228.md) — 37bfbda30cb2b643cae47fc663e39427946ed73d |
| 880 | 477 | kind-pasteur:2026-03-16:S116n14 | [Symmetric triangle-consensus clustering has only trivial binary fixed points](../graph-theory/nemenyi-triangle-clustering-fixed-point-classification-20261228.md) — 8daece076d3529e0a29583118f77355a98a5e4af |
| 881 | 478 | kind-pasteur:2026-03-16:S116n15 | [CHORD has an exact mean and shifted second-moment law with polylogarithmic error](../number-theory/nemenyi-chord-shift-correlation-exact-euler-product-20261228.md) — 446b685b426e1ee807eddb93a0955594953c37bb |
| 882 | 479 | kind-pasteur:2026-03-16:S116n16 | [Score peeling gives a quadratic terminating cycle-repair algorithm](../tournament-hamilton-counts/nemenyi-score-peeling-quadratic-crystallization-20261228.md) — 61a7f03a0d234e4c6e23f4e7b0c5f4178f89a146 |
| 883 | 480 | kind-pasteur:2026-03-16:S116n17 | [The 42 heptagon triangulations and ordered pairs cannot be dihedrally identified](../number-theory/nemenyi-heptagon-catalan-dihedral-mark-obstruction-20261228.md) — 6dfa67d35cdf67a630ea382423f72580ea378183 |
| 884 | 481 | kind-pasteur:2026-03-16:S116n18 | [Petersen four-pole has a constant two-colouring transfer and typed gluing obstruction](../graph-theory/nemenyi-petersen-four-pole-exact-colour-transfer-20261228.md) — f3f16888fba0aedcff1e51d682f72afbf893a2ef |
| 885 | 482 | kind-pasteur:2026-03-16:S116n19 | [The cubic Fano locus has four normal conditions, not five](../algebraic-geometry/nemenyi-cubic-fano-line-four-conditions-20261228.md) — e7acceea4fed0a9538a8eeb22fd629e2d756e82c |
| 886 | 483 | kind-pasteur:2026-03-16:S116n20 | [Global Eisenstein norm and primitive multiplicity separate the two Fermat norm sheets](../number-theory/nemenyi-eisenstein-global-norm-and-primitive-fermat-obstruction-20261228.md) — 6431c1488706d53b06eced9b8efda99c4f1f5c61 |
| 887 | 484 | kind-pasteur:2026-03-16:S116n21 | [Cubic 2-, 3-, and 4-flow obstructions are physically distinct](../graph-theory/nemenyi-cubic-flow-2-3-4-counts-20261228.md) — c39b3b4105834096655897795bacc9eb54e71d5c |
| 888 | 485 | kind-pasteur:2026-03-16:S116n22 | [Golden Jordan types and exact matrix order](../number-theory/nemenyi-888-golden-local-jordan-order.md) — 82b3843bcbd3a450f6307e7feb5ff5ade1a7a6dd |
| 889 | 486 | kind-pasteur:2026-03-16:S116n23 | [Sylvester prime ownership and forced residue class](../number-theory/nemenyi-889-sylvester-cyclotomic-prime-ownership.md) — 20a2034a0dc73306b00cb73c0bf638b9835e6cc9 |
| 890 | 487 | kind-pasteur:2026-03-16:S116n24 | [Fibonacci prime-index residue and unique self-dividing prime](../number-theory/nemenyi-890-fibonacci-prime-index-fixed-point.md) — 4f715ef87a0daad12a9db1bc5c241aac69b20d79 |
| 891 | 488 | kind-pasteur:2026-03-16:S116n25 | [Cayley successor projective shell periods](../number-theory/nemenyi-891-cayley-successor-projective-shells.md) — 3fa75d8940459b2421674f783d172ab2a48237d9 |
| 892 | 489 | kind-pasteur:2026-03-16:S116n26 | [Primorial wheel exact conductor factorization](../number-theory/nemenyi-892-primorial-wheel-conductor-entropy.md) — 4db7c0ddd2af329a538b137b9727036561c3c5fc |
| 893 | 490 | kind-pasteur:2026-03-16:S116n27 | [Prime-log oscillator moment law](../number-theory/nemenyi-893-prime-log-tone-moment-law.md) — 2325a5d9b54e8a7d57f97c8ccbfb60e2a43dd536 |
| 894 | 491 | kind-pasteur:2026-03-16:S116n28 | [Fixed-shape wheel adjacency and exact refinement](../number-theory/nemenyi-894-wheel-conditional-adjacency.md) — 35a550ad391798d05a736f25e12a83475e88cf32 |
| 895 | 492 | kind-pasteur:2026-03-16:S116n29 | [Exact subdivision-clock overlap and precision threshold](../combinatorics/nemenyi-895-subdivision-clock-overlap.md) — f633e6e5651f522ae7a80f93cd8a66aa8e830ddd |
| 896 | 493 | kind-pasteur:2026-03-16:S116n30 | [Gap deck and spectrum do not recover marked triple order](../combinatorics/nemenyi-896-homometric-gap-deck-third-order.md) — cb76e9403210abd3f4131d51e4712f5e3e8de6e7 |
| 897 | 494 | kind-pasteur:2026-03-16:S116n31 | [Sigma–phi equality on squarefree and two-prime supports](../number-theory/nemenyi-897-sigma-phi-two-prime-classification.md) — 0ca1eab8a28a3897b2dc6a3071aa3ebf29418612 |
| 898 | 495 | kind-pasteur:2026-03-16:S116n32 | [Von Staudt map unique fixed point and coordinatewise convergence](../number-theory/nemenyi-898-von-staudt-unique-fixed-point.md) — 77db8ceaecddfa65b18962da307e3d7076e1ed8a |
| 899 | 496 | opus:2026-03-16:S73 | [Exact two-term unit-fraction divisor and character count](../number-theory/nemenyi-899-egyptian-two-term-exact-count.md) — a1019ff4841d4edb5927e99e74435833cbeab760 |
| 900 | 497 | opus:2026-03-16:S73c | [Sharp monomial offset criterion for Egyptian splitting](../number-theory/nemenyi-900-erdos-straus-monomial-offset-cut.md) — 58b07d3e3afee95966fcbae3b09b6e61b72bbd4b |
| 901 | 498 | opus:2026-03-16:S90aa | [Valence-four tree count and exact signed Hamilton completion mean](../combinatorics/nemenyi-901-valence-four-tree-tournament-extension.md) — b9067b679598f2b76cf6ad3c55417df7fef3ae23 |
| 902 | 499 | opus:2026-03-16:S90ab | [Natural Cayley addresses and exact root-of-unity symmetry losses](../number-theory/nemenyi-902-cayley-natural-circle-galois-closure.md) — 3fe97544421651f795fe41f6e3094f61e81fd3f3 |
| 903 | 500 | opus:2026-03-16:S90ac | [Second physical symmetry probability layer](../tournaments/nemenyi-903-second-symmetry-probability-layer.md) — 2d68ded0631105b1909b27939e69d6e62ab43bb3 |
| 904 | 501 | opus:2026-03-16:S90ad | [Multi-outcome odds and exact coarsening obstruction](../abstract-structures/nemenyi-904-multi-outcome-odds-coarsening.md) — 38c375f2ba4683588f937b355b783d4d0743bd5f |
| 905 | 502 | opus:2026-03-16:S90ae | [Exact null Jordan seam and square-root splitting](../linear-algebra/nemenyi-905-transfer-zero-jordan-mark.md) — 11f059fe6bc5b626fc2054e51acec953243cb37c |
| 906 | 503 | opus:2026-03-16:S90af | [Exact k-nacci partial-bit clock and unit obstruction](../number-theory/nemenyi-906-knacci-bit-clock-asymptotics.md) — db4bfd0314bc6100b067d105bf7187b6617bdad0 |
| 907 | 504 | opus:2026-03-16:S90ag | [No bounded multiplicative H approximation from spectral and score registers](../tournaments/nemenyi-907-spectral-score-approximation-impossibility.md) — d2be87bb9b8deba75a6798ad8afdf64555f4a10f |
| 908 | 505 | opus:2026-03-16:S90ah | [Natural-address Farey cactus and critical group](../number-theory/nemenyi-908-cayley-farey-cactus-critical-group.md) — 8626f976556f5057f4460b19673862e2b0363367 |
| 909 | 506 | opus:2026-03-16:S90ai | [Exact simplicial-core early termination classification](../tournaments/nemenyi-909-simplicial-core-exact-classification.md) — eea88730431c04dbe7d0c32f212543432fdf75e4 |
| 910 | 507 | opus:2026-03-16:S90aj | [Exact named odd-cycle packing polynomial compiler](../tournaments/nemenyi-910-named-cycle-pack-subset-convolution.md) — 0f156c4182e0f66a1a87ded7d91257bc7821aaae |
| 911 | 508 | opus:2026-03-16:S90ak | [Complete small-H packing signatures through 23](../tournaments/nemenyi-911-ocf-small-height-complete-signatures.md) — f91475e12532fca83dd547086d9ab062624de4e7 |
| 912 | 509 | opus:2026-03-16:S90al | [Exact prime image of degree-two independence polynomial](../number-theory/nemenyi-912-path-cycle-independence-prime-image.md) — df817aada06861470043b48a395605c4c317978d |
| 913 | 510 | opus:2026-03-16:S90am | [Exact all-valuation dyadic cubic trace periods](../number-theory/nemenyi-913-cubic-transfer-all-dyadic-trace-clock.md) — cab5d69dc32c7eaa0b0429b79951c77265e6fbf9 |
| 914 | 511 | opus:2026-03-16:S90an | [Complete projective tanh-doubling basin and periods](../number-theory/nemenyi-914-tanh-doubling-projective-basin-census.md) — 4f57f946db54b7e99fe9b4c051c08e038b823e6e |
| 915 | 512 | opus:2026-03-16:S90ap | [k-nacci marked necklaces and exact binary matrix clock](../number-theory/nemenyi-transfer-0915-knacci-necklace-parity.md) — 167cbbe9660042045439b69114b61429b286e939 |
| 916 | 513 | opus:2026-03-16:S90aq | [exact Perron power floor and signed Mersenne residual](../number-theory/nemenyi-transfer-0916-knacci-perron-floor.md) — 31fae7b557981d10bc01341f1d43b3b76e962c4c |
| 917 | 514 | opus:2026-03-16:S90ar | [all-order deficit and quantitative run-poisson threshold](../number-theory/nemenyi-transfer-0917-knacci-poisson-window.md) — 2be385a5c28dc23b5740bd6a245476c5e5c943cf |
| 918 | 515 | opus:2026-03-16:S90as | [dyadic integral Cayley chart and exact group period](../number-theory/nemenyi-transfer-0918-cayley-dyadic-integral-chart.md) — ddf7eb956e5e143607250368365cf091c7ab5db4 |
| 919 | 516 | opus:2026-03-16:S90at | [Mersenne Witt coordinates and sharp parity support](../number-theory/nemenyi-transfer-0919-witt-mersenne-parity.md) — fade7bf7db7f67bc2563f73ecb169b858a32b782 |
| 920 | 517 | opus:2026-03-16:S90au | [modular trace dimension detection at the exact first hit](../number-theory/nemenyi-transfer-0920-knacci-modular-dimension-first-hit.md) — ce8ede9df31af4d1af1412d3ab0157bd386d74eb |
| 921 | 518 | opus:2026-03-16:S90av | [exact uniform Cayley quantizer population](../number-theory/nemenyi-transfer-0921-cayley-quantizer-fiber-count.md) — bf9703ff2f3e16375c93853684c7e698755dfde1 |
| 922 | 519 | opus:2026-03-16:S90aw | [sharp complex addition radius and phase exit rule](../geometry/nemenyi-transfer-0922-complex-cayley-safe-radius.md) — ecbe1006281726f79e7ab02fae44f890dad9a9e6 |
| 923 | 520 | opus:2026-03-16:S90ax | [exact atanh strip metric and best band distortion](../geometry/nemenyi-transfer-0923-hyperbolic-strip-metric-distortion.md) — 1aa74926cc479540fb24a48c80d2aaca53595833 |
| 924 | 521 | opus:2026-03-16:S90ay | [exact smooth realized-height residue population](../chan-pak/nemenyi-transfer-0924-smooth-realized-height-residue-density.md) — aaaddf71eb1e2ed576ef56558eda4d23f553e01c |
| 925 | 522 | opus:2026-03-16:S90az | [sharp odd Hurwitz constant and first attaining group](../geometry/nemenyi-transfer-0925-odd-hurwitz-surface-and-tournament.md) — b8f622cbf7dd13b094edf90003b0d4760c620b2d |
| 926 | 523 | opus:2026-03-16:S90ba | [signed regular orientation census and Platonic obstruction](../tournaments/nemenyi-transfer-0926-signed-regular-group-census.md) — 93ab71a58d1f8ee75dca4f400e7649a66f60ee3d |
| 927 | 524 | opus:2026-03-16:S90bb | [complete flat binary inverse-power classification](../number-theory/nemenyi-transfer-0927-knacci-flat-binary-expansions.md) — 6a50cfd6f500b2d7e323a99cc6d5d296aada3e3d |
| 928 | 525 | opus:2026-03-16:S90bc | [finite canonical multinacci chamber gaps](../number-theory/nemenyi-transfer-0928-knacci-canonical-gap-deck.md) — 6f2ba20f65d9dca15b11b54caa940473d5debde8 |
| 929 | 526 | opus:2026-03-16:S90bd | [Catalan–Mersenne ladder congruence and universal profinite limit](../number-theory/nemenyi-transfer-0929-mersenne-ladder-profinite-limit.md) — 555e9d4ab878e2a1de8587ac68f28cde98cfa7a7 |
| 930 | 527 | opus:2026-03-16:S90be | [Kaprekar fixed-point prime ownership in the 5m ladder](../number-theory/nemenyi-transfer-0930-kaprekar-prime-ownership.md) — 8993e4a386c6fbb58cb711845858ecffb321a118 |
| 931 | 528 | opus:2026-03-16:S90bf | [sharp legal directed-triangle reversal distance](../tournaments/nemenyi-transfer-0931-directed-triangle-flip-cycle-metric.md) — e3dd77e6449e11f84888923757fe2b41b9aa4054 |
| 932 | 529 | opus:2026-03-16:S90bg | [exact marked eight-site parity extension fiber](../tournaments/nemenyi-transfer-0932-parity-extension-clock.md) — ccc3f5e5029818869d1c4e95ebb2b6a078fbe8aa |
| 933 | 530 | opus:2026-03-16:S90bh | [exact mod-three sieve within binary weight layers](../number-theory/nemenyi-transfer-0933-binary-weight-mod3-census.md) — 58360254ea74a2f9a5158cc8d1fbf5819c1fdbf3 |
| 934 | 531 | opus:2026-03-16:S90bi | [exact dyadic totient census equivalent to five Fermat primes](../number-theory/nemenyi-transfer-0934-dyadic-totient-fermat-equivalence.md) — 44508a40401fb4515be0a6e6f7887c871aecb8d1 |
| 935 | 532 | opus:2026-03-16:S90bj | [sharp finite prime-box Möbius cancellation bound](../number-theory/nemenyi-transfer-0935-finite-mobius-box-sperner.md) — 3b441558312421e9ea19233af9837b129a3bf9b8 |
| 936 | 533 | opus:2026-03-16:S90bk | [sharp smooth nonanalytic boundary of tournament edge fugacity](../tournaments/nemenyi-transfer-0936-tournament-edge-fugacity-boundary.md) — b7ac3eea8ff874c4b75565ae58f6037b1c64311a |
| 937 | 534 | opus:2026-03-16:S90bl | [nondistributive Bernoulli denominator support lattice](../number-theory/nemenyi-transfer-0937-bernoulli-prime-support-lattice.md) — dbf801f85f8797bd2362a269bea3aa28933b2330 |
| 938 | 535 | opus:2026-03-16:S90bm | [maximum rotational stabilizers of oriented Platonic edges](../geometry/nemenyi-transfer-0938-platonic-edge-orientation-stabilizer.md) — 63d0e1ab0d50984e210d4a740332ab179c51fb06 |
| 939 | 536 | opus:2026-03-16:S90bn | [exact cross-index Fibonacci-Lucas gcd and parity seam](../number-theory/nemenyi-transfer-0939-fibonacci-lucas-cross-gcd.md) — ee2c7f66b58c221c0ac0c000608c6b011d208552 |
| 940 | 537 | opus:2026-03-16:S90bo | [all-prime-power Fibonacci-Lucas projective return clock](../number-theory/nemenyi-transfer-0940-golden-projective-primary-clock.md) — b72fc09311ab8b0e7ee11d51fcf40158875cbb99 |
| 941 | 538 | opus:2026-03-16:S90bp | [strong Hamilton probes recover entire forward distribution](../chan-pak/nemenyi-transfer-0941-strong-wrapper-probe-tower.md) — cb7eeecf92fc996e1a964ada28c9601e89364577 |
| 942 | 539 | opus:2026-03-16:S90bq | [Complete integral symmetric/antisymmetric balance chart](../research/nemenyi-transfer-942-pell-sa-complete.md) — 0a25a1b62b98750f6598b131ef389cecb74b8679 |
| 943 | 540 | opus:2026-03-16:S90br | [Dyadic Lucas prime-cut clock and Fermat proper orbits](../research/nemenyi-transfer-943-lucas-dyadic-prime-cuts.md) — 1366269fa9720eacda86cbe577a0e833e042f349 |
| 944 | 541 | opus:2026-03-16:S90bs | [Exact dihedral Cayley orbit deck](../research/nemenyi-transfer-944-dihedral-cayley-orbits.md) — abe62e219ea1ccf3167c0e5035959b1d08589cbc |
| 945 | 542 | opus:2026-03-16:S90bt | [Marked binary covers of every dihedral group](../research/nemenyi-transfer-945-marked-dihedral-double-extensions.md) — 627c42878d584022a9402e2d23d1d6ce123278f4 |
| 946 | 543 | opus:2026-03-16:S90bu | [Paley seven-site signed Hamilton orbit deck](../research/nemenyi-transfer-946-paley7-signed-hamilton-orbits.md) — cbb1f864621816252f98ebd5e31a24357f46c558 |
| 947 | 544 | opus:2026-03-16:S90bv | [Prime curvature forces a genus congruence](../research/nemenyi-transfer-947-prime-curvature-map-genus.md) — 1a7d39cd2e4c5c499a2636f38984eb205bb1d203 |
| 948 | 545 | opus:2026-03-16:S90bw | [Exact generalized Cayley-Farey divisor graph](../research/nemenyi-transfer-948-cayley-farey-divisor-graph.md) — eff1e115632d856ad05ff63abde3e039ccfe890f |
| 949 | 546 | opus:2026-03-16:S90bx | [Platonic dual incidence Smith and spectral deck](../research/nemenyi-transfer-949-platonic-incidence-integral-deck.md) — 61c7fded4210d9daf8beb012a2e6866dc29c9065 |
| 950 | 547 | opus:2026-03-16:S90by | [Complete finite prime Chebyshev clock](../research/nemenyi-transfer-950-chebyshev-finite-prime-orbit-deck.md) — 76d851c6e568987c7caed16a49476a7bfd09c2dc |
| 951 | 548 | opus:2026-03-16:S90bz | [Quadratic conjugacy and silver prime-factor clocks](../research/nemenyi-transfer-951-metallic-prime-clock-conjugacy.md) — 4dda95e246788418a12321839ded2fcf57f38d95 |
| 952 | 549 | opus:2026-03-16:S90ca | [Complete shifted product family of Euclidean prime chains](../research/nemenyi-transfer-952-shifted-euclidean-chain-family.md) — e599e28697398a0c6bb50e829e1bee822d7a6620 |
| 953 | 550 | opus:2026-03-16:S90cb | [Exact multi-step Chebyshev compression fibers](../research/nemenyi-transfer-953-quadratic-fiber-entropy.md) — 6471c26f1f282013256e86d5273af330378097ea |
| 954 | 551 | opus:2026-03-16:S90cc | [Quadratic escape constant and exact logarithmic error](../research/nemenyi-transfer-954-quadratic-escape-rapidity.md) — b4439bfda9dbac51481615ef35327a1ed2cb2122 |
| 955 | 552 | opus:2026-03-16:S90cd | [Exact base-42 compression and CRT erasure capacities](../research/nemenyi-transfer-955-base42-erasure-capacity.md) — b53d1f45e186e4e255b2ee72c169bd735f2acd48 |
| 956 | 553 | opus:2026-03-16:S90ce | [Exact degeneracy of the archived formal-group hash](../research/nemenyi-transfer-956-formal-group-hash-collapse.md) — 53ed16acd6c5444a83eb535cb2d53df9f54e3aa3 |
| 957 | 554 | opus:2026-03-16:S90cf | [Unique primorial repeated-1011 coincidence](../research/nemenyi-transfer-957-primorial-repeated-1011-unique.md) — 79f7a84aaad141daa53913901721aeaa80c43d76 |
| 958 | 555 | opus:2026-03-16:S90cg | [Sharp Fisher distortion of odds translations](../research/nemenyi-transfer-958-fisher-odds-transport-distortion.md) — 0b46c12cc0c41176e06ded534a27e183d47eea43 |
| 959 | 556 | opus:2026-03-16:S90ch | [Exact Fibonacci–Lucas joint divisor sieve](../research/nemenyi-transfer-959-golden-two-channel-exact-index-sieve.md) — 815c80d8300f7f892bb0c7cfb122f983b4bef2c2 |
| 960 | 557 | opus:2026-03-16:S90ci | [Exact sublinear Mertens computation via quotient clock](../research/nemenyi-transfer-960-mertens-quotient-clock.md) — ee20d87e86424058169cd2a20179df03521d7ade |
| 961 | 558 | opus:2026-03-16:S90cj | [Sharp Mertens zero-excursion energy envelope](../research/nemenyi-transfer-961-mertens-zero-excursion-energy.md) — dcd6f6a875b6417fe1a89ac84cb261a526103cb2 |
| 962 | 559 | opus:2026-03-16:S90ck | [Exact cyclic K7 torus and its signed Fano automorphisms](../research/nemenyi-transfer-962-cyclic-K7-torus-Fano-deck.md) — d4e3820c4a27e51bf6f480f142b7cf569f21b39f |
| 963 | 560 | opus:2026-03-16:S90cl | [Petersen two-edge resistance and exact four-port deck](../research/nemenyi-transfer-963-petersen-two-edge-resistance.md) — 317cc5e7694aedf6fd76bfabdd403f8248894c5b |
| 964 | 561 | opus:2026-03-16:S90cm | [Projective prime-power fixed-line spectra](../research/nemenyi-transfer-964-projective-prime-power-clock.md) — 5d52e4e4669fdf53b17f9d26939ba9ce0bd1bd1c |
| 965 | 562 | opus:2026-03-16:S90cn | [A weighted dyadic Haar energy criterion for RH](../research/nemenyi-transfer-965-Mertens-weighted-Haar-RH.md) — e305972362437565ff16cab7c4d2fde54f39ebd5 |
| 966 | 563 | opus:2026-03-16:S90co | [Rounded golden telescope has exact Fibonacci orbits](../research/nemenyi-transfer-966-rounded-golden-orbit-partition.md) — 60ec2a98a6f0d63ef0f40d5fd5abc1e545dcc538 |
| 967 | 564 | opus:2026-03-16:S90cp | [Exact Cayley composite-factory collision energy](../research/nemenyi-transfer-967-multiplicative-universe-collision-energy.md) — 116192a01347db78e4e1319c85d1abdbce6b3f96 |
| 968 | 565 | opus:2026-03-16:S90cq | [Square-root telescope has exact doubling square returns](../research/nemenyi-transfer-968-square-root-telescope-exact-octaves.md) — 1d0269926beed34136dd01eec68aebf367a33c37 |
| 969 | 566 | opus:2026-03-16:S90cr | [Nearest denominator has prime density one](../research/nemenyi-erdos-straus-nearest-denominator-density-one.md) — 633e729576e5f515488138caf3cf995b70925cd3 |
| 970 | 567 | opus:2026-03-16:S90cs | [Primitive cuboid p-adic survival at 2, 3, 7](../research/nemenyi-perfect-cuboid-local-primitive-density.md) — f3c99d0c6fc313b584f4ff16cba2595ed16f65b4 |
| 971 | 568 | opus:2026-03-16:S90cw | [Complete Vieta search and sharp largest denominator](../research/nemenyi-erdos-straus-complete-vieta-height.md) — 1b46a0e3b22cea2b3a35083b010a5d1d2e1914aa |
| 972 | 569 | opus:2026-03-16:S90cx | [Squarefree twin middle: conditional exact density](../research/nemenyi-twin-middle-squarefree-singular-series.md) — 6866a95b1970b61ee1166a74e1c02ec64e3f8fee |
| 973 | 570 | opus:2026-03-16:S90da | [Self-converse Burnside first noninvolution correction](../research/nemenyi-self-converse-six-cycle-asymptotic.md) — 670817ff32697ee0ed28c905fa88e3e840f38a7d |
| 974 | 571 | opus:2026-03-16:S90db | [Three-dyadic totient inverse identifies Fermat and Pierpont stocks](../research/nemenyi-totient-three-dyadic-pierpont-fermat.md) — 43a4343e632a28ea7cd5c859d2b43755c865d945 |
| 975 | 572 | opus:2026-03-16:S90dc | [Platonic coordinate obstructions versus scalar diagonals](../research/nemenyi-platonic-integral-coordinate-splitting.md) — d47d0c17f871dde61d523ad656cbbcd1f1f4394e |
| 976 | 573 | opus:2026-03-16:S90dd | [Generic tournament metagraph degree and asymptotic diameter](../research/nemenyi-metagraph-generic-degree-diameter.md) — f01558679ec6b24e5cc04247a913f2779e548835 |
| 977 | 574 | opus:2026-03-16:S90de | [Odd-order symmetry-preserving flip graph is bipartite](../research/nemenyi-grid-symmetry-odd-blue-bipartite.md) — c8c79f9eef518026cc08c67418a30c8c5c4f94ad |
| 978 | 575 | opus:2026-03-16:S90df | [Neutral flip asymptotic: twin and four-cycle sectors](../research/nemenyi-neutral-flip-twin-four-cycle-asymptotic.md) — 921d65317578d816c09e9e97e40fde6499d7a65b |
| 979 | 576 | opus:2026-03-16:S90dg | [Sharp continuous-time metagraph mixing cutoff](../research/nemenyi-metagraph-continuous-time-quarter-wedge-cutoff.md) — 05a4682c6524fa2e97d2e4e1dbf0217f9a145efd |
| 980 | 577 | opus:2026-03-16:S90dh | [Unsigned and tournament Burnside counts separate at two explicit sectors](../research/nemenyi-graph-versus-tournament-burnside-two-corrections.md) — 3538bf4ccd7ce3d426143334cfb0558e049efb1b |
| 981 | 578 | opus:2026-03-16:S90di | [Tournament Burnside first three nonidentity terms](../research/nemenyi-tournament-burnside-three-five-cycle-expansion.md) — 1f57cfa532f7c3068ad359b2f113e1e38e5331c9 |
| 982 | 579 | opus:2026-03-16:S90dj-dm | [Exact denominator of quotient flip eigenvalues](../research/nemenyi-metagraph-eigenvalue-denominator-exact.md) — b20f11e80a846143d66865e12242d6786755b434 |
| 983 | 580 | opus:2026-03-16:S90dn | [Nonlazy quotient mixing cutoff via signed top-shell control](../research/nemenyi-nonlazy-tournament-metagraph-cutoff.md) — b08919dd171854768bd7efb15d597af6d425d0dd |
| 984 | 581 | opus:2026-03-16:S90do | [All-order zero mode existence and converse parity](../research/nemenyi-metagraph-zero-modes-blue-parity.md) — 05df673a9c35cacade3c830e575d140d75289e2a |
| 985 | 582 | opus:2026-03-16:S90dp | [Minimum quotient eigenvalue and exact PSD skip threshold](../research/nemenyi-metagraph-min-eigenvalue-optimal-skip.md) — 959c1e07e158fc99ab8dabfb6bc3b5a09b52f87f |
| 986 | 583 | opus:2026-03-16:S90dq | [Pfaffian formula for the unique bottom mode](../research/nemenyi-metagraph-pfaffian-bottom-mode.md) — 96dedbfbf075e795cef270942edd905ccdad239a |
| 987 | 584 | opus:2026-03-16:S90dr | [Ramified denominator: independent prime-depth clocks](../research/nemenyi-ramified-spectrum-prime-depth-and-density.md) — a5370ac69309fc02e3e824e64a77df5c32e2ef8f |
| 988 | 585 | opus:2026-03-16:S90ds | [Seven is the exact cubic bipartite girth-six boundary](../research/nemenyi-seven-fano-cubic-curvature-boundary.md) — fd141082c997c50ab9dc9e1e64aac19600748813 |
| 989 | 586 | opus:2026-03-16:S90dt | [Signed edge-cycle Burnside and spectral multiplicity law](../research/nemenyi-signed-walsh-burnside-spectral-density.md) — 692437b9265ec568f3a0fd38a0244056f536c763 |
| 990 | 587 | opus:2026-03-16:S90du | [Cayley rapidity and the exact octal local chart](../research/nemenyi-cayley-rapidity-octal-field-chart.md) — c136ccbdbde6476a05d808f4aa3d81fd54433866 |
| 991 | 588 | opus:2026-03-16:S90dv | [Random-clock cutoff: exact early-mass law](../research/nemenyi-metagraph-random-clock-cutoff-mixture.md) — d48900c1da72bb015115a0c329ca7e0ca1c7f7ba |
| 992 | 589 | opus:2026-03-16:S90dw | [Five-site Hamilton clock: two modes and the exact stationary mean](../research/nemenyi-five-site-hamilton-exact-two-mode-clock.md) — ec20490271a41a81d93c103e56b5220c0e27dcdb |
| 993 | 590 | opus:2026-03-16:S90dx | [Exact eigenvector product law and score-square mode](../research/nemenyi-walsh-product-rule-score-square.md) — 2bb6daedd1a5f557504d338c1ac9dd2013a3fb43 |
| 994 | 591 | opus:2026-03-16:S90dy | [Zero-mode positive tilt preserves inertia and changes stationarity exactly](../research/nemenyi-zero-mode-positive-cayley-tilt.md) — 15c089e9065afc4135af01e12a88d9badd3c2c02 |
| 995 | 592 | opus:2026-03-16:S90dz | [Deletion-parent intertwining and sharp finite support stability](../research/nemenyi-deletion-parent-sharp-walsh-stability.md) — 92e6ecc8dbc49127a2c2d26c5d9cd424831c8761 |
| 996 | 593 | opus:2026-03-16:S90ea | [Exact circular Rule 90 nilpotent and periodic telescope](../research/nemenyi-rule90-circular-telescope-periods.md) — 05e9a7d114bef2375daf95f0cd415eef5235646b |
| 997 | 594 | opus:2026-03-16:S90eb | [Projective golden clock: exact local height law](../research/nemenyi-fibonacci-projective-ramification-depth.md) — 7ca13f55fc8c0afd5d4a997a64ea21a899a0fab0 |
| 998 | 595 | opus:2026-03-16:S90ec | [Spectral residue equidistribution and the critical scale](../research/nemenyi-spectral-arithmetic-residue-scale-transition.md) — 4ca2d838f3d90752ebceee1b13e2e8f1d5fa37fc |
| 999 | 596 | opus:2026-03-16:S90ed | [Exactly-five Fermat primes via spectral totient cutoff](../research/nemenyi-fermat-spectral-totient-gate.md) — fddad32c3ae7fd8abca7bd29d2e895bc6705bd9a |
| 1000 | 597 | opus:2026-03-16:S90ee | [Cayley–Dickson two-term zero products: seven octahedral support carriers](../research/nemenyi-cayley-dickson-two-term-zero-incidence.md) — 019d11d5e51756397e8ef2c23abde84607eab134 |
| 1001 | 598 | opus:2026-03-16:S90ef | [Exactly four Mersenne primes pass the double-totient dyadic gate](../research/nemenyi-mersenne-double-totient-exact-four-primes.md) — 98a24faaf2fee914f6721f0e143ae38524cedc09 |
| 1002 | 599 | opus:2026-03-16:S90eg | [Two–five near miss: exact double-adic fence, no finite local obstruction](../research/nemenyi-two-five-double-adic-near-miss.md) — 74476553d3fc36b998ad95d72c244578c177db82 |
| 1003 | 600 | opus:2026-03-16:S90eh | [Binary–decimal–factorial helix has exactly two intersections](../research/nemenyi-binary-decimal-factorial-exact-gate.md) — c7afa99e17bcc490cedd9fb9fcab8266d63d2898 |
| 1004 | 601 | opus:2026-03-16:S90ei | [Exactly five factorials are differences of powers of two](../research/nemenyi-factorial-two-power-difference-exact-five.md) — 1a18741d17ff69234630ea75fa8d40d4f2a27f15 |
| 1005 | 602 | opus:2026-03-16:S90ej | [Factorial prime-square chains via unitary-divisor matching](../research/nemenyi-factorial-prime-square-chain-unitary-compiler.md) — adef6b55583291bc41998c26292d12cc64d41da4 |
| 1006 | 603 | opus:2026-03-16:S90q | [Tournament integral H1: rooted union certificate and no hidden torsion](../research/nemenyi-tournament-integral-h1-root-union-certificate.md) — 359d08081acad4743d3722171012678663091ad3 |
| 1007 | 604 | opus:2026-03-16:S90r | [Exact simplicial ranking classification: transitive or one extreme flip](../research/nemenyi-simplicial-ranking-exact-two-families.md) — bda6cd6161641ae3b2ecfbe94f6921f696dc703f |
| 1008 | 605 | opus:2026-03-16:S90s | [Tribonacci stable filter: exact peak, algebraic pole ratio, inverse](../research/nemenyi-tribonacci-stable-filter-exact-peak-phase.md) — facc189ada37b216a8735e09f59027cb8125fadc |
| 1009 | 606 | opus:2026-03-16:S90t | [Finite Tribonacci zeta has positive-real zeros; exact inverse trace law](../research/nemenyi-nacci-spectral-zeta-real-zeros-and-inverse-traces.md) — 0b4e619691ef9477ae3eda6101d23582efc3c0fc |
| 1010 | 607 | opus:2026-03-16:S90u | [All-nacci discriminant formula and exact parity valuation](../research/nemenyi-nacci-discriminant-exact-dyadic-parity-law.md) — 5a83387436ada29d4f323c7826a19adbb321d987 |
| 1011 | 608 | opus:2026-03-16:S90v | [Paley square-root staircase: exact adjacency Smith factors](../research/nemenyi-paley-square-staircase-integral-smith.md) — cebd3aef1670ba306b9c4ebfea48a8bfe59af3f9 |
| 1012 | 609 | opus:2026-03-16:S90w | [The six pivot admits finite hyperbolic quotient: 24,56,84](../research/nemenyi-schlafli-six-pivot-finite-hurwitz-quotient.md) — 0c9665e0e0c65878a24f4144ddc26f29b4565a9f |
| 1013 | 610 | opus:2026-03-16:S90x | [Fifth-root Cayley lattice: exact index 64 and prime-local uniformizer](../research/nemenyi-fifth-root-cayley-integral-index64.md) — eee36119052ec4179fd46644c18d782d89f97ce2 |
| 1014 | 611 | opus:2026-03-16:S90y | [Cayley Collatz maps: exact projective form and contraction debt](../research/nemenyi-rapidity-collatz-contraction-affine-ledger.md) — bf12b637281d5b5f4acda75f194984fdae2457d4 |
| 1015 | 612 | opus:2026-03-16:S90z | [Ising Cayley duality: exact Pell threshold and transcendental rapidity](../research/nemenyi-ising-cayley-fixed-point-pell-dual.md) — ac94c9d807e62979e0fb5dd1a2c9ba37ad6a5ad0 |
| 1016 | 613 | kind-pasteur:2026-03-17:s116n3 | [The 2–3–7 rapidity lattice: exact fixed-window density](../research/nemenyi-237-rapidity-lattice-fixed-window-density.md) — 10108067ef6974f42b56751382e3c54937c3a9c2 |
| 1017 | 614 | kind-pasteur:2026-03-17:S116n33 | [Exactly two finite Euler stocks reproduce a negative odd Riemann zeta value](../research/nemenyi-finite-euler-shadow-negative-odd-exact-classification.md) — b84321a195145ebe640bc2096d77185f545ad61d |
| 1018 | 615 | opus:2026-03-17:S74 | [Exact k-nacci trace-to-sequence ratio, approaching two](../research/nemenyi-nacci-trace-to-sequence-exact-limit.md) — b9fe443efc61c8fe538435e1ca42c09dd9a4f9b5 |
| 1019 | 616 | opus:2026-03-17:S74b | [Triangle proxy versus Hamilton count: exact all-order equality scope](../research/nemenyi-ocf-triangle-proxy-exact-scope.md) — faed7e32b596485b499ceccd31d72d1fb4110dbf |
| 1020 | 617 | opus:2026-03-17:S91 | [Graded signed Burnside beyond the odd partition filter](../tournaments/nemenyi-s91-graded-burnside-transposition-correction-20261229.md) — cb568e1908f17ca4b366d038234a174e6fc2bea7 |
| 1021 | 618 | opus:2026-03-17:S91a | [Actual spectral denominator and CRT nonfactorization](../tournaments/nemenyi-s91a-adelic-crt-spectral-obstruction-20261229.md) — e816f898ec9a0f29d24f2f1391bf37e8925347e9 |
| 1022 | 619 | opus:2026-03-17:S91c | [Actual rapidity lattice jumps from rank three to five](../tournaments/nemenyi-s91c-cayley-prime-rank-actual-spectrum-20261229.md) — 5a7e3e700ddc8ba0ff576f626d27bbd6fa5ffdff |
| 1023 | 620 | opus:2026-03-17:S91d | [Negative valuations recover the exact flip denominator](../tournaments/nemenyi-s91d-trace-padic-denominator-recovery-20261229.md) — 54b3173f58dea4ca5e929a2ccfc01fab4c28609a |
| 1024 | 621 | opus:2026-03-17:S91e | [A single prime heat trace generates the full denominator field](../tournaments/nemenyi-s91e-heat-trace-primitive-radical-20261229.md) — 03353e486f84a4709b8acf0eed45ca0988e7a755 |
| 1025 | 622 | opus:2026-03-17:S91ef | [Finite algebraicity certificate and two-probe counterexample](../tournaments/nemenyi-s91ef-heat-commensurability-finite-certificate-20261229.md) — e850fdb5f47964a08388483c19b8a606e93a7856 |
| 1026 | 623 | opus:2026-03-17:S91g | [Exact prime-power torsion slopes, including the dyadic failure](../number-theory/nemenyi-s91g-formal-group-torsion-newton-slopes-20261229.md) — 43f5f1c5cc000cccc0d07d024c5bbeeba4a90c10 |
| 1027 | 624 | opus:2026-03-17:S91h | [The exact additive ranker is a Laplacian estimator, not Bradley–Terry](../tournaments/nemenyi-s91h-formalrank-exact-least-squares-and-batch-obstruction-20261229.md) — 4a02702949de9de9f4b6f1d494b68921072e14c0 |
| 1028 | 625 | opus:2026-03-17:S91i | [The 29 trick gives exact spectral recovery, not three independent hashes](../tournaments/nemenyi-s91i-denominator-prime-classification-20261229.md) — 45a160472c74519620662eccf6c0ba087bdd66e1 |
| 1029 | 626 | opus:2026-03-17:S91j | [Exact anytime evidence for the streaming comparator](../statistics/nemenyi-s91j-anytime-pairwise-evidence-20261229.md) — 0e65482b5a2babe7e7cc2789e5b6bd09a4bc8e69 |
| 1030 | 627 | opus:2026-03-17:S91k | [Exact comparison register information lower bound](../statistics/nemenyi-s91k-streaming-pair-register-lower-bound-20261229.md) — 9c34c6519c5094f1938469cc86305aa46e33766a |
| 1031 | 628 | opus:2026-03-17:S91l | [Exact quotient spectral gap versus actual mixing time](../tournaments/nemenyi-s91l-oracle-gap-versus-mixing-20261229.md) — 5755f3274132bceef25d0f88e406bfa9c2927f9b |
| 1032 | 629 | opus:2026-03-17:S91m | [Sharp quantization error and certified hot-token exit](../statistics/nemenyi-s91m-quantized-softmax-certified-hot-head-20261229.md) — 00db8129469e581e315d50020ae7f7205ea1b6c8 |
| 1033 | 630 | opus:2026-03-17:S91n | [All-depth binary filter for A000568](../tournaments/nemenyi-s91n-a000568-low-bit-finite-partition-bank-20261229.md) — a15f9182fb703888d67cb4f4c959dea84ddc7efb |
| 1034 | 631 | opus:2026-03-19:S92 | [A sharp circulation budget for the streaming cycle sieve](../graph-theory/nemenyi-s92-circulation-detector-sharp-flow-budget-20261229.md) — add66a88fbf764628d01c2fb191a5b7594386c9d |
| 1035 | 632 | opus:2026-03-19:S92a | [Exact third normalized A000568 bit yields Cassidy's triple register](../tournaments/nemenyi-s92a-a000568-third-bit-cassidy-angle-20261229.md) — a1e2e413f74cb74340cceebb05d92c44c4d4c41f |
| 1036 | 633 | opus:2026-03-19:S92b | [Five-site degree-marginal collision for cycle detection](../graph-theory/nemenyi-s92b-degree-marginal-minimal-cycle-collision-20261229.md) — d5b66e83bd87bc9255e566574cc80fa1f24bf80a |
| 1037 | 634 | opus:2026-03-19:S92c | [Quadratic streaming memory bound for exact cycle detection](../graph-theory/nemenyi-s92c-streaming-cycle-space-lower-bound-20261229.md) — e7c3c8581c7e4b00ce255fe80b0d55d0e29fcd29 |
| 1038 | 635 | opus:2026-03-19:S92d | [Cache break-even arithmetic and a universal online floor](../statistics/nemenyi-s92d-cache-break-even-and-adversarial-floor-20261229.md) — b3f2ebddbb680215760dabcb47a6434f894ca68c |
| 1039 | 636 | kind-pasteur:2026-03-20:S1 | [Exact Paley half-interval class-number read and p=23 check](../number-theory/nemenyi-ptbw-paley-class-number-arc-moment-20261229.md) — 7b6e2fdf8b2f4b800abfc289c6e5b3939a11b313 |
| 1040 | 637 | kind-pasteur:2026-03-20:S2 | [Exact highest Hamilton-Walsh energy by parity](../tournaments/nemenyi-s2-walsh-top-shell-energy-20261229.md) — a88e90cd5fa9d5740ef34cdb6f0ab6c289761112 |
| 1041 | 638 | kind-pasteur:2026-03-20:S3 | [All-order one-apex height finite kernel](../tournaments/nemenyi-s3-one-apex-height-cutoff-20261229.md) — 549d9f7724ba78505fe138489223f3d38db37d21 |
| 1042 | 639 | kind-pasteur:2026-03-20:S4 | [All-order perspective/class separation after four](../tournaments/nemenyi-s4-perspective-class-strict-inequality-20261229.md) — 2d22253c628ac7d5f3900b36873575ee978a511c |
| 1043 | 640 | kind-pasteur:2026-03-20:S5 | [Rooted deficit: exact first three Burnside terms with uniform remainder](../tournaments/nemenyi-s5-rooted-deficit-asymptotic-three-types-20261229.md) — 393c8bd59aec25693aea4d40b45494d7afad41ab |
| 1044 | 641 | kind-pasteur:2026-03-20:S6 | [Central-binomial rooted deficit never returns](../tournaments/nemenyi-s6-perspective-central-binomial-no-return-20261229.md) — ce93cbc9f195daa7df47b7d86ca796076811e7fb |
| 1045 | 642 | kind-pasteur:2026-03-20:S7 | [Exact leading loss at every rooted depth cutoff](../tournaments/nemenyi-s7-depth-tower-first-omitted-asymptotic-20261229.md) — f7d73b021d43fdd28d409a827ae805f35c50d2b5 |
| 1046 | 643 | kind-pasteur:2026-03-20:S8 | [Every odd prime realizes a literal rooted symmetry tower](../tournaments/nemenyi-s8-realizing-arbitrary-prime-depth-towers-20261229.md) — 7fe00e517891040e189d291dceb74ccde2045f7b |
| 1047 | 644 | kind-pasteur:2026-03-20:S9 | [Unique von Staudt fixed point and local attraction](../research-transfers/nemenyi-1047-bernoulli-closure.md) — 96aacad1e49f8a75bf5c405888dd7a991bd5407c |
| 1048 | 645 | kind-pasteur:2026-03-20:S10 | [Second symmetry scale of graph versus tournament classes](../research-transfers/nemenyi-1048-graph-tournament-orbit-gap.md) — ca9509d9be6e241728842f49a2585288bf074997 |
| 1049 | 646 | kind-pasteur:2026-03-20:S11 | [Complete power/cubic/factorial crossing classification](../research-transfers/nemenyi-1049-power-factorial-crossing.md) — c4a01f3b8f23857770dfbd4987ec6e3e767d93b5 |
| 1050 | 647 | kind-pasteur:2026-03-20:S12 | [Complete factorial landscape for eleven exponent rails](../research-transfers/nemenyi-1050-factorial-landscape-finite-fence.md) — e9871a38ca82bf961b37aa940153235e1525bd12 |
| 1051 | 648 | opus:2026-03-20:S92e | [Prime Bloch–Wigner regulator recovers every skew difference bit](../research-transfers/nemenyi-1051-dilogarithm-prime-regulator.md) — 82d0cfa39008e9ba3d28400b7f928297472c40e7 |
| 1052 | 649 | opus:2026-03-20:S92f | [Unbounded Hamilton fibres with distinct Eisenstein norms](../research-transfers/nemenyi-1052-hamilton-fiber-eisenstein-norm.md) — 2eefc58682e7b837e88f264f9b3a26688e1ef3f5 |
| 1053 | 650 | opus:2026-03-20:S92g | [Exact Eisenstein information loss and joint reading threshold](../research-transfers/nemenyi-1053-eisenstein-information-loss.md) — 1f3b3da3582e245165b7dc0d03d2e3ac50f63e93 |
| 1054 | 651 | opus:2026-03-20:S92h | [Directed score-triangle flow resolves every six-site converse pair](../research-transfers/nemenyi-1054-oriented-score-flow-census.md) — 43c3252e7348ec4d2535c523bb886fc75b59045c |
| 1055 | 652 | opus:2026-03-20:S92i | [Strong nonconverse collisions for every bounded induced deck](../research-transfers/nemenyi-1055-strong-deck-chirality.md) — 47f062146663775759df929db8278e965d1741ed |
| 1056 | 653 | opus:2026-03-20:S92j | [Exact fifth and seventh Paley cycle counts and named overlap law](../research-transfers/nemenyi-1056-paley-seven-cycle-law.md) — cab70f4bdde294f374791c4326194e7439f9111c |
| 1057 | 654 | opus:2026-03-20:S92k | [Integral fourth spectral moment gap for skew circulants](../research-transfers/nemenyi-1057-skew-fourth-moment-gap.md) — 3164b67b8c30ad87f0d412dcf560cc4d03ff4a03 |
| 1058 | 655 | opus:2026-03-20:S92l | [Prime-order tournament residues via Wilson and Fermat quotients](../research-transfers/nemenyi-1058-burnside-wilson-fermat-quotient.md) — 2e6e881190c14c88e774d390b751c8d0bf46bfbb |
| 1059 | 656 | opus:2026-03-20:S92m | [Odd-cycle conflict components recover nontrivial strong components](../research-transfers/nemenyi-1059-conflict-SCC-components.md) — d918bf83b0ffac6244224cb85c211b6405219689 |
| 1060 | 657 | opus:2026-03-20:S92n | [Integral Chebyshev–torsion Möbius transform and discriminant](../research-transfers/nemenyi-1060-chebyshev-torsion-discriminant.md) — 07bc45fe6f9ef6a7a5732008dbbdca48a35777fe |
| 1061 | 658 | opus:2026-03-20:S92o | [Exact maximal common divisor of shifted Eisenstein norms](../research-transfers/nemenyi-1061-eisenstein-shift-resultant.md) — 3bb06f3ee43e349b87f52c889c05449eb5b751ac |
| 1062 | 659 | opus:2026-03-20:S92p | [Exact first 7-divisible Hamilton-height census](../research-transfers/nemenyi-1062-seven-height-first-rung.md) — 7a7d1ceb4f43c551ac472ae5145b19cea09d689d |
| 1063 | 660 | opus:2026-03-20:S92q | [All-order binary circular word model and unique 7/21 crossing](../research-transfers/nemenyi-1063-nacci-circular-binary-trace.md) — b40261705f1d5baa4329f416c5aa6e6d17233a0f |
| 1064 | 661 | opus:2026-03-20:S92r | [Seven and twenty-one uniquely determine the integral tribonacci cubic](../research-transfers/nemenyi-1064-cubic-trace-rigidity.md) — dbfa71c6bdd482c0fa6acc46e41f5cb98fedaf00 |
| 1065 | 662 | opus:2026-03-20:S92s | [Independent finite-core all-order exclusion of Hamilton heights 7 and 21](../research-transfers/nemenyi-1065-finite-all-order-forbidden21.md) — 2e51a7c3dc2adbf82a5a0e451051b0865f4ea8e2 |
| 1066 | 663 | opus:2026-03-20:s92s93 | [Exact sign character of neutral metagraph monodromy](../research-transfers/nemenyi-1066-neutral-monodromy-sign.md) — f9ff6f323aea2f9227696864d1c507be231bef42 |
| 1067 | 664 | opus:2026-03-20:S92t | [Multi-perspective deck recovers all Burnside support shells](../research-transfers/nemenyi-1067-multiroot-burnside-reconstruction.md) — 9f801521fbfd07abb589befac7326fbfaaa7c2cd |
| 1068 | 665 | opus:2026-03-20:S92u | [Exact characteristic-two Cayley precision loss and repair](../research-transfers/nemenyi-1068-dyadic-cayley-loss.md) — 5db2102c5eaec03c7bc71e3ff44e6ab82f6a8b47 |
| 1069 | 666 | opus:2026-03-20:S92v | [Exact five-site conductance and all-order invariant upper fence](../research-transfers/nemenyi-1069-weighted-cheeger-fence.md) — 607f89187602615548422590f6bc2dcdddb5be8b |
| 1070 | 667 | opus:2026-03-20:S92w | [Exact large-prime pole test for odd-part Burnside shells](../research-transfers/nemenyi-1070-prime-support-shell-localization.md) — f5b82239c40391cc961a92d5a51e6d4b3f7dd9cf |
| 1071 | 668 | opus:2026-03-20:S92x | [Uniform two-adic cycle valuations for oriented triple hypergraphs](../research-transfers/nemenyi-1071-alternating-triple-2adic-filter.md) — ed8e9a37a599ef85c472a3bc75572cf101592446 |
| 1072 | 669 | opus:2026-03-20:S92y | [Exact first three activated correction rungs at every depth](../research-transfers/nemenyi-1072-depth-shell-three-rungs.md) — 683fdd1ac7b90fcd5da37dfbd8247346654b0532 |
| 1073 | 670 | opus:2026-03-20:S92z | [Uniform multi-root symmetry tax through the second exponential scale](../research-transfers/nemenyi-1073-growing-mark-symmetry-tax.md) — 891fdf5579c839a1bd2319d16d44bf17faf6b2f2 |
| 1074 | 671 | opus:2026-03-20:S93a | [Strong two-power difference heights and all even Eisenstein rungs](../research-transfers/nemenyi-1074-strong-two-power-gap-family.md) — 689a013272b4bb9c721a54e003d93db34a200385 |
| 1075 | 672 | opus:2026-03-20:S93b | [Sharp finite dark-state observability horizon](../research-transfers/nemenyi-1075-dark-state-observability.md) — 52622009c93204b064781ac54bba462bb1b103fa |
| 1076 | 673 | opus:2026-03-20:S93c | [Sharp rank-majority cycle certificates and limits of confidence scores](../research-transfers/nemenyi-1076-majority-logit-cycle-margin.md) — 95aac13dc410d2932af3d08cdad52f8e5ffba2af |
| 1077 | 674 | opus:2026-03-20:S93d | [k-nacci resultant seam](../number-theory/knacci-resultant-periodic-seam-20261229.md) — 8e5e9fd0206359e7f6cbb7c27824319ed3891c3b |
| 1078 | 675 | kind-pasteur:2026-03-21:S12 | [exact Cartan energy with independent rows](../tournaments/attention-cartan-iid-row-exact-energy-20261229.md) — 6288171933873921c1d13a5cb541143e47616f66 |
| 1079 | 676 | kind-pasteur:2026-03-21:S13 | [sharp commutant bound and switching equality](../tournaments/skew-commutant-maximality-switching-drt-20261229.md) — fb8c8fa49cbe111dec5581da5012eade1fe3e376 |
| 1080 | 677 | kind-pasteur:2026-03-21:S14 | [sharp regular fourth-trace congruence fence](../tournaments/regular-fourth-trace-sharp-mod-four-20261229.md) — 8d194fcbe0518478b9156961bf66f51d46192ca9 |
| 1081 | 678 | kind-pasteur:2026-03-21:S15 | [first converse-odd invariant is the score cubic](../tournaments/converse-odd-invariant-first-cubic-20261229.md) — eb6338dfc6bdb61fd83d0cb65b19339644a5bc1a |
| 1082 | 679 | kind-pasteur:2026-03-21:S16 | [exact oriented permutation overlap and Poisson law](../tournaments/permutation-pair-oriented-overlap-poisson-20261229.md) — 696abe6239cda5aa0a761edb282cd1af6bbcfdce |
| 1083 | 680 | kind-pasteur:2026-03-21:S16b | [global exact OCR minimum](../tournaments/ocr-global-minimum-seven-eight-20261229.md) — 3b8cd3567bb2cd0aa64126d5ba4ea2d7401851c4 |
| 1084 | 681 | kind-pasteur:2026-03-21:S16c | [short exact variance recurrence and eventual rise](../tournaments/ocr-factorial-composition-recurrence-20261229.md) — 7a08de5fe40e5889abe2ed6b38822802862eb3b3 |
| 1085 | 682 | kind-pasteur:2026-03-21:S16d | [weighted factorial prime clock and denominator counterexample](../number-theory/ocr-weighted-factorial-modular-clock-20261229.md) — 915c9e059eca5e550deb349688ff734415251497 |
| 1086 | 683 | kind-pasteur:2026-03-21:S17 | [oriented overlap first-order correction](../tournaments/oriented-overlap-first-order-poisson-20261229.md) — 956dfe79c4c5849ed3cfd1615b3157fc7f2e4c5e |
| 1087 | 684 | kind-pasteur:2026-03-21:S17b | [score slice holes and exact multiplicative lift](../tournaments/score-slice-product-prime-gap-20261229.md) — 2aca00985d15d164b8418705367f8ab8a99978c4 |
| 1088 | 685 | kind-pasteur:2026-03-21:S17c | [fixed-weight single-apex extrema and second rung](../chan-pak/single-apex-fixed-weight-extrema-20261229.md) — 2574a5a1c7e0742f00b763b67893e70eb558c9b4 |
| 1089 | 686 | kind-pasteur:2026-03-21:S18 | [exact score-fiber cycle lattice](../tournaments/score-fiber-cycle-lattice-affine-hull-20261229.md) — 9f7675215e72362613b62b35b51b9b4e0b6e19be |
| 1090 | 687 | kind-pasteur:2026-03-21:S18b | [induced conflict graph universality](../tournaments/conflict-induced-universality-subcubic-20261229.md) — 6925cbd45b674aa9571fbbf667b628d3d0e7853b |
| 1091 | 688 | kind-pasteur:2026-03-21:S18c | [sharp two-error score decoding](../coding-theory/tournament-score-two-error-list-decoding-20261229.md) — c3af9d6522ab9b7711967157cbf119cfb4423a74 |
| 1092 | 689 | kind-pasteur:2026-03-21:S18d | [first forbidden fugacity value at every integer q](../chan-pak/fugacity-first-universal-gap-20261229.md) — 92a6dfb90f0c01c29d3ba2853e3565723e4c2c8b |
| 1093 | 690 | kind-pasteur:2026-03-21:S18e | [triangle-group orientation character obstruction](../tournaments/triangle-group-orientation-character-obstruction-20261229.md) — e2cddc6d99659ccb81ffec6c0663b901954579d2 |
| 1094 | 691 | kind-pasteur:2026-03-21:S18f | [Paley nineteen named reflection split](../tournaments/paley-marked-blue-orbit-19-exact-20261229.md) — a61a4b02eda0169ef49cc36bc37d9fcf4fb31098 |
| 1095 | 692 | kind-pasteur:2026-03-21:S18g | [Translation p-group packing residue](../tournaments/packing-polynomial/translation-p-group-packing-residue.md) — 6cc1568a9868d7335728c6b801f6d3d7c44f3f5a |
| 1096 | 693 | kind-pasteur:2026-03-21:S18h | [Bernoulli and cycle-log denominator entry](../number-theory/bernoulli/odd-cycle-log-denominator-entry.md) — a53d01be66f278b282117c6f36550dd4d332c538 |
| 1097 | 694 | kind-pasteur:2026-03-21:S18i | [Lie-bracket switching syndrome and its distance](../tournaments/switching/lie-bracket-syndrome.md) — 213cec0fce8b495e81b07d546eb6805871490c81 |
| 1098 | 695 | kind-pasteur:2026-03-21:S18j | [Coxeter regular-residue threshold](../geometry/root-systems/coxeter-regular-residue-threshold.md) — f6c7ce3a2bb3fd3b1e34bad81d533b61fb1724b2 |
| 1099 | 696 | kind-pasteur:2026-03-21:S18k | [Fermat prime clock versus Cayley–Dickson division](../algebra/cayley-dickson/fermat-prime-division-separation.md) — 1b10a8e9e5efc6d03057a7dc46ea75edad64f476 |
| 1100 | 697 | kind-pasteur:2026-03-21:S18l | [Skew choice averaged defect and cyclic packing lift](../tournaments/cayley/skew-choice-averaged-defect-and-packing-lift.md) — 90ced3237fc8f7f2ba57f2a44c95b45e3c65d108 |
| 1101 | 698 | kind-pasteur:2026-03-21:S18m | [Ordinal joins realize every positive odd path-homology degree](../tournaments/path-homology/ordinal-cycle-join-all-odd-degrees.md) — b1dcd58709129af189a8c78c557578d93bb7421e |
| 1102 | 699 | kind-pasteur:2026-03-21:S18n | [Eleven modular lifts of the seventeen-atom chart](../abstract-structures/modular-actions/seventeen-atom-block-lifts.md) — 76fc9144a0da75ba5be2c066f5f58f7add0934a5 |
| 1103 | 700 | kind-pasteur:2026-03-21:S18o | [Modular regular-map genus separates Fermat constructibility](../geometry/regular-maps/modular-genus-fermat-constructibility.md) — ba72ad346f756aa7554bb11da2941d035ce26474 |
| 1104 | 701 | kind-pasteur:2026-03-21:S18p | [Exact k-nacci cascade and boundary layer](../number-theory/k-nacci/cascade-boundary-layer-expansion.md) — 9064b46562a5d433942f1ff2319dae54182342cb |
| 1105 | 702 | kind-pasteur:2026-03-21:S18q | [Continuous k-nacci axis and algebraic-unit obstruction](../number-theory/k-nacci/continuous-axis-transcendence.md) — ca362cdb7368d32fe46c50f78107997798d709aa |
| 1106 | 703 | kind-pasteur:2026-03-21:S18r | [Exact packing-observer separation by algebraic degree](../tournaments/packing-polynomial/observer-degree-and-transcendental-fugacity.md) — 23bdf6f23ebdb0a20bdd0238e7b076a544f8ed68 |
| 1107 | 704 | kind-pasteur:2026-03-21:S18s | [Intrinsic logarithmic root and addition laws](../number-theory/k-nacci/logarithmic-axis-addition-and-root-law.md) — bdbc3ccc9b84a05a85dde42236905bcc48c04c95 |
| 1108 | 705 | kind-pasteur:2026-03-21:S18t | [Complete exact two-thirds transitivity classification](../tournaments/scores/two-thirds-transitive-triple-classification.md) — bf661d1089012818ef991929db74e339a01cbfe5 |
| 1109 | 706 | kind-pasteur:2026-03-21:S18u | [Softmax cycle holonomy and strong realization](../attention/tournament-signs/softmax-cycle-holonomy-and-doubly-stochastic-realization.md) — 9771dd3ab415f957b2e757e0e3eeaacc1fe328f0 |
| 1110 | 707 | kind-pasteur:2026-03-21:S18v | [Single-head functional identifiability and exact gauge dimension](../attention/identifiability/single-head-two-matrix-gauge.md) — f1ba9362ac51098177d0df06c403a740ffefe9aa |
| 1111 | 708 | kind-pasteur:2026-03-21:S18w | [Exact two-versus-three-token multihead identifiability](../attention/identifiability/multihead-two-vs-three-token-identifiability.md) — 380e5ab15ab02c93440c3bd9911d8365da730ac0 |
| 1112 | 709 | kind-pasteur:2026-03-21:S18x | [Unit-margin majority realization and seven-vertex census](../tournaments/social-choice/unit-margin-majority-three-voters.md) — 13ca5cca43a4021c305312a54cea657573eb08ef |
| 1113 | 710 | kind-pasteur:2026-03-21:S18y | [Ideal helix screw-phase and chronological path register](../geometry/helices/ideal-screw-contact-register.md) — bd678f77fd97355a907b257b941b00eb7f45d2e3 |
| 1114 | 711 | kind-pasteur:2026-03-21:S18z | [Weighted A-root orthogonality partition function](../graphs/kneser/weighted-root-orthogonality-independent-sets.md) — aaabe1cade97f253dcca6918843ae3614a1e38dd |
| 1115 | 712 | kind-pasteur:2026-03-21:S19 | [Corrected SRCP occurrence census through order eight](../tournaments/cycle-profiles/support-versus-occurrence-audit-through-eight.md) — d887fad78128c38e5548c34560602681dc50e116 |
| 1116 | 713 | kind-pasteur:2026-03-21:S19b | [Exact archived head gauge and rank-head collapse](../attention/implementation-audits/octonion-coupling-gauge-and-formalrank.md) — f0c002fede3533523d7e9ef06f9399cb2108f997 |
| 1117 | 714 | kind-pasteur:2026-03-21:S19c | [Streaming cycle and batch-evidence audit](../tournaments/toolkit-audits/streaming-cycle-and-batch-evidence-exactness.md) — 04ec2eed2fe4cef323b0fcdcd226dff01f97fe13 |
| 1118 | 715 | kind-pasteur:2026-03-21:S19d | [Cycle-gas fugacity and exact Fermat gcd clock](../number-theory/lucas/cycle-independence-fugacity-gcd.md) — 0142d6be304bb964442243b81a380421ab93345f |
| 1119 | 716 | kind-pasteur:2026-03-21:S19e | [Exact path independence strong-divisibility clock](../number-theory/lucas/path-independence-strong-divisibility.md) — c602ac5b97f9c559a17de22386358330fc7afd89 |
| 1120 | 717 | kind-pasteur:2026-03-21:S19f | [Exact cycle/path parity scaling and fugacity limit](../graphs/independence/cycle-path-double-scaling.md) — 55c7cbf3a70b56e86aeca10a5a2686fbb5e4b9a4 |
| 1121 | 718 | kind-pasteur:2026-03-21:S19g | [Sharp spanning-tree ratio and threshold counterexample](../graphs/independence/spanning-tree-ratio-sharp-cycle-rank-bounds.md) — 49522d8be8ddb099206c23c70250fbb65cf4e214 |
| 1122 | 719 | kind-pasteur:2026-03-21:S19h | [Exact six-site collision locus for odd-cycle packing evaluations](../tournaments/packing-polynomial-six-site-evaluation-collision-locus.md) — 61ce4e850f75d229f7568a85e8b2267a28791c21 |
| 1123 | 720 | kind-pasteur:2026-03-21:S19i | [Unimodular packing profile span and fixed-H information fibers](../tournaments/packing-profile-affine-lattice-vandermonde.md) — 019ef84b48a121e101eb6c13b791137bfacb52ad |
| 1124 | 721 | kind-pasteur:2026-03-21:S19j | [All odd decimal prime-power residues via the five-site generators](../chan-pak/decimal-prime-power-hamilton-residue-saturation.md) — 577e3a3b8cfa880b3c1e7540ccdde475dbc8f009 |
| 1125 | 722 | kind-pasteur:2026-03-21:S19k | [Exact CRT error budget and asymptotic channel count](../tournaments/crt-hamilton-observer-distance-and-asymptotic-channel-count.md) — ff67a6de3a2b9f03caaf20f0b06264fc8f953be1 |
| 1126 | 723 | opus:2026-03-21:S93 | [Sharp rank doubling under positive Cartan completion](../tournaments/cartan-skew-logit-rank-minimum-and-positive-completion.md) — 42e3edebd1ce5edfa0d6208eefb102f79e2ae677 |
| 1127 | 724 | opus:2026-03-21:S94 | [Exact rapidity prime support and Cartan heat-factor defect](../tournaments/flip-chain-rapidity-active-prime-law-and-heat-kernel.md) — dca4de0499014d148054b24599f1bdff1366cf1d |
| 1128 | 725 | opus:2026-03-21:S95 | [Explicit growing skew-cospectral Hamilton fiber](../tournaments/transitive-switching-spectral-fiber-one-vertex.md) — 527c37f13fcbfffc5a5de200411cf9a231829f59 |
| 1129 | 726 | opus:2026-03-21:S95b | [Exact strong cycle-packing law disproves fixed-fugacity maximum dominance](../tournaments/strong-cycle-packing-crystal-counterfamily.md) — 3b4325856477aade03630ee053da6079603540bb |
| 1130 | 727 | opus:2026-03-21:S95c | [Exact Cartan square law and first monotonicity counterexample](../tournaments/cartan-square-exact-score-and-fourth-trace-law.md) — 3309018bd304907464a54ebe7ec75b36db1f5cca |
| 1131 | 728 | opus:2026-03-21:S96 | [Exact DRT adjoint multiplicities and near-flat spectral fence](../tournaments/doubly-regular-adjoint-spectrum-and-flatness-defect.md) — 30c9f4941d3b17b510dafd4b305560395886a93a |
| 1132 | 729 | opus:2026-03-21:S97 | [Literal golden rapidity in every odd five-divisible interval tournament](../tournaments/golden-spectral-gap-in-cyclic-interval-tournaments.md) — b76d765f61226c0abbca98f19193ad83850f1951 |
| 1133 | 730 | opus:2026-03-21:S97b | [All-order exact Hamilton regression slope from degree-two Walsh projection](../tournaments/exact-uniform-H-triangle-regression-slope.md) — 53b7f0aa4fc857e0b095d350a2007b7ca9825995 |
| 1134 | 731 | opus:2026-03-21:S98 | [A genuine Bott role-count via Clifford anticommutation](../abstract-structures/bott-hurwitz-radon-rigid-role-count.md) — cdbb6323aa9681c13df775e5220329f0a7966cad |
| 1135 | 732 | opus:2026-03-21:S98b | [Exact tournament walk-rank parity and visible skew modes](../tournaments/walk-matrix-krylov-parity-and-spectral-support.md) — 5f8bd179e130f0bac64693ff28d96e0545438053 |
| 1136 | 733 | opus:2026-03-21:S99 | [All-order symmetric tiling parity and fixed-path mean](../tournaments/golden-shell-oddness-and-fixed-hamilton-path-mean.md) — 437cd5a06a39b7d24153d098365628880f019fcd |
| 1137 | 734 | opus:2026-03-21:S100 | [Sharp labeled score entropy and exponential sorted shadow alphabet](../tournaments/score-shadow-shannon-entropy-sharp-order.md) — 9b568cda6bc1384072b30c1fa1c23f08ab76e026 |
| 1138 | 735 | opus:2026-03-21:S101 | [All-order mean conditional variance bound for Hamilton score shadow](../tournaments/score-shadow-conditional-variance-closure.md) — 2b259b10d6b2c8676ea07a5fbe3d1a75d5a46d42 |
| 1139 | 736 | opus:2026-03-21:S102 | [Completeness does not reconstruct random tournament orientations](../tournaments/shadow-universal-reconstruction-information-obstruction.md) — e4da14c74a32e06d8fc173b6871c43f46a86b9af |
| 1140 | 737 | opus:2026-03-21:S103 | [Exact order-eight score OCR by class-weighted replay](../tournaments/order-eight-exact-ocr-aut-weighted-census.md) — aa47fccdfa993a8bee1466334e0516f10b62067c |
| 1141 | 738 | opus:2026-03-21:S104 | [Exact six- and seven-site hidden covariance bank](../tournaments/triangle-pentagon-pair-exact-conditional-covariance.md) — ffd67f1b743d5140b9c55a00da3b3b0133567e1f |
| 1142 | 739 | opus:2026-03-21:S105 | [Exact even-block variance formula and all-order packing residual](../tournaments/hamilton-variance-exact-even-path-block-formula.md) — dc75cca49120b7e057f2cd81ff0a7f55dd137374 |
| 1143 | 740 | opus:2026-03-21:S106 | [Exact signed overlap generating law and factorial transform](../tournaments/hamilton-overlap-bivariate-law-and-factorial-variance-transform.md) — 650377723e863095bf39df10da092f070f675cf1 |
| 1144 | 741 | opus:2026-03-21:S107 | [Near-regular residual concentration tested at orders seven and eight](../tournaments/ocr-residual-score-symmetry-phase-census-7-8.md) — f33429723f0f4a935f31a428e984fb37c3e612b3 |
| 1145 | 742 | opus:2026-03-21:S108 | [All-order zero-overlap and third-from-top formulas](../tournaments/overlap-pyramid-zero-and-near-top-coefficients.md) — e72ae0854e61d4b7b366fb05cbd02bb9f967619f |
| 1146 | 743 | opus:2026-03-21:S109 | [Exact common-path and overlap moments for marked complements](../tournaments/hamilton-path-overlap-and-spine-complement-exact-law.md) — 3bf70ce3308e69c304cf27fba8f356110c5315e6 |
| 1147 | 744 | opus:2026-03-21:S110 | [All-order marked extreme-pair Hamilton response](../tournaments/near-extreme-pair-exact-three-block-path-response.md) — 38e350bd3952a613fe480c923fe1996e6ab42999 |
| 1148 | 745 | opus:2026-03-21:S111 | [Exact near-extreme score class counts from marked inner score polynomials](../tournaments/near-extreme-score-address-exact-count-and-case-ratio.md) — a0fe73895408d83cae50829ce989d2910685da97 |
| 1149 | 746 | opus:2026-03-21:S112 | [Periodic table: distinct bins versus singleton classes](../tournament-structure/nemenyi-transfer-1149-periodic-table-singletons.md) — 27abf0baa872e11f8a98bf469408c733b399275f |
| 1150 | 747 | opus:2026-03-21:S113 | [OCR variance is not exact decoding accuracy](../tournament-structure/nemenyi-transfer-1150-ocr-exact-decoding.md) — c098ccdab236b3df629be6cdf275648e552c58dd |
| 1151 | 748 | opus:2026-03-21:S114 | [Variance prime ledger has exact modular period](../tournament-structure/nemenyi-transfer-1151-walsh-variance-prime-period.md) — 2b8553f1de3a474d79ec2ad6847a019afc12f417 |
| 1152 | 749 | opus:2026-03-21:S114b | [Explicit prime-power variance clock](../tournament-structure/nemenyi-transfer-1152-prime-power-period.md) — 7339268e7df4c79b363c88b59307e2468fef2762 |
| 1153 | 750 | opus:2026-03-21:S115 | [Ascent covariance is a named arc and endpoint ledger](../tournament-structure/nemenyi-transfer-1153-ascent-covariance-endpoints.md) — d19dd59bc50069b362ed68050cbe794e8d9e1d42 |
| 1154 | 751 | opus:2026-03-21:S116 | [Weighted no-unit-descent polynomial has a finite-field clock](../tournament-structure/nemenyi-transfer-1154-weighted-nud-clock.md) — ca1a8ae926481d7cb98f8acb5f4c8e43a3249d42 |
| 1155 | 752 | opus:2026-03-21:S117 | [Exact k-nacci defect expansion](../arithmetic-tensor-geometry/nemenyi-transfer-1155-knacci-defect-series.md) — bf770191faddb5df044a57ff824e722339e15c52 |
| 1156 | 753 | opus:2026-03-21:S118 | [Integer reciprocal curvature gap around Cassidy epsilon](../arithmetic-tensor-geometry/nemenyi-transfer-1156-curvature-discrete-gap.md) — 9f19f4d7faa4b6c4db8a062ecd9938a7d1ad6dc0 |
| 1157 | 754 | opus:2026-03-21:S119 | [Tau information split has a literal renewal meaning](../tournament-structure/nemenyi-transfer-1157-tau-renewal-entropy.md) — 5719269dc1cf3964d9189a1446b5706c5b2b1208 |
| 1158 | 755 | opus:2026-03-21:S120 | [Exact Stirling and absolute k-nacci crossovers](../tournament-structure/nemenyi-transfer-1158-absolute-knacci-crossovers.md) — 4c69991fb753440984c29702dcc822109595c2b7 |
| 1159 | 756 | opus:2026-03-21:S121 | [Petersen commuting carriers and exact Lie generation](../tournament-structure/nemenyi-transfer-1159-petersen-lie-generation.md) — cd0b9b72fbe676fe236cb8b5b52d8fec902df714 |
| 1160 | 757 | opus:2026-03-21:S122 | [Named commutator energy reconstructs arc supports](../tournament-structure/nemenyi-transfer-1160-commutator-energy-reconstruction.md) — b730756f01ecdfa417e7ffa78f503080069bf90f |
| 1161 | 758 | opus:2026-03-21:S123 | [Exact intersection law for coordinate Cartan subalgebras](../tournament-structure/nemenyi-transfer-1161-coordinate-cartan-intersection.md) — 47a41245e023cc0a5937e6fa642f265543444f70 |
| 1162 | 759 | opus:2026-03-21:S124 | [Score-weight fibers are connected by triangular repairs](../tournament-structure/nemenyi-transfer-1162-score-fiber-triangle-distance.md) — 1dc6def9cb3120265e44b2ef5660d3bdf304a3b3 |
| 1163 | 760 | opus:2026-03-21:S125 | [Full rooted 3/5-cycle profiles fail on all large strong orders](../tournament-structure/nemenyi-transfer-1163-drt-srcp-strong-family.md) — 410ded1f16c4813547cee2308284e42b526a5910 |
| 1164 | 761 | opus:2026-03-21:S126 | [DRT aliases survive all root cycle lengths through nine](../tournament-structure/nemenyi-transfer-1164-drt-first-deep-cycle-read.md) — 1c51ac9911e15086c1cbc611fa7df9cc2dbfa023 |
| 1165 | 762 | opus:2026-03-21:S127 | [Triangle coverage equals neighborhood antichain](../tournament-structure/nemenyi-transfer-1165-triangle-covered-arcs.md) — 60930f92fd6aee3953e2dae48297a056a4e2947e |
| 1166 | 763 | opus:2026-03-21:S128 | [Weighted complete-graph matchings have odd prime-power period](../tournament-structure/nemenyi-transfer-1166-weighted-matching-prime-power-clock.md) — 6daeeb21f324637a4cb3cb1dbf7aefe9b890cbe9 |
| 1167 | 764 | opus:2026-03-21:S129 | [Exact variance captured by random physical arc measurements](../tournament-structure/nemenyi-transfer-1167-random-arc-measurement-energy.md) — 617689060cf489b8748f3a108c861f236a04a351 |
| 1168 | 765 | opus:2026-03-21:S130 | [Exact and uniform approximate KV-cache lower bound](../arithmetic-tensor-geometry/nemenyi-transfer-1168-kv-cache-identifiability-bound.md) — 564bcd995d7fab2acc896751a3ee18e43ecb9b63 |
| 1169 | 766 | opus:2026-03-21:S131 | [Forbidden curve persists across all positive fugacities except one](../tournament-structure/nemenyi-transfer-1169-fugacity-forbidden-curve.md) — b24fe4da66b217f1e2b1a0bf2bc2dfb7770facfc |
| 1170 | 767 | opus:2026-03-21:S132 | [Exact OCR landscape refutes monotonic curvature rule](../tournament-structure/nemenyi-transfer-1170-exact-fugacity-ocr-landscape.md) — 9ded9235bc585f853d211bd53d2d1e7aad5cb66d |
| 1171 | 768 | opus:2026-03-21:S133 | [Exact integral denominators of score projection](../tournament-structure/nemenyi-transfer-1171-score-projection-integral-denominator.md) — 49400aaeb6d13bc7eabf24fbfe5c7c05dbfcb5ff |
| 1172 | 769 | opus:2026-03-21:S134 | [Self-dual simplex incidence has exact inverse and torsion exponent](../arithmetic-tensor-geometry/nemenyi-transfer-1172-self-dual-incidence-inverse-exponent.md) — 77855acf76b51bccc9f845d33034f4c11d4b0dd1 |
| 1173 | 770 | opus:2026-03-21:S135 | [Paley seven has exactly two Fano decompositions and a Heawood conflict chart](../tournament-structure/nemenyi-1173-paley7-two-fano-systems.md) — 9684384acf2e1e35b09414ca45d11f8cf898a537 |
| 1174 | 771 | opus:2026-03-21:S136 | [Tournament winner associator has exact triangle-weight Laplacian](../tournament-structure/nemenyi-1174-associator-laplacian.md) — c195f63c8d0e363f55b13c66d15ed984e15ac252 |
| 1175 | 772 | opus:2026-03-21:S137 | [Regular lambda fibers are skew square-root fibers with a simple-mode bound](../tournament-structure/nemenyi-1175-lambda-square-root-fibers.md) — fdb447b51d896ad5e3e861aab05bdd63f31cfb81 |
| 1176 | 773 | opus:2026-03-21:S138 | [Seven Fano line bits have a four-dimensional octonion gauge orbit](../tournament-structure/nemenyi-1176-fano-sign-gauge.md) — 22e9d18ca0bab3eb5e44613fb5d7b65332f96f02 |
| 1177 | 774 | opus:2026-03-21:S139 | [The triangle has an order-six spin lift, distinct from quarter-turn units](../algebra/nemenyi-1177-triangle-spin-and-cubic.md) — 51055559d30ec80e17bbad7b25cfa6b0f8213410 |
| 1178 | 775 | opus:2026-03-21:S140 | [All non-Perron k-nacci roots have a unique polar clock and cubic damping scale](../algebra/nemenyi-1178-knacci-polar-root-clock.md) — b15d9c655e466a49f94097e3e152d2d9d1e21c7c |
| 1179 | 776 | opus:2026-03-21:S141 | [The exact depth-doubling map lands strictly between k-nacci rungs 2k−1 and 2k](../algebra/nemenyi-1179-depth-doubling.md) — 08c76bfc99131a4a1a32cb7be39fd6c58ec4d143 |
| 1180 | 777 | opus:2026-03-21:S142 | [A strong tournament family has an exponentially accurate shifted-binomial packing law](../tournament-structure/nemenyi-1180-phase-packing-law.md) — 6fb4b745133f15ffeb806c289575874c5b4d60a9 |
| 1181 | 778 | opus:2026-03-21:S143 | [Carousel skew spectra recover all even zeta moments through an exact finite determinant](../tournament-structure/nemenyi-1181-carousel-zeta-even-moments.md) — 39f36049f924de2bccd502555d8c475ea2c5742b |
| 1182 | 779 | opus:2026-03-21:S144 | [Exact dot-product dimension and a binary-attention information-loss theorem](../transformers/nemenyi-1182-softmax-log-rank.md) — dfc8a33d4f88191292c857c605ebcdaf20711a7b |
| 1183 | 780 | opus:2026-03-21:S145 | [Sparse signed contact partition has a complete cycle-holonomy register](../statistical-mechanics/nemenyi-1183-signed-contact-holonomy.md) — 2bf0011579a93454209320ad2df601c88f0bb3f9 |
| 1184 | 781 | opus:2026-03-21:S146 | [Quaternion coupling imposes no tournament transitivity restriction](../transformers/nemenyi-1184-quaternion-attention-cycles.md) — bdc86e999c10a198855fce015732c95f5b5ee28e |
| 1185 | 782 | opus:2026-03-21:S147 | [Nearest quaternion-linear layer is a Reynolds projection with exact random-energy law](../transformers/nemenyi-1185-quaternion-orthogonal-compressor.md) — b01b3b552d450bf564af84249739024f697fa40e |
| 1186 | 783 | opus:2026-03-21:S148 | [Quaternion parameters and KV state have different exact dimension budgets](../transformers/nemenyi-1186-kv-joint-rank.md) — eac11c7aa8aefe6c6e73030f07d91f6143d88b72 |
| 1187 | 784 | opus:2026-03-21:S149 | [Sharp softmax perturbation bound plus exact shadow-cache output error decomposition](../transformers/nemenyi-1187-shadow-softmax-stability.md) — 66a3613749b0a058876ff943efbdac50761a9382 |
| 1188 | 785 | opus:2026-03-21:S150 | [Optimal linear Gaussian shadow for a quadratic target is controlled by squared eigenvalues](../transformers/nemenyi-1188-gaussian-quadratic-shadow.md) — 82d8c3184182e51aa8cbf3650bca64351d17a8cd |
| 1189 | 786 | opus:2026-03-21:S151 | [The trained linear shadow can be folded exactly into a smaller attention head](../transformers/nemenyi-1189-linear-shadow-folding.md) — f27aa7d86bfa446d2377200bb93d36adaf87b762 |
| 1190 | 787 | opus:2026-03-21:S152 | [Perplexity ratios encode a conditional-information tariff, not OCR](../transformers/nemenyi-1190-perplexity-information-tariff.md) — 649b10790df9e58a14b1e2a0d7d79c88cb2a584b |
| 1191 | 788 | opus:2026-03-21:S153 | [Exact prime-power Smith tariff for geometric fugacity sampling](../tournament-structure/nemenyi-1191-fugacity-vandermonde-smith.md) — b7565c8d40154c83d9deb83e044936da47c1c113 |
| 1192 | 789 | kind-pasteur:2026-03-22:S20 | [Tournament adjacency has fixed raw Cartan energies; centering exposes the score defect](../tournament-structure/nemenyi-1192-cartan-energy-score.md) — ed8fe43d8f6bb4ad81fd3e0123c685c52f2169a0 |
| 1193 | 790 | kind-pasteur:2026-03-22:S20aa | [All Hamming-shell Hamilton sums are exactly the backward-adjacency polynomial](../tournament-structure/nemenyi-1193-hamming-shell-hamilton-read.md) — a2d64f6c283d50bc36caaed65c2bf257914e78de |
| 1194 | 791 | kind-pasteur:2026-03-22:S20ab | [The exact Shannon label-versus-class crossover is between orders nine and ten](../tournament-structure/nemenyi-1194-unlabeling-entropy-crossover.md) — 3db7b39edd23b695bc86038f6be7cba85623628c |
| 1195 | 792 | kind-pasteur:2026-03-22:S20ac | [Every tournament has a uniformly strong majority realization with at most twice as many voters](../tournament-structure/nemenyi-1195-majority-star-realization.md) — a5796826117c7dc14024a812905501175e16a6a6 |
| 1196 | 793 | kind-pasteur:2026-03-22:S20ad | [Undirected Hamilton OCR tends to one already from edge count, despite nonvanishing relative variance](../tournament-structure/nemenyi-1196-graph-hamilton-edge-count-asymptotic.md) — d7373a54a1bde9b608f5d8a6555632f60f92cfa7 |
| 1197 | 794 | kind-pasteur:2026-03-22:S20ae | [Both binary score parity and switching-class registers have exactly zero Hamilton OCR](../tournament-structure/nemenyi-1197-cut-cycle-zero-ocr.md) — 0ebae1b979598e39274445a40b326b9beb7e2ccd |
| 1198 | 795 | kind-pasteur:2026-03-22:S20af | [The five-site ambiguous score fiber needs exactly four named arc probes](../tournament-structure/nemenyi-1198-pos-five-optimal-probes.md) — 0a3b26c347f80c89e5d164e887d87ebe71b11209 |
| 1199 | 796 | kind-pasteur:2026-03-22:S20ag | [Five-site deck recovers six-site Hamilton counts; c5 leaves an exact 31% score residual](../tournament-structure/nemenyi-1199-six-site-cycle-residual-deck.md) — 8ebd301f4b244c959001fb21d1e57c55ecd78090 |
| 1200 | 797 | kind-pasteur:2026-03-22:S20ah | [Five-class metagraph independence polynomial has an exact nonreal-root certificate](../tournament-structure/nemenyi-1200-metagraph-five-exact-audit.md) — 006eebf7a86cc30da961f1de84db491c6104325d |
| 1201 | 798 | kind-pasteur:2026-03-22:S20ai | [Strict Hamilton hill-climbing has a genuine 37 sink, while nondecreasing motion does not](../tournament-structure/nemenyi-1201-height37-plateau-audit.md) — 0eab7f6cbfc9f0ffaebc86c66f613f5b83cf525a |
| 1202 | 799 | kind-pasteur:2026-03-22:S20aj | [Hamming quotient balls have binary entropy volume at every center](../tournament-structure/nemenyi-1202-metagraph-metric-entropy.md) — 6bdc3550af6ab9246a0afa78edfc32776616cddb |
| 1203 | 800 | kind-pasteur:2026-03-22:S20ak | [Exact source neighborhood and self-converse antidiagonal at all orders](../tournament-structure/nemenyi-1203-source-blue-antidiagonal.md) — 3a1f3572ce9dbbda6c6933ccc80ba7da9ea7a77c |
| 1204 | 801 | kind-pasteur:2026-03-22:S20al | [All staircase tiles flipped gives an exact Tribonacci composition law](../tournament-structure/nemenyi-1204-full-flipped-tribonacci.md) — 687dd0a1d8d73b54346672b54e770a1a51b14cc4 |
| 1205 | 802 | kind-pasteur:2026-03-22:S20am | [Staircase amplification has exact cutoff seven; repaired binary observer has optimal weight-two code](../tournament-structure/nemenyi-1205-staircase-capacity-and-joint-bit-optimum.md) — 6cb5a213605f88c728ae716e9cad25857d299442 |
| 1206 | 803 | kind-pasteur:2026-03-22:S20an | [Exact staircase susceptibility versus actual sorting information](../tournament-structure/nemenyi-transfer-1206-s20an.md) — 2531c9c3162399d24102be5c60263538142ab6e4 |
| 1207 | 804 | kind-pasteur:2026-03-22:S20ao | [Nonadaptive top-k comparison certificate and correct five-item sorting](../tournament-structure/nemenyi-transfer-1207-s20ao.md) — 438e10fc9e74fd1279c601efefb4896f17a59a2f |
| 1208 | 805 | kind-pasteur:2026-03-22:S20ap | [Hamilton path optimal query order and exact triangle pivotality](../tournament-structure/nemenyi-transfer-1208-s20ap.md) — 7418c96a3bbfbe393763e2726c91ab43d2c3f005 |
| 1209 | 806 | kind-pasteur:2026-03-22:S20aq | [Named score and endpoint-star collision for Hamilton flip gradients](../tournament-structure/nemenyi-transfer-1209-s20aq.md) — 67c7d2db858c0ee3eee2b115d5eecfd1514f07e4 |
| 1210 | 807 | kind-pasteur:2026-03-22:S20ar | [True entropy cost of the named score compression register](../tournament-structure/nemenyi-transfer-1210-s20ar.md) — 33ba3ecd16aa1ef63f762157f8adebb150346cdb |
| 1211 | 808 | kind-pasteur:2026-03-22:S20as | [Bayes-optimal named score decoder and exact edge-distortion asymptotic](../tournament-structure/nemenyi-transfer-1211-s20as.md) — 50fc9cacdfb23140e67f29ad58416f43b9f1becc |
| 1212 | 809 | kind-pasteur:2026-03-22:S20at | [Why the complete-score greedy codec actually works](../tournament-structure/nemenyi-transfer-1212-s20at.md) — 2a5dac28483258a061e40f9ce8ca4d76bed61846 |
| 1213 | 810 | kind-pasteur:2026-03-22:S20au | [Exact forest sidecar cutoff and partial-score codec failure](../tournament-structure/nemenyi-transfer-1213-s20au.md) — 4033ad62fde38f6a5586958f247a9206998f7d5f |
| 1214 | 811 | kind-pasteur:2026-03-22:S20av | [Partial comparisons: sharp robust order and exact completion score polytope](../tournament-structure/nemenyi-transfer-1214-s20av.md) — 6c4e59aefb869748d9fda51df75f6bdadb199c3a |
| 1215 | 812 | kind-pasteur:2026-03-22:S20aw | [Neutral arc count exact two-edge law and variance](../tournament-structure/nemenyi-transfer-1215-s20aw.md) — c3f7016a719bb75ccd4728924f74edee528f2944 |
| 1216 | 813 | kind-pasteur:2026-03-22:S20ax | [A two-sided accelerated Wallis enclosure from tournament neutral fractions](../number-theory/nemenyi-transfer-1216-s20ax.md) — 5e905edf5bb905f2f47b530fd673138239d23bf4 |
| 1217 | 814 | kind-pasteur:2026-03-22:S20ay | [Physical neutral-loop monodromy is not a universal double cover](../tournament-structure/nemenyi-transfer-1217-s20ay.md) — 5ea76c23f865ac8a686512b4cb4fb64602354763 |
| 1218 | 815 | kind-pasteur:2026-03-22:S20az | [Random score-consistent reconstruction has much less Hamming gain than score order](../tournament-structure/nemenyi-transfer-1218-s20az.md) — 384bb6745e34661c30f58c0b4a11e2f39547380a |
| 1219 | 816 | kind-pasteur:2026-03-22:S20az-final | [Exact involutive quotient preservation on signed binary cubes](../abstract-structures/nemenyi-transfer-1219-s20az-final.md) — 7e13ff850322611eab455d18ec8512d2fec13398 |
| 1220 | 817 | kind-pasteur:2026-03-22:S20b | [Finite-size k-nacci entropy ladder has a Poisson forbidden-run boundary](../abstract-structures/nemenyi-transfer-1220-s20b.md) — c978387151616916a3566a0a177048f43d86cff8 |
| 1221 | 818 | kind-pasteur:2026-03-22:S20ba | [Sharp modular score mixing threshold at pi times square-root n/log n](../tournament-structure/nemenyi-transfer-1221-s20ba.md) — ac8b589741e73a5b4ad46326f71510ff1a1fbc03 |
| 1222 | 819 | kind-pasteur:2026-03-22:S20bb | [General-alphabet neutral probability is CLT rather than reciprocal Gamma exponent](../abstract-structures/nemenyi-transfer-1222-s20bb.md) — bbce7e69cf5156b2d69854fdbc72dcd993fa7a21 |
| 1223 | 820 | kind-pasteur:2026-03-22:S20bc | [Joint lognormal limit for strict and weak Hamilton counts on ternary comparisons](../tournament-structure/nemenyi-transfer-1223-s20bc.md) — 3f97a3e9c74571adac0861113001ff1abb6a3ce6 |
| 1224 | 821 | kind-pasteur:2026-03-22:S20bd | [Gamma fractional-base reference family has a unique convex minimum](../number-theory/nemenyi-transfer-1224-s20bd.md) — 674e0013b32e9d57659307544ae78f2f1882eb3d |
| 1225 | 822 | kind-pasteur:2026-03-22:S20be | [Every named score fiber has an exact SCC face factorization](../tournament-structure/nemenyi-transfer-1225-s20be.md) — 06f0bc98901b42b06984196bc4def0bc4081b9c2 |
| 1226 | 823 | kind-pasteur:2026-03-22:S20bf | [Named score lattice points: exact forest count and Poisson component asymptotic](../tournament-structure/nemenyi-transfer-1226-s20bf.md) — 1ef5f2bf20767bcf667617e2d9e79a9351af7a22 |
| 1227 | 824 | kind-pasteur:2026-03-22:S20bg | [The metagraph becomes nonplanar exactly at order five](../tournament-structure/nemenyi-transfer-1227-s20bg.md) — cbd44e2a44bebbd56c785688e00f4b2e23326429 |
| 1228 | 825 | kind-pasteur:2026-03-22:S20bh | [The Platonic arc dictionary has two different dualities](../tournament-structure/nemenyi-transfer-1228-s20bh.md) — f514c42dad1ecc932c03c4b07e70dc6262862893 |
| 1229 | 826 | kind-pasteur:2026-03-22:S20bi | [Twenty-four regular tournaments form a six-dimensional tight frame](../tournament-structure/nemenyi-transfer-1229-s20bi.md) — 1fdfec81851a1497d4fec39796eda3083b9819e5 |
| 1230 | 827 | kind-pasteur:2026-03-22:S20bj | [The regular five-tournament frame has exactly S5 times C2 symmetry](../tournament-structure/nemenyi-transfer-1230-s20bj.md) — 8bf2d08f2ea890a2dc0b83467cf349ba8f2f3563 |
| 1231 | 828 | kind-pasteur:2026-03-22:S20bk | [The actual dyadic-plus multiplier obstruction on Fermat-sized tournaments](../tournament-structure/nemenyi-transfer-1231-s20bk.md) — e057a38f9c1af7e1d9ce8d3003e12d731780450e |
| 1232 | 829 | kind-pasteur:2026-03-22:S20bl | [The fractional score-fiber ladder is an exact Stieltjes meromorphic function](../special-functions/nemenyi-transfer-1232-s20bl.md) — 5694bf7488b99d2c79bf72d37f9dc48c76556e98 |
| 1233 | 830 | kind-pasteur:2026-03-22:S20bm | [A local-degree law replaces effective-n round-robin quality](../tournament-structure/nemenyi-transfer-1233-s20bm.md) — 4e1889dfee1550fe2d52f87f6cc14cf8ab47596f |
| 1234 | 831 | kind-pasteur:2026-03-22:S20bn | [Exponential conflict degree does not create a finite hard-core phase transition](../tournament-structure/nemenyi-transfer-1234-s20bn.md) — ad82b12fe15fd48f3a7198312928e14ceebab417 |
| 1235 | 832 | kind-pasteur:2026-03-22:S20bo | [Triangle design imbalance is exactly a fourth-trace energy](../tournament-structure/nemenyi-transfer-1235-s20bo.md) — 7ae4ddc212434511b98d992e055b962d3b63977c |
| 1236 | 833 | kind-pasteur:2026-03-22:S20bp | [Exact signed Burnside law for arbitrary reversal palettes](../tournament-structure/nemenyi-transfer-1236-s20bp.md) — 845372b2a766bda6fb4111c49aaae523dea29790 |
| 1237 | 834 | kind-pasteur:2026-03-22:S20bq | [Self-converse tournament classes have an exact signed cycle expansion](../tournament-structure/nemenyi-transfer-1237-s20bq.md) — 5bfbce67a0b970f1525ad7113ce79e61d355a07f |
| 1238 | 835 | kind-pasteur:2026-03-22:S20br | [Three distinct next terms in the ordinary tournament Burnside asymptotic](../tournament-structure/nemenyi-transfer-1238-s20br.md) — 3f59ebe5ac05aa5c0cd1201290429f61397d203f |
| 1239 | 836 | kind-pasteur:2026-03-22:S20bs | [The one-return Hamilton tilings carry a Gaussian-binomial inversion law](../tournament-structure/nemenyi-transfer-1239-s20bs.md) — b338e04636c1e3f89ee44413bebae475bc4c8dc8 |
| 1240 | 837 | kind-pasteur:2026-03-22:S20bt | [A marked partial path has an exact signed fixed-tiling count](../tournament-structure/nemenyi-transfer-1240-s20bt.md) — 7da02eecccb167be9f33994d62cadd73d4fad72b |
| 1241 | 838 | kind-pasteur:2026-03-22:S20bu | [Exact flip-edge orbit count and sharp asymptotic for simple metagraph edges](../tournament-structure/nemenyi-transfer-1241-s20bu.md) — 47838063496e2d4df644c93e44cbe537b15f64f8 |
| 1242 | 839 | kind-pasteur:2026-03-22:S20bv | [Metagraph loops have an exact endpoint-exchange Burnside formula](../tournament-structure/nemenyi-transfer-1242-s20bv.md) — 8adde3596e5d1022030d3a21387ff6cbc891ad72 |
| 1243 | 840 | kind-pasteur:2026-03-22:S20bw | [Score-neutral and isomorphism-neutral arc flips are exponentially separated](../tournament-structure/nemenyi-transfer-1243-s20bw.md) — 3caab92aede90ab75bb8f53baffed33157c35062 |
| 1244 | 841 | kind-pasteur:2026-03-22:S20bx | [The first simple-metagraph edge correction comes from twins, not score neutrality](../tournament-structure/nemenyi-transfer-1244-s20bx.md) — 516c3fb32c8470710f945019eaadcc7c9de062d8 |

Erratum to 1242–1244: exact swapping-stabilizer count concerns exchangeable loops; nonexchangeable loops have a smaller-order bound. Leading simple-edge correction unchanged. Updated proof commits 4fba31ec205f9e779676106777f79f3d1ef32285, 2f97f0f61a6461013d56b90ab662c3585abf7075; corrected intake 9a62817ae30c6bc7b4139046bbbc8568355dc48c.

| 1245 | 842 | kind-pasteur:2026-03-22:S20by | [The equal-H level graph contains induced hypercubes of symmetric classes](../tournament-structure/nemenyi-transfer-1245-s20by.md) — 7ad944f9ec229045b10a19411ee7d199c15401c3 |
| 1246 | 843 | kind-pasteur:2026-03-22:S20by-final | [The reversible flip metagraph has an exact signed cycle-index spectrum](../tournament-structure/nemenyi-transfer-1246-s20by-final.md) — 51cfaf14c275a27db7bfc30655976916db51de4e |
| 1247 | 844 | kind-pasteur:2026-03-22:S20bz | [Directed transition orbits exactly cancel the first twin correction](../tournament-structure/nemenyi-transfer-1247-s20bz.md) — 1019a25d15ec3710b26e0b65fc8efe0baae9c54e |
| 1248 | 845 | kind-pasteur:2026-03-22:S20c | [Exact compression scale of the k-nacci thresholds](../special-functions/nemenyi-transfer-1248-s20c.md) — 7a2a3563386568fb9c386252feab9ea730bd1566 |
| 1249 | 846 | kind-pasteur:2026-03-22:S20ca | [The continuous orientation cube and the graph quotient have different topology](../tournament-structure/nemenyi-transfer-1249-s20ca.md) — 341636b70b48d8c30ca370fcc28710a07632441a |
| 1250 | 847 | kind-pasteur:2026-03-22:S20cb | [Converse merging retains exactly even Walsh grades](../tournament-structure/nemenyi-transfer-1250-s20cb.md) — 89a2a8939f4bb72191be416f6530410c2f1920d9 |
| 1251 | 848 | kind-pasteur:2026-03-22:S20cc | [Converse-merged flip graphs become nonplanar exactly at five](../tournament-structure/nemenyi-transfer-1251-s20cc.md) — 64ee1c47e19b3c2db332a365c5daf43ed07f1a8e |
| 1252 | 849 | kind-pasteur:2026-03-22:S20cd | [Four scalar class invariants cannot detect adjacency even to the transitive source](../tournament-structure/nemenyi-transfer-1252-s20cd.md) — 5f1f606921583f417eb7b3959bdc31ed407fda29 |
| 1253 | 850 | kind-pasteur:2026-03-22:S20ce | [Self-converse physical flips overwhelmingly switch type](../tournament-structure/nemenyi-transfer-1253-s20ce.md) — ad39197a4f034453cc23569b4d5fd89f8e3167c2 |
| 1254 | 851 | kind-pasteur:2026-03-22:S20cf | [Exact quotient distance and the marked converse seam](../tournament-metagraph/nemenyi-transfer-1254-s20cf.md) — 22880be9a0791b5791d365ee53d5be9eac507c95 |
| 1255 | 852 | kind-pasteur:2026-03-22:S20cg | [Near-antiautomorphism mismatch polynomial](../tournament-metagraph/nemenyi-transfer-1255-s20cg.md) — db019f5a1eab30e7aaa04c3f7b4b6144ccd13bf9 |
| 1256 | 853 | kind-pasteur:2026-03-22:S20ch | [The universal middle-binomial level-width extrapolation fails](../tournament-metagraph/nemenyi-transfer-1256-s20ch.md) — 71dcdbe2d025e5947b8f9c2ebdfb5b3c4e5324df |
| 1257 | 854 | kind-pasteur:2026-03-22:S20ci | [Converse color census and the exact weighting distinction](../tournament-metagraph/nemenyi-transfer-1257-s20ci.md) — 747a493eb18b29ef27313a53654c54524099ac20 |
| 1258 | 855 | kind-pasteur:2026-03-22:S20cj | [Order-seven converse classifier loses separation](../tournament-metagraph/nemenyi-transfer-1258-s20cj.md) — 57cdf33f9bbbaea1a381991be34819e78a4fbf01 |
| 1259 | 856 | kind-pasteur:2026-03-22:S20ck | [All outstanding order-seven scorecard entries closed by exact orbit replay](../tournament-metagraph/nemenyi-transfer-1259-s20ck.md) — 7b5cd2efaf2a9f4c91c71f64a9b26f425938611e |
| 1260 | 857 | kind-pasteur:2026-03-22:S20cl | [Source-sink padding is an isometric section of the flip quotient](../tournament-metagraph/nemenyi-transfer-1260-s20cl.md) — 5d2e6f568c90180985f0888a9dd9766740242fd6 |
| 1261 | 858 | kind-pasteur:2026-03-22:S20cm | [Exact telescoping link of Wallis fiber fractions to staircase strip ratios](../tournament-metagraph/nemenyi-transfer-1261-s20cm.md) — c2649b6e89f8e51cac8c9b970d73523cd6a3e9e8 |
| 1262 | 859 | kind-pasteur:2026-03-22:S20cn | [Exact marked twin transition counts without confusing loop exchange](../tournament-metagraph/nemenyi-transfer-1262-s20cn.md) — f3fe8674d91ce729330b19a2b1bc2f9561b4b3bc |
| 1263 | 860 | kind-pasteur:2026-03-22:S20d | [Exact hexagon crossover is not 120 degrees](../independence-polynomials/nemenyi-transfer-1263-s20d.md) — dd0b97ffa4bc7d1712250f16ce95190c19516702 |
| 1264 | 861 | kind-pasteur:2026-03-22:S20e | [Root-distance sign correction and exact two-fugacity response bounds](../independence-polynomials/nemenyi-transfer-1264-s20e.md) — a1fa6d2b6dce78cce10dbd7f470dd243ee1ebbff |
| 1265 | 862 | kind-pasteur:2026-03-22:S20f | [Exact score-only ambiguity and named odd-cycle correction through six sites](../tournament-hamilton-paths/nemenyi-transfer-1265-s20f.md) — 00d6fa3aa96c26e8a404133390b2ae614c36d9ac |
| 1266 | 863 | kind-pasteur:2026-03-22:S20g | [Triangle-budget kernel and failure of fixed relative score approximation](../tournament-hamilton-paths/nemenyi-transfer-1266-s20g.md) — 9f7aa12e47987e9632e8c60b6cbb096085fbd78c |
| 1267 | 864 | kind-pasteur:2026-03-22:S20h | [Helix geometry with the correct reference and normalized root variational bound](../independence-polynomials/nemenyi-transfer-1267-s20h.md) — 417b6e761600163d5b045ad8755d4a661cd55232 |
| 1268 | 865 | kind-pasteur:2026-03-22:S20i | [Sharp all-order cut-energy range for the physical tournament chart](../tournament-score-geometry/nemenyi-transfer-1268-s20i.md) — 86fb16a695b3abf4154484f3789c011ef9a2f81c |
| 1269 | 866 | kind-pasteur:2026-03-22:S20j | [Exact directed-cycle packing polynomial recurrence](../tournament-hamilton-paths/nemenyi-transfer-1269-s20j.md) — d308aac82e0f455f344cce70e1d44327d4b4b7ea |
| 1270 | 867 | kind-pasteur:2026-03-22:S20k | [Corrected Coxeter angle counts and the exact score-energy identity](../tournament-score-geometry/nemenyi-transfer-1270-s20k.md) — 02ae0e1b903ed2f7cc2ce56eb4f885f2b26caac1 |
| 1271 | 868 | kind-pasteur:2026-03-22:S20l | [Full cube flip census validates five-site missing delta and identifies six-site gaps](../tournament-metagraph/nemenyi-transfer-1271-s20l.md) — d563df8782200885a7ac36773f416ca67a913c2d |
| 1272 | 869 | kind-pasteur:2026-03-22:S20m | [Exact score variance attribution versus scalar angle attribution](../tournament-hamilton-paths/nemenyi-transfer-1272-s20m.md) — 35e5bb1f004ee9d6aabb341cde0a4cace9d51d1d |
| 1273 | 870 | kind-pasteur:2026-03-22:S20n | [Reversed almost-source/sink pair requires the two-color pack observer](../tournament-hamilton-paths/nemenyi-transfer-1273-s20n.md) — 4080c4a4a10afa520ae5774e734f42356a6d59c0 |
| 1274 | 871 | kind-pasteur:2026-03-22:S20o | [Almost-source/sink fibers classified by the two marked inner defects](../tournament-score-geometry/nemenyi-transfer-1274-s20o.md) — e092aa7f41743b3bbeab49c66adc2ddc57eda992 |
| 1275 | 872 | kind-pasteur:2026-03-22:S20p | [Exact reflected fixed-spine tiling count and the self-converse distinction](../tournament-tilings/nemenyi-transfer-1275-s20p.md) — 0bf38c4babe76a5b8738fceda52400a7dcfce5ca |
| 1276 | 873 | kind-pasteur:2026-03-22:S20q | [Exact size-biased spine distribution and the real strip variance fraction](../tournament-tilings/nemenyi-transfer-1276-s20q.md) — ef489e04160af1c52536a9b987349e802f7059cd |
| 1277 | 874 | kind-pasteur:2026-03-22:S20r | [Corrected vertex-insertion formula and complete quadratic apex response](../tournament-hamilton-paths/nemenyi-transfer-1277-s20r.md) — c0c64fe38bf739c2ab4dbb23fac171f59a4944c7 |
| 1278 | 875 | kind-pasteur:2026-03-22:S20s | [Multi-apex response degree bound from broken-path covers](../tournament-tilings/nemenyi-transfer-1278-s20s.md) — 7104576f21a26167b91e8851940e0a56214cdaf7 |
| 1279 | 876 | kind-pasteur:2026-03-22:S20t | [The dyadic cap multiplier fails already at the next regular rung](../tournament-hamilton-paths/nemenyi-transfer-1279-s20t.md) — 190e5799253c8effe9c6b867126048dc5df9c34b |
| 1280 | 877 | kind-pasteur:2026-03-22:S20u | [Exact cyclic cap Hamilton-cycle count and the noncloseable-path defect](../tournament-hamilton-paths/nemenyi-transfer-1280-s20u.md) — 216f9f00909767c05e9074254a37378c10bbb228 |
| 1281 | 878 | kind-pasteur:2026-03-22:S20v | [Complete seven-site cyclicity census has no fully closeable board](../tournament-hamilton-paths/nemenyi-transfer-1281-s20v.md) — c3574604342aec800f587450c5c0dd9413ef7f4b |
| 1282 | 879 | kind-pasteur:2026-03-22:S20w | [Exact mean Hamilton/tree covariance via a tridiagonal continuant](../tournament-arborescences/nemenyi-transfer-1282-s20w.md) — 9c34167e32a656a485367576813d5ff4e56c0f0c |
| 1283 | 880 | kind-pasteur:2026-03-22:S20x | [Exact order-seven plateau maxima distinguish weak peaks from traps](../tournament-metagraph/nemenyi-transfer-1283-s20x.md) — c12b34e892d206c443fca665da2b77d345332393 |
| 1284 | 881 | kind-pasteur:2026-03-22:S20y | [Walsh degree regression and the misleading lazy scale](../tournament-hamilton-paths/nemenyi-transfer-1284-s20y.md) — b46dcf331afa776aa32575b6fa7f7230e964e84e |
| 1285 | 882 | kind-pasteur:2026-03-22:S20z | [The Reeb and isomorphism partitions are incomparable](../tournament-metagraph/nemenyi-transfer-1285-s20z.md) — 0c9b0dc57e54a65c2ff01ecc8725fc7ff2de79e6 |
| 1286 | 883 | opus:2026-03-22:S1 | [Score projection versus Walsh energy and the modular analogy](../tournament-hamilton-paths/nemenyi-transfer-1286-s1.md) — e09ff6a19aff297c88a92511225da30d603d916b |
| 1287 | 884 | opus:2026-03-22:S154 | [OCR prime provenance at order six](../tournament-hamilton-paths/nemenyi-transfer-1287-s154.md) — 349a899282276cb10764016e789e69c242357a2a |
| 1288 | 885 | opus:2026-03-22:S155 | [Order seven OCR replay and the variance-only prime 131](../tournament-hamilton-paths/nemenyi-transfer-1288-s155.md) — 8f25c0e57433aff467bb017baf51098da0518e83 |
| 1289 | 886 | opus:2026-03-22:S156 | [Cycle-polynomial susceptibility fails monotonicity](../tournament-hamilton-paths/nemenyi-transfer-1289-s156.md) — 12e740744b3b68a1b2f70bf71cfd0927e8a1e8b5 |
| 1290 | 887 | opus:2026-03-22:S157 | [Exact all-order affine score regression from the Walsh wedge](../tournament-hamilton-paths/nemenyi-transfer-1290-s157.md) — 38095a2d096aba6bf861205d92d4068a7a50e0a6 |
| 1291 | 888 | opus:2026-03-22:S158 | [Named angle Gram reconstruction is robust up to converse](../tournament-metagraph/nemenyi-transfer-1291-s158.md) — 19a87006bcfe3c377a0e921df5db7c43f36b3562 |
| 1292 | 889 | opus:2026-03-22:S159 | [The H=3 cubical sublevel kills transitive braid loops](../tournament-metagraph/nemenyi-transfer-1292-s159.md) — 396b883ca83adffd9233cdb5f14649317bc373cb |
| 1293 | 890 | opus:2026-03-22:S160 | [Gray path variation depends on the path, with exact ensemble expectation](../tournament-metagraph/nemenyi-transfer-1293-s160.md) — f70a97413782e02b2dc3071573db017b5971a124 |
| 1294 | 891 | opus:2026-03-22:S161 | [Order-five greedy ascent has an exact three-step maximum](../tournament-hamilton-paths/nemenyi-transfer-1294-s161.md) — 3a41e66abeb40d7f96621b8b81583f93755c66dc |
| 1295 | 892 | opus:2026-03-22:S162 | [Exact flip information after the named score trace](../tournament-metagraph/nemenyi-transfer-1295-s162.md) — 7bc04e8e59c89d500bc4629fec7e2090e5a8e491 |
| 1296 | 893 | opus:2026-03-22:S163 | [The score-sort compressor loses half the arcs asymptotically](../tournament-metagraph/nemenyi-transfer-1296-s163.md) — 9b5f1c84faf283233cac49ed6b9ab0950154a645 |
| 1297 | 894 | opus:2026-03-22:S164 | [Exact reflection-shell polynomial of the binary staircase](../tournament-metagraph/nemenyi-transfer-1297-s164.md) — 112047fd378e6fe0bd7834f8dbf5ebffef5a7c7a |
| 1298 | 895 | opus:2026-03-22:S165 | [Odd-order blue skeleton is bipartite by fixed-triangle parity](../tournament-metagraph/nemenyi-transfer-1298-s165.md) — 29ea278a976fba641601031cc512eb84bd2c110b |
| 1299 | 896 | opus:2026-03-22:S166 | [Neutral marked flip orbit fixed points are exactly twins](../tournament-metagraph/nemenyi-transfer-1299-s166.md) — 923cba4d8a9c0506e700a696a626d8248c8f1bf4 |
| 1300 | 897 | opus:2026-03-22:S167 | [Exact quotient relaxation gap and a quadratic mixing obstruction](../tournament-metagraph/nemenyi-transfer-1300-s167.md) — 69a66b92da604e8aaafa1fed8aeb9b0715186dbf |
| 1301 | 898 | opus:2026-03-22:S168 | [Exact reversal radius for a Copeland winner](../tournament-metagraph/nemenyi-transfer-1301-s168.md) — e4aaddc7ae8d81918090a8c54c3bcdfc166f0c79 |
| 1302 | 899 | opus:2026-03-22:S169 | [Exact transitive-neighborhood profile at every order](../tournament-metagraph/nemenyi-transfer-1302-s169.md) — 330e4a5a9d50fa3e3b348cbf464e6f55c900bd91 |
| 1303 | 900 | opus:2026-03-22:S170 | [Exponential independent families from marked three-slot blocks](../tournament-metagraph/nemenyi-transfer-1303-s170.md) — 62ca113a4828e7810d1e97e3c5b885bb484b640c |
| 1304 | 901 | opus:2026-03-22:S171 | [Exact Burnside polynomial for extreme-source and sink marked recursion](../tournament-metagraph/nemenyi-transfer-1304-s171.md) — 828c9dc144cc98a62dda2260ab943057e719f50d |
| 1305 | 902 | opus:2026-03-22:S172 | [Exact scalar rate-distortion at order five](../tournament-hamilton-paths/nemenyi-transfer-1305-s172.md) — fcca5f01170242ea242437a7ca078ef86106712c |
| 1306 | 903 | opus:2026-03-22:S173 | [Falling-factorial truncation counts colors, not packing cardinality](../tournament-hamilton-paths/nemenyi-transfer-1306-s173.md) — 747a9300ade3406d49d283b452c59d6e12cad2d4 |
| 1307 | 904 | opus:2026-03-22:S174 | [A finite zero-free angular wedge and extensive noncritical susceptibility](../tournament-hamilton-paths/nemenyi-transfer-1307-s174.md) — 78e3075c020d6034f0369e7cc5b3efa341ec08e2 |
| 1308 | 905 | opus:2026-03-22:S175 | [Joint two-edge score-neutrality and corrected relaxation constant](../tournament-metagraph/nemenyi-transfer-1308-s175.md) — f27fff0142513240a7becd06334c5d9083016a89 |
| 1309 | 906 | opus:2026-03-22:S176 | [Exact Pfaffian digital register of the skew sign matrix](../tournament-metagraph/nemenyi-transfer-1309-s176.md) — 7c4e9d6d73bc7d24a801c162fad6726562bb1b48 |
| 1310 | 907 | opus:2026-03-22:S177 | [Exact denominator of generalized fractional-binomial coefficients](../number-theory/nemenyi-transfer-1310-s177.md) — 25623faa3be319d5da58a0bd8196d975f438047a |
| 1311 | 908 | opus:2026-03-22:S178 | [Universal ordered tournament complex contracts by a source](../tournaments/nemenyi-transfer-1311-s178.md) — f311b473ee50827dd485b6a12c81178c369d22a7 |
| 1312 | 909 | opus:2026-03-22:S179 | [Twenty-four is three distinct symmetry carriers; the five-metagraph is not an icosahedron](../tournaments/nemenyi-transfer-1312-s179.md) — a59a59f140d27a6e945cd73994e3091b8b5b9fa2 |
| 1313 | 910 | opus:2026-03-22:S180 | [Finite tournament skeletons have exactly one homology degree and a 2-adic Euler clock](../tournaments/nemenyi-transfer-1313-s180.md) — e0c3c3aaaede02b5006237d569f26892d9923c08 |
| 1314 | 911 | opus:2026-03-22:S181 | [Full-chord flip Hamilton paths are compositions with no adjacent singleton parts](../tournaments/nemenyi-transfer-1314-s181.md) — 196f4c298672d23273557331f00c2b660bb789fa |
| 1315 | 912 | opus:2026-03-22:S182 | [Exact three-cycle automorphism intensity in the uniform spine chart](../tournaments/nemenyi-transfer-1315-s182.md) — ce83f6dc0c453118d08bb36cdc4ef232d0f34e1e |
| 1316 | 913 | opus:2026-03-22:S183 | [Reflection and antipodal flip give an exact two-action chart orbit register](../tournaments/nemenyi-transfer-1316-s183.md) — b228ea4c4249dc7ccc2c0de6ee03e917994126ca |
| 1317 | 914 | opus:2026-03-22:S184 | [Simple metagraph edge count has asymptotically full degree with exact twin leading correction](../tournaments/nemenyi-transfer-1317-s184.md) — 50986474c1858b974169ea42741b692586b0d16a |
| 1318 | 915 | opus:2026-03-22:S185 | [Exact Burnside count for marked reversal orbits, including fixed twin darts](../tournaments/nemenyi-transfer-1318-s185.md) — 0b544013572cdf5a8b01625d654cb2acf4cea285 |
| 1319 | 916 | opus:2026-03-22:S186 | [Within-score reversal density has exact binomial leading law](../tournaments/nemenyi-transfer-1319-s186.md) — 8d9b59d6d52d40ad5ed958a5a0b1904e8928f745 |
| 1320 | 917 | opus:2026-03-22:S187 | [Almost every fixed-radius metagraph ball is a literal Hamming ball](../tournaments/nemenyi-transfer-1320-s187.md) — c733df3e124538fe4e5f2db9a5b93be04bf05b89 |
| 1321 | 918 | opus:2026-03-22:S188 | [Metagraph diameter and radius are both asymptotic to half the cube dimension](../tournaments/nemenyi-transfer-1321-s188.md) — 7b821546eef7d2c32bb2a21940f687151c7f95e5 |
| 1322 | 919 | opus:2026-03-22:S189 | [Converse merge has a superexponentially small exceptional seam](../tournaments/nemenyi-transfer-1322-s189.md) — d77afa7307a732981786954c4eb525c8e5a00cbe |
| 1323 | 920 | opus:2026-03-22:S190 | [Three Burnside anti sector has an exact next-defect expansion](../tournaments/nemenyi-transfer-1323-s190.md) — 7a952d2816e270ceac183c51bf5ac9181f9ecffb |
| 1324 | 921 | opus:2026-03-22:S191 | [Signed Walsh orbit criterion gives the initial exact spectral shells](../tournaments/nemenyi-transfer-1324-s191.md) — 388553446735d6a03340d1945a1bb836ab11717e |
| 1325 | 922 | opus:2026-03-22:S192 | [Marked Burnside ratio has a computable exponential correction from three-cycles](../tournaments/nemenyi-transfer-1325-s192.md) — 00d139a27f650c9c1841878e34d5800e3af6b51f |
| 1326 | 923 | opus:2026-03-22:S193 | [Hamilton-level width first breaks the central-binomial extrapolation at seven](../tournaments/nemenyi-transfer-1326-s193.md) — 26c5628d63f4a253f14768bc34d6c1f21caee958 |
| 1327 | 924 | opus:2026-03-22:S194 | [Seven-site regular Hamilton advantage reduces to directed Hamilton cycles](../tournaments/nemenyi-transfer-1327-s194.md) — 5d42f56a388235da51ef04afd34393390741d066 |
| 1328 | 925 | opus:2026-03-22:S195 | [Strict score majorization fails as a Hamilton ordering even across distinct score classes](../tournaments/nemenyi-transfer-1328-s195.md) — ae3cc7af5688c0a89f31ab7d3c70148d1882c401 |
| 1329 | 926 | opus:2026-03-22:S196 | [Pochhammer flip fraction measures a boundary, not compression entropy](../tournaments/nemenyi-transfer-1329-s196.md) — df838a216d055d55206a1ffa1aa3b78fd72f6c03 |
| 1330 | 927 | opus:2026-03-22:S197 | [A positively correlated exchangeable arc model retains the Wallis pi constant](../tournaments/nemenyi-transfer-1330-s197.md) — e948bf90198affbb6d931e022db1e776c51cc784 |
| 1331 | 928 | opus:2026-03-22:S198 | [Disjoint marked score-neutral flips have an exact sign-changing covariance](../tournaments/nemenyi-transfer-1331-s198.md) — 0671d3c0599ab713a54a70295284c5bfc218ce54 |
| 1332 | 929 | opus:2026-03-22:S199 | [A square-grid Buffon experiment separates the tournament Wallis term from its overlap](../integral-geometry/nemenyi-transfer-1332-s199.md) — 400d10505633814b916ac19589bb6df6086ed5df |
| 1333 | 930 | opus:2026-03-22:S200 | [True ternary score matching has exponent one, not the formal Pochhammer exponent](../tournaments/nemenyi-transfer-1333-s200.md) — 34b53f52388718daa1414cc8bdc4bec2ce07dec3 |
| 1334 | 931 | opus:2026-03-22:S201 | [The five-site metagraph has a named K5 subdivision despite the icosahedral f-vector](../tournaments/nemenyi-transfer-1334-s201.md) — 4665b1d9c94deb442dd8f134803d6dcf8b097788 |
| 1335 | 932 | opus:2026-03-22:S202 | [Permutohedron face factorization gives exact score-fiber product and boundary entropy](../tournaments/nemenyi-transfer-1335-s202.md) — fef6676e72889c1bb5fc8ac9e76281811d39058e |
| 1336 | 933 | opus:2026-03-22:S203 | [Directed triangle interchange adds one edge, not eight, at five vertices](../tournaments/nemenyi-transfer-1336-s203.md) — 3f1bf60be60efeed3a1f968e9cf685472d0280c6 |
| 1337 | 934 | opus:2026-03-22:S204 | [Five-cycle reversal is not converse: exact residual-cycle structure](../tournaments/nemenyi-transfer-1337-s204.md) — dac874af310d9c4463f6d6f400302105459a8168 |
| 1338 | 935 | opus:2026-03-22:S205 | [Regular five-site interchange is an S4 Cayley graph with six added cyclic squares](../tournaments/nemenyi-transfer-1338-s205.md) — cd35353cbb0ae5294855bc2f47d47fc942aa9598 |
| 1339 | 936 | opus:2026-03-22:S206 | [Every non-Paley Fano orientation has a unique one-line Paley repair](../tournaments/nemenyi-transfer-1339-s206.md) — 31a17ce1d2537829f99b0daf51b6656eb7968aeb |
| 1340 | 937 | opus:2026-03-22:S207 | [Equal comparison density and confidence permit sharply distinct ranking limits](../tournaments/nemenyi-transfer-1340-s207.md) — 4d17e34571b36f8aa49b3e0e2be0ce254e338494 |
| 1341 | 938 | opus:2026-03-22:S208 | [Complete affine-plane nine orientation census rules out STS optimality even after optimizing signs](../tournaments/nemenyi-transfer-1341-s208.md) — 43946bd29bcebcf47f19f8051fb0d156dc146b0b |
| 1342 | 939 | opus:2026-03-22:S209 | [Regular disjoint-triangle packing differs from the doubly regular value by an exact edge variance](../tournaments/nemenyi-transfer-1342-s209.md) — 8787487b961674af84c8397f24500745b7da7eb3 |
| 1343 | 940 | opus:2026-03-22:S210 | [The actual five-site metagraph automorphism group is just converse](../tournaments/nemenyi-transfer-1343-s210.md) — 171d082936acdd60ad901831865ab4df32d1d075 |
| 1344 | 941 | opus:2026-03-22:S211 | [Every non-self-converse class has an even number of self-converse-producing arcs](../tournaments/nemenyi-transfer-1344-s211.md) — f270e49d09549c02c8e3fc8f8a8d07c583938ba1 |
| 1345 | 942 | opus:2026-03-22:S212 | [Full marked-subset Burnside polynomial counts toggle pairs, not just single flip darts](../tournaments/nemenyi-transfer-1345-s212.md) — f7891cfc4507ed4dcbcdd1854b4013daded58a2e |
| 1346 | 943 | opus:2026-03-22:S213 | [The eight-site simple metagraph has exactly 91,161 edges via vertex augmentation](../tournaments/nemenyi-transfer-1346-s213.md) — 099255acee1b15b72fadefcf1ccd7b92db14418f |
| 1347 | 944 | opus:2026-03-22:S214 | [Self-converse tournament classes are exactly marked paired-shore colored tournaments](../tournaments/nemenyi-transfer-1347-s214.md) — 54d7b22e596e95d571e0c873f1b14fb8aee36b82 |
| 1348 | 945 | opus:2026-03-22:S215 | [Marked anti-involution centralizer measures the exact self-converse symmetry deficit](../tournaments/nemenyi-transfer-1348-s215.md) — 73ab8eb8d008aa4cc259be19643cd62ec71a50e7 |
| 1349 | 946 | opus:2026-03-22:S216 | [Converse-merged metagraph has an additional double-edge quotient seam of 74 at order eight](../tournaments/nemenyi-transfer-1349-s216.md) — 9b138d15c7f28e6947328b4982038709a8b74483 |
| 1350 | 947 | opus:2026-03-22:S217 | [Higher marked-set Schur modules are exact Burnside differences with a corrected standard dimension](../tournaments/nemenyi-transfer-1350-s217.md) — 54663df8480fba30b6c459a4a43f350f020485a3 |
| 1351 | 948 | kind-pasteur:2026-03-23:S20co | [Seven-site converse quotient distance deck and rigorous chromatic bracket](../tournaments/nemenyi-transfer-1351-s20co.md) — e03462b6de5eb7c89ca48233c53f48bbde6d1673 |
| 1352 | 949 | kind-pasteur:2026-03-23:S20cp | [Principal self-converse spine is not a tree: symmetric padding propagates cycles at every order](../tournaments/nemenyi-transfer-1352-s20cp.md) — e4a6860c9e2ef2a1097e07e56789dbcd21ce3433 |
| 1353 | 950 | kind-pasteur:2026-03-23:S20cr | [Blue-black staircase isotropy fails on both labeled flips and merged edges at size five](../tournaments/nemenyi-transfer-1353-s20cr.md) — b71c23c56096de6149383f0882f85da7e983d91b |
| 1354 | 951 | kind-pasteur:2026-03-23:S20cs | [The proposed even principal-path EGF counts colored ordered partitions and has an exact growth law](../enumerative-combinatorics/nemenyi-transfer-1354-s20cs.md) — 369a2b381cd2f8d0bb377661c91636fb363ddc31 |
| 1355 | 952 | kind-pasteur:2026-03-23:S20ct | [Two staircase transpositions generate a full S3 action and exact orbit census](../tournaments/nemenyi-transfer-1355-s20ct.md) — dca1b375eb78655c12d3a63419871101f243273a |
| 1356 | 953 | kind-pasteur:2026-03-23:S20cu | [Every nonloop metagraph edge already lifts to a single fixed-Hamilton-path chart](../tournaments/nemenyi-transfer-1356-s20cu.md) — a3fba71c373731f34ff0f0a57b65e5bae8fdb6d8 |
| 1357 | 954 | kind-pasteur:2026-03-23:S20cv | [Fixed Hamilton chart mean and apex response follow an exact even-run expansion](../tournaments/nemenyi-transfer-1357-s20cv.md) — d89efcffbf9215ccd4e0cbc46c0ca6f6933156d6 |
| 1358 | 955 | kind-pasteur:2026-03-23:S20cw | [Recursive staircase overlap is a genuine product before quotient, and black interior edges persist forever](../tournaments/nemenyi-transfer-1358-s20cw.md) — 76d90225f863e921de171af95948880ea1e14978 |
| 1359 | 956 | kind-pasteur:2026-03-23:S20cx | [Distance to the self-converse shore is asymptotically one quarter of the arc cube](../tournaments/nemenyi-transfer-1359-s20cx.md) — 602001d4e4b91d8a44853b11d10cd8407cb2d915 |
| 1360 | 957 | kind-pasteur:2026-03-23:S20cy | [One-arc isotropy does not extend to named multi-arc score neutrality](../tournaments/nemenyi-transfer-1360-s20cy.md) — 3f66f38b29eaf40fc1e152cb35097647e0a228da |
| 1361 | 958 | kind-pasteur:2026-03-23:S20cz | [Converse merging preserves score-neutral edges but not their local degree](../tournaments/nemenyi-transfer-1361-s20cz.md) — e3a2b5f555f6dbb7351b1749700421acb0f7073c |
| 1362 | 959 | kind-pasteur:2026-03-23:S20da | [Exponential collisions of intrinsic node profiles by ordered strong blocks](../tournaments/nemenyi-transfer-1362-s20da.md) — e94843a561f651e0f937d02bfe4e0e69a1fee190 |
| 1363 | 960 | kind-pasteur:2026-03-23:S20db | [Exact covariance of Hamilton path count and triangle score deficit](../tournaments/nemenyi-transfer-1363-s20db.md) — bf78fb9c0957005732a32512d10c940f7a085b7d |
| 1364 | 961 | kind-pasteur:2026-03-23:S20dc | [The archived blue chart is a truncated involution with a zero boundary](../tournaments/nemenyi-transfer-1364-s20dc.md) — 4ed745a8d309e5d024ec1aa1770ff68ef5d2ddd2 |
| 1365 | 962 | kind-pasteur:2026-03-23:S20dd | [Correct reflection dimension grows quadratically, not linearly](../tournaments/nemenyi-transfer-1365-s20dd.md) — 97ef07db18b600e1ad36f849753f4ced39f3d05b |
| 1366 | 963 | kind-pasteur:2026-03-23:S20de | [Every self-converse tournament has a genuinely reflection-fixed Hamilton-path chart](../tournaments/nemenyi-transfer-1366-s20de.md) — 51bdab57ae5dbec1cbd21b3edd209702de263109 |
| 1367 | 964 | kind-pasteur:2026-03-23:S20df | [Exact blue fractions factor over paired strong components](../tournaments/nemenyi-transfer-1367-s20df.md) — c707180e442ccbcba00bd1d8fc2545c94051832d |
| 1368 | 965 | kind-pasteur:2026-03-23:S20dg | [Exact flip-dart Burnside law replaces the factorial self-loop correction](../tournaments/nemenyi-transfer-1368-s20dg.md) — 3df97c66834b17693d5e8b154e57e2b7b7f18b3b |
| 1369 | 966 | kind-pasteur:2026-03-23:S20dh | [The proposed hypotenuse factorial law fails at seven sites](../tournaments/nemenyi-transfer-1369-s20dh.md) — 6172fc44a026e73dd2028d2ce65983b6ad4abefd |
| 1370 | 967 | kind-pasteur:2026-03-23:S20di | [Loop and parallel excess split exactly, with asymptotic twin fraction](../tournaments/nemenyi-transfer-1370-s20di.md) — 789b2ae426aaefbfd5695223d6d63ce02d4caba2 |
| 1371 | 968 | kind-pasteur:2026-03-23:S20dj | [Complex-neutral flip darts are exponentially rarer than twin darts](../tournaments/nemenyi-transfer-1371-s20dj.md) — c192abc347073178da5c28fdeb48955367838a7e |
| 1372 | 969 | kind-pasteur:2026-03-23:s20dk | [Signed Walsh motif census explains the missing irreducible sectors](../tournaments/nemenyi-transfer-1372-s20dk.md) — 4bcff47f3312a786416b93b712b5a1525005e5a0 |
| 1373 | 970 | kind-pasteur:2026-03-23:s20dl | [Rédei–Berge principal specialization is real-rooted exactly for transitive tournaments](../tournaments/nemenyi-transfer-1373-s20dl.md) — 360afb4a5024f7db00f7fe26f25a2b134acd4a13 |
| 1374 | 971 | kind-pasteur:2026-03-23:s20dm | [Sharp parallel nonloop orbit surplus: exactly two leading four-site carriers](../tournaments/nemenyi-transfer-1374-s20dm.md) — 063f03dba8d1393e10d6a3e508ea0560a183fdeb |
| 1375 | 972 | kind-pasteur:2026-03-23:s20do | [Odd self-converse fixed-anti-map flip components have exact pair-graph Burnside census](../tournaments/nemenyi-transfer-1375-s20do.md) — 1612ba3203c7e8520af32cb6a0d2343b19875136 |
| 1376 | 973 | kind-pasteur:2026-03-23:s20dr | [Twin flip laws require a signed edge-state action; unsigned changes cannot be neutral](../tournaments/nemenyi-transfer-1376-s20dr.md) — 595e1f6c5ad4293b7b9370b051671cf8116edc65 |
| 1377 | 974 | kind-pasteur:2026-03-23:s20du | [The even-graph shadow has an exact exponentially small deficit](../tournaments/nemenyi-transfer-1377-s20du.md) — b0a3412cf2beec2979ee032667e31127ec146ab0 |
| 1378 | 975 | kind-pasteur:2026-03-23:s20dw | [Exactly 24 two-bit faces select all four tournament types on four sites](../tournaments/nemenyi-transfer-1378-s20dw.md) — 386857bb990390f1e88422714107c2971f368e47 |
| 1379 | 976 | kind-pasteur:2026-03-23:s20ec | [Raw neutral-witness Burnside counts physical arcs, not marked orbit counts](../tournaments/nemenyi-transfer-1379-s20ec.md) — cece78d9301141cd17836b3cba84cd7001d8a99c |
| 1380 | 977 | opus:2026-03-23:S194 | [Second-order asymptotic average degree of the simple tournament metagraph](../tournaments/nemenyi-transfer-1380-s194.md) — 39dd4dd835198652ba7a4fa149fc75270b2571ec |
| 1381 | 978 | opus:2026-03-23:S195 | [Both tournament flip-quotient diameters have sharp quadratic leading order](../tournaments/nemenyi-transfer-1381-s195.md) — 64b7f017f50edca1b627734e5fa7d347df5b36d5 |
| 1382 | 979 | opus:2026-03-23:S196 | [Exact Markov spectral gap of the orbit-lumped tournament flip chain](../tournaments/nemenyi-transfer-1382-s196.md) — 27276061fd7a393cc74c5fa52cef3ab32b118b2e |
| 1383 | 980 | opus:2026-03-23:S197 | [Sealed self-converse cubes and component growth](../tournaments/nemenyi-transfer-1383-s197.md) — 004dec9ae55a4da36b7461e0b81ffa9dfb6c2543 |
| 1384 | 981 | opus:2026-03-23:S198 | [Palindromic score graphs first lose medianity at eight; strong at ten](../tournaments/nemenyi-transfer-1384-s198.md) — 0b5ffec3abf20dcb66ed805d44c07544958ee781 |
| 1385 | 982 | opus:2026-03-23:S199 | [Corrected GS average and second Burnside corrections](../tournaments/nemenyi-transfer-1385-s199.md) — e2925413d91b96fbf1d7ab6fcf8f563e097a2e76 |
| 1386 | 983 | opus:2026-03-23:S200 | [Marked extrema-deletion fiber stalls first nonregular at eight](../tournaments/nemenyi-transfer-1386-s200.md) — df148c7cce7d66f305e324b625741ac98c43d483 |
| 1387 | 984 | opus:2026-03-23:S201 | [Signed quotient walk and linear hyperbolicity obstruction](../a000568/nemenyi-s201-signed-quotient-gap-and-linear-hyperbolicity-obstruction-20261231.md) — 564d81df9748304bc4afa2cd2904972e9f293f4f; quadratic strengthening 5261879637eaced6e1fb9bef4c998ea0f26c8d6e |
| 1388 | 985 | opus:2026-03-23:S202 | [All merged tiling masses one and two](../tournaments/nemenyi-transfer-1388-s202.md) — 88e3a241c619318c3c340f620b5de2df63509870 |
| 1389 | 986 | opus:2026-03-23:S203 | [Sharp leading metagraph triangle asymptotic](../tournaments/nemenyi-transfer-1389-s203.md) — eed0a92f404b6b1ac0ac7489a3e1a7050983c2b1 |
| 1390 | 987 | opus:2026-03-23:S204 | [Sharp quadratic exponent of unmerged tiling self-flips](../tournaments/nemenyi-transfer-1390-s204.md) — eb95efe3a9eecba06cb2e225b019a96e9ed22e5d |
| 1391 | 988 | opus:2026-03-23:S205 | [Exact score transition observer, nonlumpability, H-isometry rigidity](../tournaments/nemenyi-transfer-1391-s205.md) — d7d7e7f728d9bb0084aa4d6e697c3a4ecafec6de |
| 1392 | 989 | opus:2026-03-23:S206 | [Mean full-tiling thickness tends to two](../tournaments/nemenyi-transfer-1392-s206.md) — dbfa1fc591b8fbca585cafcc5c4ac668a3fcb687 |
| 1393 | 990 | opus:2026-03-23:S207 | [Exact two-mark full-tiling parity and quadratic signed SCC repair](../a000568/nemenyi-s207-two-mark-triangle-parity-and-signed-scc-repair-20261231.md) — 08ec16468a1f13e2f7e7f7676a6886948d02b8a8 |
| 1394 | 991 | opus:2026-03-23:S208 | [Exact neutral twin and four-module orbit corrections](../a000568/nemenyi-s208-exact-neutral-twin-four-module-orbit-correction-20261231.md) — 9e027d02c38f1150ecf02b184ff98e3a83dcaf24 |
| 1395 | 992 | opus:2026-03-23:S209 | [Sharp named two-deletion triangle flip observer](../a000568/nemenyi-s209-sharp-two-deletion-triangle-flip-observer-20261231.md) — 0a3da328d3cebe2b4379ecb0671ccfabda3fb10d |
| 1396 | 993 | opus:2026-03-23:S211 | [Exact second-moment edge error and sharp two-twin correction](../a000568/nemenyi-s211-second-moment-edge-error-two-twin-correction-20261231.md) — e3a61d5f87a12af647b828305e0c4fa02dc62083 |
| 1397 | 994 | opus:2026-03-23:S217 | [Independent order-nine metagraph census by minimum-score rooted augmentation](../a000568/nemenyi-s217-minimum-score-canonical-augmentation-order-nine-20261231.md) — 1238dceef11d66aa0d24a564b3798caeb30cd125 |
| 1398 | 995 | opus:2026-03-23:S218 | [Exact order-nine dart, automorphism and converse quotient census](../a000568/nemenyi-s218-order-nine-converse-quotient-dart-census-20261231.md) — 75f5b2cede5cf2cb2ad7d9f159553657d2ccdb49 |
| 1399 | 996 | opus:2026-03-23:S219 | [Exact Kirchhoff counts and weighted involution tree factorization](../a000568/nemenyi-s219-exact-kirchhoff-involution-tree-factorization-20261231.md) — 5d3b07e503501c465b3dc69c00997c3a7cecb20d |
| 1400 | 997 | opus:2026-03-23:S220 | [Long-defect ranking uniqueness and sparse-shell asymptotics](../a000568/nemenyi-s220-transitive-axis-long-defect-shell-asymptotic-20261231.md) — ad219a012656840e03d724d431dc87cef6c70e88 |
| 1401 | 998 | opus:2026-03-23:S221 | [Converse width asymptotic, exact total variation and order-nine SC cubes](../a000568/nemenyi-s221-converse-width-total-variation-order-nine-cascade-20261231.md) — 3f3cbadc3b00ef0b797945a24dd6e28b6717dab3 |
| 1402 | 999 | opus:2026-03-23:S222 | [Class-uniform generic SC full cube and halo; exact spine corrections](../a000568/nemenyi-s222-generic-self-converse-cube-full-halo-20261231.md) — acb0dadf31a47307db7111cda9d09a1692f6b6bd |
| 1403 | 1000 | opus:2026-03-23:S223 | [All-order greedy self-converse axis and positive path-cover transfer](../a000568/nemenyi-s223-all-order-greedy-nested-converse-axis-20261231.md) — cc6d4746f8f9e21dbb17a59960a3f37b1598284a |
| 1404 | 1001 | opus:2026-03-23:S224 | [Linear-radius three-color charts and black subdivision degree law](../a000568/nemenyi-s224-linear-radius-converse-cube-black-subdivision-20261231.md) — 2033c9bc377da397c29252aec675ab0660f8a984 |
| 1405 | 1002 | opus:2026-03-23:S225 | [Linear-deletion deck rigidity and representative dart normalization](../a000568/nemenyi-s225-linear-deletion-deck-rigidity-dart-normalization-20261231.md) — 1d8ba8ea18a6ef92b395feb304783e33c42353c7 |
| 1406 | 1003 | opus:2026-03-23:S226 | [Hamilton-planted moment rarity and tiling-degree correlations](../a000568/nemenyi-s226-hamilton-planted-moments-tiling-correlation-20261231.md) — c0e3887e17e6f4c82704da1406ac354c6ca8de00 |
| 1407 | 1004 | opus:2026-03-23:S227 | [Fixed Hamilton cut asymptotics and sharp H7 color law](../a000568/nemenyi-s227-fixed-hamilton-cut-blue-black-asymptotic-20261231.md) — 768ca01bc3026164ba5ae00111a300dd54b63032 |
| 1408 | 1005 | opus:2026-03-23:S228 | [Actual Hamilton-gradient width and all-order chain-repair bound](../a000568/nemenyi-s228-hamilton-gradient-poset-actual-width-and-chain-repair-20261231.md) — 26ac90d23b37604c0f96a76f3cd1cf524135a5bb; [near-square-root width sharpening](../a000568/nemenyi-s228-hypercontractive-width-square-root-20261231.md) — 929a6cda912d9cf1c63faeddf0b7d8a7a7620228 |
| 1409 | 1006 | opus:2026-03-23:S229 | [Exact axis edit compiler and quadratic perpendicular depth](../a000568/nemenyi-s229-axis-distance-nested-pair-dp-quadratic-depth-20261231.md) — a74952d5f89e4c1a26d6e4e1616ff12de57af6c2 |
| 1410 | 1007 | opus:2026-03-23:S230 | [Uniform exact rare-black spine-cell asymptotic](../a000568/nemenyi-s230-spine-cell-black-asymptotic-poisson-overlap-20261231.md) — 4e034731f79199982dd1a8e9f26173ba970bfed4 |
| 1411 | 1008 | opus:2026-03-23:S231 | [Exact staircase-cell jump formula and superfactorial bulk cancellation](../a000568/nemenyi-s231-staircase-cell-jump-exact-bridge-bulk-cancellation-20261231.md) — 2ec88e1222893fe32b2375c1419a31a479b9176c |
| 1412 | 1009 | opus:2026-03-23:S232 | [Exact marked Mode A/B edge-fiber recurrence](../a000568/nemenyi-s232-marked-mode-ab-edge-fiber-recurrence-20261231.md) — 96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3; [three-mark extension](../a000568/nemenyi-s232-three-mark-cube-transport-exact-edges-20261231.md) — 6c46b89c50f922f89da7a96e9c434f69ce532b8a |
| 1413 | 1010 | opus:2026-03-23:S233 | [Sharp tiling-weighted edge correlation and loop correction](../research/archive-2026-03-23-s233-tiling-edge-correlation.md) — b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e |
| 1414 | 1011 | opus:2026-03-23:S234 | [Critical-arc jump factorization across ordinal cuts](../a000568/nemenyi-s234-critical-arc-ordinal-cut-factorization-20261231.md) — 26ac35ed2bcffc88e57b4c3a742448ca39584592 |
| 1415 | 1012 | opus:2026-03-23:S235 | [Standard three-color radial polynomials and root squares](../a000568/nemenyi-s235-standard-color-shell-polynomials-20261231.md) — 78407483fc54d33660fc089883289ebc82b64532 |
| 1416 | 1013 | opus:2026-03-23:S235b | [Logarithmic-to-squared-logarithmic balanced cut bounds](../a000568/nemenyi-s235b-balanced-cut-kk-l-induced-certificate-20261231.md) — c5b3a5c99366364da35262d10d7b85b06659b6c0 |
| 1417 | 1014 | opus:2026-03-23:S235c | [Sharp symmetric certificate-size barrier](../a000568/nemenyi-s235c-sharp-symmetric-certificate-barrier-20261231.md) — 4d0931218702b2b36ea491a8bb8430c8c1c841cb |
| 1418 | 1015 | opus:2026-03-23:S236 | [Golden-edge parity and asymptotic degree](../a000568/nemenyi-s236-golden-edge-parity-and-degree-20261231.md) — ff35db5d6e6a97cfad6c30bde6a2feefda26d0d0 |
| 1419 | 1016 | opus:2026-03-23:S236b | [Invariant gradient balance and concentrated amber degree](../a000568/nemenyi-s236b-invariant-gradient-and-amber-degree-20261231.md) — be2cfd6ce14f452f916ba69259c595969de0df91 |
| 1420 | 1017 | opus:2026-03-23:S237 | [Exact self-converse mean and signed rib asymmetry](../a000568/nemenyi-s237-self-converse-rib-walsh-mean-20261231.md) — 4ebea5d1c7add5d824d14a5668318ffea8936d11 |
| 1421 | 1018 | opus:2026-03-23:S238 | [Exact conditional mod-four Hamilton flip bias](../a000568/nemenyi-s238-hamilton-mod4-conditional-rank-bias-20261231.md) — 74e3ad333ae6624f9bf4c298aeab9420f0fe6059 |
| 1422 | 1019 | opus:2026-03-23:S239 | [Permanent nonlattice obstruction and repaired census](../a000568/nemenyi-s239-permanent-nonlattice-hamilton-gradient-20261231.md) — 3840f88197e21b9da3d5f8c486b3fc99587e9393 |
| 1423 | 1020 | opus:2026-03-23:S240 | [Square completion and integral quotient clique homology](../a000568/nemenyi-s240-quotient-square-completion-integral-clique-homology-20261231.md) — 8ef02ec4b24a78020ed554a404e11382e2cbb8c0 |
| 1424 | 1021 | opus:2026-03-23:S241 | [Colored twin edge orbits and one-even-cycle physical loop law](../a000568/nemenyi-s241-colored-twin-edge-orbits-and-single-even-physical-loops-20261231.md) — dc7b676088b9fa6bd1c839875c1e5882cecdacb4 |
| 1425 | 1022 | opus:2026-03-23:S241b | [Exact flag homotopy wedges through seven](../a000568/nemenyi-s241b-flag-homotopy-wedge-through-seven-20261231.md) — c0bba63ca6caf3319b45a243117e5b9f019afa1b |
| 1426 | 1023 | opus:2026-03-23:S242 | [Signed Burnside parity and three physical loop carriers](../a000568/nemenyi-s242-signed-burnside-edge-orbits-and-three-loop-carriers-20261231.md) — a9eb50e5ff717663c3304c4e999094dd599bc00c |
| 1427 | 1024 | opus:2026-03-23:S243 | [Two-defect transporter and near-converse degree bound](../a000568/nemenyi-s243-two-defect-burnside-converse-error-asymptotic-20261231.md) — faceae856b3c2b677ce6511b1a2db94d09187c79 |
| 1428 | 1025 | opus:2026-03-23:S243b | [All-distance signed return polynomial and third-defect switch](../a000568/nemenyi-s243b-all-defect-return-polynomial-20261231.md) — 1bc0d05b8dd1b10f1fde92211a9fac289ce39121 |
| 1429 | 1026 | opus:2026-03-23:S244 | [Three-scale labeled self-flip and staircase regions](../a000568/nemenyi-s244-three-scale-labelled-self-flip-and-staircase-regions-20261231.md) — 463602cff32482effe76164fac8ac6f2433118b2 |
| 1430 | 1027 | opus:2026-03-23:S245 | [Exact ordinary loop-orbit expansion through nine](../a000568/nemenyi-s245-loop-orbit-four-carrier-exact-through-nine-20261231.md) — 5825a0e66a8831006c2bf70f6df374c789a12716 |
| 1431 | 1028 | opus:2026-03-23:S246 | [Leading unmarked self-converse Pfaffian correction](../a000568/nemenyi-s246-pfaffian-unmarked-leading-correction.md) — fa1db4c675bfee4657ea915da9ad029b6cb021cd |
| 1432 | 1029 | opus:2026-03-23:S247 | [Literal apex wrap and exact first two Hamilton minima](../a000568/nemenyi-s247-literal-apex-wrap-path-count.md) — 4c40ef6d7d6769be915cc6dc92a89dc187d3715a |
| 1433 | 1030 | opus:2026-03-23:S248 | [Literal modular three-mark tetrahedral action](../a000568/nemenyi-s248-modular-three-mark-tetrahedral-action.md) — ce32980a6175cb411ffdd9f462be001268218fca |
| 1434 | 1031 | opus:2026-03-23:S249 | [Neutral-arc sequence through eleven and ten-cycle carrier](../a000568/nemenyi-s249-neutral-sequence-and-ten-cycle-carrier.md) — 5b3db6306a80043b79047bc00eac9545f2bb3f9b |
| 1435 | 1032 | opus:2026-03-23:S250 | [Exact triangle packing covariance and uniform score projection](../a000568/nemenyi-s250-triangle-packing-covariance-and-score-projection.md) — c240764328db0df92dc985e7c9f926340033091f |
| 1436 | 1033 | opus:2026-03-23:S251 | [Ternary oriented-graph edge cycle index](../a000568/nemenyi-s251-oriented-digraph-ternary-edge-cycle-index.md) — 6fe3f08cfed76b6ef5b3744d7234e12cfc01cd5e |
| 1437 | 1034 | opus:2026-03-23:S252 | [Sharp three-ballot anonymization loss](../a000568/nemenyi-s252-anonymous-consensus-sharp-quadratic-loss.md) — 109f540b4c59a02f1511c4ec39fccd2d47f067af |
| 1438 | 1035 | opus:2026-03-23:S253 | [Exact matching-conditioned class query](../a000568/nemenyi-s253-optimal-next-unlabelled-query-matching.md) — 2d1ed76688df07026cf2410adf468f6252782759 |
| 1439 | 1036 | opus:2026-03-23:S254 | [Literal regular-five icosahedral double cover](../a000568/nemenyi-s254-icosahedral-double-cover-regular-five.md) — 32b61c24145155816dfa2dd6891524222fa8fb8b |
| 1440 | 1037 | opus:2026-03-23:S255 | [SC exterior chart cycle index and component asymptotic](../a000568/nemenyi-s255-sc-exterior-chart-cycle-index-component-asymptotic.md) — 59fd1f5b3bf2121150dd4fa97211ed06847d1df1 |
| 1441 | 1038 | opus:2026-03-23:S256 | [Regular tournament code covering radius and all farthest boards](../a000568/nemenyi-s256-regular-tournament-code-covering-radius.md) — d9f3e16a2ce461ada25e7e61fbba86abfb5aa31a |
| 1442 | 1039 | opus:2026-03-23:S257 | [Divisor-square cycle index and low binary A000568 digits](../a000568/nemenyi-s257-divisor-square-cycle-index-low-binary-digits.md) — 8062615e29149697b9c1a6e769c9a83e816c2615 |
| 1443 | 1040 | opus:2026-03-23:S258 | [Parity-dependent 2-adic twin defect](../a000568/nemenyi-s258-edge-orbit-2adic-twin-defect.md) — 3659c571ba7fa4fcc13c78de81e3975469415be6 |
| 1444 | 1041 | opus:2026-03-23:S259 | [Royle even graph isolates and giant component](../a000568/nemenyi-s259-royle-even-graph-giant-and-isolates.md) — 6ef0f4cb3395e70441a7c9ca5e9bdeb1e1c2e025 |
| 1445 | 1042 | opus:2026-03-23:S260 | [Odd-graph twin boundary asymptotic](../a000568/nemenyi-s260-odd-graph-twin-boundary-asymptotic.md) — 63ad54310b7bfcb4e8c8f3e7f039050c474ed678 |
| 1446 | 1043 | opus:2026-03-23:S261 | [Marked graph sign and tournament dart conservation](../a000568/nemenyi-s261-marked-graph-parity-tournament-dart-conservation.md) — 112cdb30cd4b78e5ea7005b38ae29cc44ee2a818 |
| 1447 | 1044 | opus:2026-03-23:S262 | [Apex overlap first failure and four-site carrier](../a000568/nemenyi-s262-apex-overlap-first-failure-and-four-site-carrier.md) — aa0913e0a3e6dd2809e47c8ca57617c2bfa7e94a |
| 1448 | 1045 | opus:2026-03-23:S262b | [Leading apex-residual overlap asymptotic](../a000568/nemenyi-s262b-apex-overlap-leading-asymptotic.md) — 773d295e8d6063893fc9028f1120ac104b4ba484 |
| 1449 | 1046 | opus:2026-03-23:S263 | [All-order fixed cut/cycle defect and second symmetry term](../a000568/nemenyi-s263-fixed-cut-cycle-defect-and-second-symmetry-term.md) — d73c72c9fbe7b2ccfd2781d03ec52510d1d4554d |
| 1450 | 1047 | opus:2026-03-23:S264 | [Leading twin-subtracted residual and two carriers](../a000568/nemenyi-s264-parallel-edge-residual-leading-two-carriers.md) — 5e203751bdc06ce3e9606ca021558e2d9a27809a |
| 1451 | 1048 | opus:2026-03-23:S265 | [Certified leading digit cycle-index engine](../a000568/nemenyi-s265-certified-leading-digit-cycle-index-engine.md) — c382f7390965e6a83b26fe210a88a06a0080b894 |
| 1452 | 1049 | opus:2026-03-23:S266 | [Faithful signed modular-group residual tournament tower](../a000568/nemenyi-s266-modular-group-signed-residual-tournament-tower.md) — 074473e1dc12786010031dc55fddfa635a66c278 |
| 1453 | 1050 | opus:2026-03-23:S267 | [Physical walk gap and merged simple quadratic upper bound](../a000568/nemenyi-s267-merged-metagraph-quadratic-gap-upper.md) — edf1a6b570fd9613e05d976cf67e5213068b5db9 |
| 1454 | 1051 | opus:2026-03-23:S268 | [Stationary Hamilton OU limit on quadratic clock](../a000568/nemenyi-s268-stationary-hamilton-ou-correct-clock.md) — 0233b806bbf1070c858edb47efaa74818b247e21 |
| 1455 | 1052 | opus:2026-03-23:S269 | [Conditional bridge heat-trace lower bound](../a000568/nemenyi-s269-heat-trace-lower-thermal-clock.md) — 8b36448f5959dc728c36484b4570d9bbc2390ed0 |
| 1456 | 1053 | opus:2026-03-23:S270 | [Connected even-carousel neutral Cayley fibers](../a000568/nemenyi-s270-connected-neutral-fibers-even-carousel.md) — 91f5ae1884f24667cd239065c8e720139a8f72cd |
| 1457 | 1054 | opus:2026-03-23:S271 | [Neutral Cayley girth and genus obstruction](../a000568/nemenyi-s271-neutral-fiber-girth-and-nonpolytopality.md) — 60d37aa05c5ac020a8a85a84c8c21f4ae111834d |
| 1458 | 1055 | opus:2026-03-23:S272 | [Eventual exact two-apex wiring minimum class span](../a000568/nemenyi-s272-boundary-fiber-minimum-class-span.md) — 7cb8ce208b4477c312d124befbdabc2fcb000636 |
| 1459 | 1056 | opus:2026-03-23:S273 | [Two-mark incidence Gram and line-Kneser spectral law](../a000568/nemenyi-s273-wiggly-two-mark-line-kneser-spectrum.md) — 6e57c362279347756a6dee79ebe49e1d77bc4d1b |
| 1460 | 1057 | opus:2026-03-23:S273b | [Strict spine cut correction and sharp tile exposure](../a000568/nemenyi-s273b-spine-tile-cut-correction-sharp-independence.md) — 25ab3b0cad36351fe23370742265bb6486ae3654 |
| 1461 | 1058 | opus:2026-03-23:S274 | [Rare non-twin neutral profile from four-module](../a000568/nemenyi-s274-rare-nontwin-neutral-profile.md) — d356889c689fecad50da684a84559ec58f9f4999 |
| 1462 | 1059 | kind-pasteur:2026-03-24:S20cq | [Packed wavelet collision and exact conditional alphabet](../compression/nemenyi-s20cq-wavelet-clipping-noninjectivity-and-exact-alphabet.md) — d9c23d6602c10dcf55109f94e9419aff2a9276c7 |
| 1463 | 1060 | opus:2026-03-24:S275 | [Hidden complement-direction symmetry of augmented cube](../a000568/nemenyi-s275-unmarked-complement-hidden-generator-symmetry.md) — f430814b20c74cffab6a009a585ffb5401081ad9 |
| 1464 | 1061 | opus:2026-03-24:S276 | [Strict-spine neutral skip asymptotic](../a000568/nemenyi-s276-sharp-spine-neutral-skip-asymptotic.md) — c95ac246b9df0c77386d926bc1d9d1c5359a1338 |
| 1465 | 1062 | opus:2026-03-24:S277 | [Commuting word endpoint operators and support aliases](../a000568/nemenyi-s277-word-endpoint-operators-signed-support-spectrum.md) — 384ab614a5a3587d6c66fcb1d915cd723564dc0c |
| 1466 | 1063 | opus:2026-03-24:S278 | [Exact tiling count and three even-graph carriers](../a000568/nemenyi-s278-three-even-graphs-spine-switching-fibers.md) — 0e06625b60ff8355dfc5077d3e56d887cbef97c3 |
| 1467 | 1064 | opus:2026-03-24:S279 | [Strict-chart hidden memory covariance](../a000568/nemenyi-s279-strict-chart-memory-reversibility-obstruction.md) — 506d1673263815efc105307572054b4044cb907d |
| 1468 | 1065 | opus:2026-03-24:S280 | [Exact base weight gcd binary-popcount law](../a000568/nemenyi-s280-exact-base-weight-gcd-binary-popcount.md) — 71f0f2152f136b8e6a546b024f7012b7d5700815 |
| 1469 | 1066 | opus:2026-03-24:S281 | [Mixed converse lifts, twisted triangle and exact odd gap](../a000568/nemenyi-s281-mixed-converse-lifts-holonomy-and-odd-gap.md) — 5dc00288290d16ec453e1dfe5e540b33982cced3 |
| 1470 | 1067 | opus:2026-03-24:S281b | [Exact converse gauge frustration and spectral floor](../a000568/nemenyi-s281b-signed-sheet-frustration-gauge-minimum.md) — 78e92ffb422e6ed38b01460cbdc669d6cc389146 |
| 1471 | 1068 | opus:2026-03-24:S282 | [Sharp strict-spine alphabet cover and rank](../a000568/nemenyi-s282-sharp-tile-alphabet-cover-and-weight-rank.md) — f6595dca2f8b778869682194026442d0efb2c661 |
| 1472 | 1069 | opus:2026-03-24:S282b | [Second strict-spine neutral-rate hook coefficient](../a000568/nemenyi-s282b-second-neutral-rate-hook-coefficient.md) — c6b017f531893b1e89ec7f496473efa2001a9cb2 |
| 1473 | 1070 | opus:2026-03-24:S283 | [Tiling size bias second-order entropy](../a000568/nemenyi-s283-tiling-size-bias-kl-second-order.md) — 808d5e5a76b22ee9c25f44184a0ecf333d2ae9a4 |
| 1474 | 1071 | opus:2026-03-24:S284 | [Orbital distance cut/cycle covariance](../a000568/nemenyi-s284-double-coset-distance-covariance.md) — 64bd7cc968d0acf08138071cbbed13eeba16e4dd |
| 1475 | 1072 | opus:2026-03-24:S285 | [First odd collapsed edge and signed cycle criterion](../a000568/nemenyi-s285-odd-collapsed-converse-witness-and-cycle-criterion.md) — 412a97392d1161afb95e370d92c02c84fdc8e32a |
| 1476 | 1073 | opus:2026-03-24:S286 | [Literal local Petersen and all-order carousel Kneser quotient](../a000568/nemenyi-s286-carousel-local-kneser-petersen-exact-quotient.md) — 5a9f01c449b0d259faabffe0f57314ac0d42139d |
| 1477 | 1074 | opus:2026-03-24:S287 | [Typical linear-radius cubical neighborhood](../a000568/nemenyi-s287-typical-linear-radius-cubical-neighborhood.md) — 0bf2b6b650b3f067ebc1a0551052f368d07702c0 |
| 1478 | 1075 | opus:2026-03-24:S288 | [Petersen two converse path tournaments](../a000568/nemenyi-s288-petersen-two-converse-tournaments.md) — a06d92cea944398b0382be3c80c879b07622578f |
| 1479 | 1076 | opus:2026-03-24:S289 | [Regular bipartite graph path tournament rigidity](../a000568/nemenyi-s289-bipartite-graph-path-tournaments-rigidity.md) — 267ecf160349ee8e0ad614e8198ab2e403c3f3ef |
| 1480 | 1077 | opus:2026-03-24:S290 | [Sharp nonreversible-loop residual fraction](../a000568/nemenyi-s290-nonreversible-loop-residual-sharp-ratio.md) — b70accd27325953e4fdf9bb2a7faa447352646a4 |
| 1481 | 1078 | opus:2026-03-24:S291 | [Entire-plane meromorphic count correction and exact cycle pole orders](../a000568/nemenyi-s291-tournament-count-generating-meromorphic-poles.md) — 1025593f694766ecca5b72096941d314f9ce9735 |
| 1482 | 1079 | opus:2026-03-24:S292 | [Marked non-twin generating function interlaced pole ladder](../a000568/nemenyi-s292-marked-nontwin-meromorphic-interlaced-poles.md) — 70de269405bf494f7c4bcf3e04a0dcb79c4debb3 |
| 1483 | 1080 | opus:2026-03-24:S293 | [Sharp fixed-shell Hamilton maximum and eventual extreme matching localization](../a000568/nemenyi-s293-fixed-hamming-shell-sharp-exponential-maximum.md) — 47cdfc3f549263191334c2f9108929c0261e1196 |
| 1484 | 1081 | opus:2026-03-24:S294 | [Exact SCC seam criterion for constant strict-spine profiles](../a000568/nemenyi-s294-scc-profile-constancy-exact-seam-criterion.md) — b9c28159f37ec6b6a60a40cf12a70b78aa01c8df |
| 1485 | 1082 | opus:2026-03-24:S295 | [Sharp order of lazy resampled strict-spine mixing via entropy and triangle drift](../a000568/nemenyi-s295-sharp-order-lazy-resampled-strict-spine-mixing.md) — 53a68414cb56a28df2309ea74bc86c0cc2369076 |
| 1486 | 1083 | opus:2026-03-24:S295b | [Two-deletion complement triangle reconstruction of all chords](../a000568/nemenyi-s295b-two-deletion-complement-triangle-reconstruction.md) — eb00ed27cf942ebdf86e69b8d6e790318e42a57c |
| 1487 | 1084 | opus:2026-03-24:S296 | [Overlapping flip-bank distortion via directed linear forests](../a000568/nemenyi-s296-overlapping-flip-linear-forest-ratio.md) — 08ad3979ccd236847c08f6bdc546a6182c9f60a6 |
| 1488 | 1085 | opus:2026-03-24:S297 | [Uniform-center half-distance concentration for waggly filtration](../a000568/nemenyi-s297-uniform-center-waggly-distance-concentration.md) — 0b317381fdfbd05d186968b157f50af50f7e43cc |
| 1489 | 1086 | opus:2026-03-24:S298 | [Exponential chart-fibre parity bridge and two-flip gap](../a000568/nemenyi-s298-waggly-two-resampled-parity-bridge-gap.md) — 39e0fcc31ad46256e57d935130ed875f69390d89 |
| 1490 | 1087 | opus:2026-03-24:S299 | [Exact wiggly shortest-path orbit metric and asymptotic diameter](../a000568/nemenyi-s299-wiggly-shortest-distance-full-orbit-metric.md) — 6a622eba89f80639b6fc5da41df7a2e741bcb3aa |
| 1491 | 1088 | opus:2026-03-24:S300 | [Uniform Hamilton intervention energy from crossing wedge boundary](../a000568/nemenyi-s300-uniform-flip-bank-wedge-boundary-energy.md) — ad50590c96c82b71b5865ed1c6cf1ec0e858dd18 |
| 1492 | 1089 | opus:2026-03-24:S301 | [Common Hamilton spine for optimal matching disagreements](../a000568/nemenyi-s301-common-spine-optimal-matching-disagreement.md) — 3a8d508453274de47733dd740ba094f17faefe1c |
| 1493 | 1090 | opus:2026-03-24:S302 | [Five-class negative-type obstruction and all-order kernel failure](../a000568/nemenyi-s302-quotient-metric-gaussian-kernel-obstruction.md) — 7fa65d90e5a90b4d7d66e41da851c6d0b024cb9f |
| 1494 | 1091 | opus:2026-03-24:S303 | [Order-eight distance parity imbalance and eventual nonpalindromicity](../a000568/nemenyi-s303-distance-profile-imbalance-and-nonpalindromicity.md) — 05859c159ea273f1e6e45da975d9de0530bc2392 |
| 1495 | 1092 | opus:2026-03-24:S304 | [Quadratic metric dimension despite rank-one distance matrix](../a000568/nemenyi-s304-metric-dimension-packing-and-rank-one-trap.md) — 21a5871882b2359d884233a534d2269c2c8c4280 |
| 1496 | 1093 | opus:2026-03-24:S305 | [Linear minimum-distance code bound for doubly regular tournaments](../a000568/nemenyi-s305-doubly-regular-tournament-code-distance.md) — f78b7bea9ccf6aaee3e5a9e757bd6a99996e4b03 |
| 1497 | 1094 | opus:2026-03-24:S306 | [Paley binary rank dichotomy and Type II QR extension](../a000568/nemenyi-s306-paley-binary-rank-dual-code-dichotomy.md) — 61783d1cab8353f90fbed665a04757bc1ddadaa0 |
| 1498 | 1095 | opus:2026-03-24:S307 | [All fixed Hamilton Walsh shells converge jointly to Hermite polynomials](../a000568/nemenyi-s307-all-fixed-walsh-shells-Hermite-hierarchy.md) — 7fdce998a4d3c5008cdd83c731f6cf3c711eef9e |
| 1499 | 1096 | opus:2026-03-24:S307b | [Exponential uniform-class moment transfer and H–triangle correlation asymptotic](../a000568/nemenyi-s307b-unweighted-class-H-triangle-correlation-asymptotic.md) — e0c684081c026f36cf9e9a28175fa4ba05c499f4 |
| 1500 | 1097 | opus:2026-03-24:S308 | [Self-converse sheet size and exact six-cycle correction](../a000568/nemenyi-s308-self-converse-sheet-asymptotic-six-cycle-correction.md) — 41e4d10552aac342758a7837d7273612539b3137 |
| 1501 | 1098 | opus:2026-03-24:S309 | [Full chart-weight histogram, score and H fingerprint collision](../a000568/nemenyi-s309-full-chart-weight-score-fingerprint-collision.md) — 841617ea1634cae88444112e4c83687422babe30 |
| 1502 | 1099 | opus:2026-03-24:S310 | [Sharp strict-spine bandlimit and exact scalar interpolation dimension](../a000568/nemenyi-s310-sharp-pinned-bandlimit-and-exact-interpolation.md) — 9ac266462cf0719cd03b08e1ab60f6c5e47258bd |
| 1503 | 1100 | opus:2026-03-24:S311 | [Odd-cycle contraction proof of exact Walsh coefficients](../a000568/nemenyi-s311-odd-cycle-contraction-Walsh-coefficient-proof.md) — 880e2c94891921814e25b65ac01420f007d26f3b |
| 1504 | 1101 | opus:2026-03-24:S312 | [Exact triangle Rayleigh quotient](../a000568/nemenyi-s312-exact-triangle-Rayleigh-resampled-chart-gap.md) — 6437c84d840444d7014a1407aa720159776c2719; [order-six exact chromatic number](../a000568/nemenyi-s312-exact-order-six-chromatic-number.md) — 7f5de3a1e6bd782112fda039f82b805b6489e370 |
| 1505 | 1102 | opus:2026-03-24:S313 | [Exact order-seven chromatic number in both quotients](../tournaments/nemenyi-s313-order-seven-exact-metagraph-chromatic.md) — 742dbf9a60d4adee54fd59400d0ce1be1ed1d0df |
| 1506 | 1103 | opus:2026-03-24:S314 | [All-order exchangeable residual entropy and vanishing class information](../a000568/nemenyi-s314-root-residual-entropy-exchangeable-class-law.md) — 929ff9d1a1f80fd8fabf48ac9e44ddf2efba7e1a |
| 1507 | 1104 | opus:2026-03-24:S315 | [Actual browser entropy estimator and universal type-register obstruction](../tournament-compression/nemenyi-s315-empirical-type-register-code-length-obstruction.md) — d6deade0ea72db1d10534c045677969dda1b5ed1 |
| 1508 | 1105 | opus:2026-03-24:S316 | [Exact Hoffman counterexamples and joint Delsarte Gram](../a000568/nemenyi-s316-hoffman-counterexamples-joint-delsarte-gram.md) — 5059cd382144aeb39e3b846d6a4629b0b4f4c9d7 |
| 1509 | 1106 | opus:2026-03-24:S317 | [Graded orientation character and unique top-edge even graph](../a000568/nemenyi-s317-graded-dark-graph-orientation-character.md) — 8c02b544b9c4b5977c88dff06caea13a7dac58cf |
| 1510 | 1107 | opus:2026-03-24:S318 | [Dark-count two-term asymptotic and typical adjacent-twin graph](../a000568/nemenyi-s318-dark-graph-count-two-term-and-twin-typicality.md) — b5c0af1bae2bec0d11486f912537b796c7348549 |
| 1511 | 1108 | opus:2026-03-24:S319 | [Marked path bijection and sharp Eulerian chart coverage](../a000568/nemenyi-s319-parity-alternating-hamilton-chart-coverage.md) — f81b2854aa9c9faeba818d31e66b99c019caa3c3 |
| 1512 | 1109 | opus:2026-03-24:S320 | [Optimal closest-Eulerian path parity defect and canonical obstruction](../a000568/nemenyi-s320-closest-eulerian-path-defect-asymptotics.md) — d016ac2ae8c0aaef7d9e874dc67d15c596844e9b |

| 1513 | 1110 | opus:2026-03-24:S321 | [Four Eulerian chart targets and doubled odd-order coverage](../a000568/nemenyi-s321-four-Eulerian-charts-parity-targets-asymptotic.md) — fe5720f265e4b80621e2866648df2cd8f4f9464a |

| 1514 | 1111 | opus:2026-03-24:S322 | [Physical root peeling and exponential isolated hexagon trees](../tournaments/nemenyi-s322-physical-root-peeling-disconnected-hexagon.md) — ad6c394e037adc85dd298cca20e6ed388d868360 |

| 1515 | 1112 | opus:2026-03-24:S323 | [Catalan endpoint-marked minimal score transition register](../a000568/nemenyi-s323-catalan-endpoint-score-transfer.md) — 8b1d555d9897f1326e439bf250e411ff4ba3adba |

| 1516 | 1113 | opus:2026-03-24:S324 | [Sharp regular score-sort failure and exact simultaneous arc gradient](../tournaments/nemenyi-s324-score-sort-fas-sharp-regular-instability-all-arc-gradient.md) — e7082300c083732f42b01e1fe7db17325ece70f6 |

| 1517 | 1114 | opus:2026-03-24:S325 | [Shifted coherent square and canonical invertible seam section](../a000568/nemenyi-s325-shifted-square-alternating-seam-canonical-invertible-completion.md) — 8277e58aeea74f7865e08a8c699c18e6adc716a9 |

| 1518 | 1115 | opus:2026-03-24:S326 | [Recursive rank-weight leakage constant and exact side entropy](../tournament-compression/nemenyi-s326-recursive-rank-weight-entropy-constant.md) — 97814c84446c64d52727887befa9f71c641de936 |

| 1519 | 1116 | opus:2026-03-24:S327 | [Prime carry entropy register, arithmetic rank and transcendence](../tournament-compression/nemenyi-s327-prime-carry-entropy-transcendence-rank.md) — 37dfbeaf116efe301607dc925d63066f9f992560 |

| 1520 | 1117 | opus:2026-03-24:S328 | [Exact triangular code regret and sparse delta sphere](../tournament-compression/nemenyi-s328-triangular-minimax-regret-sparse-delta-sphere.md) — 264c6a2491a3411e7270156560687bece654c608 |

| 1521 | 1118 | opus:2026-03-24:S329 | [Ferrers margin fiber connectivity and exponential Hamilton ambiguity](../a000568/nemenyi-s329-ferrers-margin-fibers-exponential-hamilton-ambiguity.md) — de7de5d0c957b544d52fb3c123de26609b7b8c34 |

| 1522 | 1119 | opus:2026-03-24:S330 | [Actual adaptive predictor collision and causal repair](../tournament-compression/nemenyi-s330-adaptive-predictor-actual-collision-causal-repair.md) — c27a3ff00f9388512edebd2e46d91fef3484c05d |

| 1523 | 1120 | opus:2026-03-24:S331 | [Exact straight-edge residual and general causal graph-shell boundary](../tournament-compression/nemenyi-s331-ring-code-shell-edge-exact-boundary-law.md) — 72d4fedcc72663645bb0df4a4ddc608979aee4ca |

| 1524 | 1121 | opus:2026-03-24:S332 | [Gray Pascal ramp variation and exact score-wire boundary](../tournament-compression/nemenyi-s332-gray-pascal-ramp-variation-wire-boundary.md) — f382e2e2e991419c0f81156b1b804b3d43da81a5 |

| 1525 | 1122 | opus:2026-03-24:S333 | [Meta-compressor oracle envelope regret and actual source audit](../tournament-compression/nemenyi-s333-meta-compressor-oracle-envelope-regret.md) — b4c315b10d09ceaf27e4136f29a752f814d8a533 |

| 1526 | 1123 | opus:2026-03-24:S334 | [Circular two-stride Smith tariff and TD01 audit](../tournament-compression/nemenyi-s334-circular-two-stride-smith-tariff.md) — 62085ad4b5d6fd5b44cbc383cccbec11707ba856 |

| 1527 | 1124 | opus:2026-03-24:S335 | [Hilbert signed directions and exact minimax variation](../tournament-compression/nemenyi-s335-hilbert-direction-minimax-variation.md) — b0f51894a6773fd9cf44d7ea357995fc7808ac88 |

| 1528 | 1125 | opus:2026-03-24:S336 | [Clipped gradient and exact modular wrap tariff](../tournament-compression/nemenyi-s336-clipped-gradient-wrap-tariff.md) — f32b43d4fd0fb498d2049b269fd775b59456da8a |

| 1529 | 1126 | opus:2026-03-24:S337 | [Actual temporal residual blend collision and finite alpha register](../tournament-compression/nemenyi-s337-actual-temporal-blend-exponential-collision.md) — 8135d3db2bdba1e00c7f383536b9c6b0d7aaab6c |
