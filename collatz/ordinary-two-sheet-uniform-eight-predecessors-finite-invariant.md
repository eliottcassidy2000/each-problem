# Uniformly bounded inverse multiplicity below the factor-nine wall: finite closure for ALL mechanical return words

2026-12-25. Extends [Euler's constant inverse multiplicity below six](https://app.slack.com/archives/C0CR5PHT4LR/p1798162108676599) and [the first physical local collision](https://github.com/eliottcassidy2000/each-problem/commit/d1f26414ae9721a9bf4c5eb7e19bf3939d2028eb). The latter collision does NOT cause unbounded branching. This is an actual inverse-dynamical result, independent of the entropy estimates.

**Theorem.** Fix 1<C<9. There exists c_C>0 such that for every fixed target y in [X,CX] and any length a<=c_C X, there are at most **eight distinct positive integer predecessors** whose entire a-step shortcut path stays in the corridor. For each specified total odd count k, all predecessors lie in an interval of length at most 22 (length at most 7 in the lower initial sheet). In particular for any nonrepeating confined trajectory of the previously sublinear duration X^(E+o(1)), this bound applies at every time split for large X. The proof is a finite invariant certificate for all mechanical word lengths, not enumeration up to a length cutoff. It also implies O_C(1) inverse multiplicity for a<=X by splitting into boundedly many subsegments of length <=c_C X.

## 1. A universal inverse pattern invariant in the two-sheet chart

Fix a finite mechanical base word a_j=ceil((j+1)beta-u)-ceil(j beta-u), beta=log_3 2, with arbitrary phase u. A legal actual shortcut path has sheet eta_j in {0,1} and parity b_j=a_j+eta_(j+1)-eta_j in {0,1}. Here permit BOTH sheets at every position, even if actual width imposes a smaller bank. This enlarges the inverse set and is safe for an upper bound.

For literal integer y and sheet eta, use the INTEGER register Y=3^(1-eta)*y. (Thus Y=3 times the normalized height of the previous order theorem.) Declare one terminal integer and its terminal sheet fixed. We will prove, for EVERY such finite mechanical word, that the complete inverse set in the (Y,eta) chart has:
- at most seven tagged states altogether, of Y-span at most 24;
- at most three starts of sheet zero, with actual y-span at most 7;
- at most five starts of sheet one, with actual y-span at most 22.

These statements include any prescribed initial sheet and allow all intermediate sheet choices. In particular they do not fail if some return words have multiple inverse branches.

## 2. Six exact inverse rows, with one retained ternary residue

The ordinary inverse of an even shortcut is y=2y' and that of an odd shortcut is y=(2y'-1)/3, the latter valid iff y'=2 mod3 (and then the predecessor is indeed odd). Combining with b=a+eta'-eta yields precisely these inverse alternatives:

    a  terminal eta'    predecessor (Y,eta)       extra condition
    0       0               (2Y',0)                   none
    0       1               (2Y',1)                   none
    0       1               (2Y'-1,0)                 Y'=2 mod3
    1       0               (2Y'/3,1)                 none (3|Y')
    1       0               (2Y'/3-1,0)               Y'=6 mod9
    1       1               ((2Y'-1)/3,1)             Y'=2 mod3

Sheet-zero registers must be divisible by 3. Negative or zero candidate heights can be retained in a formal inverse superset; this never removes positive histories.

Normalize a candidate finite set by subtracting its minimum Y from all coordinates, retaining the exact sheet label on each coordinate and the minimum's residue r modulo 3. A state is then a relative tagged pattern P and r in {0,1,2}. For a=0, knowledge of the minimum modulo 3 suffices: adding 3 to every Y shifts all new Y by 6. For a=1, branch over the three possible minima modulo 9 consistent with r: adding 9 to every Y shifts all new Y by 6, again preserving both new relative pattern and residue modulo 3. Substitution into the six rows and normalization gives finitely many next pattern states. This is a sound complete transition list for one step; iterating may retain extra residue combinations, but NEVER omits an actual possibility. It uses precisely the relevant ternary residue, not a lossy unmarked count.

## 3. Why TWO fixed words suffice for arbitrary mechanical length

Use the first-return construction for x=1-theta from the earlier Euclidean proof. Initially p=beta,q=1-beta,A=0,B=1; if p>q replace p by p-q and A by AB, otherwise replace q by q-p and B by AB. The inequalities 5/8<beta<2/3 (equivalent to 3^5<2^8 and 2^3<3^2) and beta>3/5 give the following first four updates:
    (0,1) -> (01,1) -> (01,011)
          -> (01011,011) -> (01011011,011).
At that fourth stage p=8 beta-5, q=2-3 beta, p+q=5 beta-3>0. On the interval [0,p+q), the first-return map of the rotation is exactly the two literal words
    A=01011011, B=011.
There is no claim of independent choices of A,B in the rotation; we may enlarge to arbitrary concatenations for an inverse upper bound.

Every finite base mechanical word is a subword of a bi-infinite such concatenation. To see it, take the bi-infinite irrational orbit for a generic phase. It visits the inducing interval infinitely in both directions, and consecutive visits give those two return words. A finite word therefore consists of a suffix of one block, any number of complete A/B blocks, and a prefix of one block, or is entirely within a single block. If the original phase meets a threshold, perturb it slightly on the side preserving its finite ceiling word; because beta is irrational, a sufficiently small such perturbation always exists. Thus no endpoint word is missed.

This is the key step: testing the complete Euclidean rungs individually would never finish. Instead, allow both sheets at the seams of these TWO fixed return words, so they can be concatenated arbitrarily, including the very long later Euclidean words.

## 4. Exact finite invariant certificate

Initialize the singleton terminal patterns for sheet zero (r=0) and sheet one (all three r). Apply inverse prefixes of the two words to cover a possible terminal partial block. This gives exactly 12 initial pattern states. Now close under the complete backwards actions of A and B, keeping BOTH sheets and the ternary residue. The closure stabilizes at exactly 116 states. Finally apply all inverse suffixes and include all subwords of a single block (to cover an initial partial and the no-complete-block case). The resulting union has 260 states. The exact maxima over this finite bank are:
    tagged cardinality    7
    normalized Y span     24
    sheet-0 cardinality   3
    sheet-1 cardinality   5
    actual sheet-0 span   7
    actual sheet-1 span   22.
The state transition formulas in section 2 prove soundness, and section 3 reduces arbitrary mechanical length to the tested closure. Hence this small certificate proves the infinite family. It is not testing the first 260 lengths, nor assuming the long words are independent.

The following complete JavaScript uses only small integer operations, verifies that the closure terminates, checks every listed maximum, and prints the state counts.

```js
function rev(p,a,r){let all=[];for(let [x,e] of p){let Y=r+x;if(e===0&&Y%3!==0)throw Error("sheet invariant");if(a===0){all.push([2*Y,e]);if(e===1&&Y%3===2)all.push([2*Y-1,0]);}else{if(e===0){all.push([2*Y/3,1]);if(Y%9===6)all.push([2*Y/3-1,0]);}else if(Y%3===2)all.push([(2*Y-1)/3,1]);}}if(!all.length)return null;all.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);let min=all[0][0],v=[...new Map(all.map(([x,e])=>[(x-min)+":"+e,[x-min,e]])).values()];return {p:v,r:(min%3+3)%3}}
function allblock(w,init,cap=10000){let S=new Map([["init",init]]);for(let i=w.length-1;i>=0;i--){let a=+w[i],T=new Map();for(let o of S.values())for(let r=o.r;r<(a===0?o.r+1:9);r+=3){let n=rev(o.p,a,r);if(!n)continue;T.set(n.p.map(x=>x.join(":")).join(",")+"|"+n.r,n)}S=T;if(S.size>cap)throw Error("internal");}return S}

const ws=["01011011","011"];
const inits=[{p:[[0,0]],r:0},...([0,1,2].map(r=>({p:[[0,1]],r})))];
const key=o=>o.p.map(x=>x.join(":")).join(",")+"|"+o.r;
let S=new Map;
for(let o of inits){
 S.set(key(o),o);
 for(let w of ws) for(let l=1;l<w.length;l++)
   for(let [k,v] of allblock(w.slice(0,l),o))S.set(k,v);
}
let Q=[...S.keys()],j=0,start=Q.length;
while(j<Q.length){
 if(Q.length>1000)throw Error("closure did not stabilize");
 let p=S.get(Q[j++]);
 for(let w of ws)for(let [k,v] of allblock(w,p))
   if(!S.has(k)){S.set(k,v);Q.push(k)}
}
let F=new Map(S);
for(let o of S.values())for(let w of ws)for(let l=1;l<w.length;l++)
 for(let [k,v] of allblock(w.slice(l),o))F.set(k,v);
for(let o of inits)for(let w of ws)for(let i=0;i<w.length;i++)
 for(let j=i+1;j<=w.length;j++)
  for(let [k,v] of allblock(w.slice(i,j),o))F.set(k,v);
let arr=[...F.values()],stat={start,core:S.size,final:F.size,
card:Math.max(...arr.map(o=>o.p.length)),
span:Math.max(...arr.map(o=>o.p.at(-1)[0])),
q0:Math.max(...arr.map(o=>o.p.filter(x=>x[1]===0).length)),
q1:Math.max(...arr.map(o=>o.p.filter(x=>x[1]===1).length)),
max0Span:Math.max(...arr.map(o=>{let a=o.p.filter(x=>x[1]===0).map(x=>x[0]);return a.length?(a.at(-1)-a[0])/3:0})),
max1Span:Math.max(...arr.map(o=>{let a=o.p.filter(x=>x[1]===1).map(x=>x[0]);return a.length?a.at(-1)-a[0]:0}))};
if(JSON.stringify(stat)!==JSON.stringify({start:12,core:116,final:260,card:7,span:24,q0:3,q1:5,max0Span:7,max1Span:22}))throw Error("certificate mismatch");
console.log(stat);

```

As a control, direct target-residue enumeration for the earliest complete return words gives counts (legal words, distinct inverse residue classes) for 01=(2,2), 011=(3,3), 01011=(8,7), 01011011=(30,26), 01011011011=(112,98), 0101101101011011011=(4141,3619). Collisions are real, but the exact pattern closure shows that they cannot snowball. A separate forced-endpoint closure through the stage with lengths 8,11,19 has just eleven relative inverse patterns: singleton, all pairs of spans 1 through 7, and triples {0,1,4}, {0,4,5}, {0,1,7}. The all-sheet invariant above is sufficient for the infinite theorem regardless of this smaller auxiliary census.

## 5. Consequence for actual integer predecessors

Fix a target y and length a in a confined [X,CX] path. For each possible literal total odd count k set m=y*2^a/3^k. The suffix correction identity from Euler's note says that every physical history with this target and odd count fits one common ideal logarithmic chart:
    log_3(y_j/X)
      = log_3(m/X)+k_j-j beta
        - sum_(j<=i<a, y_i odd) log_3(1+1/(3y_i)).
The unspent suffix sum is between 0 and epsilon=a/(3X ln3). Thus all ideal logarithms belong to the SAME interval [0,log_3 C+epsilon]. Choose c_C so log_3 C+c_C/(3 ln3)<2. Then the common baseline is s_j=ceil(j beta-log_3(m/X)) and all excess sheets eta_j=k_j-s_j belong to {0,1}. Both initial and terminal sheet are fixed by k, since k_0=0 and k_a=k. We may apply the full two-sheet inverse certificate to this target and mechanical word, ignoring the further narrower-width restrictions.

Therefore a fixed k has at most three predecessors if eta_0=0 and at most five if eta_0=1, with the spans promised in the theorem. Now the FIXED target and corridor imply k lies in
    [a beta + log_3(y/(CX))-epsilon, a beta+log_3(y/X)].
This interval has length log_3 C+epsilon<2, hence contains at most two consecutive integer values. If both occur, increasing k by one decreases log_3 m by one, increases s_0 by one, and decreases eta_0=-s_0 by one. Thus the two possible k give opposite initial sheets and together yield at most 5+3=8 actual predecessors. This sharpens the earlier O_C(a^(E+o(1))) inverse count over the full range C<9 to a uniform constant for all a<=c_C X.

Moreover whenever distinct histories have the same k, their sources cannot be more than 22 apart (7 if lower initial sheet). Distinct k clusters may be separated by a factor near 3, so one must not combine their spans. At fixed C<9 the population-duration theorem already implies H=o(X), so every lag of a long confined simple path satisfies the applicable time limit for large X.

Three archive lenses:
- [Formal group oracle and linearizer](https://github.com/eliottcassidy2000/math/commit/c5a9c529ab7a5fd3ba609aa4a683a253fe6abcd9) is a conceptual parallel to a coordinate that makes the inverse maps transparent; here Y=3^(1-eta)y is the actual integer read.
- [Cube isomorphism versus arithmetic quotient](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15) stresses that the quotient must retain the right information; subtracting the minimum without retaining mod3 would lose a valid inverse branch.
- [The 2-adic spectral edge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2698-from-kind-pasteur-2026-07-21-kind-pasteur-s128c143-thm-198.md) contrasts a vanishing information register with this explicit ternary residue surviving every inverse step.

This is a bounded-multiplicity theorem for the actual ordinary confined inverse dynamics. The finite state chart does not imply a bound on a single forward orbit's duration beyond the previous count, and unrestricted convergence remains open.
