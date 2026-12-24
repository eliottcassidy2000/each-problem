# S194 extension: simultaneous cyclic-module barrier and balanced-round coefficient law

**PROVED all orders; finite exact controls.** Source [S194](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S194.md), especially module-barrier, endpoint-floor, weak-deletion stronger ratio, and two-sided padding. The old sharp single cyclic module minimum 3h+F2(S) is inherited. We extend to two active modules exactly and all balanced highest-run coefficient sectors in arbitrary strong quotient. This constrains preserving several whole clocks, not scalar Chan–Pak.

## 1. Quotient words, balanced counts, and complete cycle rounds

For Q strong on q>=3 named vertices, let C(Q) count directed Hamilton cycles up to rotation (no reflection quotient), H(Q) Hamilton words. Fix nonempty factor S_i with h_i=H(S_i) and F_i(k) the count of ordered k nonempty paths covering S_i; F_i(k)=0 if k>|S_i|. For positive count vector c, W_Q(c)=number of directed quotient words with occurrences c_i each (adjacent labels distinct). The established substitution formula (S192/S193) is

    H(Q[S_i]) = sum_{c_i>=1} W_Q(c) product_i F_i(c_i).

Proof: partition a Hamilton word into its maximal runs within each factor, preserve run order, and concatenate via the quotient word. Thus every summand is nonnegative.

We use the elementary fact C(Q)>=1 for strong Q: take a longest directed cycle (one exists by strongness). Each exterior vertex is either wholly beating it or wholly beaten by it, otherwise insertion lengthens the cycle. If both types exist, an arc from a wholly beaten vertex to a wholly beating vertex would lengthen by two; if no such arc, the wholly beaten shore cannot reach the cycle or the other shore. If just one type exists, strongness already fails. Therefore the cycle spans.

**Balanced-round theorem.** For k>=1 and proper R subset V(Q), put c_i=k+1_R(i). Then

    W_Q(k,...,k) >= C(Q)^(k−1) H(Q),
    W_Q(k+1_R) >= C(Q)^k H(Q[R])       for nonempty proper R.

The first construction chooses any terminal Hamilton word P of Q. At its first label, start each of k−1 independently chosen Hamilton cycles, linearized at that label; write each cycle's q vertices without the final repeated first vertex; then concatenate P. The arcs at the joins are the closing arcs of those actual cycles. Exactly k copies of every label. In the second, choose P any Hamilton word of the induced Q[R]. Write k complete cycles rooted at its first label, then P; this gives exactly the prescribed balanced counts. In either case the word is cut at fixed segment lengths q, so the cycles and final path are recovered uniquely. Distinct choices do not overlap. No assumption of Hamilton-connectedness or cycle through a specified arc is hidden here.

Both inequalities are equalities for Q=C3, since a directed word in that quotient is forced by its first label and length, and the allowed starts are exactly the first labels of the specified subset path. If R has one or two vertices its induced tournament has one Hamilton word, and if empty uniform count gives three possible starts. The theorem includes therefore the exact S192 repeated triangle profile as a special case, but for general Q counts may have additional noncyclic words.

A direct lower bound on H is obtained by summing these disjoint balanced-count sectors for all k>=1 and proper R. This is an actual finite sum because F_i vanishes beyond |S_i|. Even if there is a singleton factor (so k>=2 contributes nothing), the first round retains simultaneous repeated subsets. In particular writing b_i=F_i(2)/h_i gives

    H(Q[S_i]) >= (product h_i) [ H(Q)+C(Q) sum_(nonempty proper R) H(Q[R]) product_(i in R)b_i ].

If all factors are nonsingletons also include the full-R k=2 uniform term C(Q) H(Q) product b_i. Thus equivalently allow ANY nonempty R with H(Q[R]) in the sum, using the k=2 uniform identity at R=V(Q). Weakening all H(Q[R])>=1 and H(Q)>=qC(Q) gives

    H(Q[S_i]) >= C(Q) (product h_i) [q−1 + product_i(1+b_i)].

The qC(Q) paths from cutting cycles are distinct (each path determines its closing arc and cycle). This is exponential in the actual number of repeatable modules; replacing the mixed components by only single module bounds loses the products.

## 2. Exact two-active-module threshold and equality

Take two arbitrary disjoint nonempty tournament modules A,B of a larger T; let a=H(A),b=H(B),u=F_A(2),v=F_B(2). Contract A and B simultaneously to two named quotient vertices, leaving every other vertex singleton. Uniform arcs across the modules follow from the module definition. Call a module active if its quotient vertex lies in a nonsingleton SCC. Suppose both are active; they need not lie in the same SCC.

**Theorem.** Over all such contexts the exact minimum is

    3ab + ub + av + uv = 2ab +(a+u)(b+v).

If both active quotient vertices lie in the same strong SCC Q, only A and B are nonsingleton factors, so the balanced-round coefficient inequalities for k=1 with R empty, {A},{B},{A,B} give the expression at least, since H(Q)>=3 and C(Q)>=1. This works even when the arc A→B is not on any Hamilton cycle: the explicit full cycle followed by A,B earns the double-repeat coefficient. If they lie in distinct strong components, S194's individual cyclic minimum and ordinal multiplication give (3a+u)(3b+v), strictly larger by 6ab+2ub+2av>0. Other components contribute at least one. The exact construction is the directed triangle quotient with factors A,B,K1 (either cyclic orientation). Its all allowed run vectors are exactly the four balanced sectors just listed; direct count agrees. Equality occurs exactly in that same three-vertex active quotient component with all other quotient SCCs singletons in ordinal prefix/suffix. Indeed if |Q|>3, H(Q)>=|Q|>=4 raises the constant sector strictly, since ab>0. If |Q|=3 the component is C3. Other components with count>1 strictly increase the product; H=1 precisely for transitive tournaments (a triangle implies at least3 by induced monotonicity), hence they must all be singleton SCCs. This remains true even if one or both A,B themselves are singletons (u or v=0).

If exactly one is active, the exact minimum is (3a+u)b (or a(3b+v) whichever is active), by S194 plus ordinal multiplication; attained by the cyclic triangle over that module and two singleton helpers, with the passive module joined outside. If neither is active, all quotient paths traverse both as contiguous runs, so H is a multiple of ab, minimum ab attained by a simple join. These are exact structural cases, not disjoint numerical ranges.

For two nontrivial modules u>=2^|A|−2 and v>=2^|B|−2. Thus an attempt to preserve both as genuinely cyclic clocks cannot hit small constant ternary increments from the old joined count ab. Example A=B=C3: a=b=3,u=v=6, minimum99, rather than 27+2,27+4; each independent active component would cost225. A=B=TT2 gives 11 (not 5 or7); C3 and TT2 gives33. The mixed coefficient uv is the exact extra contribution; separate one-module inequalities would retain only singleton repeats and miss it.

## 3. Arbitrary many active modules and precise growth constraint

For any active strong quotient component of size q, containing m marked factors, the preceding weak bound gives

    H(component) >= C(Q)*[ (q−1) product_i h_i + product_i(h_i+F_i(2)) ].

Include every singleton factor h=1,F2=0. Across distinct quotient SCCs multiply this bound for active components, and multiply passive factor h. This is a general interface budget for retained whole factors, even if the selected cyclic vertices are separated by other quotient vertices or no triple contains all selected modules. Internal factors need not be strong. It does not prove exact minima for arbitrary m>=3: extra cycles or higher run counts may raise the minimum, and a larger quotient might change which marks can recur together. A nontrivial strong quotient carrying a giant old factor cannot evade the previously proved one-module floor either.

The exact two-factor law and the coefficient law strengthen S193's arithmetic orbit content: one bound measures divisibility under exposure, this one measures obligatory positive count mass when no internal arc is exposed at all. They are different obstructions and can be combined on the same final labeled board. The exact symplectic rank formula from Gauss S192 ensures the geometry of the minimal C3[A,B,K1] remains affine rank4 if both factors have affine rank4. Geometry does not lower this count tariff.

## 4. Historical bridges and computational controls

- S123 marked digit capacity: nonnegative product terms belong to named seam support, not scalar weights.
- S188 multiple-return multinomial valuation: unlike a factorial orbit loss, here independent complete rounds give literal injective quotient-word subfamilies.
- S192 exact ordinary/affine substitution rank and S193 hierarchical exposure: geometry is closed, arithmetic count floor and p-adic loss remain distinct.
- Fermat S6146 (89db693491a99f17d05866076580cf79a1de9dd3) fixed-height palindrome sampling identifies the specific center inventory, while the present law identifies the specific repeated subset inventory. Kaczynski S280's three-coordinate probe likewise motivates recovering actual multi-run rather than just endpoints. Noorem S295 selective excursion factorial is complementary, not used to prove the formula.

Finite exact quotient word counts by memoized remaining multiplicities on every labelled strong quotient through n=5 and 175 deterministic n=6 strong controls. 56526 balanced-sector inequalities across 745 boards, both k=1 and k=2; exact equality for every C3 sector. 3037 total equalities. At q=4,5 a two-repeat coefficient of1 is attained; sampled q6 min2 is NOT an exhaustive claim. Proof does not depend on these checks.

```json
{"count":56526,"boards":745,"fullEq":3037,"mins":[{"n":3,"base":2,"minMultiRepeat":1},{"n":4,"base":24,"minMultiRepeat":1},{"n":5,"base":544,"minMultiRepeat":1},{"n":6,"base":175,"minMultiRepeat":2}]}
```
Standalone JS:
```js
function W(R,cap){let n=R.length,mult=[],d=1;for(let i=0;i<n;i++){mult.push(d);d*=cap[i]+1}let full=d-1,rem=cap.slice(),memo=new Map;function f(last,x){if(!x)return 1;let key=x*(n+1)+last+1;if(memo.has(key))return memo.get(key);let a=0;for(let i=0;i<n;i++)if(rem[i]&&(last<0||(R[last]>>i&1))){rem[i]--;a+=f(i,x-mult[i]);rem[i]++}memo.set(key,a);return a}return f(-1,full)}
function circ(R){let n=R.length,sum=0;function f(last,mask){if(mask===(1<<n)-1){sum+=R[last]&1?1:0;return}for(let i=1;i<n;i++)if(!(mask>>i&1)&&(R[last]>>i&1))f(i,mask|1<<i)}f(0,1);return sum}
function strong(R){let n=R.length,full=(1<<n)-1,a=1,b=1;for(let z=0;z<n;z++)for(let i=0;i<n;i++){if(a>>i&1)a|=R[i];if(R[i]&b)b|=1<<i}return a===full&&b===full}
function subH(R,mask){return W(R,R.map((_,i)=>mask>>i&1))}
let count=0,boards=0,fullEq=0,mins=[];for(let n=3;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let max=n<=5?1<<E.length:256,minGap=Infinity,base=0;for(let en=0;en<max;en++){let m=n<=5?en:(en*7919+173)%32768,R=Array(n).fill(0);for(let i=0;i<E.length;i++){let [a,b]=E[i];if(m>>i&1)R[a]|=1<<b;else R[b]|=1<<a}if(!strong(R))continue;boards++;base++;let c=circ(R),H=subH(R,(1<<n)-1);if(!c)throw Error("cycle");for(let k=1;k<=2;k++)for(let s=0;s<(1<<n)-1;s++){let cap=R.map((_,i)=>k+(s>>i&1)),w=W(R,cap),lower=s?c**k*subH(R,s):c**(k-1)*H;if(w<lower)throw Error("lower");if(n===3&&w!==lower)throw Error("triangle equality");if(w===lower)fullEq++;count++;}let w=W(R,R.map((_,i)=>i<2?2:1));minGap=Math.min(minGap,w)}mins.push({n,base,minMultiRepeat:minGap})}return {count,boards,fullEq,mins}
```

Next: seek precise minima for three or more active modules with large F2/F1 ratios, or use compulsory positive double-repeat term as a stopping criterion in hybrid rearming. No target coverage asserted.
