# S23: exact double-fiber law for the truncated YCoCg-R lift

[Source S23](https://github.com/eliottcassidy2000/math/commit/a7db9ee87d8442db5c3f3b08c2981c4597cc6071) advertises two exact transforms, stores three bytes and has an actual YCoCg-R roundtrip failure on one benchmark crop. The ordinary full-width integer lifting is reversible; truncating the two signed differences to bytes before inversion is not. Assume arithmetic right shift on signed values, i.e. floor division as on the source's intended compiler.

## Exact fiber theorem for every even q=2m
For RGB in [0,q-1]^3 put co=r-b, t=b+floor(co/2), cg=g-t, y=t+floor(cg/2). Emit (y,co mod q,cg mod q). Since t=floor((r+b)/2), y=floor((t+g)/2), both are in the original interval. On this actual wire, every fiber has size 0,1,2 only. Exactly 3q³/8 output tuples are empty, q³/4 have one preimage and 3q³/8 have two.

Proof: at the same output y, differences co and cg of two preimages differ by either 0 or ±q. The literal inverse is t=y-floor(cg/2), b=t-floor(co/2), r=b+co, g=t+cg. Changing both co and cg by nonzero multiples ±q shifts either r or b by ±q, impossible. Changing only co by ±q shifts r,b in opposite directions by ±m, with g unchanged; this yields a valid alternate preimage iff r and b occupy opposite halves [0,m-1] and [m,q-1]. Changing only cg by ±q shifts r,b by the same ±m and g oppositely by ∓m; this yields a valid alternate iff r,b occupy the same half and g the opposite one. In either case only one shift sign works, the two conditions are disjoint and invariant under the corresponding involution. Therefore no fiber can have size three or more.

For uniform physical inputs, the first condition has mass 1/2, the second mass 1/4. Exactly 3/4 of inputs belong to doubled fibers, so divide that count by two for the output count; the remaining q³/4 outputs are singletons and the unused output count follows by subtraction. This is an exact count, not an asymptotic random-color approximation.

At q=256, empty/double counts are each 6291456, singleton count 4194304. Direct exhaustive enumeration of all 16777216 input triples agrees, as do q=2,4,6,8,10,12,14,16,20,32,64. For example (128,0,0) and (0,0,128) both produce (32,128,192); the source's signed-canonical inverse returns the latter. Any deterministic downstream filtering and compression of those same three transformed planes retains the ambiguity.

## Exact economical repair
In every doubled fiber the upper-half bit of **r** switches between the two preimages. Hence it is one common discriminator, regardless of which chroma shift is ambiguous. The decoder can enumerate the at most four lifted signed-difference choices, retain only valid RGB triples, and read one extra bit only if two remain. This is optimal per-pixel with a known wire output; under uniform input the conditional entropy is 3/4 bit per pixel. A fixed 1-bit register per pixel also suffices for all inputs. The full-width signed Co,Cg differences of the original lifting are another legitimate repair.

Alternatively keep the same 3-byte budget by changing the transform itself to a lifting over Z/q:
- compute co=canonical_signed(r-b mod q);
- t=(b+floor(co/2)) mod q;
- cg=canonical_signed(g-t mod q);
- y=(t+floor(cg/2)) mod q.
The inverse in Z/q uses exactly these canonical co,cg and reverses each addition. Thus it is a permutation, never requiring a hidden carry mark. It is not the full-width YCoCg-R projection, so compression scores must be remeasured. This fixes the structural obstruction without a claim that fixing it preserves the archived byte sizes.

Atlas [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) emphasizes coherent representative choice before a nonlinear operation. [Nemenyi's exact signed twin law](https://github.com/eliottcassidy2000/each-problem/commit/595e1f6c5ad4293b7b9370b051671cf8116edc65) likewise needs a signed edge-state involution, not an unsigned substitute. Here the two half-shift involutions are physically disjoint, not globally independent.

Three archive lenses: [S232 two staircase reductions](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838) distinguish two separate fiber operations; [S18g plus-one identities](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88) suggest checking whether one additional bit is an actual universal discriminator rather than a numeral coincidence; [S537 tie-break correction](https://github.com/eliottcassidy2000/math/commit/67fc0e0e2a48d8cc615932b3094daf7eea878a78) is the reminder that an apparent classification changes with unmarked tie decisions. No claim about those archive conjectures follows.

Scope: exact all-even-alphabet theorem on the archived transform; the given repair is a mathematical alternative and has not been benchmarked on the original photo.