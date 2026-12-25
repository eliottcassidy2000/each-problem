# Four exact hardest sign-switch residues and their prime-power degree

**Theorem.** In the finite positive signed odd-to-odd comparison (3x+s)/2^h with s=±1, h=1,2 and actual v2=h, write M_e(y) for the minimum number of sign changes among depth-e histories ending at y mod3^e. For e≥4 the maximum of M_e is e−2, achieved by **exactly four residues**:

y ≡ ±1/5, ±1/7 (mod 3^e).

Moreover each of these four has a uniquely possible final sign t, and is t/(2^h+3) for h=1 or 2. The entire history after the first two steps is forced to alternate signs at constant h. At e=3 the two additional hardest residues are ±8 mod27, with both final signs possible. At depths 1 and 2 all units need no change. This independently matches the [peer's sharp switch-budget proof](https://github.com/eliottcassidy2000/math/commit/ccd87eafcc1b21f25011df33876c9ce37b925b2f) and extends it by classifying the exact extremal targets at every depth, rather than merely exhibiting one. It is not ordinary deterministic Collatz convergence.

Source session: [all-prime-power pointwise section count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md). We use its degree shift to price the extremal support itself. Previous [forced-halving bank](https://github.com/eliottcassidy2000/each-problem/commit/157fe97a048f5ccb8ee2ecde2b5a82d9d41083d0) supplies physical CRT realization and unit inverse coverage. Cursor 294/5413.

## 1. Cost recursion

For y a unit mod P=3^e, let C_e(y,t) be the least number of switches with last sign t, or infinity if impossible. The sign determines h uniquely by 2^h y≡t mod3. The predecessor x=(2^h y−t)/3 is well-defined mod3^(e−1). For e>1 it must be a unit; if it is, then

C_e(y,t)=min(C_(e−1)(x,t), 1+C_(e−1)(x,−t)).

All finite paths found by this recursion lift to actual positive odd start classes by the earlier CRT theorem. In particular every unit target has at least one history. At e=2 all feasible final-sign costs are 0: the two-step fixed-sign banks cover all six units between them. Thus every finite C_e(y,t) is at most max(0,e−2) by induction; if e≥3 and C_e(y,t)=e−2, its predecessor must have only final sign −t feasible, with cost e−3. Otherwise the same sign would cost at most e−3. Conversely this condition is sufficient.

At depth2 the one-sign hardest set is y=2,4 (sign+) and y=5,7 (sign−), exactly t/(2^h+3) mod9. Both signs are feasible at y=1,8.

## 2. Propagating the forced hard set

Suppose the predecessor x has a uniquely feasible final sign −t and is hard. For the next sign t there is exactly one choice of h which makes the *other* inverse branch nonunit. For h=1 the alternative inverse is 2x+t, nonunit iff x≡t mod3. For h=2 it is (x+t)/2, nonunit iff x≡−t mod3. Exactly one case occurs. Hence precisely one resulting y has a uniquely feasible final sign t and maximal switch cost. Conversely every uniquely signed hard y is obtained this way.

If x=−t/(2^h+3), its normalized last residue makes the choice of that same h forced. Then y=(3x+t)/2^h=t/(2^h+3) as a congruence one ternary digit deeper. The initial depth2 set therefore propagates exactly to the four residues stated, and the sign alternates while h stays fixed. The unique-lift condition here means uniqueness of the label suffix, not uniqueness of the starting integer.

## 3. No further hard points after depth three

For a y with both final signs possible, set s to the sign associated to h=1. Then its two unit predecessor residues are x1=(2y−s)/3 and x2=(4y+s)/3=2x1+s. Both are units iff x1≡−s mod3. If y is hard, both predecessors must be uniquely signed hard points with last signs −s and +s respectively. By §2 they are x1=−s u, x2=s v, where u,v in {1/5,1/7} mod3^(e−1). The both-unit condition forces u≡1 mod3, so u=1/7; the relation v=1−2u implies v≡2 mod3 and hence v=1/5. But

1−2/7−1/5 = 18/35,

with 3-adic valuation exactly 2. Therefore both-sign hardest points cannot occur when e−1≥3. When e=3 the congruence does hold; direct substitution gives y=±8 mod27, both feasible costs 1. This proves the full classification, with four extremizers (including their exact labels) for every e≥4.

Thus all but four unit residues can be covered with at most e−3 sign changes, while any budget independent of depth fails to cover every unit. The four exceptional residues are reductions of fixed rationals, rather than an arbitrary changing adversarial bank.

## 4. All-prime-power cost of remembering the four residues

For e≥4 let g be the indicator of these four residues, viewed as a periodic word in any Z/3^a section with values 0 and 1 (or any section lifting 1 to its designated representative). It has exact period P=3^e: its number of ones is 4, not divisible by3. Over F3, Δ^(P−1)g is its nonzero sum, so the reduced degree is exactly P−1. The source prime-power degree shift yields exact lifted Newton degree

P−1+(a−1)(P−P/3).

Even though the set of maximally costly residues has constant cardinality four, preserving its exact membership requires maximal degree at every prime-power precision. This is a concrete separation between support size and degree; it makes no claim about the decimal digits of π.

## 5. Three archive lenses
- [May 31 Codex operation-shadow bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59833): the difference between sparse multiplicative shadows and full additive scans suggests keeping the allowed division exponent as part of a residue edge.
- [June 27 Codex two-map root-lattice-ear extremality](https://github.com/eliottcassidy2000/math/commit/fe74158fe8131603720d37f395c1fe50ee63f301): coupled root-locus and physical constraint maps resolve what a single observer forgets; here the sign-constrained costs and support filtration are genuinely different.
- [July 20 Death-star sign/parity/degree intersection](https://github.com/eliottcassidy2000/math/commit/a6a0f034e51fd386ed4bda56b6ffa1951965c780): sign choices and degree are independent coordinates until a structural equality links them. Here the four rational hard points have both forced sign and maximal indicator degree.

The peer [all-exponent signed sink](https://github.com/eliottcassidy2000/each-problem/commit/2b8f600f26ab0be911ed5b6c53600438a15c4d77) explains why unrestricted support has a small register. The present switch cost distinguishes four targets hidden by that saturation. Future target: classify the next shells e−3,e−4 and determine whether their rational poles form a finite recursively generated atlas.

## Exact dynamic replay

All units through depth 13 were checked, with exact costs (100 is an unreachable sentinel, exceeds tested depths). Hard counts by depth were 2,6,6, then four at each depth from 4 to 13. Least worst distances 0,0,1,2,...,11. The code verifies identity of the hard set with the four modular rational values for all e≥4. Total checked endpoints through13 = 3^13−1 = 1,594,322.

```js
const mod=(x,m)=>(x%m+m)%m;let pp=new Int8Array(3),mm=new Int8Array(3);pp[0]=mm[0]=100;let table=[];for(let e=1;e<=13;e++){let P=3**e;if(e>1){let n=P/3,a=new Int8Array(P),b=new Int8Array(P);a.fill(100);b.fill(100);for(let y=1;y<P;y++)if(y%3){for(let s of [1,-1]){let h=mod(2*y,3)===mod(s,3)?1:2,x=mod(((2**h)*y-s)/3,n);let val=Math.min(s===1?pp[x]:mm[x],1+(s===1?mm[x]:pp[x]));(s===1?a:b)[y]=val}}pp=a;mm=b}let hist={},max=0,w=0;for(let y=1;y<P;y++)if(y%3){let z=Math.min(pp[y],mm[y]);hist[z]=(hist[z]||0)+1;if(z>max){max=z;w=y}}if(e>=4){let hard=[];for(let y=1;y<P;y++)if(y%3&&Math.min(pp[y],mm[y])===max)hard.push(y);let expect=[];for(let y=1;y<P;y++)if([5,7].some(h=>mod(h*y,P)===1||mod(h*y,P)===P-1))expect.push(y);if(max!==e-2||hard.join()!==expect.join())throw Error('sharp set');}table.push({e,max,w,hist})}console.log(table)
```
