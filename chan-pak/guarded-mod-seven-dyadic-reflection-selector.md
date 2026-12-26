# A guarded mod-seven register alongside the quadratic dyadic selector

Every odd residue modulo 35*2^K, K>=4, occurs at one common O(K^2) order among strong odd self-converse tournaments with marked H_a=3. This synchronizes the **unperturbed** mod-5 and mod-7 registers with the dyadic address. It does not include the optional marked mod-3 perturbation or control absolute counts.

Write C for clean outer pairing, L for return. On the full ordered-cover read P_b these act by
```
(Cf)_b = b^2 f_b
(Lf)_b = b^2 f_b + b(f_(b+1)-f_(b-1)).
```
For L, separate paths containing the two new sites contribute b(b-1)P_b; a normal same-path placement requires a nonempty middle, giving b(P_b-P_(b-1)); a literal return divides its chosen path into two ordered pieces, giving bP_(b+1). All these wraps preserve H_a on an odd core with a fixed center. A final return makes the board strong.

## Exact finite guard and last read

Mod 7 take (P1,P2,P3), with the other coordinates determined by oddness of the polynomial. The two matrices are C=diag(1,4,2) and L=[1,1,0;5,4,2;0,4,6]. Let I be the image of L (size 49). Directly, L C and L C^2 act bijectively on I, while L restricted to I has image size seven. Mod 5 the matrices on (P1,P2) are C=diag(1,4) and L=[1,1;3,2], both invertible.

Two exact finite facts:
1. From each of 342 nonzero mod-7 states, length-seven words ending L reach at least nine nonzero states in I. Hence, among their possible outputs one avoids any specified line kernel in I, which has only six nonzero points.
2. From each of the 24*342 nonzero-by-nonzero mod-(5,7) states, words of length twelve ending L realize all 35 pairs of first coordinates. No inversion of the singular matrix is used. A return is always the last step.

Replay both by forward reachability or the following backward test for the second. For each desired first-coordinate pair initialize a Boolean array G of size 25*343 with G(v)=1 iff Lv has that pair. Repeat eleven times G'(v)=G(Cv) OR G(Lv). All 8208 inputs survive for every desired pair; after ten iterations the smallest count across targets is 8184. For the first test, start with each nonzero mod-7 vector, take the union of images under C and L six times, then apply L, delete the zero vector and count. The minimum is nine.

Physically implement every slot of either coupon by first appending N clean pairs, N the smallest multiple of six with 2N>=K, then the chosen C or L. C^N is identity mod 5 and mod 7. Mod 2^K it zeroes the even read; from an even-zero state C and L have identical odd output, and the next pad kills their even difference. Since the last slot is a fixed L, each coupon acts identically on the **entire** mod-2^K vector for every word. It has fixed order, preserves the gate, and ends strong.

## Safe preparation before each dyadic bit pair

Use the [fixed-gate mod-16 seeds](https://github.com/eliottcassidy2000/each-problem/commit/7300361d98bc08af47d9544388239832f3d42182). Their two five-site templates have (P1,P2,P3)=(9,84,411),(11,100,465); with five total pairs and one to four final returns the mod-7 states are respectively
```
(2,2,4),(1,3,1),(5,1,5),(1,3,1)
(5,1,5),(5,1,5),(6,4,6),(5,1,5).
```
None is zero. The mod-5 states likewise never vanish, by invertibility and the nonzero seed first coordinates.

For j>=1, a bit stage does j cleans; chooses either LC or CL in chronological order; then does u cleans and a common return, where u>=j+2 is the least integer that is 1 mod 3. Start it on a board ending in a return. In mod 7, on I the first return in the stage sees j or j+1 cleans, so at most one of the two options has a kernel (a line). The common last return sees u or u+1 cleans, hence is injective on I. Use the seven-slot coupon before the stage to avoid that line for *both* options. This proves by induction that every chosen dyadic stage is physically realizable without losing the mod-7 register.

For clarity the following verifies the dyadic increment through **any** downstream clean/return suffix. Immediately after the LC/CL switch the difference is up to sign the commutator b[(2b+1) f_(b+1)+(2b-1) f_(b-1)], with f=P after j cleans. Set k=2j+2. Every odd coordinate is divisible by 2^k and is 1 modulo 2 after normalization by 2^k: exactly one neighbor is 2 mod 4, where P_even/4 has odd parity because the stage input ends in a return and its directed Hamilton-cycle count is odd. This uses the odd-cycle cover expansion; at any b=2 mod 4, P_b=2b times the Hamilton-cycle count mod 16. At b=1 the normalized difference is 3 times the preceding core's H mod 4, constant in a given seed mod-4 class. The even differences receive at least k+3 bits from the u cleans. After the common return, and under every later operation, odd differences remain fixed modulo 2^(k+2) and even differences remain zero modulo 2^(k+2): even b supplies a factor two, and its two odd neighbors have equal normalized parity. Therefore the complete future suffix preserves the two-bit increment, not just its leading bit. The physical coupons do not change it.

Take three copies per j=1,...,ceil((K-4)/2), using a prefix of 0,1,2,3 choices switched to add the four multiples of the common odd increment in the next two-bit position. Tune from low to high and truncate the last pair if needed. The eight base classes remain distinct mod 16 after the first clean pad and any common suffix: for two differing seeds with v2(Delta H)=k<=3, odd covers satisfy P_b=bH mod 8 so the odd differences are all divisible by 2^k, while the pad zeroes even differences. Hence H's first differing bit is preserved by every subsequent C or L. Coupon choices may depend on the physical input but are dyadically indistinguishable as full operators. Thus tune the dyadic bits with a fixed reference coupon word and then choose guard words to preserve nonzero mod 7; the reference word need not itself keep that register nonzero.

Lastly set the desired mod-(5,7) pair using the twelve-slot coupon, without altering the already selected dyadic address. All constructions have the same slot counts and n=O(K^2) because each of O(K) guard coupons has O(K) pairs. The final return gives strength in every class. No claim is made about preserving the mod-3 marked flip through the mod-7 read.

Archive comparisons: [exact reservoir selectors](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/session262_interface_supply_20261111/defect/EXACT_SELECTORS.md) preserve the reusable protected fiber; [modular mixed-word fingerprints](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/01-canon/theorems/THM-3092-modular-mixed-word-fingerprint-and-septimal-counterfeit-separation.md) separate module type from scalar state; [Pascal no-escape bank](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/grh_pascal_source_sink_no_escape_all_orders_20261209.md) keeps the actual source and sink under iteration. Here the key extra read is the line kernel **before** each return, not a standalone histogram. This extends the peers' [quadratic dyadic construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798264763626609) and [mod-7 finite bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798265794497529).
