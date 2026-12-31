# Sharp 7/4 inverse-strip branching threshold: width 10 is deterministic, width 11 is not

Read the actual [Plasma L3920 affine shared-reference conductor proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3920_deferred_reference_conductor/_proof.md). Its unshifted inverse branches are E:y↦2y and O:y↦(2y−1)/3, requiring positive integer states; its shared-reference restriction is a separate conductor condition. We keep the actual numerical state rather than replace it by a free symbolic branch.

For a word of h inverse letters with q O's let D_t=7q_t−4t, where D_0=0. O increments debt by 3, E by −4. In particular D_t≡3t mod7. A two-sided prefix cap B in both chronological directions means D_t≤B and D_t≥D_h−B. For D_h=0 this is exactly the band [−B,B]. More generally translate an arbitrary integer strip to 0≤x≤w (width w). Its valid debt paths have steps +3 and −4; the physical inverse states must stay positive integers as well.

## Theorem: exact first branching

For every integer strip of width w≤10, fixed start state y>0, fixed initial debt, length h and final debt, there is **at most one actual positive integral inverse word** that stays in the strip. For any initial y and debt, it has at most one infinite strip-admissible inverse ray, even though the symbolic strip may support exponentially many branch words. Width 11 is sharp for fixed final debt: there are two seven-step words starting at y=26 and ending at 36 and 38 in the same strip [−2,9], both returning to debt zero. Consequently the same result for the symmetric cap B at zero final debt is sharp at B=6 (B≤5 deterministic).

**Proof by literal reconvergence.** A symbolic fork at debt x can occur only when 4≤x≤w−3. For w≤6 no fork. For 7≤w≤9 the two first steps go to x+3 and x−4. They are forced on the next step to go E and O respectively (the high branch cannot go O, the low branch cannot go E). Both arrive at x−1 after two steps, i.e. the words OE and EO. But OE is integral only for y≡2 mod3, EO only for y≡1 mod3. Thus at most one complete fork is legal at a fixed actual y. At width10 the same proof works at x=5,6,7. At the sole extra case x=4 the three possible three-step routes are OOE, OEO, EOO, all arrive at x=6. Their exact terminal affine forms have denominator 9 and force respectively y≡8,2,4 mod9. These three residue classes are disjoint. For a length cutoff ending before the fork's reconvergence, different partial routes have different debt endpoints, except OE and EO reaching x=3 after two steps in the width10 case; these again are disjoint mod3. Thus a pair of words from one actual source and initial debt with the same final debt and length cannot split: take the first differing step, and either its whole forced packet is completed (only one is legal) or the partial paths have distinct debt endpoints. This proves all horizons, including no two infinite strip rays.

Sharp width11 witness:
* OOOEOEE: 26→17→11→7→14→9→18→36, debts 0,3,6,9,5,8,4,0.
* OOEEOOE: 26→17→11→22→44→29→19→38, debts 0,3,6,2,−2,1,4,0.
Both remain in [−2,9]. At the centered symmetric cap6:
* OOEOEOE: 44→29→19→38→25→50→33→66, debts 0,3,6,2,5,1,4,0.
* OOEEEOO: 44→29→19→38→76→152→101→67, debts 0,3,6,2,−2,−6,−3,0.
Both remain in [−6,6]. These are witnesses with actual positive integer intermediates, not merely residue compatibility.

## Seven-phase symbolic versus physical density law

Every symbolic path visits the seven residues cyclically. A full seven-step returning-debt word has four O and three E, so its literal affine map is (128y−C)/81. For widths w=6,7,8,9,10 a strip has at least one phase occupied by just one state; choose that as root debt. At width6 the cycle is unique. At w=7,8,9 each of w−6 fork states is the sole representative of its residue, so all returning words visit each once, with two independent symbolic packet choices apiece. At width10 choose state 6: the packets 6→5, 5→4 (both length2, two alternatives) and 4→6 (length3, three alternatives) form a seven-cycle. Therefore the number λ of symbolic seven-step returns at such a root is **1,2,4,8,12** respectively. One may choose representative states 3,3,4,4,5 in these five strips (for width10 any of 4,5,6). Every seven-step path from a singleton phase returns to that same state. For k blocks the count is therefore λ^k. At non-singleton phases, seven-step transition matrices of paths on the one- or two-state phase factor through a singleton phase and have rank one with nonzero eigenvalue λ; the return count at a fixed state a is c_a λ^(k−1), where c_a is its seven-step diagonal count (obtained by the tiny packet table, not necessary for the dimension below).

For an h-letter word with q O's, the endpoint form is (2^h y−C)/3^q. Terminal integrality is equivalent to the one congruence 2^h y≡C mod3^q, and implies every intermediate integer is integral: at the last O reverse it by the forward shortcut on its odd integer predecessor; equivalently odd-prefix divisibility is forced by the nonzero factor of 2 modulo each smaller 3-power in the numerator. For all sufficiently large positive y this is enough for positivity. In fact y≥12 works uniformly for any bank of these seven-return blocks: O^4(y)=(2/3)^4(y+1)−1>0 even at y=12. Among four O/three E words the lowest endpoint occurs with all O's before the E's (swapping EO to OE decreases value), giving (128y−520)/81>y for y≥12. Thus the integer root grows blockwise if legal, and no block loses positivity.

By the unique-word theorem, distinct seven-return words have distinct residue classes mod81; otherwise every sufficiently large integer in that class would give two actual words. A legal residue cylinder is mapped bijectively onto Z_3 by the affine 128/81 map: on y=r+81z it is 128z+b, a 3-adic unit-affine bijection. Therefore every block places λ disjoint depth-four children into each preceding cylinder, with no hidden overlap from different physical words. For k blocks this gives EXACTLY λ^k residue classes modulo 81^k, natural density (λ/81)^k of positive integer roots (finite low exceptions ignored), and for infinite formal addresses Hausdorff dimension log(λ)/log81, with positive finite critical Hausdorff measure by the uniform cylinder mass/Frostman estimate at intermediate trit depths. Dimensions: 0, .1577324384, .3154648768, .4731973152, .5654648768. This is a 3-adic **address** dimension for one bounded-debt symbolic strip, not a physical forward escape exponent or a claim that some integer lives on every required level.

In particular at the symmetric zero-terminal-debt caps B=3,4,5 the block counts are 1,4,12. At B=2 no full seven-step return can exist (the strip has only five sites whereas the clock visits seven residues). This distinguishes the heptagonal phase symmetry, the free symbolic branching and actual arithmetic availability at every level. It is a no-go for trying to identify a narrow debt strip with a freely branching infinite ternary tree over a fixed positive integer.

## Literal finite replay, independent of the all-depth proof

Representative centered seven-step counts at w=6,...,12: 1,2,4,8,12,16,21 words; distinct mod81 root classes: 1,2,4,8,12,15,17. Exhaustive balanced 7- and 14-letter word banks at every w=6,...,19 and every initial debt detect the first two-word collision at 11. The proof above establishes sharpness for arbitrary horizons, not just this bank.

```js
function bank(w,start,h){let out=[];function f(x,t,q,C,word){if(t===h){if(x===start)out.push({word,q,C});return}if(x+3<=w)f(x+3,t+1,q+1,2n*C+3n**BigInt(q),word+"O");if(x-4>=0)f(x-4,t+1,q,2n*C,word+"E")}f(start,0,0,0n,"");return out}
function scan(w,h){let max=0,hit=null,words=0;for(let a=0;a<=w;a++){let b=bank(w,a,h),res=new Map,mod=3n**BigInt(4*h/7);let inv=1n;for(let i=0;i<h;i++)inv=inv*((mod+1n)/2n)%mod;words+=b.length;for(let p of b){let s=String(p.C*inv%mod),g=res.get(s)||[];g.push(p.word);res.set(s,g);if(g.length>max){max=g.length;hit={a,s,words:g.slice()}}}}return{w,h,max,hit,words}}
let out=[];for(let w=6;w<=19;w++){out.push(scan(w,7));out.push(scan(w,14))}console.log(out)
```

## Connections and scope

- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): the maximal prefix and exact terminal debt must both survive.
- [Two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d): two-sided strip constraints yield the packet reconvergence instead of arbitrary branching.
- [Physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60): the small 7-phase clock has a separate ternary conductor.
- [Marked synchronized 6,7,8 clocks](https://github.com/eliottcassidy2000/each-problem/commit/3d4a61cce150b66a80eb23b98128e7e11fa9cd2b): differing terminal debts are NOT ruled out by the fixed endpoint uniqueness theorem.
- [First-band certified address dimension](https://github.com/eliottcassidy2000/each-problem/commit/ff32b4ab7a7d1ee5f3b68c2466bee6417e406cf6) treats a different, much larger address set. This fixed-strip exact dimension cannot be identified with it or the physical height exponent.

No claim of Collatz convergence or δ₁=1. This proves the first physical branching threshold for bounded two-sided debt at a specified final mark.